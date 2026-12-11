export type EmergencyNumber = { name: string; number: string };

/** Parses the emergencyNumbers setting: one "name|number" per line. */
export function parseEmergencyNumbers(value: string | undefined): EmergencyNumber[] {
  return (value ?? "")
    .split("\n")
    .map((line) => line.split("|").map((p) => p.trim()))
    .filter(([name, number]) => name && number)
    .map(([name, number]) => ({ name, number }));
}

export function lines(value: string): string[] {
  return value.split("\n").map((l) => l.trim()).filter(Boolean);
}
