import dayjs from "dayjs";

export default function EventPanel({ selectedDate, events }) {
  const selectedEvents = events.filter(
    (event) => event.date === selectedDate.format("YYYY-MM-DD")
  );

  return (
    <div className="border rounded p-3">
      <h3 className="text-lg font-semibold mb-2">
        Events on {selectedDate.format("DD MMM YYYY")}
      </h3>

      {selectedEvents.length === 0 && (
        <p className="text-sm text-gray-500">
          No events for this date
        </p>
      )}

      {selectedEvents.map((event, idx) => (
        <div
          key={idx}
          className="mb-2 p-2 rounded text-white text-sm"
          style={{ backgroundColor: event.color }}
        >
          <div className="font-semibold">{event.title}</div>
          <div className="text-xs">
            {event.startTime} - {event.endTime}
          </div>
        </div>
      ))}
    </div>
  );
}
