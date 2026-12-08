import { Fragment, type ReactNode } from "react";

function localizeHref(href: string) {
  if (!href || href === "#") return "/";
  return href;
}

function linkGoalProps(href: string): Record<string, string> {
  if (href === "/buy" || href.startsWith("/buy?")) {
    return { "data-ml-goal": "initiate_checkout", "data-ml-goal-plan": "pro" };
  }
  if (href === "/license") {
    return { "data-ml-goal": "click_download_nav" };
  }
  if (
    href === "/download/windows" ||
    href.endsWith("/ScanMyDisk-Setup-x64.exe") ||
    href === "/api/download"
  ) {
    return { "data-ml-goal": "download_installer" };
  }
  return {};
}

function findCodeEnd(text: string, start: number): number {
  const ticks = text.startsWith("``", start) ? "``" : "`";
  const close = text.indexOf(ticks, start + ticks.length);
  return close === -1 ? -1 : close + ticks.length;
}

function findLinkEnd(
  text: string,
  bracketStart: number,
): { labelEnd: number; hrefStart: number; hrefEnd: number } | null {
  let depth = 0;
  let i = bracketStart;
  while (i < text.length) {
    if (text[i] === "`") {
      const codeEnd = findCodeEnd(text, i);
      i = codeEnd === -1 ? i + 1 : codeEnd;
      continue;
    }
    if (text[i] === "[") {
      depth++;
    } else if (text[i] === "]") {
      depth--;
      if (depth === 0) {
        if (text[i + 1] !== "(") return null;
        let parenDepth = 1;
        let j = i + 2;
        while (j < text.length && parenDepth > 0) {
          if (text[j] === "(") parenDepth++;
          else if (text[j] === ")") parenDepth--;
          if (parenDepth > 0) j++;
        }
        if (parenDepth !== 0) return null;
        return { labelEnd: i, hrefStart: i + 2, hrefEnd: j + 1 };
      }
    }
    i++;
  }
  return null;
}

function findClosingDelimiter(
  text: string,
  contentStart: number,
  delim: string,
  intrawordGuard: boolean,
): number {
  let j = contentStart;
  while (j <= text.length - delim.length) {
    if (text[j] === "`") {
      const codeEnd = findCodeEnd(text, j);
      j = codeEnd === -1 ? j + 1 : codeEnd;
      continue;
    }
    if (text[j] === "[" || text.startsWith("![", j)) {
      const bracketIdx = text[j] === "!" ? j + 1 : j;
      const link = findLinkEnd(text, bracketIdx);
      if (link) {
        j = link.hrefEnd;
        continue;
      }
    }
    if (text.startsWith(delim, j)) {
      if (delim === "*" && (text[j - 1] === "*" || text[j + 1] === "*")) {
        while (text[j] === "*") j++;
        continue;
      }
      if (j > contentStart && !/\s/.test(text[j - 1])) {
        const after = text[j + delim.length] ?? "";
        if (delim === "_" && (after === "_" || (intrawordGuard && /[a-zA-Z0-9]/.test(after)))) {
          j++;
          continue;
        }
        return j;
      }
    }
    j++;
  }
  return -1;
}

