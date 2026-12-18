import { useState } from "react";

const routes = [
  { network: "192.168.1.0", bits: 24, via: "Local network" },
  { network: "10.0.0.0", bits: 8, via: "Private gateway" },
  { network: "10.8.0.0", bits: 16, via: "Project tunnel" },
  { network: "0.0.0.0", bits: 0, via: "Home router" },
];

function address(value: string) {
  return value.split(".").reduce((n, octet) => n * 256 + Number(octet), 0);
}

export function RouteLab() {
  const [target, setTarget] = useState("192.168.1.40");
  const matches = routes
    .filter(({ network, bits }) => {
      const size = 2 ** (32 - bits);
      return (
        Math.floor(address(target) / size) ===
        Math.floor(address(network) / size)
      );
    })
    .sort((a, b) => b.bits - a.bits);
  return (
    <section className="experiment" aria-label="Choose a route">
      <strong>Destination address</strong>
      <div className="lab-actions">
        {["192.168.1.40", "10.8.2.4", "10.9.1.5", "203.0.113.9"].map((ip) => (
          <button
            type="button"
            key={ip}
            aria-pressed={ip === target}
            onClick={() => setTarget(ip)}
          >
            {ip}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        <strong>
          {matches[0].via} wins with /{matches[0].bits}
        </strong>
        <div>Matching prefixes for {target}</div>
        <ol>
          {matches.map((r) => (
            <li key={r.network}>
              {r.network}/{r.bits} · {r.via}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
