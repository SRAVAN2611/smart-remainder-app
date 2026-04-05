export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatDateTime(value) {
  if (!value) {
    return "No date selected";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatFullDate(value) {
  if (!value) {
    return "No date selected";
  }

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function toInputDateTime(value) {
  if (!value) {
    const nextHour = new Date(Date.now() + 60 * 60 * 1000);
    return `${nextHour.getFullYear()}-${String(nextHour.getMonth() + 1).padStart(2, "0")}-${String(
      nextHour.getDate()
    ).padStart(2, "0")}T${String(nextHour.getHours()).padStart(2, "0")}:${String(
      nextHour.getMinutes()
    ).padStart(2, "0")}`;
  }

  const date = new Date(value);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}T${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(
    2,
    "0"
  )}`;
}

export function getPriorityMeta(priority = "medium") {
  const map = {
    low: {
      label: "Low",
      chip: "bg-mint-400/15 text-mint-400 border border-mint-400/20",
    },
    medium: {
      label: "Medium",
      chip: "bg-aurora-500/15 text-aurora-500 border border-aurora-500/20",
    },
    high: {
      label: "High",
      chip: "bg-coral-500/15 text-coral-500 border border-coral-500/20",
    },
  };

  return map[priority] || map.medium;
}

export function getStatusMeta(status = "pending") {
  const map = {
    pending: {
      label: "Pending",
      chip: "bg-gold-400/15 text-gold-400 border border-gold-400/20",
    },
    triggered: {
      label: "Triggered",
      chip: "bg-coral-500/15 text-coral-400 border border-coral-500/20",
    },
    completed: {
      label: "Completed",
      chip: "bg-mint-400/15 text-mint-400 border border-mint-400/20",
    },
  };

  return map[status] || map.pending;
}

export function buildOverviewStats(reminders = []) {
  const now = Date.now();
  const total = reminders.length;
  const upcoming = reminders.filter(
    (reminder) => new Date(reminder.scheduled_for).getTime() > now && reminder.status !== "completed"
  ).length;
  const triggered = reminders.filter((reminder) => reminder.status === "triggered").length;
  const completed = reminders.filter((reminder) => reminder.status === "completed").length;

  return { total, upcoming, triggered, completed };
}

export function buildPriorityChart(reminders = []) {
  const totals = {
    low: 0,
    medium: 0,
    high: 0,
  };

  reminders.forEach((reminder) => {
    totals[reminder.priority] = (totals[reminder.priority] || 0) + 1;
  });

  return [
    { name: "Low", value: totals.low, fill: "#32d7a2" },
    { name: "Medium", value: totals.medium, fill: "#19a7ff" },
    { name: "High", value: totals.high, fill: "#ff6b5f" },
  ];
}

export function buildTimelineChart(reminders = []) {
  const buckets = [];
  const formatter = new Intl.DateTimeFormat("en-US", { weekday: "short" });

  for (let index = 6; index >= 0; index -= 1) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - index);

    buckets.push({
      key: date.toISOString().slice(0, 10),
      label: formatter.format(date),
      scheduled: 0,
      completed: 0,
      triggered: 0,
    });
  }

  reminders.forEach((reminder) => {
    const key = new Date(reminder.scheduled_for).toISOString().slice(0, 10);
    const bucket = buckets.find((item) => item.key === key);

    if (!bucket) {
      return;
    }

    bucket.scheduled += 1;
    if (reminder.status === "completed") {
      bucket.completed += 1;
    }
    if (reminder.status === "triggered") {
      bucket.triggered += 1;
    }
  });

  return buckets;
}

export function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}
