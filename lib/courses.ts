/** Today's date in Cairo as YYYY-MM-DD. */
function cairoToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date());
}

/**
 * A course's date and registration as visitors should see them: once the
 * start day has passed, the old date is hidden and registration closes
 * until the admin sets a new date.
 */
export function courseSchedule(c: { nextDate: string; startsOn: Date | null; registrationOpen: boolean }) {
  const passed = !!c.startsOn && c.startsOn.toISOString().slice(0, 10) < cairoToday();
  return {
    date: passed ? "الموعد القادم لم يُحدد بعد" : c.nextDate,
    open: c.registrationOpen && !passed,
  };
}
