const enc = new TextEncoder()
async function key(password: string, salt: Uint8Array<ArrayBuffer>) {
  if (password.length < 12) throw Error()
  const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveKey',
  ])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}
export async function lock(raw: string, password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(12))
  const body = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    await key(password, salt),
    enc.encode(raw),
  )
  return new Blob(['IP01', salt, iv, body])
}
export async function unlock(bytes: ArrayBuffer, password: string) {
  if (new TextDecoder().decode(bytes.slice(0, 4)) !== 'IP01') throw Error()
  const body = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: bytes.slice(20, 32) },
    await key(password, new Uint8Array(bytes.slice(4, 20))),
    bytes.slice(32),
  )
  return new TextDecoder().decode(body)
}
