import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, MailX, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type State = "loading" | "valid" | "already" | "invalid" | "done" | "error";

const Unsubscribe = () => {
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const [state, setState] = useState<State>("loading");
  const [email, setEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const validate = async () => {
      if (!token) {
        setState("invalid");
        return;
      }
      try {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`;
        const res = await fetch(url, {
          headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string },
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setState("invalid");
          return;
        }
        setEmail(data.email ?? null);
        setState(data.already_unsubscribed ? "already" : "valid");
      } catch {
        setState("error");
      }
    };
    validate();
  }, [token]);

  const confirm = async () => {
    setSubmitting(true);
    const { error } = await supabase.functions.invoke("handle-email-unsubscribe", {
      body: { token },
    });
    setSubmitting(false);
    setState(error ? "error" : "done");
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-background">
      <div className="w-full max-w-md text-center glass rounded-3xl p-10 border border-border/50">
        {state === "loading" && (
          <Loader2 className="w-10 h-10 mx-auto animate-spin text-muted-foreground" />
        )}

        {state === "valid" && (
          <>
            <MailX className="w-12 h-12 mx-auto mb-5 text-primary" />
            <h1 className="text-2xl font-bold tracking-tighter mb-2">Unsubscribe from emails</h1>
            <p className="text-sm text-muted-foreground">
              {email ? `${email} will no longer receive emails from Approach.` : "You will no longer receive emails from Approach."}
            </p>
            <Button className="rounded-full mt-7 w-full" onClick={confirm} disabled={submitting}>
              {submitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Confirm unsubscribe
            </Button>
          </>
        )}

        {state === "already" && (
          <>
            <CheckCircle2 className="w-12 h-12 mx-auto mb-5 text-primary" />
            <h1 className="text-2xl font-bold tracking-tighter mb-2">Already unsubscribed</h1>
            <p className="text-sm text-muted-foreground">This address is already opted out.</p>
          </>
        )}

        {state === "done" && (
          <>
            <CheckCircle2 className="w-12 h-12 mx-auto mb-5 text-primary" />
            <h1 className="text-2xl font-bold tracking-tighter mb-2">You are unsubscribed</h1>
            <p className="text-sm text-muted-foreground">You will not receive further emails from us.</p>
          </>
        )}

        {(state === "invalid" || state === "error") && (
          <>
            <XCircle className="w-12 h-12 mx-auto mb-5 text-destructive" />
            <h1 className="text-2xl font-bold tracking-tighter mb-2">Link not valid</h1>
            <p className="text-sm text-muted-foreground">
              This unsubscribe link is invalid or has expired. Please use the link in your most recent email.
            </p>
          </>
        )}

        <a href="/" className="inline-block mt-8 text-xs text-muted-foreground hover:text-foreground transition-colors">
          Return to approach.live
        </a>
      </div>
    </main>
  );
};

export default Unsubscribe;
