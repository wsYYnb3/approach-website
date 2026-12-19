CREATE TABLE public.support_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  reason TEXT NOT NULL CHECK (char_length(reason) BETWEEN 1 AND 5000),
  request_fingerprint TEXT NOT NULL,
  email_status TEXT NOT NULL DEFAULT 'pending' CHECK (email_status IN ('pending', 'queued', 'failed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT ALL ON public.support_submissions TO service_role;

ALTER TABLE public.support_submissions ENABLE ROW LEVEL SECURITY;

CREATE INDEX support_submissions_fingerprint_created_idx
  ON public.support_submissions (request_fingerprint, created_at DESC);

CREATE INDEX support_submissions_email_created_idx
  ON public.support_submissions (email, created_at DESC);