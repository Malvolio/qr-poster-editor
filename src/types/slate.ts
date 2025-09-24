import { BaseEditor } from "slate";
import { HistoryEditor } from "slate-history";
import { ReactEditor } from "slate-react";

export type CustomEditor = BaseEditor & ReactEditor & HistoryEditor;

export type ParagraphElement = {
  type: "paragraph";
  children: CustomText[];
};

export type HeadingElement = {
  type: "heading-two";
  children: CustomText[];
};

export type QRBlockElement = {
  type: "qrBlock";
  src: string;
  sizePx: number;
  align: "left" | "center" | "right";
  children: CustomText[];
};

export type CustomElement = ParagraphElement | HeadingElement | QRBlockElement;

export type CustomText = {
  text: string;
  bold?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
};

declare module "slate" {
  interface CustomTypes {
    Editor: CustomEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}

export type CustomDescendant = CustomElement | CustomText;