function renderInline(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  let plain = "";
  let key = 0;
  let i = 0;

  const flushPlain = () => {
    if (plain) {
      tokens.push(plain);
      plain = "";
    }
  };

  while (i < text.length) {
    if (text[i] === "`") {
      const ticks = text.startsWith("``", i) ? "``" : "`";
      const close = text.indexOf(ticks, i + ticks.length);
      if (close !== -1) {
        flushPlain();
        tokens.push(
          <code
            key={key++}
            className="rounded bg-primary/8 px-1 font-mono text-[0.9em] text-primary"
          >
            {text.slice(i + ticks.length, close)}
          </code>,
        );
        i = close + ticks.length;
        continue;
      }
    }

    if (text.startsWith("![", i)) {
      const link = findLinkEnd(text, i + 1);
      if (link) {
        flushPlain();
        const alt = text.slice(i + 2, link.labelEnd);
        const src = text.slice(link.hrefStart, link.hrefEnd - 1).trim();
        tokens.push(
          <img
            key={key++}
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="my-6 w-full rounded-2xl border border-border shadow-xl"
          />,
        );
        i = link.hrefEnd;
        continue;
      }
    }

    if (text[i] === "[") {
      const link = findLinkEnd(text, i);
      if (link) {
        flushPlain();
        const label = text.slice(i + 1, link.labelEnd);
        const href = localizeHref(text.slice(link.hrefStart, link.hrefEnd - 1).trim());
        tokens.push(
          <a
            key={key++}
            href={href}
            {...linkGoalProps(href)}
            className="text-primary no-underline hover:underline"
          >
            {renderInline(label)}
          </a>,
        );
        i = link.hrefEnd;
        continue;
      }
    }

    if (text.startsWith("***", i) && i + 3 < text.length && !/\s/.test(text[i + 3])) {
      const close = findClosingDelimiter(text, i + 3, "***", false);
      if (close !== -1) {
        flushPlain();
        tokens.push(
          <strong key={key++} className="font-semibold text-fg">
            <em>{renderInline(text.slice(i + 3, close))}</em>
          </strong>,
        );
        i = close + 3;
        continue;
      }
    }

    if (text.startsWith("**", i) && i + 2 < text.length && !/\s/.test(text[i + 2])) {
      const close = findClosingDelimiter(text, i + 2, "**", false);
      if (close !== -1) {
        flushPlain();
        tokens.push(
          <strong key={key++} className="font-semibold text-fg">
            {renderInline(text.slice(i + 2, close))}
          </strong>,
        );
        i = close + 2;
        continue;
      }
    }

    if (
      text[i] === "*" &&
      !text.startsWith("**", i) &&
      i + 1 < text.length &&
      !/\s/.test(text[i + 1])
    ) {
      const close = findClosingDelimiter(text, i + 1, "*", false);
      if (close !== -1) {
        flushPlain();
        tokens.push(<em key={key++}>{renderInline(text.slice(i + 1, close))}</em>);
        i = close + 1;
        continue;
      }
    }

    if (
      text[i] === "_" &&
      !text.startsWith("__", i) &&
      (i === 0 || !/[a-zA-Z0-9]/.test(text[i - 1])) &&
      i + 1 < text.length &&
      !/\s/.test(text[i + 1])
    ) {
      const close = findClosingDelimiter(text, i + 1, "_", true);
      if (close !== -1) {
        flushPlain();
        tokens.push(<em key={key++}>{renderInline(text.slice(i + 1, close))}</em>);
        i = close + 1;
        continue;
      }
    }

    plain += text[i];
    i++;
  }

  flushPlain();
  return tokens;
}

function isTableBlock(lines: string[]) {
  return lines.length >= 2 && lines.filter((l) => l.trim().startsWith("|")).length >= 2;
}

