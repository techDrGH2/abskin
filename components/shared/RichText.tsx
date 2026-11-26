import Link from "next/link";
import type { ReactNode } from "react";
import type { Block } from "@/lib/content";

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2];
      if (href.startsWith("/")) {
        return (
          <Link key={index} href={href} className="text-teal-dark underline underline-offset-4">
            {link[1]}
          </Link>
        );
      }
      return (
        <a key={index} href={href} className="underline underline-offset-4">
          {link[1]}
        </a>
      );
    }
    const strong = part.match(/^\*\*([^*]+)\*\*$/);
    if (strong) return <strong key={index}>{strong[1]}</strong>;
    return <span key={index}>{part}</span>;
  });
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-clinic">
      {blocks.map((block, index) => {
        if (block.type === "h3") {
          return <h3 key={index}>{block.text}</h3>;
        }
        if (block.type === "ul") {
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}
