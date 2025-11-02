import MarkdownPreview from '../MarkdownPreview';

const sampleMarkdown = `# Sample Document

## Introduction

This is a **sample markdown** document with various elements.

### Features

- Lists work great
- *Italic text* is supported
- \`Inline code\` looks nice

### Code Block

\`\`\`javascript
function hello() {
  console.log("Hello, World!");
}
\`\`\`

> This is a blockquote with important information.

[Links work too](https://example.com)
`;

export default function MarkdownPreviewExample() {
  return (
    <div className="h-96 border rounded-md overflow-hidden">
      <MarkdownPreview markdown={sampleMarkdown} customCSS="" />
    </div>
  );
}
