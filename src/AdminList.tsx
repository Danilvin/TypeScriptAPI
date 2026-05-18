import { useEffect, useState } from "react";
import { getEvents, deleteEvent } from "./api";
import { EventType } from "./types";

export default function AdminList() {
  const [events, setEvents] = useState<EventType[]>([]);

  const load = async () => {
    const data = await getEvents();
    setEvents(data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      {events.map((e) => (
        <div key={e.id}>
          <h3>{e.title}</h3>
          <button onClick={() => deleteEvent(e.id).then(load)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}