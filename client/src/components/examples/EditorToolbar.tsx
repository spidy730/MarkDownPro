import EditorToolbar from '../EditorToolbar';

export default function EditorToolbarExample() {
  return (
    <EditorToolbar
      onExportPDF={() => console.log('Export PDF')}
      onToggleCSS={() => console.log('Toggle CSS')}
      onReset={() => console.log('Reset')}
      wordCount={342}
      characterCount={1823}
    />
  );
}
