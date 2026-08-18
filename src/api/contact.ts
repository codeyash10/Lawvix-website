import { api } from "@/lib/api";

export type ContactPayload = {
  fullName: string;
  email: string;
  subject: string;
  description: string;
};

export async function submitContactForm(payload: ContactPayload) {
  await api.post<void>("/contact", { ...payload, brand: "lawvix" });
}
