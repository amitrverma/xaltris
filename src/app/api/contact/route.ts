import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { parseEnquiry } from '../../../lib/enquiry'

const maxBodyBytes = 32768

function reject(status: number) {
  return NextResponse.json({ error: 'Check your name, email and message.' }, { status })
}

export async function POST(req: Request) {
  if (req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return reject(415)
  if (Number(req.headers.get('content-length')) > maxBodyBytes) return reject(413)
  if (!req.body) return reject(400)

  let input: unknown
  try {
    const reader = req.body.getReader()
    const decoder = new TextDecoder()
    let bytes = 0
    let raw = ''
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > maxBodyBytes) {
        await reader.cancel()
        return reject(413)
      }
      raw += decoder.decode(value, { stream: true })
    }
    input = JSON.parse(raw + decoder.decode())
  } catch {
    return reject(400)
  }
  const enquiry = parseEnquiry(input)
  if (!enquiry) return reject(400)

  const { name, email, message } = enquiry
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_FROM, pass: process.env.EMAIL_PASS },
    })
    await transporter.sendMail({
      from: `"Website Contact" <${process.env.EMAIL_FROM}>`,
      to: 'hello@xaltris.com',
      subject: `New contact message from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    })
    return NextResponse.json({ success: true })
  } catch {
    console.error('Contact mail delivery failed')
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
