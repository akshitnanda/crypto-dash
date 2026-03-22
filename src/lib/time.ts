const absoluteDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

const relativeTimeFormatter = new Intl.RelativeTimeFormat("en", {
  numeric: "auto",
});

export function formatDateTime(value: string | number) {
  return absoluteDateFormatter.format(new Date(value));
}

export function formatRelativeTime(value: string | number) {
  const timestamp = new Date(value).getTime();
  const diffMs = timestamp - Date.now();
  const absSeconds = Math.round(Math.abs(diffMs) / 1000);

  if (absSeconds < 60) {
    return relativeTimeFormatter.format(Math.round(diffMs / 1000), "second");
  }

  const absMinutes = Math.round(absSeconds / 60);

  if (absMinutes < 60) {
    return relativeTimeFormatter.format(Math.round(diffMs / 60000), "minute");
  }

  const absHours = Math.round(absMinutes / 60);

  if (absHours < 24) {
    return relativeTimeFormatter.format(Math.round(diffMs / 3600000), "hour");
  }

  return relativeTimeFormatter.format(Math.round(diffMs / 86400000), "day");
}
