import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Bold,
  Image,
  Maximize,
  Minimize,
  Type,
} from "lucide-react";
import React from "react";
import { useSlate } from "slate-react";
import {
  findQRBlock,
  isBlockActive,
  isMarkActive,
  moveQRBlock,
  setFontSize,
  toggleBlock,
  toggleMark,
  updateQRBlock,
} from "../utils/slate-helpers";

interface ToolbarProps {
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  onDeleteAttempt: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  isFullscreen,
  toggleFullscreen,
}) => {
  const editor = useSlate();
  const qrBlock = findQRBlock(editor);

  const handleBoldToggle = () => toggleMark(editor, "bold");
  const handleHeadingToggle = () => toggleBlock(editor, "heading-two");

  const handleSizeChange = (size: "xs" | "sm" | "md" | "lg" | "xl") => {
    setFontSize(editor, size);
  };

  const handleAlignChange = (align: "left" | "center" | "right") => {
    updateQRBlock(editor, { align });
  };

  const handleSizeSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sizePx = parseInt(e.target.value);
    updateQRBlock(editor, { sizePx });
  };

  const isBoldActive = isMarkActive(editor, "bold");
  const isHeadingActive = isBlockActive(editor, "heading-two");
  const currentQRBlock = qrBlock?.[0];

  return (
    <div className="flex flex-wrap items-center gap-2 p-3 bg-gray-50 border-b border-gray-200">
      {/* Text Formatting */}
      <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
        <button
          onClick={handleBoldToggle}
          className={`p-2 rounded hover:bg-gray-200 transition-colors ${
            isBoldActive ? "bg-blue-100 text-blue-700" : ""
          }`}
          aria-label="Bold"
        >
          <Bold className="w-4 h-4" />
        </button>

        <select
          onChange={(e) => handleSizeChange(e.target.value as any)}
          className="px-2 py-1 border border-gray-300 rounded text-sm bg-white"
          aria-label="Font Size"
        >
          <option value="xs">XS</option>
          <option value="sm">SM</option>
          <option value="md" selected>
            MD
          </option>
          <option value="lg">LG</option>
          <option value="xl">XL</option>
        </select>
      </div>

      {/* Block Type */}
      <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
        <button
          onClick={handleHeadingToggle}
          className={`p-2 rounded hover:bg-gray-200 transition-colors ${
            isHeadingActive ? "bg-blue-100 text-blue-700" : ""
          }`}
          aria-label="Toggle Heading"
        >
          <Type className="w-4 h-4" />
        </button>
      </div>

      {/* QR Block Controls */}
      {currentQRBlock && (
        <div className="flex items-center gap-2 border-r border-gray-300 pr-2">
          <Image className="w-4 h-4 text-gray-600" />

          {/* Alignment */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleAlignChange("left")}
              className={`p-1 rounded hover:bg-gray-200 transition-colors ${
                currentQRBlock.align === "left"
                  ? "bg-blue-100 text-blue-700"
                  : ""
              }`}
              aria-label="Align Left"
            >
              <AlignLeft className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleAlignChange("center")}
              className={`p-1 rounded hover:bg-gray-200 transition-colors ${
                currentQRBlock.align === "center"
                  ? "bg-blue-100 text-blue-700"
                  : ""
              }`}
              aria-label="Align Center"
            >
              <AlignCenter className="w-3 h-3" />
            </button>
            <button
              onClick={() => handleAlignChange("right")}
              className={`p-1 rounded hover:bg-gray-200 transition-colors ${
                currentQRBlock.align === "right"
                  ? "bg-blue-100 text-blue-700"
                  : ""
              }`}
              aria-label="Align Right"
            >
              <AlignRight className="w-3 h-3" />
            </button>
          </div>

          {/* Size Slider */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600">Size:</span>
            <input
              type="range"
              min="100"
              max="600"
              value={currentQRBlock.sizePx}
              onChange={handleSizeSliderChange}
              className="w-20"
              aria-label="QR Code Size"
            />
            <span className="text-xs text-gray-600 w-8">
              {currentQRBlock.sizePx}
            </span>
          </div>

          {/* Move Up/Down */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => moveQRBlock(editor, "up")}
              className="p-1 rounded hover:bg-gray-200 transition-colors"
              aria-label="Move Up"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => moveQRBlock(editor, "down")}
              className="p-1 rounded hover:bg-gray-200 transition-colors"
              aria-label="Move Down"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen Toggle */}
      <button
        onClick={toggleFullscreen}
        className="p-2 rounded hover:bg-gray-200 transition-colors ml-auto"
        aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
      >
        {isFullscreen ? (
          <Minimize className="w-4 h-4" />
        ) : (
          <Maximize className="w-4 h-4" />
        )}
      </button>
    </div>
  );
};
