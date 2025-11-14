import { useMemo, useState } from "react";
import { IDayItem, getDayList, getTimeSlots } from "@/utils";

interface ISelectedData {
  day: number | null;
  time: string | null;
}

const useBookSession = () => {
  const dayList: IDayItem[] = useMemo(() => getDayList(6), []);
  const timeList: string[] = useMemo(() => getTimeSlots(), []);

  const [selectedData, setSelectedData] = useState<ISelectedData>({
    day: null,
    time: null,
  });

  const handleChangeData = <K extends keyof ISelectedData>(name: K, value: ISelectedData[K]) =>
    setSelectedData(prev => ({
      ...prev,
      [name]: prev[name] === value ? null : value,
    }));

  const handleClick = () => {
    const { day, time } = selectedData;

    if (!day || !time) {
      return;
    }

    const [timePart, period] = time.split(" ");
    let [hours, minutes] = timePart.split(":").map(Number);

    if (period === "PM" && hours !== 12) {
      hours += 12;
    } else if (period === "AM" && hours === 12) {
      hours = 0;
    }

    const date = new Date(day);
    date.setHours(hours, minutes, 0, 0);

    const finalTimestamp = date.getTime();

    console.log("timestamp:", finalTimestamp);
  };

  return { dayList, timeList, selectedData, handleChangeData, handleClick };
};

export default useBookSession;
