import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useAppStore } from "@/store/useAppStore";
import { PPTContainer } from "./PPTContainer";
import { ControlBar } from "./ControlBar";
import { ChevronLeft, ChevronRight, Grid, X, Download, Loader2 } from "lucide-react";
import { ImageFullScreenModal } from './ImageFullScreenModal';

export type FullScreenPortalProps = {
  slides: Array<unknown>;
  currentSlideIndex: number;
  onSlideIndexChange: (index: number) => void;
  onSnapshot?: (slideId: string, dataUrl: string) => void;
  onExportPDF?: () => Promise<void> | void;
  isExporting?: boolean;
  exportProgress?: { current: number; total: number } | null;
  goPrev?: () => void;
  goNext?: () => void;
  canGoPrev?: boolean;
  canGoNext?: boolean;
  onOpenSlideGrid?: () => void;
  onExitFullScreen?: () => void;
};

export function FullScreenPortal({
  slides,
  currentSlideIndex,
  onSlideIndexChange,
  onSnapshot,
  onExportPDF,
  isExporting,
  exportProgress,
  goPrev,
  goNext,
  canGoPrev,
  canGoNext,
  onOpenSlideGrid,
  onExitFullScreen,
}: FullScreenPortalProps) {
  const isFullScreen = useAppStore((s) => s.isFullScreen);
  const [showDiagramModal, setShowDiagramModal] = React.useState(false);

  // Handle ESC key for exiting fullscreen and closing modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showDiagramModal) {
          setShowDiagramModal(false);
        } else if (isFullScreen) {
          e.preventDefault();
          onExitFullScreen?.();
        }
      }
      if (e.key.toLowerCase() === "f" && isFullScreen) {
        const slide = slides[currentSlideIndex];
        if (slide?.component?.isDiagramSlide && slide?.component?.diagramImage) {
          setShowDiagramModal((prev) => !prev);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullScreen, onExitFullScreen, slides, currentSlideIndex, showDiagramModal]);

  if (!isFullScreen) return null;

  const slide = slides[currentSlideIndex];
  const diagramImage = slide?.component?.diagramImage;
  const isDiagramSlide = slide?.component?.isDiagramSlide;

  // Control bar items
  const controlItems = [
    {
      icon: <ChevronLeft className="w-3 h-3" />,
      onClick: goPrev,
      disabled: !canGoPrev,
      title: "Previous Slide",
    },
    {
      icon: <ChevronRight className="w-3 h-3" />,
      onClick: goNext,
      disabled: !canGoNext,
      title: "Next Slide",
    },
    {
      icon: <Grid className="w-3 h-3" />,
      onClick: onOpenSlideGrid,
      title: "Slide Grid",
    },
    ...(onExportPDF
      ? [
          {
            icon: isExporting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />,
            onClick: onExportPDF,
            disabled: isExporting,
            title: isExporting
              ? exportProgress
                ? `Exporting ${exportProgress.current}/${exportProgress.total}`
                : "Exporting..."
              : "Export PDF",
          },
        ]
      : []),
    {
      icon: <X className="w-3 h-3" />,
      onClick: onExitFullScreen,
      title: "Exit Fullscreen",
    },
  ];

  return createPortal(
    <>
      <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Only the slide content */}
          <div className="w-auto h-auto">
            <PPTContainer
              slides={slides as any}
              externalCurrentSlideIndex={currentSlideIndex}
              onExternalSlideChange={onSlideIndexChange}
              onSnapshot={onSnapshot}
              onExportPDF={onExportPDF}
              isExporting={isExporting}
              exportProgress={exportProgress}
              enableAnimations={true}
              className="w-auto h-auto"
            />
          </div>

          {/* Controls at the bottom left */}
          <ControlBar items={controlItems} position="bottom-left" theme="dark" className="fixed bottom-4 left-4 max-w-fit">
            <span className="text-xs text-white mr-1">
              {currentSlideIndex + 1}/{slides.length}
            </span>
          </ControlBar>
        </div>
      </div>
      {/* Diagram Fullscreen Modal */}
      {isDiagramSlide && diagramImage && (
        <ImageFullScreenModal
          src={diagramImage}
          alt="Diagramme"
          open={showDiagramModal}
          onClose={() => setShowDiagramModal(false)}
        />
      )}
    </>,
    document.body
  );
}


