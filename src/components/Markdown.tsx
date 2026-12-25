import type { ReactNode } from "react";

// --- Lightweight markdown renderer (headings, bold/italic, inline code,
// fenced code blocks, bullet lists and horizontal rules). Styled by .prose. ---

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  // Inline code first so formatting markers inside code are left untouched.
  return text.split(/(`[^`]+`)/g).flatMap<ReactNode>((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (/^`[^`]+`$/.test(part)) {
      return [
        <code key={key}>
          {part.slice(1, -1)}
        </code>,
      ];
    }
    return renderBold(part, key);
  });
}

function renderBold(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).flatMap<ReactNode>((part, i) => {
    const key = `${keyPrefix}-b${i}`;
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      return [
        <strong key={key}>
          {renderItalic(part.slice(2, -2), key)}
        </strong>,
      ];
    }
    return renderItalic(part, key);
  });
}

function renderItalic(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(_[^_]+_|\*[^*]+\*)/g).flatMap<ReactNode>((part, i) => {
    const key = `${keyPrefix}-i${i}`;
    if (/^_[^_]+_$/.test(part) || /^\*[^*]+\*$/.test(part)) {
      return [
        <em key={key}>
          {part.slice(1, -1)}
        </em>,
      ];
    }
    return part ? [<span key={key}>{part}</span>] : [];
  });
}

export function Markdown({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  const isBlockStart = (l: string) =>
    /^\s*```/.test(l) || /^\s*---+\s*$/.test(l) || /^#{1,6}\s/.test(l) || /^\s*[-•]\s+/.test(l) || /^\s*>/.test(l);

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (/^\s*```/.test(line)) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) {
        code.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push(
        <pre
          key={key++}
        >
          <code>{code.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    // Horizontal rule
    if (/^\s*---+\s*$/.test(line)) {
      blocks.push(<hr key={key++} />);
      i++;
      continue;
    }

    // Blank line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Heading
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      blocks.push(
        <h2
          key={key++}
        >
          {renderInline(heading[2], `h${key}`)}
        </h2>,
      );
      i++;
      continue;
    }

    // Blockquote
    if (/^\s*>/.test(line)) {
      const quote: string[] = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote key={key++}>
          {renderInline(quote.join(" "), `q${key}`)}
        </blockquote>,
      );
      continue;
    }

    // Bullet list
    if (/^\s*[-•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-•]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-•]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++}>
          {items.map((item, idx) => (
            <li
              key={idx}
            >
              {renderInline(item, `li${key}-${idx}`)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Paragraph (join soft-wrapped lines until a blank line or block start)
    const para = [line];
    i++;
    while (i < lines.length && lines[i].trim() !== "" && !isBlockStart(lines[i])) {
      para.push(lines[i]);
      i++;
    }
    blocks.push(
      <p key={key++}>
        {renderInline(para.join(" "), `p${key}`)}
      </p>,
    );
  }

  return <>{blocks}</>;
}
