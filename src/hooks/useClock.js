import { useEffect, useState } from "react";

const format = (timeZone) => {
  try {
    const time = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
    }).format(new Date());
    return `${time} local time · UTC+3`;
  } catch {
    return "UTC+3";
  }
};

/** Live local time string for a time zone, refreshed every 30 seconds. */
export function useClock(timeZone) {
  const [text, setText] = useState(() => format(timeZone));
  useEffect(() => {
    const id = setInterval(() => setText(format(timeZone)), 30000);
    return () => clearInterval(id);
  }, [timeZone]);
  return text;
}
