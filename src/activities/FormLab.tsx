import { useId, useState } from "react";

export function FormLab() {
  const id = useId();
  const [preview, setPreview] = useState("");
  return (
    <form
      className="experiment"
      aria-label="Preview task fields"
      onChange={() => setPreview("")}
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        setPreview(
          Array.from(
            fields,
            ([key, value]) => key + " = " + JSON.stringify(value),
          ).join(" · "),
        );
      }}
    >
      <label htmlFor={id}>Task title (required)</label>
      <input
        style={{
          display: "block",
          width: "100%",
          border: "1px solid var(--line)",
          padding: "0.5rem",
        }}
        id={id}
        name="title"
        required
        defaultValue="Review checkout"
      />
      <div className="lab-actions">
        <input type="checkbox" id={id + "-remind"} name="remind" value="yes" />
        <label htmlFor={id + "-remind"}>Remind me</label>
      </div>
      <label htmlFor={id + "-project"}>Project (disabled)</label>
      <input
        style={{ display: "block", width: "100%" }}
        id={id + "-project"}
        name="project"
        disabled
        defaultValue="Storefront"
      />
      <div className="lab-actions">
        <button type="submit">Preview fields</button>
      </div>
      <output style={{ overflowWrap: "anywhere" }}>
        {preview || "Preview to see the included fields."}
      </output>
    </form>
  );
}
