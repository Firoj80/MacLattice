/** Full-page GET that 302s to Dodo. Use <a href> so checkout opens immediately. */
export const BUY_HREF = "/buy";
export const BUY_FAMILY_HREF = "/buy?plan=family";

export function buyHref(plan: "personal" | "family" = "personal") {
  return plan === "family" ? BUY_FAMILY_HREF : BUY_HREF;
}

/** Official Dodo test cards — https://docs.dodopayments.com/miscellaneous/testing-process */
export const DODO_TEST = {
  card: "4242424242424242",
  expiry: "06/32",
  cvv: "123",
} as const;
