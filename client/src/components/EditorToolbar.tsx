import { FileDown, Palette, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";

interface EditorToolbarProps {
  onExportPDF: () => void;
  onToggleCSS: () => void;
  onReset: () => void;
  wordCount: number;
  characterCount: number;
}

export default function EditorToolbar({
  onExportPDF,
  onToggleCSS,
  onReset,
  wordCount,
  characterCount,
}: EditorToolbarProps) {
  return (
    <header className="flex items-center justify-between h-14 px-4 border-b bg-background">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold">Markdown Editor</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span data-testid="text-word-count">{wordCount} words</span>
          <span>·</span>
          <span data-testid="text-character-count">{characterCount} characters</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          data-testid="button-reset"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCSS}
          data-testid="button-custom-css"
        >
          <Palette className="h-4 w-4 mr-2" />
          Custom CSS
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={onExportPDF}
          data-testid="button-export-pdf"
        >
          <FileDown className="h-4 w-4 mr-2" />
          Export PDF
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
