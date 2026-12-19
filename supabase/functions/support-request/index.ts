import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3.25.76'

const MAX_BODY_BYTES = 16_384
const RATE_LIMIT_WINDOW_MINUTES = 15
const RATE_LIMIT_MAX = 3
const SUPPORT_RECIPIENT = 'info@approach.live'
const SUPPORT_TEMPLATE = 'website-support-request'

const supportRequestSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().min(1).max(254).email(),
  reason: z.string().trim().min(1).max(5000),
  website: z.string().max(200).optional().default(''),
}).strict()

function jsonResponse(body: Record<string, unknown>, status = 200, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', ...extraHeaders },
  })
}

async function rateLimitFingerprint(req: Request, secret: string): Promise<string> {
  const forwardedFor = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const networkAddress = req.headers.get('cf-connecting-ip') || forwardedFor || 'unknown'
  const data = new TextEncoder().encode(`${secret}:support:${networkAddress}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405, { Allow: 'POST, OPTIONS' })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Support request configuration is unavailable')
    return jsonResponse({ error: 'Support is temporarily unavailable. Please email info@approach.live directly.' }, 503)
  }

  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Request is too large' }, 413)
  }

  let parsedBody: unknown
  try {
    const rawBody = await req.text()
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Request is too large' }, 413)
    }
    parsedBody = JSON.parse(rawBody)
  } catch {
    return jsonResponse({ error: 'Invalid request body' }, 400)
  }

  const parsed = supportRequestSchema.safeParse(parsedBody)
  if (!parsed.success) {
    return jsonResponse({ error: 'Please provide a valid name, email, and reason within the allowed lengths.' }, 400)
  }

  const { name, reason, website } = parsed.data
  const email = parsed.data.email.toLowerCase()

  if (website) {
    return jsonResponse({ error: 'Unable to process this request' }, 400)
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey)
  const fingerprint = await rateLimitFingerprint(req, supabaseServiceKey)
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000).toISOString()

  const [networkCount, emailCount] = await Promise.all([
    supabase
      .from('support_submissions')
      .select('id', { count: 'exact', head: true })
      .eq('request_fingerprint', fingerprint)
      .gte('created_at', windowStart),
    supabase
      .from('support_submissions')
      .select('id', { count: 'exact', head: true })
      .eq('email', email)
      .gte('created_at', windowStart),
  ])

  if (networkCount.error || emailCount.error) {
    console.error('Support rate-limit check failed', {
      networkError: networkCount.error?.code,
      emailError: emailCount.error?.code,
    })
    return jsonResponse({ error: 'Support is temporarily unavailable. Please try again later.' }, 503)
  }

  if ((networkCount.count ?? 0) >= RATE_LIMIT_MAX || (emailCount.count ?? 0) >= RATE_LIMIT_MAX) {
    return jsonResponse(
      { error: 'Too many support requests. Please try again later.' },
      429,
      { 'Retry-After': String(RATE_LIMIT_WINDOW_MINUTES * 60) },
    )
  }

  const { data: submission, error: insertError } = await supabase
    .from('support_submissions')
    .insert({ name, email, reason, request_fingerprint: fingerprint, email_status: 'pending' })
    .select('id')
    .single()

  if (insertError || !submission) {
    console.error('Support request could not be stored', { code: insertError?.code })
    return jsonResponse({ error: 'Your request could not be saved. Please try again.' }, 500)
  }

  const { data: emailResult, error: emailError } = await supabase.functions.invoke('send-transactional-email', {
    body: {
      templateName: SUPPORT_TEMPLATE,
      recipientEmail: SUPPORT_RECIPIENT,
      replyTo: email,
      idempotencyKey: `support-${submission.id}`,
      templateData: {
        name,
        email,
        reason,
        submitted_at: new Date().toUTCString(),
      },
    },
  })

  if (emailError || !emailResult?.success) {
    await supabase
      .from('support_submissions')
      .update({ email_status: 'failed' })
      .eq('id', submission.id)
    console.error('Support notification could not be queued', { submissionId: submission.id })
    return jsonResponse({
      error: 'Your request was saved, but the notification email could not be queued. Please email info@approach.live directly.',
      stored: true,
    }, 502)
  }

  const { error: statusError } = await supabase
    .from('support_submissions')
    .update({ email_status: 'queued' })
    .eq('id', submission.id)

  if (statusError) {
    console.error('Support request queued, but its status could not be updated', {
      submissionId: submission.id,
      code: statusError.code,
    })
  }

  return jsonResponse({ success: true, queued: true })
})
