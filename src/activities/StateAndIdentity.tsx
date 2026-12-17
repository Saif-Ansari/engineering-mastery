import { useState } from "react";
import "./experiments.css";

export function QueueLab() {
  const [count, setCount] = useState(0);
  const [trace, setTrace] = useState(
    "Choose a queue. Each click starts from the current count.",
  );
  function replace() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    setTrace(
      `All three calls read ${count}. Each queues the same replacement, ${count + 1}.`,
    );
  }
  function update() {
    setCount((n) => n + 1);
    setCount((n) => n + 1);
    setCount((n) => n + 1);
    setTrace(
      `Each updater receives the previous result. ${count} → ${count + 1} → ${count + 2} → ${count + 3}.`,
    );
  }
  function mix() {
    setCount(count + 5);
    setCount((n) => n + 1);
    setCount(2);
    setTrace(
      `Start at ${count}, replace with ${count + 5}, increment to ${count + 6}, then replace with 2.`,
    );
  }
  return (
    <section className="experiment" aria-label="State queue">
      <div className="lab-head">
        <strong>Predict the next count</strong>
        <button
          onClick={() => {
            setCount(0);
            setTrace("Start again from zero.");
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        <button onClick={replace}>Replace three times</button>
        <button onClick={update}>Increment three times</button>
        <button onClick={mix}>Mix updates</button>
      </div>
      <div role="status" aria-atomic="true">
        <strong>Count · {count}</strong>
        <p>{trace}</p>
      </div>
    </section>
  );
}

const original = {
  t1: { title: "Review", owner: "u7" as const },
  t2: { title: "Publish", owner: "u7" as const },
};
const initialUsers = { u7: { name: "Jo" } };
type TaskId = keyof typeof original;
const initialOrder: TaskId[] = ["t1", "t2"];
export function RecordsLab() {
  const [tasks, setTasks] = useState(original);
  const [users, setUsers] = useState(initialUsers);
  const [order, setOrder] = useState(initialOrder);
  const changes = [
    tasks.t1 !== original.t1 && "t1",
    tasks.t2 !== original.t2 && "t2",
    users.u7 !== initialUsers.u7 && "u7",
    order !== initialOrder && "order",
  ].filter(Boolean);
  return (
    <section className="experiment" aria-label="Shared records">
      <div className="lab-head">
        <strong>Two tasks, one owner</strong>
        <button
          onClick={() => {
            setTasks(original);
            setUsers(initialUsers);
            setOrder(initialOrder);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        <button
          disabled={users !== initialUsers}
          onClick={() => setUsers({ u7: { name: "Sam" } })}
        >
          Rename owner
        </button>
        <button
          disabled={tasks !== original}
          onClick={() =>
            setTasks({ ...tasks, t1: { ...tasks.t1, title: "Check layout" } })
          }
        >
          Edit t1
        </button>
        <button
          disabled={order !== initialOrder}
          onClick={() => setOrder([...order].reverse())}
        >
          Reverse order
        </button>
      </div>
      <div role="status" aria-atomic="true">
        {order.map((id) => (
          <div className="lab-pair" key={id}>
            <strong>
              {id} · {tasks[id].title}
            </strong>
            <span>→</span>
            <span>
              {tasks[id].owner} · {users[tasks[id].owner].name}
            </span>
          </div>
        ))}
        <p>Changed references since reset · {changes.join(", ") || "none"}</p>
      </div>
    </section>
  );
}
