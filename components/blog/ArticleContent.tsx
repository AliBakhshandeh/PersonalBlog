import type { PostBlock } from "@/lib/sanity/types";

type ArticleContentProps = {
  blocks?: PostBlock[];
};

function renderChildren(block: Extract<PostBlock, { _type: "block" }>) {
  return block.children?.map((child) => child.text).join("") ?? "";
}

export function ArticleContent({ blocks = [] }: ArticleContentProps) {
  if (!blocks.length) {
    return <p>محتوای این نوشته به‌زودی تکمیل می‌شود.</p>;
  }

  return (
    <div className="article-content" dir="rtl">
      {blocks.map((block, index) => {
        const key = block._key ?? `${block._type}-${index}`;

        if (block._type === "code") {
          return (
            <pre key={key} dir="ltr">
              <code>{block.code}</code>
            </pre>
          );
        }

        const text = renderChildren(block);
        if (block.style === "h2") return <h2 key={key}>{text}</h2>;
        if (block.style === "h3") return <h3 key={key}>{text}</h3>;
        if (block.style === "blockquote") return <blockquote key={key}>{text}</blockquote>;
        if (block.listItem) return <li key={key}>{text}</li>;
        return <p key={key}>{text}</p>;
      })}
    </div>
  );
}

