import { useState, useCallback, useEffect } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import EditorToolbar from "@/components/EditorToolbar";
import MarkdownEditor from "@/components/MarkdownEditor";
import MarkdownPreview from "@/components/MarkdownPreview";
import CustomCSSPanel from "@/components/CustomCSSPanel";
import PDFExportDialog, { type ExportOptions } from "@/components/PDFExportDialog";
import html2pdf from "html2pdf.js";
import { useToast } from "@/hooks/use-toast";

const defaultMarkdown = `# Welcome to Markdown Editor

Start writing your markdown here. As you type, you'll see a **live preview** on the right side.

## Features

- 📝 **Live Preview** - See your markdown rendered in real-time
- 🤖 **AI Autosuggestion** - Get smart text suggestions (press Tab to accept)
- 📄 **PDF Export** - Download your document as a PDF
- 🎨 **Custom CSS** - Style your preview with custom CSS
- 🌓 **Dark Mode** - Toggle between light and dark themes

### Try it out!

Type some markdown and watch it transform. The editor supports:

1. Headings
2. Lists (ordered and unordered)
3. **Bold** and *italic* text
4. \`inline code\` and code blocks
5. Links and images
6. Blockquotes
7. And much more!

> Start typing to experience the autosuggestion feature. It will suggest completions based on your context.

Happy writing! ✨
`;

export default function Editor() {
  const [markdown, setMarkdown] = useState(() => {
    const saved = localStorage.getItem("markdown-content");
    return saved || defaultMarkdown;
  });
  const [customCSS, setCustomCSS] = useState(() => {
    return localStorage.getItem("custom-css") || "";
  });
  const [suggestion, setSuggestion] = useState("");
  const [isCSSPanelOpen, setIsCSSPanelOpen] = useState(false);
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem("markdown-content", markdown);
  }, [markdown]);

  useEffect(() => {
    localStorage.setItem("custom-css", customCSS);
  }, [customCSS]);

  const wordCount = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
  const characterCount = markdown.length;

  const handleRequestSuggestion = useCallback(async (context: string, cursorPosition: number) => {
    try {
      const response = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context, cursorPosition }),
      });

      if (response.ok) {
        const data = await response.json();
        setSuggestion(data.suggestion || "");
      }
    } catch (error) {
      console.log("Suggestion service unavailable");
    }
  }, []);

  const handleAcceptSuggestion = useCallback(() => {
    if (suggestion) {
      setMarkdown((prev) => prev + suggestion);
      setSuggestion("");
    }
  }, [suggestion]);

  const handleExportPDF = useCallback(async (options: ExportOptions) => {
    setIsExporting(true);
    
    try {
      const element = document.getElementById("markdown-preview");
      if (!element) {
        throw new Error("Preview element not found");
      }

      const opt = {
        margin: options.margins === "narrow" ? 0.5 : options.margins === "wide" ? 1.5 : 1,
        filename: "markdown-export.pdf",
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" as const },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      };

      await html2pdf().set(opt).from(element).save();
      
      toast({
        title: "PDF exported successfully",
        description: "Your document has been downloaded.",
      });
      
      setIsExportDialogOpen(false);
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting your PDF.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  }, [toast]);

  const handleReset = useCallback(() => {
    if (confirm("Are you sure you want to reset the document? This cannot be undone.")) {
      setMarkdown(defaultMarkdown);
      toast({
        title: "Document reset",
        description: "The editor has been reset to default content.",
      });
    }
  }, [toast]);

  const handleResetCSS = useCallback(() => {
    setCustomCSS("");
    toast({
      title: "CSS reset",
      description: "Custom CSS has been cleared.",
    });
  }, [toast]);

  return (
    <div className="flex flex-col h-screen">
      <EditorToolbar
        onExportPDF={() => setIsExportDialogOpen(true)}
        onToggleCSS={() => setIsCSSPanelOpen(true)}
        onReset={handleReset}
        wordCount={wordCount}
        characterCount={characterCount}
      />

      <PanelGroup direction="horizontal" className="flex-1">
        <Panel defaultSize={50} minSize={25}>
          <div className="h-full border-r bg-background">
            <MarkdownEditor
              value={markdown}
              onChange={setMarkdown}
              onRequestSuggestion={handleRequestSuggestion}
              suggestion={suggestion}
              onAcceptSuggestion={handleAcceptSuggestion}
              onDismissSuggestion={() => setSuggestion("")}
            />
          </div>
        </Panel>

        <PanelResizeHandle className="w-1 bg-border hover:bg-primary transition-colors cursor-col-resize" />

        <Panel defaultSize={50} minSize={25}>
          <MarkdownPreview markdown={markdown} customCSS={customCSS} />
        </Panel>
      </PanelGroup>

      <CustomCSSPanel
        isOpen={isCSSPanelOpen}
        onClose={() => setIsCSSPanelOpen(false)}
        css={customCSS}
        onChange={setCustomCSS}
        onReset={handleResetCSS}
      />

      <PDFExportDialog
        isOpen={isExportDialogOpen}
        onClose={() => setIsExportDialogOpen(false)}
        onExport={handleExportPDF}
        isExporting={isExporting}
      />
    </div>
  );
}
