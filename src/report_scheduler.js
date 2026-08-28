const DELIVERY_FREQUENCIES = ["daily", "weekly", "monthly"];

export function scheduleReport({ reportId, recipients, frequency, sendAt }) {
  if (!reportId) throw new Error("A report is required");
  if (!recipients?.length) throw new Error("Choose at least one recipient");
  if (!DELIVERY_FREQUENCIES.includes(frequency)) {
    throw new Error("Choose a valid delivery frequency");
  }

  return {
    reportId,
    recipients,
    frequency,
    sendAt,
    status: "scheduled",
  };
}
