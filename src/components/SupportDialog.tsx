import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { SUPPORT_LIMITS, supportFormSchema } from "@/lib/support-validation";
import type { SupportFormValues } from "@/lib/support-validation";
import { EMAIL } from "@/lib/company";

const emptyForm: SupportFormValues & { website: string } = {
  name: "",
  email: "",
  reason: "",
  website: "",
};

type SubmissionState = "idle" | "submitting" | "success" | "error";

const serverErrorMessage = async (error: unknown) => {
  if (typeof error === "object" && error !== null && "context" in error) {
    const context = (error as { context?: unknown }).context;
    if (typeof Response !== "undefined" && context instanceof Response) {
      try {
        const body = (await context.clone().json()) as { error?: unknown };
        if (typeof body.error === "string") return body.error;
      } catch {
        // Use the generic message when the server response is not readable.
      }
    }
  }
  return `We couldn't send your message. Please try again or email ${EMAIL} directly.`;
};

const SupportDialog = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof SupportFormValues, string>>>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [formError, setFormError] = useState("");

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field !== "website") {
      setFieldErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (submissionState === "error") {
      setSubmissionState("idle");
      setFormError("");
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen && submissionState !== "submitting") {
      setSubmissionState("idle");
      setFormError("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = supportFormSchema.safeParse(form);

    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof SupportFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof SupportFormValues;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setFormError("");
    setSubmissionState("submitting");

    try {
      const { data, error } = await supabase.functions.invoke("support-request", {
        body: { ...parsed.data, website: form.website },
      });

      if (error) throw error;
      if (!data?.success) {
        setSubmissionState("error");
        setFormError(`We couldn't confirm your request. Please try again or email ${EMAIL} directly.`);
        return;
      }

      setForm(emptyForm);
      setSubmissionState("success");
    } catch (error) {
      setSubmissionState("error");
      setFormError(await serverErrorMessage(error));
    }
  };

  const errorProps = (field: keyof SupportFormValues) => ({
    "aria-invalid": Boolean(fieldErrors[field]),
    "aria-describedby": fieldErrors[field] ? `support-${field}-error` : undefined,
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          Support
        </button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl border-foreground/25 bg-card p-6 shadow-2xl ring-1 ring-foreground/10 sm:p-8">
        {submissionState === "success" ? (
          <div className="py-6 text-center" role="status">
            <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-5" aria-hidden="true" />
            <DialogHeader className="text-center">
              <DialogTitle className="text-2xl font-bold tracking-tighter">Support request received</DialogTitle>
              <DialogDescription>
                Your request has been received and queued for the Approach support team.
              </DialogDescription>
            </DialogHeader>
            <Button className="rounded-full mt-6" onClick={() => setOpen(false)}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader className="text-left pr-8">
              <DialogTitle className="text-2xl font-bold tracking-tighter">Support</DialogTitle>
              <DialogDescription>
                Send a question or issue to the Approach team. All fields are required.
              </DialogDescription>
            </DialogHeader>
            <form className="space-y-5 mt-2" onSubmit={handleSubmit} noValidate>
              <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <Label htmlFor="support-website">Website</Label>
                <Input
                  id="support-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) => updateField("website", event.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="support-name">Name *</Label>
                <Input
                  id="support-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={SUPPORT_LIMITS.nameMax}
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="mt-2 h-12 border-foreground/25 bg-secondary/40 hover:border-foreground/40 focus-visible:border-primary focus-visible:ring-primary/50"
                  {...errorProps("name")}
                />
                {fieldErrors.name && (
                  <p id="support-name-error" className="text-xs text-destructive mt-1.5" role="alert">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="support-email">Email *</Label>
                <Input
                  id="support-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={SUPPORT_LIMITS.emailMax}
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className="mt-2 h-12 border-foreground/25 bg-secondary/40 hover:border-foreground/40 focus-visible:border-primary focus-visible:ring-primary/50"
                  {...errorProps("email")}
                />
                {fieldErrors.email && (
                  <p id="support-email-error" className="text-xs text-destructive mt-1.5" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="support-reason">Reason *</Label>
                <Textarea
                  id="support-reason"
                  name="reason"
                  required
                  rows={6}
                  maxLength={SUPPORT_LIMITS.reasonMax}
                  value={form.reason}
                  onChange={(event) => updateField("reason", event.target.value)}
                  className="mt-2 resize-y border-foreground/25 bg-secondary/40 hover:border-foreground/40 focus-visible:border-primary focus-visible:ring-primary/50"
                  placeholder="How can we help?"
                  {...errorProps("reason")}
                />
                <div className="flex items-start justify-between gap-4 mt-1.5">
                  <div>
                    {fieldErrors.reason && (
                      <p id="support-reason-error" className="text-xs text-destructive" role="alert">
                        {fieldErrors.reason}
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground ml-auto">
                    {form.reason.length}/{SUPPORT_LIMITS.reasonMax}
                  </p>
                </div>
              </div>

              {formError && (
                <p className="text-sm text-destructive" role="alert">
                  {formError}
                </p>
              )}

              <Button type="submit" className="w-full rounded-full" disabled={submissionState === "submitting"}>
                {submissionState === "submitting" && <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />}
                {submissionState === "submitting" ? "Sending..." : "Send"}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SupportDialog;
