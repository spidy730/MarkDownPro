import { useState } from 'react';
import MarkdownEditor from '../MarkdownEditor';

export default function MarkdownEditorExample() {
  const [value, setValue] = useState('# Hello World\n\nStart typing to see autosuggestion...');
  const [suggestion, setSuggestion] = useState('');

  return (
    <div className="h-96 border rounded-md overflow-hidden">
      <MarkdownEditor
        value={value}
        onChange={setValue}
        onRequestSuggestion={(context, position) => {
          console.log('Request suggestion', { context, position });
          setTimeout(() => setSuggestion('\n\nThis is a sample suggestion.'), 300);
        }}
        suggestion={suggestion}
        onAcceptSuggestion={() => {
          setValue(prev => prev + suggestion);
          setSuggestion('');
        }}
        onDismissSuggestion={() => setSuggestion('')}
      />
    </div>
  );
}
