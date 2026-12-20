import { useEffect, useState } from "react";

function Hero({ children }) {
  const [nowDate, setNowDate] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNowDate(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const date = nowDate.toLocaleDateString("en-GB", {
    day: "numeric",
    weekday: "long",
    month: "long",
  });
  const [clock, period] = nowDate
    .toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .split(/\s/);

  return (
    <section className="rounded-3xl px-6 py-10 text-center">
      <p className="text-lg uppercase tracking-[0.2em] bg-linear-to-b from-sunset-yellow to-sunset-orange bg-clip-text font-display tabular-nums text-transparent">
        {date}
      </p>
      <div className="mt-3 flex items-baseline justify-center gap-2">
        <h1 className="bg-linear-to-b from-sunset-yellow to-sunset-orange bg-clip-text font-display text-8xl tabular-nums text-transparent">
          {clock}
        </h1>
        <span className="text-xs uppercase bg-linear-to-b from-sunset-yellow to-sunset-orange bg-clip-text font-display tabular-nums text-transparent">
          {period}
        </span>
      </div>
      <div className="mt-6 flex justify-center">{children}</div>
    </section>
  );
}

export default Hero;
