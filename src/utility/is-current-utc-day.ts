export function isCurrentUTCDay(date: Date): boolean {
  return (
    date.toISOString().slice(0, 10) === new Date().toISOString().slice(0, 10)
  );
}
