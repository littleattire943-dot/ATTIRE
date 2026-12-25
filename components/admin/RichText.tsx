"use client";

import { useEffect, useRef } from "react";

const tools = [
  ["Bold", "bold"],
  ["Italic", "italic"],
  ["Bullets", "insertUnorderedList"],
  ["Heading", "formatBlock"],
] as const;

export default function RichText({ initial, onChange }: { initial: string; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // Set the starting text once. Re-rendering it on each key press would move the cursor.
  const start = useRef(initial);
  useEffect(() => { if (ref.current) ref.current.innerHTML = start.current; }, []);

  const run = (command: string) => {
    document.execCommand(command, false, command === "formatBlock" ? "h3" : undefined);
    onChange(ref.current?.innerHTML ?? "");
  };

  return (
    <div>
      <span className="label" id="desc-label">Description</span>
      <div className="mb-2 flex flex-wrap gap-2">
        {tools.map(([label, command]) => (
          <button key={command} type="button" className="btn-light" onMouseDown={(e) => e.preventDefault()} onClick={() => run(command)}>
            {label}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-labelledby="desc-label"
        className="input rich"
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
        }}
      />
    </div>
  );
}
