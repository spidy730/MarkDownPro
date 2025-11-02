import { useEffect, useRef, useState, KeyboardEvent } from "react";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  onRequestSuggestion: (context: string, cursorPosition: number) => void;
  suggestion: string;
  onAcceptSuggestion: () => void;
  onDismissSuggestion: () => void;
}

export default function MarkdownEditor({
  value,
  onChange,
  onRequestSuggestion,
  suggestion,
  onAcceptSuggestion,
  onDismissSuggestion,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [cursorPosition, setCursorPosition] = useState(0);
  const suggestionTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.selectionStart = cursorPosition;
      textareaRef.current.selectionEnd = cursorPosition;
    }
  }, [cursorPosition]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const newCursorPosition = e.target.selectionStart;
    
    onChange(newValue);
    setCursorPosition(newCursorPosition);
    
    if (suggestion) {
      onDismissSuggestion();
    }

    if (suggestionTimeoutRef.current) {
      clearTimeout(suggestionTimeoutRef.current);
    }

    suggestionTimeoutRef.current = setTimeout(() => {
      if (newValue.trim().length > 10) {
        onRequestSuggestion(newValue, newCursorPosition);
      }
    }, 500);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab" && suggestion) {
      e.preventDefault();
      onAcceptSuggestion();
      if (textareaRef.current) {
        const newPosition = cursorPosition + suggestion.length;
        setCursorPosition(newPosition);
      }
    } else if (e.key === "Escape" && suggestion) {
      e.preventDefault();
      onDismissSuggestion();
    }
  };

  const textBeforeCursor = value.substring(0, cursorPosition);
  const textAfterCursor = value.substring(cursorPosition);

  return (
    <div className="relative h-full w-full">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="absolute inset-0 w-full h-full resize-none bg-transparent text-foreground font-mono text-sm leading-relaxed p-6 focus:outline-none focus:ring-0 caret-primary"
        placeholder="Start writing your markdown here..."
        data-testid="textarea-markdown-editor"
        spellCheck="false"
      />
      
      {suggestion && (
        <div className="absolute inset-0 w-full h-full pointer-events-none p-6 font-mono text-sm leading-relaxed">
          <span className="invisible whitespace-pre-wrap">{textBeforeCursor}</span>
          <span className="text-muted-foreground/40 italic">{suggestion}</span>
          <span className="invisible whitespace-pre-wrap">{textAfterCursor}</span>
        </div>
      )}

      {suggestion && (
        <div className="absolute bottom-4 right-4 bg-card border rounded-md px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
          Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-foreground font-mono">Tab</kbd> to accept
        </div>
      )}
    </div>
  );
}
