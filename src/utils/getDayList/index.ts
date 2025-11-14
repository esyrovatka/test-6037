export interface IDayItem {
  month: string;
  day: number;
  dayName: string;
  timestamp: number;
}

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const getDayList = (weeks: number): IDayItem[] => {
  const dayList: IDayItem[] = [];

  const today = new Date();
  const totalDays = weeks * 7;

  for (let i = 0; i < totalDays; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    dayList.push({
      month: monthNames[date.getMonth()],
      day: date.getDate(),
      dayName: dayNames[date.getDay()],
      timestamp: date.getTime(),
    });
  }

  return dayList;
};
