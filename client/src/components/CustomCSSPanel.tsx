import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CustomCSSPanelProps {
  isOpen: boolean;
  onClose: () => void;
  css: string;
  onChange: (css: string) => void;
  onReset: () => void;
}

const defaultCSS = `/* Custom styles for markdown preview */
/* Change heading colors, fonts, spacing, and more! */

#markdown-preview h1 {
  color: #2563eb;
  /* Try: #dc2626 for red, #059669 for green */
}

#markdown-preview h2 {
  color: #7c3aed;
  /* border-bottom: 2px solid #e5e7eb; */
}

#markdown-preview h3 {
  color: #0891b2;
}

#markdown-preview p {
  line-height: 1.8;
  /* font-size: 1.1rem; */
}

#markdown-preview code {
  /* background-color: #fef3c7; */
  /* color: #92400e; */
}

#markdown-preview blockquote {
  /* border-left-color: #f59e0b; */
  /* font-style: italic; */
}`;

export default function CustomCSSPanel({
  isOpen,
  onClose,
  css,
  onChange,
  onReset,
}: CustomCSSPanelProps) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
        onClick={onClose}
        data-testid="div-css-panel-backdrop"
      />
      
      <div className="fixed right-0 top-0 h-full w-96 bg-card border-l shadow-xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between h-14 px-4 border-b">
          <h2 className="font-semibold">Custom CSS</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-css-panel"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <textarea
            value={css || defaultCSS}
            onChange={(e) => onChange(e.target.value)}
            className="w-full h-full min-h-96 resize-none bg-muted rounded-md p-4 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Enter custom CSS here..."
            data-testid="textarea-custom-css"
            spellCheck="false"
          />
        </div>

        <div className="flex items-center justify-between gap-2 p-4 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            data-testid="button-reset-css"
          >
            Reset to Default
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={onClose}
            data-testid="button-apply-css"
          >
            Apply
          </Button>
        </div>
      </div>
    </>
  );
}
