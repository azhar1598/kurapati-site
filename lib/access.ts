export const ACCESS_COOKIE_NAME = "demo_access"
export const SESSION_TTL_SECONDS = 60 * 60 * 24

const encoder = new TextEncoder()

function getConfiguredSecret(): string | null {
  const raw = process.env.ACCESS_PASSWORD?.trim().replace(/^["']|["']$/g, "").trim()
  if (!raw) return null
  const match = raw.match(/(?:^|\/)open\/([^/?#]+)/i)
  const token = (match ? match[1] : raw).replace(/^\/+|\/+$/g, "").trim()
  return token.length > 0 ? token : null
}

async function hmacHex(keyText: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(keyText),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  )
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message))
  return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, "0")).join("")
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return diff === 0
}

export async function verifyAccessToken(candidate: string | null | undefined): Promise<boolean> {
  const expected = getConfiguredSecret()
  if (!expected || !candidate) return false
  const [candidateDigest, expectedDigest] = await Promise.all([
    hmacHex("kurapati-access-check", candidate.trim()),
    hmacHex("kurapati-access-check", expected),
  ])
  return timingSafeEqualHex(candidateDigest, expectedDigest)
}

export async function createSessionCookieValue(): Promise<string | null> {
  const expected = getConfiguredSecret()
  if (!expected) return null
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000
  const sig = await hmacHex(expected, `demo-session:${expiresAt}`)
  return `${expiresAt}.${sig}`
}

export async function verifySessionCookieValue(cookieValue: string | null | undefined): Promise<boolean> {
  const expected = getConfiguredSecret()
  if (!expected || !cookieValue) return false
  const dot = cookieValue.indexOf(".")
  if (dot <= 0 || dot !== cookieValue.lastIndexOf(".")) return false

  const rawExp = cookieValue.slice(0, dot)
  const providedSig = cookieValue.slice(dot + 1)
  if (!/^\d+$/.test(rawExp) || !/^[0-9a-f]{64}$/.test(providedSig)) return false

  const expiresAt = Number(rawExp)
  const now = Date.now()
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now || expiresAt > now + SESSION_TTL_SECONDS * 1000 + 60_000) {
    return false
  }

  const expectedSig = await hmacHex(expected, `demo-session:${expiresAt}`)
  return timingSafeEqualHex(providedSig, expectedSig)
}
