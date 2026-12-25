import type React from 'react';

// DEC-142 (report F-64/F-96): dropzones said "Drop here" but had no
// drop handler, so dropping a file did nothing (or navigated away).
// Spread these props on the dropzone label; dropped files go through
// the exact same handler as the file picker.
export function dropFileProps(
  handler: (e: React.ChangeEvent<HTMLInputElement>) => void,
): {
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
} {
  return {
    onDragOver: (e) => e.preventDefault(),
    onDrop: (e) => {
      e.preventDefault();
      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        handler({ target: { files } } as React.ChangeEvent<HTMLInputElement>);
      }
    },
  };
}
