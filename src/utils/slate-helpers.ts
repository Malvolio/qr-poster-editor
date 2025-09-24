import { Editor, Element, Path, Transforms } from "slate";
import {
  CustomEditor,
  CustomElement,
  CustomText,
  QRBlockElement,
} from "../types/slate";

type Formats = keyof Omit<CustomText, "text">;
export const isMarkActive = (
  editor: CustomEditor,
  format: Formats
): boolean => {
  const marks = Editor.marks(editor);
  return marks ? marks[format] === true : false;
};

export const isBlockActive = (
  editor: CustomEditor,
  format: string
): boolean => {
  const { selection } = editor;
  if (!selection) return false;

  const [match] = Array.from(
    Editor.nodes(editor, {
      at: Editor.unhangRange(editor, selection),
      match: (n) =>
        !Editor.isEditor(n) && Element.isElement(n) && n.type === format,
    })
  );

  return !!match;
};

export const toggleMark = (editor: CustomEditor, format: Formats): void => {
  const isActive = isMarkActive(editor, format);

  if (isActive) {
    Editor.removeMark(editor, format);
  } else {
    Editor.addMark(editor, format, true);
  }
};

export const toggleBlock = (editor: CustomEditor, format: string): void => {
  const isActive = isBlockActive(editor, format);
  const isList = format === "heading-two";

  Transforms.setNodes(
    editor,
    {
      type: isActive ? "paragraph" : isList ? "heading-two" : "paragraph",
    } as Partial<CustomElement>,
    {
      match: (n) => Element.isElement(n) && Editor.isBlock(editor, n),
    }
  );
};

export const setFontSize = (
  editor: CustomEditor,
  size: "xs" | "sm" | "md" | "lg" | "xl"
): void => {
  Editor.addMark(editor, "size", size);
};

export const isQRBlockSelected = (editor: CustomEditor): boolean => {
  const { selection } = editor;
  if (!selection) return false;

  const [match] = Array.from(
    Editor.nodes(editor, {
      at: selection,
      match: (n) => Element.isElement(n) && n.type === "qrBlock",
    })
  );

  return !!match;
};

export const findQRBlock = (
  editor: CustomEditor
): [QRBlockElement, Path] | null => {
  const [match] = Array.from(
    Editor.nodes(editor, {
      at: [],
      match: (n) => Element.isElement(n) && n.type === "qrBlock",
    })
  );

  return (match as [QRBlockElement, Path]) || null;
};

export const moveQRBlock = (
  editor: CustomEditor,
  direction: "up" | "down"
): void => {
  const qrMatch = findQRBlock(editor);
  if (!qrMatch) return;

  const [, qrPath] = qrMatch;
  const qrIndex = qrPath[0];
  const children = editor.children;

  if (direction === "up" && qrIndex > 0) {
    Transforms.moveNodes(editor, {
      at: qrPath,
      to: [qrIndex - 1],
    });
  } else if (direction === "down" && qrIndex < children.length - 1) {
    Transforms.moveNodes(editor, {
      at: qrPath,
      to: [qrIndex + 1],
    });
  }
};

export const updateQRBlock = (
  editor: CustomEditor,
  updates: Partial<Pick<QRBlockElement, "sizePx" | "align" | "src">>
): void => {
  const qrMatch = findQRBlock(editor);
  if (!qrMatch) return;

  const [, qrPath] = qrMatch;
  Transforms.setNodes(editor, updates, { at: qrPath });
};

export const createDefaultQRBlock = (): QRBlockElement => ({
  type: "qrBlock",
  src: "https://google.com",
  sizePx: 320,
  align: "center",
  children: [{ text: "" }],
});
