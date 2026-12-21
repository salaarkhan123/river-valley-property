import { MobileBookBar } from "@/components/MobileBookBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  const phone = process.env.NEXT_PUBLIC_PHONE;
  const email = process.env.NEXT_PUBLIC_EMAIL;
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader phone={phone} />
      <main id="main" className="site flex-1">
        {children}
      </main>
      <SiteFooter phone={phone} email={email} />
      <MobileBookBar phone={phone} />
    </>
  );
}
