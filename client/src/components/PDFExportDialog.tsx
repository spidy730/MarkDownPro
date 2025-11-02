import { useState } from "react";
import { X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface PDFExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (options: ExportOptions) => void;
  isExporting: boolean;
}

export interface ExportOptions {
  includeTableOfContents: boolean;
  includePageNumbers: boolean;
  margins: "normal" | "narrow" | "wide";
}

export default function PDFExportDialog({
  isOpen,
  onClose,
  onExport,
  isExporting,
}: PDFExportDialogProps) {
  const [options, setOptions] = useState<ExportOptions>({
    includeTableOfContents: false,
    includePageNumbers: true,
    margins: "normal",
  });

  if (!isOpen) return null;

  const handleExport = () => {
    onExport(options);
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
        onClick={onClose}
        data-testid="div-export-dialog-backdrop"
      />
      
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 bg-card border rounded-lg shadow-xl z-50 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold">Export to PDF</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-export-dialog"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="toc"
                checked={options.includeTableOfContents}
                onCheckedChange={(checked) =>
                  setOptions({ ...options, includeTableOfContents: checked as boolean })
                }
                data-testid="checkbox-include-toc"
              />
              <Label htmlFor="toc" className="cursor-pointer">
                Include table of contents
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="pageNumbers"
                checked={options.includePageNumbers}
                onCheckedChange={(checked) =>
                  setOptions({ ...options, includePageNumbers: checked as boolean })
                }
                data-testid="checkbox-include-page-numbers"
              />
              <Label htmlFor="pageNumbers" className="cursor-pointer">
                Include page numbers
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Margins</Label>
            <div className="flex gap-2">
              {(["narrow", "normal", "wide"] as const).map((margin) => (
                <Button
                  key={margin}
                  variant={options.margins === margin ? "default" : "outline"}
                  size="sm"
                  onClick={() => setOptions({ ...options, margins: margin })}
                  data-testid={`button-margin-${margin}`}
                  className="flex-1 capitalize"
                >
                  {margin}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 p-6 border-t">
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={isExporting}
            data-testid="button-cancel-export"
          >
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={isExporting}
            data-testid="button-confirm-export"
          >
            {isExporting ? (
              <>Exporting...</>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </>
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
