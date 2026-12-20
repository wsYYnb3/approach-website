import SupportDialog from "@/components/SupportDialog";
import { COMPANY_NAME, EMAIL } from "@/lib/company";

const linkClass = "text-sm text-muted-foreground hover:text-foreground transition-colors duration-300";

const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a href="/legal/privacy" className={linkClass}>Privacy</a>
            <a href="/legal/terms" className={linkClass}>Terms</a>
            <a href="/child-safety" className={linkClass}>Child safety</a>
            <a href="/delete-account" className={linkClass}>Delete account</a>
            <SupportDialog />
            <a href={`mailto:${EMAIL}`} className={linkClass}>
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
