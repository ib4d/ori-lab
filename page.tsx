// src/app/page.tsx
"use client";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { api, ga } from "@/lib/api.mock";
import { ConsultModal } from "@/components/consult-modal";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function NewsletterForm() {
  async function onSubmit(formData: FormData) {
    const email = String(formData.get("email") || "").trim();
    if (!email) return;
    await api.subscribe(email, ["global"]);
    ga.track("newsletter_join", { page: "home" });
    toast.success("Subscribed! Thanks for joining ORI.");
  }
  return (
    <form action={onSubmit} className="flex w-full max-w-xl gap-3">
      <Input name="email" type="email" required placeholder="Enter your email" />
      <Button type="submit">Join newsletter</Button>
    </form>
  );
}

export default function HomePage() {
  useEffect(() => {
    gsap.from(".hero-title", { opacity: 0, y: 50, duration: 1, stagger: 0.2 });
    gsap.from(".hero-buttons", { opacity: 0, y: 30, duration: 1, delay: 0.5 });
    gsap.from(".card", {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".cards-section",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <section className="grid items-center gap-8 py-10 md:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold md:text-5xl">
              <span className="hero-title">ORI Craft Labs</span>
              <span className="hero-title block text-[var(--brilliant-rose)]">
                Wellness • Culture • Food
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              A Cuban–Polish hub for healthier living: physio-safe movement,
              real-food nutrition, Spanish & culture workshops, and a tasty
              meal pilot in Poznań.
            </p>
            <div className="hero-buttons flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/wellness" target="_blank" rel="noopener noreferrer">
                  Explore Wellness
                </Link>
              </Button>
              <Button asChild size="lg">
                <Link href="/culture" target="_blank" rel="noopener noreferrer">
                  Explore Culture
                </Link>
              </Button>
              <Button asChild size="lg">
                <Link href="/food" target="_blank" rel="noopener noreferrer">
                  Explore Food
                </Link>
              </Button>
              <ConsultModal />
            </div>
            <div className="pt-2">
              <NewsletterForm />
            </div>
          </div>
          <div className="aspect-[4/3] rounded-2xl border bg-white/50 shadow-sm" />
        </section>

        <section className="cards-section grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Wellness",
              desc:
                "Physiotherapy & diet tailored to you, plus Afro-Cuban dance-safe, beginner-friendly, and fun.",
              color: "var(--card-brilliant-rose)",
            },
            {
              title: "Culture",
              desc:
                "Spanish you’ll actually use, dance basics for adults, and creative workshops for kids.",
              color: "var(--card-brilliant-rose)",
            },
            {
              title: "Food",
              desc:
                "Healthy Cuban-Polish pilot: join the Poznań tasting waitlist and help shape the menu.",
              color: "var(--card-brilliant-rose)",
            },
          ].map((c) => (
            <div key={c.title} className="card rounded-2xl border bg-[var(--violet-jtc)]/20 p-6 shadow-sm" style={{borderColor: c.color, boxShadow: `0 4px 6px -1px ${c.color}20, 0 2px 4px -1px ${c.color}10`}}>
              <h3 className="mb-1 text-xl font-semibold" style={{color: c.color}}>{c.title}</h3>
              <p className="mb-4 text-sm text-muted-foreground">{c.desc}</p>
              <Button asChild>
                <Link href={`/${c.title.toLowerCase()}`} target="_blank" rel="noopener noreferrer">
                  Visit {c.title}
                </Link>
              </Button>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
