export const getTimeSlots = (): string[] => {
  const slots: string[] = [];
  const now = new Date();

  const minutes = now.getMinutes();
  const remainder = 15 - (minutes % 15);
  now.setMinutes(minutes + remainder);
  now.setSeconds(0);
  now.setMilliseconds(0);

  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  let current = new Date(now);

  while (current <= endOfDay) {
    let hours = current.getHours();
    const minutes = current.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) hours = 12;
    const minutesStr = minutes.toString().padStart(2, "0");

    slots.push(`${hours}:${minutesStr} ${ampm}`);
    current.setMinutes(current.getMinutes() + 15);
  }

  return slots;
};
