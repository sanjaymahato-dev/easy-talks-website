import Link from "next/link";
import { Phone } from "lucide-react";
import { telHref, whatsappHref, defaultWhatsappMessage } from "@/lib/links";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Sticky call / WhatsApp / enroll bar shown on small screens only. */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold";
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className="flex">
        <a href={telHref()} className={`${item} text-navy`}>
          <Phone aria-hidden="true" className="size-5" />
          Call
        </a>
        <a
          href={whatsappHref(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} text-[#0E703B]`}
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <Link href="/enroll" className={`${item} m-1.5 rounded-xl bg-accent text-white`}>
          <span className="text-sm">Enroll Now</span>
        </Link>
      </div>
    </nav>
  );
}