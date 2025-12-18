import dayjs from "dayjs";
import DayCell from "./DayCell";

export default function CalendarGrid({
  currentDate,
  events,
  selectedDate,
  setSelectedDate,
}) {
  const startOfMonth = currentDate.startOf("month");
  const endOfMonth = currentDate.endOf("month");

  const days = [];
  const startDay = startOfMonth.day();

  // Empty cells before month starts                
  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }

  // Actual days
  for (let d = 1; d <= endOfMonth.date(); d++) {
    days.push(startOfMonth.date(d));
  }

  return (
    <div className="grid grid-cols-7 gap-3">
      {days.map((day, idx) => (
        <DayCell
          key={idx}
          day={day}
          events={events}
          selectedDate={selectedDate}
          onSelect={setSelectedDate}
        />
      ))}
    </div>
  );
}
