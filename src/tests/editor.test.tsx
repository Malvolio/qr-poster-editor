import { createEditor } from "slate";
import { withHistory } from "slate-history";
import { withReact } from "slate-react";
import { beforeEach, describe, expect, it } from "vitest";
import { withGuards, withLayout } from "../plugins/slate-plugins";
import { CustomEditor } from "../types/slate";
import { createDefaultQRBlock, findQRBlock } from "../utils/slate-helpers";

describe("QRBlock Editor Functionality", () => {
  let editor: CustomEditor;

  beforeEach(() => {
    editor = withGuards(withLayout(withHistory(withReact(createEditor()))));
  });

  it("should prevent QR block deletion", () => {
    // Set up editor with QR block
    const qrBlock = createDefaultQRBlock();
    const paragraph = {
      type: "paragraph" as const,
      children: [{ text: "Test content" }],
    };

    editor.children = [qrBlock, paragraph];

    // Try to select and delete the QR block
    editor.selection = {
      anchor: { path: [0, 0], offset: 0 },
      focus: { path: [0, 0], offset: 0 },
    };

    const initialChildren = [...editor.children];

    // Attempt deletion - should not remove the QR block
    editor.removeNodes({ at: [0] });

    // QR block should still exist
    const qrMatch = findQRBlock(editor);
    expect(qrMatch).toBeTruthy();
    expect(editor.children.length).toBe(initialChildren.length);
  });

  it("should restore QR block if missing through normalization", () => {
    // Set up editor without QR block
    const paragraph1 = {
      type: "paragraph" as const,
      children: [{ text: "First paragraph" }],
    };
    const paragraph2 = {
      type: "paragraph" as const,
      children: [{ text: "Second paragraph" }],
    };

    editor.children = [paragraph1, paragraph2];

    // Trigger normalization
    editor.normalizeNode([editor, []]);

    // QR block should now exist
    const qrMatch = findQRBlock(editor);
    expect(qrMatch).toBeTruthy();

    // Should be at the beginning
    const [qrBlock, qrPath] = qrMatch!;
    expect(qrPath).toEqual([0]);
    expect(qrBlock.type).toBe("qrBlock");
    expect(qrBlock.src).toBe("https://google.com");
    expect(qrBlock.sizePx).toBe(320);
    expect(qrBlock.align).toBe("center");
  });
});
