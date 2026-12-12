import type { RecordModel } from 'pocketbase'
import pb from '@/lib/pocketbase/client'

export type AuthField = 'name' | 'email' | 'password' | 'passwordConfirm' | 'newEmail'

export interface ServiceError {
  message: string
  fields: Partial<Record<AuthField, string>>
}

function readServiceError(error: unknown, fallback: string): ServiceError {
  const fields: Partial<Record<AuthField, string>> = {}
  const response = (
    error as { response?: { data?: Record<string, { message?: string }>; message?: string } }
  )?.response
  const data = response?.data ?? {}
  for (const field of ['name', 'email', 'password', 'passwordConfirm', 'newEmail'] as AuthField[]) {
    const message = data[field]?.message
    if (message) fields[field] = message
  }
  return { message: response?.message || fallback, fields }
}

export async function signIn(email: string, password: string): Promise<RecordModel> {
  try {
    const result = await pb.collection('users').authWithPassword(email, password)
    return result.record
  } catch (error) {
    throw readServiceError(error, 'E-mail ou senha incorretos.')
  }
}

export async function signUp(input: {
  name: string
  email: string
  password: string
  passwordConfirm: string
}): Promise<RecordModel> {
  try {
    const record = await pb.collection('users').create(input)
    await pb.collection('users').requestVerification(input.email)
    await pb.collection('users').authWithPassword(input.email, input.password)
    return record
  } catch (error) {
    throw readServiceError(error, 'Não foi possível criar sua conta.')
  }
}

export async function confirmVerification(token: string): Promise<void> {
  try {
    await pb.collection('users').confirmVerification(token)
  } catch (error) {
    throw readServiceError(error, 'O link de verificação é inválido ou expirou.')
  }
}

export async function requestPasswordReset(email: string): Promise<void> {
  try {
    await pb.collection('users').requestPasswordReset(email)
  } catch (error) {
    throw readServiceError(error, 'Não foi possível solicitar a redefinição de senha.')
  }
}

export async function confirmPasswordReset(
  token: string,
  password: string,
  passwordConfirm: string,
): Promise<void> {
  try {
    await pb.collection('users').confirmPasswordReset(token, password, passwordConfirm)
  } catch (error) {
    throw readServiceError(error, 'O link de redefinição é inválido ou expirou.')
  }
}

export async function requestEmailChange(newEmail: string): Promise<void> {
  try {
    await pb.collection('users').requestEmailChange(newEmail)
  } catch (error) {
    throw readServiceError(error, 'Não foi possível solicitar a troca de e-mail.')
  }
}

export async function confirmEmailChange(token: string, password: string): Promise<void> {
  try {
    await pb.collection('users').confirmEmailChange(token, password)
  } catch (error) {
    throw readServiceError(error, 'O link de troca de e-mail é inválido ou expirou.')
  }
}

export async function refreshAuth(): Promise<void> {
  if (!pb.authStore.isValid) {
    pb.authStore.clear()
    return
  }
  try {
    await pb.collection('users').authRefresh()
  } catch {
    pb.authStore.clear()
  }
}

export function signOut(): void {
  pb.authStore.clear()
}
