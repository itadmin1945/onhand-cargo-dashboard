const ETL_SCHEDULE = [
  { hour: 8, minute: 10 },
  { hour: 10, minute: 10 },
  { hour: 12, minute: 10 },
  { hour: 14, minute: 10 },
  { hour: 16, minute: 10},
];

export function checkETLSchedule(lastRun: Date | string | null) {
  if (!lastRun) {
    return "failed";
  }

  const now = new Date();
  const lastRunDate = new Date(lastRun);

  let latestScheduledTime: Date | null = null;

  for (const schedule of ETL_SCHEDULE) {
    const scheduledTime = new Date(now);

    scheduledTime.setHours(
      schedule.hour,
      schedule.minute,
      0,
      0
    );

    if (scheduledTime <= now) {
      latestScheduledTime = scheduledTime;
    }
  }

  // No ETL is due yet today
  if (!latestScheduledTime) {
    return "current";
  }

  if (lastRunDate >= latestScheduledTime) {
    return "current";
  }

  return "failed";
}
