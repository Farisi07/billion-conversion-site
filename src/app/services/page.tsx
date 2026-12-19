import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceGroups, servicesInGroup } from "@/lib/content";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";
import { CtaPanel, PageHero, icons } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { PageFaqs } from "@/components/PageFaqs";

export const metadata = buildMetadata({
  title: "Growth Marketing, AI & Software Services",
  description: "Growth marketing, performance marketing, SEO/AEO/GEO, CRO, AI automation, AI integration, website, Shopify and custom software development from Billion Conversion.",
  path: "/services/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services/" },
];

export default function ServicesIndex() {
  return (
    <>
      <PageHero eyebrow="Services" title="Marketing, AI and software services that attract, convert and scale customers." intro="Growth, intelligence and technology, connected. Choose a single service or combine them into one plan. Every engagement is custom-quoted to your goals and markets." crumbs={crumbs} />
      {serviceGroups.map((g, gi) => (
      <section key={g.key} className={gi === 0 ? "container-site pt-20 pb-6" : "container-site py-6"}>
        <h2 className="font-display text-2xl font-bold" data-reveal>{g.label}</h2>
        <p className="mt-2 max-w-2xl text-ivory/70" data-reveal>{g.intro}</p>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {servicesInGroup(g.key).map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.slug} data-reveal style={{ ["--reveal-i" as string]: i % 2 }}>
                <Link href={`/services/${s.slug}/`} className="card group flex h-full gap-5 p-7 hover:border-emerald/60">
                  <Icon aria-hidden className="size-8 shrink-0 text-emerald" strokeWidth={1.6} />
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-4 font-display text-xl font-bold">
                      {s.slug === "performance-marketing" ? "Performance Marketing" : s.name}
                      <ArrowUpRight aria-hidden className="size-5 text-emerald transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-2 block leading-relaxed text-ivory/70">{s.short}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      ))}
      <div className="pb-14" />
      <PageFaqs path="/services/" title="Questions about our services" />
      <CtaPanel />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
