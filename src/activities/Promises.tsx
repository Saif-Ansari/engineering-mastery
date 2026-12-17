import { useState } from "react";
import "./experiments.css";

const methods = ["all", "allSettled", "race", "any"] as const;
const requests = ["A", "B"] as const;

function startPair() {
  const controls = requests.map(() => {
    let fulfill!: (value: string) => void;
    let fail!: (reason: string) => void;
    const promise = new Promise<string>((resolve, reject) => {
      fulfill = resolve;
      fail = reject;
    });
    return { promise, fulfill, fail };
  });
  const inputs = controls.map((c) => c.promise);
  const results: Promise<unknown>[] = [
    Promise.all(inputs),
    Promise.allSettled(inputs),
    Promise.race(inputs),
    Promise.any(inputs),
  ];
  return { controls, results };
}

function Run() {
  const [pair] = useState(startPair);
  const [events, record] = useState<string[]>([]);
  const [outputs, update] = useState<Record<string, string>>({});
  function settle(index: number, success: boolean) {
    const id = requests[index];
    if (events.length === 0) {
      pair.results.forEach((result, i) => {
        const write = (value: string) =>
          update((old) => ({ ...old, [methods[i]]: value }));
        result.then(
          (value) => write("Fulfilled · " + JSON.stringify(value)),
          (error) =>
            write(
              "Rejected · " +
                (error instanceof AggregateError ? "AggregateError" : error),
            ),
        );
      });
    }
    record((old) => [...old, id + (success ? " fulfilled" : " rejected")]);
    if (success) pair.controls[index].fulfill(id);
    else pair.controls[index].fail(id + " failed");
  }
  return (
    <>
      {requests.map((id, i) => (
        <div className="lab-actions" key={id}>
          <strong>Request {id}</strong>
          {["Fulfill", "Reject"].map((action, k) => (
            <button
              key={action}
              disabled={events.some((e) => e.startsWith(id))}
              onClick={() => settle(i, k === 0)}
            >
              {action} {id}
            </button>
          ))}
        </div>
      ))}
      <div aria-live="polite">
        <p>{events.join(" → ") || "Both requests are pending."}</p>
        {methods.map((method) => (
          <div className="lab-pair" key={method}>
            <code>Promise.{method}</code>
            <span aria-hidden="true">→</span>
            <strong>{outputs[method] ?? "Pending"}</strong>
          </div>
        ))}
      </div>
    </>
  );
}

export function Combinators() {
  const [run, reset] = useState(0);
  return (
    <section className="experiment" aria-label="Compare promise methods">
      <div className="lab-head">
        <small>Same inputs · [A, B]</small>
        <button onClick={() => reset(run + 1)}>Reset</button>
      </div>
      <Run key={run} />
    </section>
  );
}

const choices = ["Use cached data", "Log only", "Throw again"];
export function Recovery() {
  const [result, set] = useState("Choose a catch handler to run the chain.");
  const [selected, select] = useState(-1);
  function run(i: number) {
    select(i);
    Promise.reject(new Error("Offline"))
      .catch((error) => {
        if (i === 0) return "cached board";
        if (i === 2) throw error;
        // Like a logging callback with no return statement.
      })
      .then(
        (value) => set("Next success handler runs with " + String(value) + "."),
        (error) =>
          set("Success handler skipped. Rejected with " + error.message + "."),
      );
  }
  return (
    <section className="experiment" aria-label="Recover a rejection">
      <small>Board request failed</small>
      <div className="lab-actions">
        {choices.map((label, i) => (
          <button
            key={label}
            aria-pressed={selected === i}
            onClick={() => run(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <pre>
        <code>
          {"loadBoard()\n  .catch(error => {\n    " +
            (['return "cached board";', "console.log(error);", "throw error;"][
              selected
            ] ?? "// Choose above") +
            "\n  })\n  .then(showBoard, showError);"}
        </code>
      </pre>
      <p role="status">{result}</p>
    </section>
  );
}

const lines = [
  "async function load() {",
  '  console.log("start");',
  "  await Promise.resolve();",
  '  console.log("resume");',
  "}",
  'console.log("before");',
  "load();",
  'console.log("after");',
];
const trace = [
  [-1, "", "Predict where the caller regains control."],
  [5, "before", "The function declaration did not run its body."],
  [6, "before", "Calling load starts executing its body immediately."],
  [1, "before start", "The first log inside load runs on the current stack."],
  [
    2,
    "before start",
    "The promise is already fulfilled. The continuation still goes into the microtask queue. The caller gets a pending promise.",
  ],
  [7, "before start after", "The caller continues. Now the script ends."],
  [
    3,
    "before start after resume",
    "The microtask resumes load. The function finishes and its promise fulfills with undefined.",
  ],
] as const;
export function AwaitTrace() {
  const [step, set] = useState(0);
  const [line, output, why] = trace[step];
  const last = trace.length - 1;
  return (
    <div className="trace">
      <pre>
        <code>
          {lines.map((text, i) => (
            <span key={i} className={line === i ? "lit" : ""}>
              {text}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
      <div>
        <div aria-live="polite">
          <small>Output</small>
          <strong>{output || "—"}</strong>
          <p>{why}</p>
        </div>
        <div className="tools">
          <button disabled={!step} onClick={() => set(step - 1)}>
            Back
          </button>
          {step}/{last}
          <button onClick={() => set(step === last ? 0 : step + 1)}>
            {step === last ? "Replay" : "Next step"}
          </button>
        </div>
      </div>
    </div>
  );
}
