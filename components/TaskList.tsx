"use client"; // Runs in the browser, because the ticks are kept there.

import { useSyncExternalStore } from "react";
import Source from "@/components/Source";
import { tasks } from "@/lib/tasks";

// The ticks are saved in the browser's own storage ("localStorage") under this
// name. They are never sent anywhere.
const STORAGE_NAME = "ifrs18-checklist";

// Used only if the browser refuses to save, for example in a strict private
// window. The ticks then last until the page is closed or reloaded.
let unsavedTicks: string | null = null;

// The next three functions read, save and watch the saved ticks.
function readTicks(): string {
  if (unsavedTicks !== null) return unsavedTicks;
  try {
    return localStorage.getItem(STORAGE_NAME) ?? "";
  } catch {
    return "";
  }
}

function saveTicks(ticks: string) {
  try {
    localStorage.setItem(STORAGE_NAME, ticks);
    unsavedTicks = null;
  } catch {
    unsavedTicks = ticks;
  }
  // Tell the page that the ticks have changed, so it redraws.
  window.dispatchEvent(new Event(STORAGE_NAME));
}

function watchTicks(redraw: () => void) {
  window.addEventListener(STORAGE_NAME, redraw); // changed on this page
  window.addEventListener("storage", redraw); // changed in another tab
  return () => {
    window.removeEventListener(STORAGE_NAME, redraw);
    window.removeEventListener("storage", redraw);
  };
}

export default function TaskList() {
  // The ticks are kept as text, such as "dates,cash-flow".
  // The last part means "no ticks" until the browser has loaded the page.
  const savedTicks = useSyncExternalStore(watchTicks, readTicks, () => "");
  const savedIds = savedTicks.split(",");
  const doneIds = tasks.map((task) => task.id).filter((id) => savedIds.includes(id));

  function changeTick(id: string, ticked: boolean) {
    const others = doneIds.filter((doneId) => doneId !== id);
    saveTicks((ticked ? [...others, id] : others).join(","));
  }

  return (
    <>
      {/* aria-live makes screen readers read out the new count. */}
      <div className="note" aria-live="polite">
        <p className="big-text">
          {doneIds.length} of {tasks.length} tasks done
        </p>
      </div>

      <ul className="card-list">
        {tasks.map((task) => (
          <li key={task.id} className="card">
            <label className="task">
              <input
                type="checkbox"
                checked={doneIds.includes(task.id)}
                onChange={(event) => changeTick(task.id, event.target.checked)}
              />
              <span>
                <span className="task-title">{task.title}</span>
                {task.detail}
              </span>
            </label>
            <Source from="projectSummary" pages={task.pages} />
          </li>
        ))}
      </ul>
    </>
  );
}
