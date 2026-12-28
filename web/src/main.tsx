import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/tickets";
function App() {
  const [items, setItems] = useState<domain.Ticket[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function save(id: number, data?: object) {
    setBusy(true);
    setError("");
    try {
      await request(endpoint + "/" + id + "/resolve", "PATCH", data);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <small>Beacon</small>
        <h1>Support inbox</h1>
        <p>Triage customer reports and resolve outstanding issues.</p>
      </header>

      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>
              #{item.id} · {item.subject}
            </strong>
            <p>
              {item.customer} · {domain.status(item)}
            </p>
          </div>
          <button
            disabled={busy || item.resolved}
            onClick={() => save(item.id)}
          >
            Resolve
          </button>
        </article>
      ))}
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
