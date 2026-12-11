export type EmergencyNumber = { name: string; number: string };

/** Parses the emergencyNumbers setting: one "name|number" per line. */
export function parseEmergencyNumbers(value: string | undefined): EmergencyNumber[] {
  return (value ?? "")
    .split("\n")
    .map((line) => line.split("|").map((p) => p.trim()))
    .filter(([name, number]) => name && number)
    .map(([name, number]) => ({ name, number }));
}

export type Source = { title: string; url: string };

/** Parses a guide's sources: one "title|url" per line; only http(s) links. */
export function parseSources(value: string): Source[] {
  return lines(value)
    .map((line) => {
      const i = line.lastIndexOf("|");
      return { title: line.slice(0, i).trim(), url: line.slice(i + 1).trim() };
    })
    .filter((s) => s.title && /^https?:\/\//i.test(s.url));
}

export function lines(value: string): string[] {
  return value.split("\n").map((l) => l.trim()).filter(Boolean);
}
