export const limits = { name: 120, email: 254, message: 5000 }

export function parseEnquiry(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const { name, email, message } = input as Record<string, unknown>
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') return null
  if (name.length > limits.name || email.length > limits.email || message.length > limits.message) return null
  if (!name.trim() || !message.trim() || /[\r\n]/.test(name + email)) return null
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return null
  return { name: name.trim(), email: email.trim(), message: message.trim() }
}
