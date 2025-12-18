export default function CalendarHeader({ currentDate, setCurrentDate }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <button
        onClick={() => setCurrentDate(currentDate.subtract(1, "month"))}
        className="w-9 h-9 grid place-items-center rounded-full border border-gray-300
             hover:bg-gray-100
             transition"
      >
        ❮
      </button>

      <h2 className="text-xl font-semibold">
        {currentDate.format("MMMM YYYY")}
      </h2>

      <button
        onClick={() => setCurrentDate(currentDate.add(1, "month"))}
        className="w-9 h-9 rounded-full grid place-items-center border border-gray-300
             hover:bg-gray-100
             transition"
      >
       ❯
      </button>
    </div>
  );
}
