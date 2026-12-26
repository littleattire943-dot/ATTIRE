"use client";

import { useEffect, useRef } from "react";

const tools = [
  ["Bold", "bold"],
  ["Italic", "italic"],
  ["Bullets", "insertUnorderedList"],
  ["Heading", "formatBlock"],
] as const;

export default function RichText({ initial, onChange, label = "Description" }: {
  initial: string;
  onChange: (html: string) => void;
  label?: string;
}) {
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
      <span className="label">{label}</span>
      <div className="mb-2 flex flex-wrap gap-2">
        {tools.map(([name, command]) => (
          <button key={command} type="button" className="btn-light" onMouseDown={(e) => e.preventDefault()} onClick={() => run(command)}>
            {name}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-label={label}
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
