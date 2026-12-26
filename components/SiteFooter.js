import { BRAND } from "@/lib/brand";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-brand">{BRAND}</p>
        <p>Beauty &amp; wellness services in Addis Ababa. Sample data only.</p>
      </div>
    </footer>
  );
}