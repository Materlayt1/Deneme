export async function sendSMS(to: string, text: string) {
  if (process.env.SMS_PROVIDER === 'console' || !process.env.SMS_PROVIDER) {
    console.info('[sms:dev]', { to, text })
    return
  }
  // TODO: integrate real provider (e.g. Twilio, MessageBird, Turkcell)
  throw new Error('SMS provider not configured')
}
