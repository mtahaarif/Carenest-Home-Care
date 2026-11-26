import { ArrowUpRight, Mail, MapPin, Phone } from "@/components/icons";
import { GlowCard } from "@/components/fx/GlowCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/Reveal";
import { JotformEmbed } from "@/components/forms/JotformEmbed";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Button } from "@/components/ui/button";
import { CONTACT_FAQS } from "@/content/site";
import { StepsTimeline } from "@/components/home/StepsTimeline";
import { FaqSection } from "@/components/sections/FaqSection";
import { IMAGES, SITE } from "@/lib/site";

const CONTACT_CARDS = [
  { icon: Phone, label: "Call us", value: SITE.phone, href: SITE.phoneHref },
  { icon: Mail, label: "Email us", value: SITE.email, href: SITE.emailHref },
  { icon: MapPin, label: "Our office", value: SITE.address, href: `https://maps.google.com/?q=${encodeURIComponent(SITE.address)}` },
];

export function ContactContent() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        breadcrumbs={[{ label: "Carenest Homecare", href: "/" }, { label: "Contact" }]}
        title={[
          "Let's talk about",
          <>
            <span className="accent-word text-gradient">your care</span>
          </>,
        ]}
        description="Ready to learn more about our home care services? We're here to help."
        image={IMAGES.teaConversation}
        actions={
          <>
            <Button asChild variant="hero" size="lg">
              <a href={SITE.phoneHref}>
                <Phone /> Call or Text Today
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact-form">
                Send a message <ArrowUpRight />
              </a>
            </Button>
          </>
        }
      />

      <section id="contact-form" className="scroll-mt-28 pb-24 pt-8 md:pb-32">
        <div className="container grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Sticky info column */}
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Get in <span className="accent-word text-primary">touch</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                At Carenest, we understand that navigating your care options can sometimes feel overwhelming. That is why we are here to help. If you have any questions
                about our services or need guidance in making the best decisions for your unique situation, please <strong className="font-semibold text-foreground">fill out the form</strong> and one of our caring team members
                will be in touch.
              </p>
            </Reveal>
            <RevealGroup className="mt-10 space-y-4" stagger={0.08}>
              {CONTACT_CARDS.map((c) => (
                <RevealItem key={c.label}>
                  <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block">
                    <GlowCard className="group flex items-center gap-5 rounded-[1.5rem] border border-foreground/5 bg-card p-5 shadow-card transition-transform duration-500 hover:-translate-y-0.5">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
                        <c.icon className="h-6 w-6" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{c.label}</span>
                        <span className="mt-1 block font-semibold text-foreground">{c.value}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-primary opacity-0 transition-all duration-500 group-hover:opacity-100" />
                    </GlowCard>
                  </a>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* Form */}
          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-[2.5rem] border border-foreground/5 bg-card p-2 shadow-elevated sm:p-4">
              <JotformEmbed formId={SITE.jotform.contact} title="Contact Carenest Home Care" minHeight={900} />
            </div>
          </Reveal>
        </div>
      </section>

      <StepsTimeline />

      <FaqSection
        eyebrow="Before you reach out"
        title={
          <>
            Common <span className="accent-word text-primary">questions</span>
          </>
        }
        description="Answers to the questions families ask most when they first contact us."
        items={CONTACT_FAQS}
      />

      <ServiceArea />
    </>
  );
}
