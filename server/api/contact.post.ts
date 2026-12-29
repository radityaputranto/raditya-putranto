import { google } from 'googleapis'

const jakartaTimestamp = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Jakarta',
  dateStyle: 'short',
  timeStyle: 'medium',
})

// In-memory rate limiting store
// Key: IP address, Value: { count, resetTime }
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

const RATE_LIMIT_MAX = 3 // Max 3 requests
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // Per 15 minutes

export default defineEventHandler(async (event) => {
  // 1. Rate Limiting Logic
  const ip = getRequestIP(event) || 'unknown-ip'
  const now = Date.now()

  let limitRecord = rateLimitStore.get(ip)

  // Clean up expired records
  if (limitRecord && now > limitRecord.resetTime) {
    rateLimitStore.delete(ip)
    limitRecord = undefined
  }

  if (!limitRecord) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS })
  } else {
    if (limitRecord.count >= RATE_LIMIT_MAX) {
      throw createError({
        statusCode: 429,
        statusMessage: 'Too Many Requests',
        message: 'Anda telah mencapai batas pengiriman pesan. Silakan coba lagi nanti dalam 15 menit.',
      })
    }
    limitRecord.count++
  }

  const body = await readBody(event)
  const clean = (value: unknown) => typeof value === 'string' ? value.trim() : ''
  const name = clean(body?.name)
  const email = clean(body?.email)
  const subject = clean(body?.subject)
  const message = clean(body?.message)
  if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid contact details' })
  }

  const config = useRuntimeConfig(event)
  if (!config.googleServiceAccountEmail || !config.googleSpreadsheetId ||
      !config.googlePrivateKey || config.googlePrivateKey.includes('YOUR_PRIVATE_KEY_HERE')) {
    throw createError({ statusCode: 503, statusMessage: 'Contact form unavailable' })
  }

  try {
    // Replace literal '\n' characters in the environment variable with actual newlines
    const privateKey = config.googlePrivateKey.replace(/\\n/g, '\n')

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: config.googleServiceAccountEmail,
        private_key: privateKey,
      },
      scopes: [
        'https://www.googleapis.com/auth/spreadsheets',
      ],
    })

    const sheets = google.sheets({ version: 'v4', auth })

    await sheets.spreadsheets.values.append({
      spreadsheetId: config.googleSpreadsheetId,
      range: 'Sheet1!A:E',
      valueInputOption: 'RAW',
      requestBody: {
        values: [[jakartaTimestamp.format(new Date()), name, email, subject, message]],
      },
    })
    return { success: true }
  } catch (error: any) {
    console.error('Google Sheets append failed', error?.response?.status ?? error?.code)
    throw createError({ statusCode: 502, statusMessage: 'Failed to submit message' })
  }
})
