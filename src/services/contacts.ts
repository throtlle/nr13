import pb from '@/lib/pocketbase/client'

export interface ContactInput {
  name: string
  email: string
  subject: string
  message: string
}

export async function createContact(input: ContactInput): Promise<void> {
  await pb.collection('contacts').create(input)
}
