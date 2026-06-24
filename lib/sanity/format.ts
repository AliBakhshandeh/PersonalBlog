export function formatPersianDate(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function readingTimeLabel(minutes?: number) {
  if (!minutes) return "زمان مطالعه کوتاه";
  return `${new Intl.NumberFormat("fa-IR").format(minutes)} دقیقه مطالعه`;
}

