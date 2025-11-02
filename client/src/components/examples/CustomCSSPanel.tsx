import { useState } from 'react';
import CustomCSSPanel from '../CustomCSSPanel';
import { Button } from '@/components/ui/button';

export default function CustomCSSPanelExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [css, setCSS] = useState('');

  return (
    <div className="relative h-96">
      <Button onClick={() => setIsOpen(true)}>Open CSS Panel</Button>
      <CustomCSSPanel
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        css={css}
        onChange={setCSS}
        onReset={() => setCSS('')}
      />
    </div>
  );
}
