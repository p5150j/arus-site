'use client';

import { useEffect } from 'react';

/**
 * Wires up the Copy squares that formatContent() puts on every code block.
 * The buttons are plain HTML inside dangerouslySetInnerHTML, so one delegated
 * listener handles them all. Renders nothing itself.
 */
export default function CopyButtons() {
  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      const btn = (e.target as Element).closest<HTMLButtonElement>('button[data-copy]');
      const code = btn?.parentElement?.querySelector('code');
      if (!btn || !code) return;
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.textContent = 'Copied';
      } catch {
        // No clipboard access: select the text so ⌘C still works.
        getSelection()?.selectAllChildren(code);
        btn.textContent = '⌘C';
      }
      setTimeout(() => (btn.textContent = 'Copy'), 1600);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
