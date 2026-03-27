"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
const JoditEditor = dynamic(() => import("jodit-pro-react"), {
  ssr: false,
});

type JoditEditorComProps = {
  value?: string;
  onChange: (newContent: string) => void;
  height?: number;
};

export default function JoditEditorCom({
  value,
  onChange,
  height,
}: JoditEditorComProps) {
  const editor = useRef(null);

  const config = {
    height,
    minHeight: 100,
    statusbar: false,
    allowResizeY: false,
    toolbarAdaptive: false,
    placeholder: "Your message",
    readonly: false,
    buttons: ["bold", "italic", "underline", "link", "ul", "ol"],
    addNewLineOnDBLClick: false,
  };

  return (
    <JoditEditor
      ref={editor}
      value={value}
      config={config}
      tabIndex={10}
      onBlur={onChange}
      className="lqd-cf-form-control text-17 leading-1/7em text-gray-700 border-black-20 pt-0"
    />
  );
}
