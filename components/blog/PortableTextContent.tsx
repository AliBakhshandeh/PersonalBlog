"use client";

import { PortableText } from "@portabletext/react";
import type { PostBlock } from "@/lib/blog/types";

type PortableTextContentProps = {
  blocks?: PostBlock[];
};

export function PortableTextContent({ blocks = [] }: PortableTextContentProps) {
  if (!blocks.length) {
    return <p>محتوای این نوشته به‌زودی تکمیل می‌شود.</p>;
  }

  return (
    <div className="article-content" dir="rtl">
      <PortableText
        value={blocks}
        components={{
          block: {
            h2: ({ children }) => <h2>{children}</h2>,
            h3: ({ children }) => <h3>{children}</h3>,
            blockquote: ({ children }) => <blockquote>{children}</blockquote>,
            normal: ({ children }) => <p>{children}</p>,
          },
          list: {
            bullet: ({ children }) => <ul>{children}</ul>,
            number: ({ children }) => <ol>{children}</ol>,
          },
          listItem: {
            bullet: ({ children }) => <li>{children}</li>,
            number: ({ children }) => <li>{children}</li>,
          },
          types: {
            code: ({ value }) => (
              <pre className="article-code-block">
                <code>{value?.code}</code>
              </pre>
            ),
          },
          marks: {
            strong: ({ children }) => <strong>{children}</strong>,
            em: ({ children }) => <em>{children}</em>,
            underline: ({ children }) => <u>{children}</u>,
            strikeThrough: ({ children }) => <s>{children}</s>,
            link: ({ value, children }) => (
              <a href={value?.href ?? "#"} target="_blank" rel="noreferrer">
                {children}
              </a>
            ),
          },
        }}
      />
    </div>
  );
}
