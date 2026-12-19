// Page 4: Checklist
// The wording of the tasks is in lib/tasks.ts.
import type { Metadata } from "next";
import TaskList from "@/components/TaskList";

export const metadata: Metadata = { title: "Checklist" };

export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p className="intro">
        Eight suggested tasks to get ready for IFRS 18. Tick each one when it is
        done.
      </p>
      <p>
        The tasks are this site&apos;s suggestions, not an official IFRS
        Foundation list. Each source link shows the requirement behind the task.
        Your ticks are saved only in this browser on this device.
      </p>

      <TaskList />
    </>
  );
}
