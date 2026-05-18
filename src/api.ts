import { EventType } from "./types";

const BASE_URL = "http://localhost:3000";

// Get all
export const getEvents = async (): Promise<EventType[]> => {
  const res = await fetch(`${BASE_URL}/events`);
  if (!res.ok) throw new Error("Ошибка загрузки");
  return res.json();
};

// Get by id
export const getEventById = async (id: number): Promise<EventType> => {
  const res = await fetch(`${BASE_URL}/events/${id}`);
  if (!res.ok) throw new Error("Не найдено");
  return res.json();
};

// POST
export const createEvent = async (data: Omit<EventType, "id">) => {
  const res = await fetch(`${BASE_URL}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// PUT
export const updateEvent = async (id: number, data: EventType) => {
  const res = await fetch(`${BASE_URL}/events/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// DELETE
export const deleteEvent = async (id: number) => {
  await fetch(`${BASE_URL}/events/${id}`, {
    method: "DELETE",
  });

};
