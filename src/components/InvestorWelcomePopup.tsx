import { useEffect, useState } from "react";
import { z } from "zod";
import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import approachLogo from "@/assets/approach-logo.png";

const STORAGE_KEY = "approach_investor_lead_submitted";
const DECK_URL = "/Approach_pitch_deck.pdf";

const leadSchema = z.object({
  full_name: z.string().trim().min(1, { message: "Full name is required" }).max(120),
  email: z.string().trim().email({ message: "Enter a valid email address" }).max(255),
  phone: z.string().trim().min(5, { message: "Phone number is required" }).max(40),
  whatsapp: z.string().trim().max(40).optional(),
  location: z.string().trim().min(2, { message: "Country and state/province is required" }).max(160),
  accredited: z.enum(["yes_over_1m", "no_under_1m"], { message: "Please select an option" }),
  investment_amount: z.string().trim().min(1, { message: "Please select an amount" }),
  timeline: z.enum(["now", "30_days", "60_days", "beyond_60_days"], { message: "Please select a timeline" }),
  capital_ready: z.enum(["liquid_now", "needs_time"], { message: "Please select an option" }),
});

type FormState = {
  full_name: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  accredited: string;
  investment_amount: string;
  timeline: string;
  capital_ready: string;
};

const emptyForm: FormState = {
  full_name: "",
  email: "",
  phone: "",
  whatsapp: "",
  location: "",
  accredited: "",
  investment_amount: "",
  timeline: "",
  capital_ready: "",
};

const investmentAmountOptions = [
  { value: "50k_plus", label: "$50,000+" },
  { value: "100k_plus", label: "$100,000+" },
  { value: "250k_plus", label: "$250,000+" },
  { value: "1m_plus", label: "$1 million+" },
];

const timelineOptions = [
  { value: "now", label: "Ready to invest now" },
  { value: "30_days", label: "Within 30 days" },
  { value: "60_days", label: "Within 60 days" },
  { value: "beyond_60_days", label: "Beyond 60 days" },
];

const accreditedLabels: Record<string, string> = {
  yes_over_1m: "Yes, net worth over $1M",
  no_under_1m: "No, net worth under $1M",
};

const capitalReadyLabels: Record<string, string> = {
  liquid_now: "Liquid now",
  needs_time: "Needs time to free up capital",
};




interface InvestorWelcomePopupProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Render the form inline in the page instead of inside a dialog */
  inline?: boolean;
}

