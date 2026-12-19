import { EventItem, weddingConfig } from "@/config/wedding.config";

function toIcsUtcDate(isoString: string): string {
  const date = new Date(isoString);
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildEventIcs(event: EventItem): string {
  const now = toIcsUtcDate(new Date().toISOString());
  const start = toIcsUtcDate(event.datetime);
  const end = toIcsUtcDate(event.endDatetime || event.datetime);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shahi Vivah//Wedding Invitation//HI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${start}@shahivivah`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`${event.titleHi} — ${weddingConfig.couple.brideNameHi} एवं ${weddingConfig.couple.groomNameHi}`)}`,
    `DESCRIPTION:${escapeIcsText(`${event.description} | वेशभूषा: ${event.dressCode}`)}`,
    `LOCATION:${escapeIcsText(`${event.venueNameHi}, ${weddingConfig.couple.cityHi}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcsFile(filename: string, icsContent: string) {
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadMainWeddingIcs() {
  const mainEvent =
    weddingConfig.events.find((e) => e.id === "shadi") || weddingConfig.events[0];
  if (!mainEvent) return;
  downloadIcsFile("shahi-vivah-shubh-muhurat.ics", buildEventIcs(mainEvent));
}
