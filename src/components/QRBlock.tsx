import { QRCodeStyling } from "@liquid-js/qr-code-styling";
import React, { useEffect, useRef, useState } from "react";
import { useSlateStatic } from "slate-react";
import { QRBlockElement } from "../types/slate";
import { updateQRBlock } from "../utils/slate-helpers";

interface QRBlockProps {
  element: QRBlockElement;
  attributes: any;
  children: React.ReactNode;
}

export const QRBlock: React.FC<QRBlockProps> = ({
  element,
  attributes,
  children,
}) => {
  const editor = useSlateStatic();
  const [isResizing, setIsResizing] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);
  const resizeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!qrRef.current) return;

    const qrCode = new QRCodeStyling({
      width: element.sizePx,
      height: element.sizePx,
      // type: "svg",
      data: element.src,
      dotsOptions: {
        color: "#000000",
        type: "rounded",
      },
      backgroundOptions: {
        color: "#ffffff",
      },
      cornersSquareOptions: {
        type: "extra-rounded",
      },
      cornersDotOptions: {
        type: "dot",
      },
    });

    // Clear previous QR code
    qrRef.current.innerHTML = "";
    qrCode.append(qrRef.current);
  }, [element.src, element.sizePx]);

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);

    const startX = e.clientX;
    const startWidth = element.sizePx;

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - startX;
      const newWidth = Math.max(100, Math.min(800, startWidth + deltaX));

      updateQRBlock(editor, { sizePx: newWidth });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const alignmentClasses = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  };

  return (
    <div
      {...attributes}
      className={`flex ${alignmentClasses[element.align]} my-4 relative group`}
      contentEditable={false}
    >
      <figure
        className="relative max-w-full bg-white border-2 border-dashed border-transparent group-hover:border-blue-300 transition-colors"
        style={{ width: element.sizePx }}
      >
        <div ref={qrRef} className="w-full h-auto" />

        {/* Resize handle */}
        <div
          ref={resizeRef}
          className={`absolute bottom-1 right-1 w-4 h-4 bg-blue-500 opacity-0 group-hover:opacity-100 cursor-se-resize transition-opacity ${
            isResizing ? "opacity-100" : ""
          }`}
          onMouseDown={handleResizeStart}
        >
          <div className="w-full h-full relative">
            <div className="absolute bottom-1 right-1 w-2 h-0.5 bg-white" />
            <div className="absolute bottom-0.5 right-1 w-2 h-0.5 bg-white" />
          </div>
        </div>

        {/* QR Block Label */}
        <div className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          QR Code
        </div>
      </figure>

      {children}
    </div>
  );
};
