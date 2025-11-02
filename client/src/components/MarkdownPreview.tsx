import { useEffect, useRef } from "react";
import { marked } from "marked";

interface MarkdownPreviewProps {
  markdown: string;
  customCSS: string;
}

export default function MarkdownPreview({ markdown, customCSS }: MarkdownPreviewProps) {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (previewRef.current) {
      const html = marked(markdown, {
        breaks: true,
        gfm: true,
      });
      previewRef.current.innerHTML = html as string;
    }
  }, [markdown]);

  return (
    <div className="h-full w-full overflow-auto bg-background">
      <style>
        {customCSS}
      </style>
      <div
        ref={previewRef}
        id="markdown-preview"
        className="max-w-3xl mx-auto p-8 prose prose-slate dark:prose-invert prose-headings:font-semibold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:leading-relaxed prose-pre:bg-muted prose-pre:text-foreground prose-code:text-primary prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-img:rounded-lg prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-primary prose-blockquote:border-l-4 prose-blockquote:pl-4 prose-blockquote:italic prose-strong:font-semibold prose-table:border-collapse prose-th:border prose-th:border-border prose-th:bg-muted prose-th:p-2 prose-td:border prose-td:border-border prose-td:p-2"
        data-testid="div-markdown-preview"
      />
    </div>
  );
}
