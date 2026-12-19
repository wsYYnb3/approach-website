import { useEffect, useMemo, useState } from "react";
import { Download, Loader2, LogOut, ShieldAlert } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import * as XLSX from "xlsx";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import approachLogo from "@/assets/approach-logo.png";


type Lead = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  whatsapp: string | null;
  location: string;
  accredited: string;
  investment_amount: string | null;
  timeline: string;
  capital_ready: string;
  created_at: string;
};

const labels: Record<string, string> = {
  yes_over_1m: "Over $1M",
  no_under_1m: "Under $1M",
  "50k_plus": "$50,000+",
  "100k_plus": "$100,000+",
  "250k_plus": "$250,000+",
  "1m_plus": "$1 million+",
  now: "Now",
  "30_days": "30 days",
  "60_days": "60 days",
  beyond_60_days: "Beyond 60 days",
  liquid_now: "Liquid now",
  needs_time: "Needs time",
};

const AdminLeads = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [monthFilter, setMonthFilter] = useState("all");

  const monthKey = (iso: string) => iso.slice(0, 7);
  const monthLabel = (key: string) =>
    new Date(`${key}-01T00:00:00Z`).toLocaleDateString(undefined, {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

  const months = useMemo(
    () => Array.from(new Set(leads.map((l) => monthKey(l.created_at)))).sort().reverse(),
    [leads],
  );

  const visibleLeads = useMemo(
    () => (monthFilter === "all" ? leads : leads.filter((l) => monthKey(l.created_at) === monthFilter)),
    [leads, monthFilter],
  );

  const exportExcel = () => {
    const rows = visibleLeads.map((lead) => ({
      Name: lead.full_name,
      Email: lead.email,
      Phone: lead.phone,
      WhatsApp: lead.whatsapp ?? "",
      Location: lead.location,
      "Net worth": labels[lead.accredited] ?? lead.accredited,
      Amount: lead.investment_amount ? labels[lead.investment_amount] ?? lead.investment_amount : "",
      Timeline: labels[lead.timeline] ?? lead.timeline,
      Capital: labels[lead.capital_ready] ?? lead.capital_ready,
      Month: monthLabel(monthKey(lead.created_at)),
      Submitted: new Date(lead.created_at).toLocaleString(),
    }));
    const sheet = XLSX.utils.json_to_sheet(
      rows.length
        ? rows
        : [
            {
              Name: "",
              Email: "",
              Phone: "",
              WhatsApp: "",
              Location: "",
              "Net worth": "",
              Amount: "",
              Timeline: "",
              Capital: "",
              Month: "",
              Submitted: "",
            },
          ],
    );
    sheet["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { c: 0, r: 0 }, e: { c: 9, r: rows.length } }) };
    sheet["!cols"] = [22, 26, 16, 16, 20, 14, 14, 14, 16, 22].map((wch) => ({ wch }));
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Investor leads");
    const suffix = monthFilter === "all" ? "all" : monthFilter;
    XLSX.writeFile(book, `investor-leads-${suffix}.xlsx`);
  };


  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(null);
      setLeads([]);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoadingLeads(true);
      await supabase.rpc("claim_admin");
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin");
      const admin = !!roles && roles.length > 0;
      if (cancelled) return;
      setIsAdmin(admin);
      if (admin) {
        const { data } = await supabase
          .from("investor_leads")
          .select("*")
          .order("created_at", { ascending: false });
        if (!cancelled) setLeads((data as Lead[]) ?? []);
      }
      if (!cancelled) setLoadingLeads(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [session]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    setNotice("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setAuthBusy(false);
    if (error) setAuthError(error.message);
  };

  const signUp = async () => {
    setAuthBusy(true);
    setAuthError("");
    setNotice("");
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    });
    setAuthBusy(false);
    if (error) {
      setAuthError(error.message);
      return;
    }
    setNotice("Check your inbox to confirm the address, then sign in.");
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6">
        <form onSubmit={signIn} className="w-full max-w-sm glass rounded-2xl p-8 border border-border/50">
          <img src={approachLogo} alt="Approach" className="w-12 h-12 rounded-xl mb-5" />
          <h1 className="text-2xl font-bold tracking-tighter">Investor leads</h1>
          <p className="text-sm text-muted-foreground mt-1.5">Private access for the Approach team.</p>

          <div className="mt-6 space-y-4">
            <div>
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5"
                autoComplete="email"
              />
            </div>
            <div>
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5"
                autoComplete="current-password"
              />
            </div>
            {authError && <p className="text-sm text-destructive">{authError}</p>}
            {notice && <p className="text-sm text-primary">{notice}</p>}
            <Button type="submit" className="w-full rounded-full" disabled={authBusy}>
              {authBusy && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Sign in
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full rounded-full"
              onClick={signUp}
              disabled={authBusy}
            >
              Create the admin account
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-6 py-14">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <img src={approachLogo} alt="Approach" className="w-10 h-10 rounded-xl" />
            <div>
              <h1 className="text-2xl font-bold tracking-tighter">Investor leads</h1>
              <p className="text-sm text-muted-foreground">{session.user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isAdmin && leads.length > 0 && (
              <>
                <Select value={monthFilter} onValueChange={setMonthFilter}>
                  <SelectTrigger className="w-[190px] rounded-full">
                    <SelectValue placeholder="All months" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All months</SelectItem>
                    {months.map((m) => (
                      <SelectItem key={m} value={m}>
                        {monthLabel(m)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button className="rounded-full" onClick={exportExcel}>
                  <Download className="w-4 h-4 mr-2" />
                  Excel
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              className="rounded-full"
              onClick={() => supabase.auth.signOut()}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign out
            </Button>
          </div>
        </header>

        {loadingLeads ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading
          </div>
        ) : isAdmin === false ? (
          <div className="glass rounded-2xl p-8 border border-border/50 flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-destructive shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold">No access</h2>
              <p className="text-sm text-muted-foreground mt-1">
                This account is not authorised to view investor leads.
              </p>
            </div>
          </div>
        ) : visibleLeads.length === 0 ? (
          <p className="text-muted-foreground">No leads yet.</p>
        ) : (
          <div className="glass rounded-2xl border border-border/50 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b border-border/50">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Email</th>
                  <th className="p-4 font-medium">Phone</th>
                  <th className="p-4 font-medium">WhatsApp</th>
                  <th className="p-4 font-medium">Location</th>
                  <th className="p-4 font-medium">Net worth</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Timeline</th>
                  <th className="p-4 font-medium">Capital</th>
                  <th className="p-4 font-medium">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {visibleLeads.map((lead) => (

                  <tr key={lead.id} className="border-b border-border/30 last:border-0">
                    <td className="p-4 whitespace-nowrap">{lead.full_name}</td>
                    <td className="p-4 whitespace-nowrap">{lead.email}</td>
                    <td className="p-4 whitespace-nowrap">{lead.phone}</td>
                    <td className="p-4 whitespace-nowrap">{lead.whatsapp ?? "-"}</td>
                    <td className="p-4">{lead.location}</td>
                    <td className="p-4 whitespace-nowrap">{labels[lead.accredited] ?? lead.accredited}</td>
                    <td className="p-4 whitespace-nowrap">{lead.investment_amount ? labels[lead.investment_amount] ?? lead.investment_amount : "-"}</td>
                    <td className="p-4 whitespace-nowrap">{labels[lead.timeline] ?? lead.timeline}</td>
                    <td className="p-4 whitespace-nowrap">{labels[lead.capital_ready] ?? lead.capital_ready}</td>
                    <td className="p-4 whitespace-nowrap text-muted-foreground">
                      {new Date(lead.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminLeads;
