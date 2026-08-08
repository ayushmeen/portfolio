import { cn } from "@/lib/utils";

interface SplitWordsProps {
  text: string;
  className?: string;
}

/**
 * Splits text into masked word spans that ScrollReveals animates.
 * Screen readers get the plain string; the animated copy is aria-hidden.
 */
export default function SplitWords({ text, className }: SplitWordsProps) {
  const words = text.split(" ");
  return (
    <span data-split className={cn("inline-block", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            <span className="split-mask">
              <span className="split-word">{word}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
