import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { UseCasesExplorer } from "@/components/use-cases-explorer";
import { BreadcrumbJsonLd } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Client work and SaaS platforms built by RweruSynapse — Masata, REPRA, Hesabu, Razorbook, GAG Church Rwanda, Hema, SoundRent, Ibara, ZMK Group, New Jerusalem Church, Eza Hotel, and more.",
  alternates: { canonical: "/use-cases" },
  openGraph: {
    title: "Work | RweruSynapse",
    description:
      "Client work and SaaS platforms built by RweruSynapse — Masata, REPRA, Hesabu, Razorbook, GAG Church Rwanda, Hema, SoundRent, Ibara, ZMK Group, New Jerusalem Church, Eza Hotel, and more.",
    url: "/use-cases",
  },
};

export default function UseCasesPage() {
  return (
    <>
      <Header />
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Work", href: "/use-cases" }]} />
      <main>
        <UseCasesExplorer />
      </main>
      <Footer />
    </>
  );
}
