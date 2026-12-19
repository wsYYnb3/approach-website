CREATE TABLE public.investor_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  location TEXT NOT NULL,
  accredited TEXT NOT NULL,
  timeline TEXT NOT NULL,
  capital_ready TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT INSERT ON public.investor_leads TO anon;
GRANT INSERT ON public.investor_leads TO authenticated;
GRANT ALL ON public.investor_leads TO service_role;

ALTER TABLE public.investor_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an investor lead"
ON public.investor_leads
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(full_name) BETWEEN 1 AND 120
  AND length(email) BETWEEN 3 AND 255
  AND length(phone) BETWEEN 5 AND 40
  AND (whatsapp IS NULL OR length(whatsapp) <= 40)
  AND length(location) BETWEEN 2 AND 160
  AND accredited IN ('yes_over_1m','no_under_1m')
  AND timeline IN ('now','30_days','60_days','beyond_60_days')
  AND capital_ready IN ('liquid_now','needs_time')
);