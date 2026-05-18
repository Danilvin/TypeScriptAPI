import { z } from "zod";

export const UserSchema = z.object({
    id: z.number(),
    username: z.string(),
    password: z.string()
});

export const EventSchema = z.object({
    id: z.number(),
    eventType: z.string(),
    eventDate: z.string(),
    title: z.string(),
    image: z.url(),
    link: z.url()
})

export type EventType = z.infer<typeof EventSchema>;
export type UserType = z.infer<typeof UserSchema>;