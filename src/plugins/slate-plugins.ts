import { Editor, Element, Transforms } from "slate";
import { CustomEditor } from "../types/slate";
import {
  createDefaultQRBlock,
  findQRBlock,
  isQRBlockSelected,
} from "../utils/slate-helpers";

export const withGuards = (editor: CustomEditor): CustomEditor => {
  const { deleteBackward, deleteForward, removeNodes, normalizeNode } = editor;

  editor.deleteBackward = (unit) => {
    if (isQRBlockSelected(editor)) {
      // Show toast notification - we'll implement this in the component
      return;
    }
    deleteBackward(unit);
  };

  editor.deleteForward = (unit) => {
    if (isQRBlockSelected(editor)) {
      // Show toast notification - we'll implement this in the component
      return;
    }
    deleteForward(unit);
  };

  editor.removeNodes = (options) => {
    // Check if we're trying to remove the QR block
    const { at = editor.selection, match } = options || {};
    if (at) {
      const nodesToRemove = Array.from(
        Editor.nodes(editor, {
          at,
          match: match || (() => true),
        })
      );

      const wouldRemoveQRBlock = nodesToRemove.some(
        ([node]) => Element.isElement(node) && node.type === "qrBlock"
      );

      if (wouldRemoveQRBlock) {
        return;
      }
    }

    removeNodes(options);
  };

  editor.normalizeNode = (entry) => {
    const [node, path] = entry;

    // Run default normalization first
    normalizeNode(entry);

    // Only normalize at the root level
    if (path.length === 0) {
      const qrMatch = findQRBlock(editor);

      // If no QR block exists, insert one at the beginning
      if (!qrMatch) {
        const defaultQRBlock = createDefaultQRBlock();
        Transforms.insertNodes(editor, defaultQRBlock, { at: [0] });
        return;
      }
    }
  };

  return editor;
};

export const withLayout = (editor: CustomEditor): CustomEditor => {
  const { normalizeNode } = editor;

  editor.normalizeNode = ([node, path]) => {
    if (path.length === 0) {
      if (editor.children.length < 1) {
        const qrBlock = createDefaultQRBlock();
        const paragraph = {
          type: "paragraph" as const,
          children: [{ text: "Start typing..." }],
        };
        Transforms.insertNodes(editor, [qrBlock, paragraph], { at: [0] });
        return;
      }

      // Ensure we have at least one non-QR block
      const hasContent = editor.children.some(
        (n) => Element.isElement(n) && n.type !== "qrBlock"
      );

      if (!hasContent) {
        const paragraph = {
          type: "paragraph" as const,
          children: [{ text: "" }],
        };
        Transforms.insertNodes(editor, paragraph);
        return;
      }
    }

    return normalizeNode([node, path]);
  };

  return editor;
};
