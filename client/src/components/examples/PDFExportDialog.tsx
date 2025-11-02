import { useState } from 'react';
import PDFExportDialog from '../PDFExportDialog';
import { Button } from '@/components/ui/button';

export default function PDFExportDialogExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative h-96 flex items-center justify-center">
      <Button onClick={() => setIsOpen(true)}>Open Export Dialog</Button>
      <PDFExportDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onExport={(options) => {
          console.log('Export with options:', options);
          setIsOpen(false);
        }}
        isExporting={false}
      />
    </div>
  );
}
