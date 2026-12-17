import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import "./experiments.css";

function Experiment({
  title,
  reset,
  children,
}: {
  title: string;
  reset: () => void;
  children: ReactNode;
}) {
  return (
    <section className="experiment" aria-label={title}>
      <div className="lab-head">
        <small>{title}</small>
        <button onClick={reset}>
          <RotateCcw />
          Reset
        </button>
      </div>
      {children}
    </section>
  );
}

function Pair({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="lab-pair">
      <code>{label}</code>
      <span aria-hidden="true">→</span>
      <strong>{value}</strong>
    </div>
  );
}

export function Identity() {
  const [copy, setCopy] = useState(false);
  const [edited, setEdited] = useState(false);
  const first = { title: "Fix login" };
  const second = copy ? { ...first } : first;
  if (edited) second.title = "Fix signup";
  const same = first === second;
  return (
    <Experiment
      title="Object identity"
      reset={() => {
        setCopy(false);
        setEdited(false);
      }}
    >
      <div className="lab-actions">
        <button aria-pressed={!copy} onClick={() => setCopy(false)}>
          Share reference
        </button>
        <button aria-pressed={copy} onClick={() => setCopy(true)}>
          Copy with spread
        </button>
        <button onClick={() => setEdited(!edited)}>
          {edited ? "Undo edit" : "Edit task2.title"}
        </button>
      </div>
      <pre>
        <code>
          {'const task1 = { title: "Fix login" };\nconst task2 = ' +
            (copy ? "{ ...task1 }" : "task1") +
            ";" +
            (edited ? '\ntask2.title = "Fix signup";' : "")}
        </code>
      </pre>
      <div aria-live="polite">
        <Pair label="task1" value={"A · " + first.title} />
        <Pair label="task2" value={(same ? "A" : "B") + " · " + second.title} />
        <Pair label="task1 === task2" value={String(same)} />
        <p>
          {edited
            ? same
              ? "Both names point to A. Editing task2 changes what task1 sees."
              : "Only B changed. The original title on A stays intact."
            : "Predict which titles will change when you edit task2."}
        </p>
      </div>
    </Experiment>
  );
}

function createCounter() {
  let count = 0;
  return { increment: () => ++count, get: () => count };
}
function counters() {
  return { a: createCounter(), b: createCounter() };
}
export function Closures() {
  const [pair, setPair] = useState(counters);
  const [snapshot, display] = useState({ a: 0, b: 0 });
  function increment(id: "a" | "b") {
    pair[id].increment();
    display({ a: pair.a.get(), b: pair.b.get() });
  }
  return (
    <Experiment
      title="Two private counters"
      reset={() => {
        setPair(counters());
        display({ a: 0, b: 0 });
      }}
    >
      <div className="lab-actions">
        {(["a", "b"] as const).map((id) => (
          <button key={id} onClick={() => increment(id)}>
            {id}.increment()
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Pair label="a.get()" value={snapshot.a} />
        <Pair label="b.get()" value={snapshot.b} />
        <p>
          Each call to createCounter creates a separate count. Within each
          counter, increment and get share the same variable.
        </p>
      </div>
    </Experiment>
  );
}

const task = {
  title: "Fix login",
  show(): string {
    return this.title;
  },
};
const show = task.show;
const calls = [
  { label: "task.show()", run: () => task.show(), receiver: "task" },
  { label: "show()", run: () => show(), receiver: "undefined" },
  {
    label: "show.call(other)",
    run: () => show.call({ title: "Other" }),
    receiver: "other",
  },
  {
    label: "bound.call(other)",
    run: () => show.bind(task).call({ title: "Other" }),
    receiver: "task",
  },
];
export function Receiver() {
  const [index, setIndex] = useState(0);
  const call = calls[index];
  let result;
  try {
    result = call.run();
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    result = "TypeError";
  }
  return (
    <Experiment title="Change the call site" reset={() => setIndex(0)}>
      <pre>
        <code>
          {
            'const other = { title: "Other" };\nconst show = task.show;\nconst bound = show.bind(task);'
          }
        </code>
      </pre>
      <div className="lab-actions">
        {calls.map((c, j) => (
          <button
            key={c.label}
            aria-pressed={j === index}
            onClick={() => setIndex(j)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Pair label="this" value={call.receiver} />
        <Pair label="Result" value={result} />
        <p>
          {
            [
              "Calling through task supplies the receiver.",
              "A detached method in strict mode has no receiver. Reading title throws.",
              "call supplies other as the receiver for this invocation.",
              "The bound function keeps task as its receiver, even when call supplies other.",
            ][index]
          }
        </p>
      </div>
    </Experiment>
  );
}

export function Lookup() {
  const [own, setOwn] = useState(false);
  const [inherited, setInherited] = useState(true);
  const base = inherited ? { status: "open" } : {};
  const item = Object.create(base);
  if (own) item.status = "done";
  const found = Object.hasOwn(item, "status")
    ? "task"
    : Object.hasOwn(base, "status")
      ? "base"
      : "none";
  return (
    <Experiment
      title="Follow the lookup"
      reset={() => {
        setOwn(false);
        setInherited(true);
      }}
    >
      <div className="lab-actions">
        <button onClick={() => setOwn(!own)}>
          {own ? "delete task.status" : 'task.status = "done"'}
        </button>
        <button onClick={() => setInherited(!inherited)}>
          {inherited ? "delete base.status" : "Restore base.status"}
        </button>
      </div>
      <div aria-live="polite">
        <Pair label="task (own)" value={own ? "done" : "absent"} />
        <Pair label="base (own)" value={inherited ? "open" : "absent"} />
        <Pair label="task.status" value={String(item.status)} />
        <p>
          {found === "task"
            ? "Lookup stops at task. Changes to base are hidden."
            : found === "base"
              ? "No own status exists, so JavaScript finds it on base."
              : "The search passes through Object.prototype and reaches null. There is no match."}
        </p>
      </div>
    </Experiment>
  );
}