const InvestorWelcomePopup = ({ open: openProp, onOpenChange, inline = false }: InvestorWelcomePopupProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(() => localStorage.getItem(STORAGE_KEY) === "true");

  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const setOpen = (value: boolean) => {
    if (isControlled) {
      onOpenChange?.(value);
    } else {
      setInternalOpen(value);
    }
  };

  useEffect(() => {
    if (isControlled || inline) return;
    if (localStorage.getItem(STORAGE_KEY) === "true") return;
    const timer = setTimeout(() => setInternalOpen(true), 1200);
    return () => clearTimeout(timer);
  }, [isControlled, inline]);


  const set = (key: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = leadSchema.safeParse({
      ...form,
      whatsapp: form.whatsapp.trim() === "" ? undefined : form.whatsapp,
      accredited: form.accredited || undefined,
      timeline: form.timeline || undefined,
      capital_ready: form.capital_ready || undefined,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    const { data: inserted, error } = await supabase
      .from("investor_leads")
      .insert({
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        whatsapp: form.whatsapp.trim() === "" ? undefined : form.whatsapp.trim(),
        location: form.location.trim(),
        accredited: form.accredited,
        investment_amount: form.investment_amount,
        timeline: form.timeline,
        capital_ready: form.capital_ready,
      })
      .select("id")
      .maybeSingle();
    setSubmitting(false);

    if (error) {
      setErrors({ form: "Something went wrong. Please try again." });
      return;
    }

    // Notify the team by email (non-blocking, never blocks the user)
    void supabase.functions.invoke("send-transactional-email", {
      body: {
        templateName: "new-investor-lead",
        idempotencyKey: `investor-lead-${inserted?.id ?? `${form.email.trim()}-${Date.now()}`}`,
        templateData: {
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          whatsapp: form.whatsapp.trim() || "—",
          location: form.location.trim(),
          accredited: accreditedLabels[form.accredited] ?? form.accredited,
          investment_amount:
            investmentAmountOptions.find((o) => o.value === form.investment_amount)?.label ??
            form.investment_amount,
          timeline: timelineOptions.find((o) => o.value === form.timeline)?.label ?? form.timeline,
          capital_ready: capitalReadyLabels[form.capital_ready] ?? form.capital_ready,
          submitted_at: new Date().toUTCString(),
        },
      },
    });

    localStorage.setItem(STORAGE_KEY, "true");
    setSubmitted(true);

  };

  const errorText = (key: string) =>
    errors[key] ? <p className="text-xs text-destructive mt-1.5">{errors[key]}</p> : null;

  type SlotProps = { className?: string; children?: React.ReactNode };
  const Head = inline
    ? ({ className, children }: SlotProps) => <div className={className}>{children}</div>
    : DialogHeader;
  const Title = inline
    ? ({ className, children }: SlotProps) => <h2 className={className}>{children}</h2>
    : DialogTitle;
  const Desc = inline
    ? ({ className, children }: SlotProps) => (
        <p className={`text-sm text-muted-foreground ${className ?? ""}`}>{children}</p>
      )
    : DialogDescription;

  const content = (
    <>
        {submitted ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-5" />
            <Head>
              <Title className="text-2xl font-bold tracking-tighter text-center">
                Thank you, we have your details.
              </Title>
              <Desc className="text-center mt-2">
                Our team will reach out shortly. In the meantime, here is the full pitch deck.
              </Desc>
            </Head>
            <div className="mt-7 flex flex-col gap-3">
              <Button className="rounded-full glow-blue" asChild>
                <a href={DECK_URL} target="_blank" rel="noopener noreferrer" download>
                  <Download className="w-4 h-4 mr-2" />
                  Download the Pitch Deck
                </a>
              </Button>
              {!inline && (
                <Button variant="ghost" className="rounded-full" onClick={() => setOpen(false)}>
                  Continue to the site
                </Button>
              )}
            </div>
          </div>
        ) : (
          <>
            <Head>
              <img src={approachLogo} alt="Approach" className="w-12 h-12 rounded-xl mb-3" />
              <Title className="text-2xl font-bold tracking-tighter">
                Welcome to Approach
              </Title>
              <Desc>
                We are raising to bring consent-first, real-life connection to the world. Share a few
                details and we will unlock the full investor pitch deck.
              </Desc>
            </Head>

            <form onSubmit={handleSubmit} className="space-y-5 mt-2">
              <div>
                <Label htmlFor="lead-name">Full name</Label>
                <Input
                  id="lead-name"
                  value={form.full_name}
                  onChange={(e) => set("full_name")(e.target.value)}
                  maxLength={120}
                  className="mt-1.5"
                />
                {errorText("full_name")}
              </div>

              <div>
                <Label htmlFor="lead-email">Email address</Label>
                <Input
                  id="lead-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email")(e.target.value)}
                  maxLength={255}
                  className="mt-1.5"
                />
                {errorText("email")}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="lead-phone">Local phone number</Label>
                  <Input
                    id="lead-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                    maxLength={40}
                    className="mt-1.5"
                  />
                  {errorText("phone")}
                </div>
                <div>
                  <Label htmlFor="lead-whatsapp">WhatsApp number</Label>
                  <Input
                    id="lead-whatsapp"
                    type="tel"
                    placeholder="Optional, if different"
                    value={form.whatsapp}
                    onChange={(e) => set("whatsapp")(e.target.value)}
                    maxLength={40}
                    className="mt-1.5"
                  />
                  {errorText("whatsapp")}
                </div>
              </div>

              <div>
                <Label htmlFor="lead-location">Location (country and state/province)</Label>
                <Input
                  id="lead-location"
                  value={form.location}
                  onChange={(e) => set("location")(e.target.value)}
                  maxLength={160}
                  className="mt-1.5"
                />
                {errorText("location")}
              </div>

              <div>
                <Label>Is your total net worth (excluding your primary residence) over $1 million USD?</Label>
                <RadioGroup
                  className="mt-2.5 space-y-2"
                  value={form.accredited}
                  onValueChange={set("accredited")}
                >
                  <div className="flex items-center gap-2.5">
                    <RadioGroupItem value="yes_over_1m" id="nw-yes" />
                    <Label htmlFor="nw-yes" className="font-normal text-muted-foreground">Yes (over $1 million)</Label>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RadioGroupItem value="no_under_1m" id="nw-no" />
                    <Label htmlFor="nw-no" className="font-normal text-muted-foreground">No (under $1 million)</Label>
                  </div>
                </RadioGroup>
                {errorText("accredited")}
              </div>

              <div>
                <Label htmlFor="lead-amount">What is your intended investment commitment amount?</Label>
                <Select value={form.investment_amount} onValueChange={set("investment_amount")}>
                  <SelectTrigger id="lead-amount" className="mt-1.5">
                    <SelectValue placeholder="Select an amount" />
                  </SelectTrigger>
                  <SelectContent>
                    {investmentAmountOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorText("investment_amount")}
              </div>



              <div>
                <Label htmlFor="lead-timeline">When are you looking to make your investment decision?</Label>
                <Select value={form.timeline} onValueChange={set("timeline")}>
                  <SelectTrigger id="lead-timeline" className="mt-1.5">
                    <SelectValue placeholder="Select a timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    {timelineOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorText("timeline")}
              </div>

              <div>
                <Label>Is your capital liquid and ready to deploy immediately?</Label>
                <RadioGroup
                  className="mt-2.5 space-y-2"
                  value={form.capital_ready}
                  onValueChange={set("capital_ready")}
                >
                  <div className="flex items-center gap-2.5">
                    <RadioGroupItem value="liquid_now" id="cap-yes" />
                    <Label htmlFor="cap-yes" className="font-normal text-muted-foreground">Yes, funds are liquid and ready immediately</Label>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RadioGroupItem value="needs_time" id="cap-no" />
                    <Label htmlFor="cap-no" className="font-normal text-muted-foreground">No, funds require time to liquidate or arrange</Label>
                  </div>
                </RadioGroup>
                {errorText("capital_ready")}
              </div>

              {errors.form && <p className="text-sm text-destructive">{errors.form}</p>}

              <Button type="submit" className="w-full rounded-full py-6 glow-blue" disabled={submitting}>
                {submitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Request Pitch Deck & Investor Access
              </Button>
            </form>
          </>
        )}
    </>
  );

  if (inline) return content;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto glass border-border/50">
        {content}
      </DialogContent>
    </Dialog>
  );
};

export default InvestorWelcomePopup;
