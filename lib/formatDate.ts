export function formatDate(timestamp: number): string {
  if (!timestamp) return "";

  const d = new Date(timestamp);

  // Enforcing the UTC timezone parameter stops the browser
  // from shifting the date based on the user's computer location
  return d.toLocaleDateString(undefined, {
    timeZone: "UTC",
    year: "numeric",
    month: "short", // e.g., "Jan", "Feb"
    day: "numeric",
  });
}
