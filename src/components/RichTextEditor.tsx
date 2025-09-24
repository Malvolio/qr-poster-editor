import React, { useCallback, useMemo, useState } from "react";
import { FullScreen, useFullScreenHandle } from "react-full-screen";
import { createEditor, Descendant } from "slate";
import { withHistory } from "slate-history";
import {
  Editable,
  RenderElementProps,
  RenderLeafProps,
  Slate,
  withReact,
} from "slate-react";
import { withGuards, withLayout } from "../plugins/slate-plugins";
import { isQRBlockSelected } from "../utils/slate-helpers";
import { QRBlock } from "./QRBlock";
import { Toast } from "./Toast";
import { Toolbar } from "./Toolbar";

const initialValue: Descendant[] = [
  {
    type: "qrBlock",
    src: "https://google.com",
    sizePx: 320,
    align: "center",
    children: [{ text: "" }],
  },
  {
    type: "paragraph",
    children: [{ text: "Lost Dog:", bold: true, size: "xl" as const }],
  },
  {
    type: "paragraph",
    children: [
      {
        text: 'Missing since Tuesday near Maple & 5th.\nBrown Labrador mix, answers to "Buddy."\nFriendly, wearing a red collar with no tags.',
      },
    ],
  },
  {
    type: "paragraph",
    children: [
      {
        text: "If you've seen him, please scan above and send a message.\nReward offered — help bring Buddy home!",
      },
    ],
  },
];

export const RichTextEditor: React.FC = () => {
  const [value, setValue] = useState<Descendant[]>(initialValue);
  const [showToast, setShowToast] = useState(false);
  const handle = useFullScreenHandle();

  const editor = useMemo(
    () => withGuards(withLayout(withHistory(withReact(createEditor())))),
    []
  );

  const renderElement = useCallback((props: RenderElementProps) => {
    switch (props.element.type) {
      case "qrBlock":
        return <QRBlock {...props} element={props.element} />;
      case "heading-two":
        return (
          <h2 className="text-2xl font-bold my-4" {...props.attributes}>
            {props.children}
          </h2>
        );
      case "paragraph":
      default:
        return (
          <p className="my-2 leading-relaxed" {...props.attributes}>
            {props.children}
          </p>
        );
    }
  }, []);

  const renderLeaf = useCallback((props: RenderLeafProps) => {
    let { children } = props;

    if (props.leaf.bold) {
      children = <strong>{children}</strong>;
    }

    const sizeClasses = {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
    };

    const sizeClass = props.leaf.size ? sizeClasses[props.leaf.size] : "";

    return (
      <span className={sizeClass} {...props.attributes}>
        {children}
      </span>
    );
  }, []);

  const handleDeleteAttempt = useCallback(() => {
    setShowToast(true);
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      // Handle delete/backspace on QR block
      if (
        (event.key === "Delete" || event.key === "Backspace") &&
        isQRBlockSelected(editor)
      ) {
        event.preventDefault();
        handleDeleteAttempt();
      }
    },
    [editor, handleDeleteAttempt]
  );

  return (
    <FullScreen handle={handle}>
      <div
        className={`min-h-screen bg-gray-100 ${handle.active ? "p-0" : "p-6"}`}
      >
        <div
          className={`mx-auto bg-white rounded-lg shadow-sm border ${
            handle.active ? "max-w-none h-screen" : "max-w-4xl"
          }`}
        >
          <Slate editor={editor} initialValue={value} onChange={setValue}>
            <Toolbar
              isFullscreen={handle.active}
              toggleFullscreen={handle.active ? handle.exit : handle.enter}
              onDeleteAttempt={handleDeleteAttempt}
            />

            <div
              className={`${
                handle.active ? "h-[calc(100vh-73px)] overflow-y-auto" : ""
              } p-6`}
            >
              <Editable
                renderElement={renderElement}
                renderLeaf={renderLeaf}
                onKeyDown={handleKeyDown}
                className="outline-none min-h-[500px] print:min-h-0"
                placeholder="Start typing your poster content..."
                spellCheck
              />
            </div>
          </Slate>
        </div>

        {showToast && (
          <Toast
            message="The QR code can't be deleted."
            onClose={() => setShowToast(false)}
          />
        )}
      </div>
    </FullScreen>
  );
};
