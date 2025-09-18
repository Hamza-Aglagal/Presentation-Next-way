import React, { useEffect } from "react";

interface ImageFullScreenModalProps {
  src: string;
  alt?: string;
  open: boolean;
  onClose: () => void;
}

export const ImageFullScreenModal: React.FC<ImageFullScreenModalProps> = ({ src, alt, open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center cursor-zoom-out animate-fade-in"
      onClick={onClose}
      style={{ animation: 'fadeIn 0.2s' }}
    >
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-full rounded-lg shadow-2xl border-4 border-white"
        onClick={e => e.stopPropagation()}
        style={{ boxShadow: '0 0 40px 8px rgba(0,0,0,0.5)' }}
      />
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};
