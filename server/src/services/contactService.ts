import { ContactMessage, type ContactMessage as ContactMessageType } from '../models/ContactMessage';

interface CreateContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function createContactMessage(
  input: CreateContactInput,
): Promise<ContactMessageType> {
  const doc = await ContactMessage.create({
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    subject: input.subject.trim(),
    message: input.message.trim(),
  });
  return doc as unknown as ContactMessageType;
}
