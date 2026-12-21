"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function Clock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    function update() {
      setTime(formatter.format(new Date()));
      timeoutId = setTimeout(update, 60_000 - (Date.now() % 60_000));
    }

    timeoutId = setTimeout(update, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <time className="clock" aria-label={`Giờ Việt Nam: ${time}`}>
      {time}
    </time>
  );
}
