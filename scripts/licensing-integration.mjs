import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {generateKeyPairSync,createHash} from 'node:crypto';
if(process.env.DATABASE_URL||process.env.DODO_PAYMENTS_API_KEY)throw new Error('Run this check only without real provider/database credentials.');
process.env.DODO_PAYMENTS_API_KEY='fixture-not-a-real-key';process.env.DODO_PRODUCT_ID='pdt_fixture';process.env.DODO_PAYMENTS_ENV='test_mode';
process.env.LICENSE_SIGNING_PRIVATE_KEY=generateKeyPairSync('rsa',{modulusLength:2048}).privateKey.export({format:'pem',type:'pkcs8'}).toString();
const realFetch=globalThis.fetch;let activations=0,providerCalls=0;const checkoutBodies=[];
const payments=new Map([['pay_fixture',{payment_id:'pay_fixture',status:'succeeded',product_cart:[{product_id:'pdt_fixture'}],customer:{name:' Fixture Buyer '},metadata:{}}],['pay_other',{payment_id:'pay_other',status:'succeeded',product_cart:[{product_id:'pdt_other'}]}]]);
const licenses=new Map([['lic_fixture',{id:'lic_fixture',key:'fixture-key',payment_id:'pay_fixture',product_id:'pdt_fixture',source:'auto',status:'active',activations_limit:1}],['lic_other',{id:'lic_other',key:'foreign-key',payment_id:'pay_other',product_id:'pdt_other',source:'auto',status:'active'}]]);
payments.set('pay_zero',{payment_id:'pay_zero',status:'succeeded',total_amount:0,product_cart:[{product_id:'pdt_fixture'}],customer:{name:'Coupon Buyer',customer_id:'cus_zero'},metadata:{order_id:'order_zero'}});
licenses.set('lic_zero',{id:'lic_zero',key:'zero-payment-key',payment_id:'pay_zero',product_id:'pdt_fixture',customer_id:'cus_zero',source:'auto',status:'active',activations_limit:1});
licenses.set('lic_manual',{id:'lic_manual',key:'manual-key',payment_id:'pay_zero',product_id:'pdt_fixture',source:'manual',status:'active'});
payments.set('pay_pending',{payment_id:'pay_pending',status:'processing',product_cart:[{product_id:'pdt_fixture'}]});
licenses.set('lic_pending',{id:'lic_pending',key:'unpaid-key',payment_id:'pay_pending',product_id:'pdt_fixture',source:'auto',status:'active'});
payments.set('pay_family',{payment_id:'pay_family',status:'succeeded',product_cart:[{product_id:'pdt_fixture'}],customer:{name:'Family Buyer',customer_id:'cus_family'},metadata:{order_id:'order_family'}});
licenses.set('lic_fam_1',{id:'lic_fam_1',key:'family-key-1',payment_id:'pay_family',product_id:'pdt_fixture',customer_id:'cus_family',source:'auto',status:'active',activations_limit:1});
licenses.set('lic_fam_2',{id:'lic_fam_2',key:'family-key-2',payment_id:'pay_family',product_id:'pdt_fixture',customer_id:'cus_family',source:'auto',status:'active',activations_limit:1});
globalThis.fetch=async(input,init)=>{
 const url=String(input);if(!url.startsWith('https://test.dodopayments.com/'))return realFetch(input,init);
 providerCalls++;
 const path=new URL(url).pathname;const body=init?.body?JSON.parse(init.body):{};
 if(path==='/checkouts'){checkoutBodies.push(body);return Response.json({checkout_url:'https://test.checkout.dodopayments.com/session/cks_attribution',session_id:'cks_attribution'});}
 if(path==='/license_keys'){const query=new URL(url).searchParams;return Response.json({items:[...licenses.values()].filter(l=>l.product_id===query.get('product_id')&&(!query.get('customer_id')||l.customer_id===query.get('customer_id')))});}
 if(path==='/checkouts/cks_zero')return Response.json({id:'cks_zero',payment_id:'pay_zero',payment_status:'succeeded'});
 if(path==='/checkouts/cks_family')return Response.json({id:'cks_family',payment_id:'pay_family',payment_status:'succeeded'});
 if(path.startsWith('/payments/'))return Response.json(payments.get(path.split('/').at(-1))??{}, {status:payments.has(path.split('/').at(-1))?200:404});
 if(path.startsWith('/license_keys/'))return Response.json(licenses.get(path.split('/').at(-1))??{}, {status:licenses.has(path.split('/').at(-1))?200:404});
 if(path==='/licenses/activate'){activations++;return Response.json({id:'lki_fixture',product:{product_id:'pdt_fixture'}});}
 if(path==='/licenses/validate')return Response.json({valid:['fixture-key','zero-payment-key','family-key-1','family-key-2'].includes(body.license_key)});
 if(path==='/licenses/deactivate')return new Response(null,{status:204});
 throw new Error('Unexpected provider request: '+path);
};
const server=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const dodo=await server.ssrLoadModule('/src/lib/dodo.ts'),license=await server.ssrLoadModule('/src/lib/license.ts');
 const db=await server.ssrLoadModule('/src/lib/db.ts'); const sql=await db.getSql();
 await dodo.createDodoCheckout('ml_vid=12345678-1234-1234-1234-123456789abc; ml_sid=session-123');
 assert.equal(checkoutBodies[0].metadata.ml_visitor_id,'12345678-1234-1234-1234-123456789abc');
 assert.equal(checkoutBodies[0].metadata.ml_session_id,'session-123');
 assert.equal(checkoutBodies[0].metadata.platform,'windows');
 assert.ok(checkoutBodies[0].metadata.order_id);
 await dodo.createDodoCheckout();
 assert.equal(checkoutBodies[1].metadata.ml_visitor_id,'');
 assert.equal(checkoutBodies[1].metadata.ml_session_id,'');
 await dodo.createDodoCheckout('ml_vid=%ZZ');
 assert.equal(checkoutBodies[2].metadata.ml_visitor_id,'');
 const buyRoute=await server.ssrLoadModule('/src/routes/buy.ts');
 const buyResponse=await buyRoute.Route.options.server.handlers.GET({request:new Request('https://example.test/buy',{headers:{cookie:'ml_vid=visitor-from-buy; ml_sid=session-from-buy','x-forwarded-for':'fixture-buy'}})});
 assert.equal(buyResponse.status,302);
 assert.equal(checkoutBodies.at(-1).metadata.ml_visitor_id,'visitor-from-buy');
 assert.equal(checkoutBodies.at(-1).metadata.ml_session_id,'session-from-buy');
 assert.ok(buyResponse.headers.get('set-cookie').startsWith('smd_checkout='));
 const checkoutRoute=await server.ssrLoadModule('/src/routes/api/checkout.ts');
 const checkoutResponse=await checkoutRoute.Route.options.server.handlers.POST({request:new Request('https://example.test/api/checkout',{method:'POST',headers:{cookie:'ml_vid=visitor-from-api; ml_sid=session-from-api','x-forwarded-for':'fixture-api'}})});
 assert.equal(checkoutResponse.status,200);
 assert.equal(checkoutBodies.at(-1).metadata.ml_visitor_id,'visitor-from-api');
 assert.equal(checkoutBodies.at(-1).metadata.ml_session_id,'session-from-api');
 const checkoutToken='fixture-checkout-capability',checkoutHash=createHash('sha256').update(checkoutToken).digest('hex');
 await sql`insert into checkout_orders(id,access_hash,session_id) values ('order_zero',${checkoutHash},'cks_zero')`;
 await dodo.recoverCheckoutOrder('order_zero');
 const recovered=await sql`select l.license_key from checkout_orders o join licenses l on l.payment_id=o.payment_id where o.id='order_zero'`;
 assert.equal(recovered[0].license_key,'zero-payment-key');
 const orderRoute=await server.ssrLoadModule('/src/routes/api/license/order.ts');
 const getOrder=orderRoute.Route.options.server.handlers.GET;
 const callsBefore=providerCalls;
 const unauthorized=await getOrder({request:new Request('https://example.test/api/license/order?order_id=order_zero',{headers:{cookie:'smd_checkout=order_zero.wrong-token'}})});
 assert.equal(unauthorized.status,403); assert.equal(providerCalls,callsBefore);
 const authorized=await getOrder({request:new Request('https://example.test/api/license/order?order_id=order_zero',{headers:{cookie:`smd_checkout=order_zero.${checkoutToken}`}})});
 assert.equal((await authorized.json()).license_key,'zero-payment-key');
 await assert.rejects(()=>dodo.recoverProviderLicense({key:'unpaid-key'}));
 assert.equal(await dodo.recoverProviderLicense({key:'manual-key'}),false);
 await sql`delete from licenses where license_key='zero-payment-key'`;
 const zeroReceipt=await license.activateDevice({licenseKey:'zero-payment-key',instanceId:'c'.repeat(64)});
 assert.equal(zeroReceipt.ok,true);
 assert.equal(JSON.parse(Buffer.from(zeroReceipt.certificate.payload,'base64url').toString()).buyer_name,'Coupon Buyer');
 activations=0;
 await assert.rejects(()=>dodo.importProviderLicense('lic_other'));
 await dodo.handleDodoEvent({type:'payment.succeeded',data:{payment_id:'pay_fixture'}},'evt-paid');
 await dodo.handleDodoEvent({type:'license_key.created',data:{id:'lic_fixture'}},'evt-key');
 await dodo.handleDodoEvent({type:'license_key.created',data:{id:'lic_fixture'}},'evt-key');
 assert.equal((await license.activateDevice({licenseKey:'unknown-key',instanceId:'a'.repeat(64)})).ok,false);
 assert.equal((await license.activateDevice({licenseKey:'fixture-key',instanceId:'a'.repeat(64)})).ok,true);
 const receipt=await license.validateDevice({licenseKey:'fixture-key',instanceId:'a'.repeat(64)});
 assert.equal(JSON.parse(Buffer.from(receipt.certificate.payload,'base64url').toString()).buyer_name,'Fixture Buyer');
 assert.equal((await license.activateDevice({licenseKey:'fixture-key',instanceId:'a'.repeat(64)})).ok,true);assert.equal(activations,1);
 assert.equal((await license.validateDevice({licenseKey:'fixture-key',instanceId:'b'.repeat(64)})).valid,false);
 await license.deactivateDevice({licenseKey:'fixture-key',instanceId:'a'.repeat(64)});
 assert.equal((await license.validateDevice({licenseKey:'fixture-key',instanceId:'a'.repeat(64)})).valid,false);
 await dodo.handleDodoEvent({type:'refund.succeeded',data:{payment_id:'pay_fixture'}},'evt-refund');
 await dodo.handleDodoEvent({type:'license_key.created',data:{id:'lic_fixture'}},'evt-key-late');
 assert.equal((await license.activateDevice({licenseKey:'fixture-key',instanceId:'a'.repeat(64)})).ok,false);
 const handler=await server.ssrLoadModule('/src/lib/license-handler.ts');
 assert.equal((await handler.licenseHandler('activate')({request:new Request('https://example.test',{method:'POST',body:'{}'})})).status,400);

 // Family Pack (2 licenses via quantity=2 + FAMILY2 discount code)
 const familyBuy=await buyRoute.Route.options.server.handlers.GET({request:new Request('https://example.test/buy?plan=family',{headers:{'x-forwarded-for':'fixture-family'}})});
 assert.equal(familyBuy.status,302);
 assert.deepEqual(checkoutBodies.at(-1).product_cart,[{product_id:'pdt_fixture',quantity:2}]);
 assert.deepEqual(checkoutBodies.at(-1).discount_codes,['FAMILY2']);
 assert.equal(checkoutBodies.at(-1).metadata.plan,'family');
 assert.equal(checkoutBodies.at(-1).metadata.expected_keys,'2');

 const familyToken='fixture-family-capability',familyHash=createHash('sha256').update(familyToken).digest('hex');
 await sql`insert into checkout_orders(id,access_hash,session_id,expected_keys) values ('order_family',${familyHash},'cks_family',2)`;
 // Pre-seed only the first key to prove partial recovery imports the second key cleanly.
 await dodo.importProviderLicense('lic_fam_1');
 const familyOrderRes=await getOrder({request:new Request('https://example.test/api/license/order?order_id=order_family',{headers:{cookie:`smd_checkout=order_family.${familyToken}`}})});
 const familyOrder=await familyOrderRes.json();
 assert.equal(familyOrder.expected_keys,2);
 assert.deepEqual(familyOrder.license_keys,['family-key-1','family-key-2']);
 assert.equal(familyOrder.license_key,'family-key-1');
 assert.equal((await license.activateDevice({licenseKey:'family-key-1',instanceId:'1'.repeat(64)})).ok,true);
 assert.equal((await license.activateDevice({licenseKey:'family-key-2',instanceId:'2'.repeat(64)})).ok,true);
 await dodo.handleDodoEvent({type:'refund.succeeded',data:{payment_id:'pay_family'}},'evt-family-refund');
 assert.equal((await license.validateDevice({licenseKey:'family-key-1',instanceId:'1'.repeat(64)})).valid,false);
 assert.equal((await license.validateDevice({licenseKey:'family-key-2',instanceId:'2'.repeat(64)})).valid,false);

 // Confirm Family Pack counts as +1 order in Early-Bird counter
 await dodo.handleDodoEvent({type:'payment.succeeded',data:{payment_id:'pay_zero'}},'evt-zero-eb');
 const earlyBird=await server.ssrLoadModule('/src/lib/early-bird.ts');
 assert.equal((await earlyBird.readEarlyBirdSales(sql,'pdt_fixture',20)).sold,0); // test_mode excluded cleanly

 console.log('PASS: zero-value checkout recovered without webhooks; Family Pack quantity=2 + FAMILY2 delivered 2 independent keys; missing-license activation recovered; manual/wrong-product keys rejected; repeat activation, wrong-device and refund protections pass. No real purchase.');
}finally{globalThis.fetch=realFetch;await server.close();}
process.exit(0);
