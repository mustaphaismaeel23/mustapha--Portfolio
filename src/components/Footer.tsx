import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <a className="wordmark" href="#home" aria-label="Dev.Musteey home">
            <Image
              src="/dev-musteey-logo.png"
              alt="Dev.Musteey"
              width={176}
              height={46}
              className="brand-logo brand-logo-footer"
            />
          </a>
          <p>Building solutions. Creating impact.</p>
        </div>
        <div className="footer-right">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <a href="#home">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </footer>
  );
}