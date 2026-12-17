import apiClient from './apiClient';

interface ContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function submitContactMessage(input: ContactMessageInput): Promise<void> {
  await apiClient.post('/contact-messages', input);
}
