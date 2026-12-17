import { useId, useImperativeHandle, useRef, useState, type Ref } from "react";
import "./experiments.css";
type FieldHandle = { selectTitle: () => void };
function TitleField({ ref }: { ref: Ref<FieldHandle> }) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(
    ref,
    () => ({
      selectTitle() {
        input.current?.focus();
        input.current?.select();
      },
    }),
    [],
  );
  return (
    <label>
      Task title
      <input ref={input} defaultValue="Review checkout" />
    </label>
  );
}
export function FocusLab() {
  const field = useRef<FieldHandle>(null);
  return (
    <section className="experiment" aria-label="Focus a child input">
      <TitleField ref={field} />
      <button onClick={() => field.current?.selectTitle()}>Select title</button>
      <p>
        Try changing the title, then select it again. The parent only knows how
        to ask for a selection.
      </p>
    </section>
  );
}
export function FormLab() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "saved">("idle");
  const invalid = status === "error";
  return (
    <form
      className="experiment"
      aria-label="Practice form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!value.trim()) {
          setStatus("error");
          input.current?.focus();
        } else setStatus("saved");
      }}
    >
      <label htmlFor={id}>Task title (required)</label>
      <input
        ref={input}
        id={id}
        required
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setStatus("idle");
        }}
        aria-invalid={invalid}
        aria-describedby={id + "-hint"}
      />
      <p id={id + "-hint"} role="alert">
        {invalid ? "Enter a task title before saving." : ""}
      </p>
      <button type="submit">Save title</button>
      <p role="status">
        {status === "saved"
          ? "Title accepted in this example. Nothing was sent."
          : ""}
      </p>
    </form>
  );
}
