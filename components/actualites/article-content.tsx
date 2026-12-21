import { Fragment, type ReactNode } from "react";

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-[#0F172A]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={index}
          className="break-all rounded border border-[#DFE3E8] bg-[#F5F6F8] px-1.5 py-0.5 font-mono text-[12px] text-[#0F766E]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

/**
 * Rendu structuré sans HTML brut ni dangerouslySetInnerHTML pour prévenir toute injection XSS.
 */
export function ArticleContent({ contenu }: { contenu: string }) {
  const blocks = contenu
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4 text-sm leading-relaxed text-[#475569]">
      {blocks.map((block, index) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="pt-2 text-base font-semibold text-[#0F172A]"
            >
              {renderInlineFormatting(block.slice(3))}
            </h2>
          );
        }

        const lines = block.split("\n").map((line) => line.trim());
        const isBulletList = lines.every((line) => line.startsWith("- "));

        if (isBulletList) {
          return (
            <ul key={index} className="list-disc space-y-1.5 pl-5">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex}>{renderInlineFormatting(line.slice(2))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="whitespace-pre-line">
            {renderInlineFormatting(block)}
          </p>
        );
      })}
    </div>
  );
}