function Table({ lines }: { lines: string[] }) {
  const rows = lines
    .filter((l) => l.trim().includes("|"))
    .map((l) => {
      const cells = l
        .trim()
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());
      while (cells.length && cells[0] === "") cells.shift();
      while (cells.length && cells[cells.length - 1] === "") cells.pop();
      return cells;
    })
    .filter((r) => r.length > 0 && !r.every((c) => /^[-:]+$/.test(c)));
  if (rows.length === 0) return null;
  const [head, ...body] = rows;
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-fg/10">
      <table className="w-full text-left text-sm">
        <thead className="bg-fg/5 text-fg">
          <tr>
            {head.map((c, i) => (
              <th key={i} className="px-4 py-3 font-semibold">
                {renderInline(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri} className="border-t border-fg/10">
              {head.map((_, ci) => (
                <td key={ci} className="px-4 py-3 text-muted">
                  {renderInline(row[ci] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Paragraph({ text, k }: { text: string; k: string }) {
  const lines = text.split("\n");
  const nodes: ReactNode[] = [];
  let para: string[] = [];
  let ul: string[] = [];
  let ol: string[] = [];
  let idx = 0;

  const flushPara = () => {
    if (!para.length) return;
    nodes.push(
      <p key={`${k}-p-${idx++}`} className="mb-4 leading-relaxed text-muted">
        {renderInline(para.join(" "))}
      </p>,
    );
    para = [];
  };
  const flushUl = () => {
    if (!ul.length) return;
    nodes.push(
      <ul key={`${k}-ul-${idx++}`} className="my-4 list-disc space-y-2 pl-6 text-muted">
        {ul.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    ul = [];
  };
  const flushOl = () => {
    if (!ol.length) return;
    nodes.push(
      <ol key={`${k}-ol-${idx++}`} className="my-4 list-decimal space-y-2 pl-6 text-muted">
        {ol.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ol>,
    );
    ol = [];
  };

  for (const line of lines) {
    if (/^\s*[-*]\s+/.test(line)) {
      flushPara();
      flushOl();
      ul.push(line.replace(/^\s*[-*]\s+/, ""));
    } else if (/^\s*\d+\.\s+/.test(line)) {
      flushPara();
      flushUl();
      ol.push(line.replace(/^\s*\d+\.\s+/, ""));
    } else {
      flushUl();
      flushOl();
      para.push(line.trim());
    }
  }
  flushPara();
  flushUl();
  flushOl();
  return <>{nodes}</>;
}

function splitBlocks(markdown: string): string[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: string[] = [];
  let buf: string[] = [];
  let inFence = false;
  const flush = () => {
    const text = buf.join("\n").trim();
    if (text) blocks.push(text);
    buf = [];
  };
  for (const line of lines) {
    const fence = line.trim().startsWith("```");
    if (fence && !inFence) {
      flush();
      inFence = true;
      buf.push(line);
      continue;
    }
    if (fence && inFence) {
      buf.push(line);
      inFence = false;
      flush();
      continue;
    }
    if (!inFence && /^(\*{3,}|-{3,}|_{3,})$/.test(line.trim())) {
      flush();
      blocks.push("---");
      continue;
    }
    if (!inFence && line.trim() === "") {
      flush();
      continue;
    }
    buf.push(line);
  }
  flush();
  return blocks;
}

export function MarkdownBody({ markdown }: { markdown: string }) {
  const blocks = splitBlocks(markdown);
  const nodes: ReactNode[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const raw = blocks[i].trim();
    if (!raw) continue;
    const lines = raw.split("\n");

    if (raw === "---") {
      nodes.push(<hr key={i} className="my-8 border-border" />);
      continue;
    }

    if (isTableBlock(lines)) {
      nodes.push(<Table key={i} lines={lines} />);
      continue;
    }

    if (lines[0].trim().startsWith("```")) {
      const hasClosingFence = lines.length > 1 && lines[lines.length - 1].trim().startsWith("```");
      const code = (hasClosingFence ? lines.slice(1, -1) : lines.slice(1)).join("\n");
      nodes.push(
        <pre
          key={i}
          className="my-4 overflow-x-auto rounded-xl border border-border bg-card p-4 font-mono text-sm text-fg"
        >
          <code>{code}</code>
        </pre>,
      );
      continue;
    }

    const first = lines[0];
    if (first.startsWith("#### ")) {
      nodes.push(
        <h4 key={`${i}-h`} className="mt-8 mb-2 text-lg font-semibold text-fg">
          {renderInline(first.slice(5))}
        </h4>,
      );
      if (lines.length > 1) {
        nodes.push(<Paragraph key={`${i}-b`} k={`${i}-b`} text={lines.slice(1).join("\n")} />);
      }
      continue;
    }
    if (first.startsWith("### ")) {
      nodes.push(
        <h3 key={`${i}-h`} className="mt-10 mb-3 text-xl font-semibold text-fg">
          {renderInline(first.slice(4))}
        </h3>,
      );
      if (lines.length > 1) {
        nodes.push(<Paragraph key={`${i}-b`} k={`${i}-b`} text={lines.slice(1).join("\n")} />);
      }
      continue;
    }
    if (first.startsWith("## ")) {
      nodes.push(
        <h2 key={`${i}-h`} className="font-display mt-10 mb-4 text-2xl font-medium text-fg">
          {renderInline(first.slice(3))}
        </h2>,
      );
      if (lines.length > 1) {
        nodes.push(<Paragraph key={`${i}-b`} k={`${i}-b`} text={lines.slice(1).join("\n")} />);
      }
      continue;
    }
    if (first.startsWith("# ")) {
      nodes.push(
        <h1 key={`${i}-h`} className="mb-6 text-3xl font-bold text-fg">
          {renderInline(first.slice(2))}
        </h1>,
      );
      if (lines.length > 1) {
        nodes.push(<Paragraph key={`${i}-b`} k={`${i}-b`} text={lines.slice(1).join("\n")} />);
      }
      continue;
    }
    if (first.startsWith("> ") || first === ">") {
      const stripped = lines.map((l) => l.replace(/^>\s?/, ""));
      const quoteNodes: ReactNode[] = [];
      for (let li = 0; li < stripped.length; li++) {
        const line = stripped[li];
        const hasBreak = li < stripped.length - 1 && (line.endsWith("\\") || line.endsWith("  "));
        const clean = hasBreak ? line.replace(/(?:\\|  )$/, "") : line;
        quoteNodes.push(<Fragment key={`ql-${li}`}>{renderInline(clean)}</Fragment>);
        if (li < stripped.length - 1) {
          quoteNodes.push(hasBreak ? <br key={`br-${li}`} /> : " ");
        }
      }
      nodes.push(
        <blockquote
          key={i}
          className="my-4 border-l-2 border-primary/50 pl-4 text-muted italic"
        >
          {quoteNodes}
        </blockquote>,
      );
      continue;
    }

    nodes.push(<Paragraph key={i} k={String(i)} text={raw} />);
  }

  return <div className="max-w-none">{nodes}</div>;
}
