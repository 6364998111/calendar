import dayjs from "dayjs";

export default function DayCell({ day, events, selectedDate, onSelect }) {
  if (!day) {
    return <div className="h-28 border rounded bg-gray-50" />;
  }

  const isToday = day.isSame(dayjs(), "day");
  const isSelected = day.isSame(selectedDate, "day");

  const dayEvents = events.filter(
    (event) => event.date === day.format("YYYY-MM-DD")
  );

  return (
    <div
      onClick={() => onSelect(day)}
      className={`min-h-[120px] rounded-lg shadow-md  p-2 cursor-pointer
    hover:shadow-lg transition
    ${isToday ? "bg-blue-100" : "bg-white"}
    ${isSelected ? "ring-2 ring-blue-500" : ""}
  `}
    >
      <div className="text-sm font-semibold text-right">
        {day.date()}
      </div>

      {dayEvents.map((event, idx) => (
        <div
          key={idx}
          className="text-xs text-white rounded px-1 mt-1 truncate"
          style={{ backgroundColor: event.color }}
        >
          {event.title}
        </div>
      ))}
    </div>
  );
}
