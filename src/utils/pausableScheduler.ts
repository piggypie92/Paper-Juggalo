interface ScheduledTask {
  id: number;
  fireAtMs: number;
  fn: () => void;
}

const MAX_SCHEDULER_DT_MS = 50;

/**
 * Deterministic simulation-clock scheduler for turn-based combat beats.
 * Freezes cleanly whenever `paused` is true so combat timers never fire behind a pause menu.
 */
export class PausableScheduler {
  private nowMs = 0;
  private nextId = 1;
  private tasks: ScheduledTask[] = [];

  public get currentTimeMs(): number {
    return this.nowMs;
  }

  public get pendingCount(): number {
    return this.tasks.length;
  }

  public schedule(fn: () => void, delayMs: number): number {
    const id = this.nextId++;
    const safeDelay = Math.max(0, delayMs);
    this.tasks.push({
      id,
      fireAtMs: this.nowMs + safeDelay,
      fn,
    });
    return id;
  }

  public cancel(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  public clear(): void {
    this.tasks = [];
  }

  public advance(rawDtMs: number, paused: boolean): void {
    if (paused) return;
    const dtMs = Math.max(0, Math.min(rawDtMs, MAX_SCHEDULER_DT_MS));
    if (dtMs <= 0) return;

    this.nowMs += dtMs;

    // Collect and execute due tasks in scheduled fire order.
    // Re-check queue in a loop in case a callback schedules a 0ms follow-up.
    let guard = 0;
    while (guard < 32) {
      guard++;
      const due = this.tasks
        .filter((task) => task.fireAtMs <= this.nowMs)
        .sort((a, b) => a.fireAtMs - b.fireAtMs || a.id - b.id);
      if (due.length === 0) break;

      const dueIds = new Set(due.map((t) => t.id));
      this.tasks = this.tasks.filter((t) => !dueIds.has(t.id));

      for (const task of due) {
        task.fn();
      }
    }
  }
}
