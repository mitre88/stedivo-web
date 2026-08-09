import Image from "next/image";
import {ArrowDown, Check, LockKeyhole, Route, ShieldCheck} from "lucide-react";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {MotionReveal} from "@/components/motion-reveal";
import {DeferredCadenceMotion} from "@/components/deferred-cadence-motion";
import {PhoneShot} from "@/components/phone-shot";
import {Button} from "@/components/ui/button";
import {Link} from "@/i18n/navigation";

type Feature = {kicker: string; title: string; body: string};
type RailStep = {number: string; title: string; body: string};

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const features = t.raw("features.items") as Feature[];
  const railSteps = t.raw("rail.steps") as RailStep[];

  return (
    <>
      <section className="relative border-b border-[var(--divider)] bg-[#101313] text-[#F4F3EE]">
        <div className="cadence-grid absolute inset-0 opacity-[0.08]" aria-hidden="true" />
        <div className="section-shell relative grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 md:grid-cols-[minmax(0,1fr)_minmax(300px,0.68fr)] md:py-20 lg:gap-20">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <Image src="/icon.png" alt="" width={52} height={52} priority className="rounded-[13px]" />
              <span translate="no" className="text-sm font-bold tracking-[0.15em] text-[#F4F3EE]">STEDIVO</span>
            </div>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="mt-5 max-w-4xl text-balance text-5xl font-semibold leading-[1.03] sm:text-6xl lg:text-7xl">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-[#B7BCB8] sm:text-xl">
              {t("hero.body")}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild>
                <Link href="#product">
                  {t("hero.cta")}
                  <ArrowDown aria-hidden="true" className="size-4" />
                </Link>
              </Button>
              <span className="text-sm text-[#A9AFAB]">{t("hero.availability")}</span>
            </div>
            <div className="mt-10 grid max-w-2xl gap-3 border-t border-white/15 pt-6 sm:grid-cols-3">
              {[t("hero.proofOne"), t("hero.proofTwo"), t("hero.proofThree")].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm leading-6 text-[#D5D7D3]">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#FF7840]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm justify-self-center md:justify-self-end">
            <div className="absolute -left-8 top-16 hidden h-72 w-px bg-[#FF7840] md:block" aria-hidden="true">
              <span className="absolute -left-[5px] top-0 size-[11px] rounded-full bg-[#FF7840]" />
              <span className="absolute -left-[5px] top-1/2 size-[11px] rounded-full border-2 border-[#A9AFAB] bg-[#101313]" />
              <span className="absolute -left-[5px] bottom-0 size-[11px] rounded-full border-2 border-[#A9AFAB] bg-[#101313]" />
            </div>
            <PhoneShot src="/screenshots/today-dark.png" alt={t("screens.todayAlt")} />
          </div>
        </div>
      </section>

      <section id="product" className="scroll-mt-24 py-20 sm:py-28">
        <div className="section-shell">
          <MotionReveal className="max-w-3xl">
            <p className="eyebrow">{t("features.eyebrow")}</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">{t("features.title")}</h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-[var(--ink-secondary)]">{t("features.body")}</p>
          </MotionReveal>
          <div className="mt-14 grid gap-0 border-t border-[var(--divider)] lg:grid-cols-2">
            {features.map((feature, index) => (
              <MotionReveal
                key={feature.title}
                delay={index * 0.05}
                className="border-b border-[var(--divider)] py-8 lg:odd:pr-10 lg:even:border-l lg:even:pl-10"
              >
                <p className="font-mono text-xs font-semibold text-[var(--ember)]">0{index + 1} · {feature.kicker}</p>
                <h3 className="mt-4 text-2xl font-semibold">{feature.title}</h3>
                <p className="mt-3 max-w-xl text-pretty leading-7 text-[var(--ink-secondary)]">{feature.body}</p>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--divider)] bg-[var(--surface)] py-20 sm:py-28">
        <div className="section-shell grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <MotionReveal className="mx-auto w-full max-w-[21rem]">
            <PhoneShot src="/screenshots/plan-light.png" alt={t("screens.planAlt")} />
          </MotionReveal>
          <div>
            <MotionReveal>
              <Route aria-hidden="true" className="size-7 text-[var(--ember)]" />
              <p className="eyebrow mt-7">{t("rail.eyebrow")}</p>
              <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">{t("rail.title")}</h2>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-[var(--ink-secondary)]">{t("rail.body")}</p>
            </MotionReveal>
            <div className="relative mt-10 border-l border-[var(--divider)] pl-8">
              {railSteps.map((step, index) => (
                <MotionReveal key={step.number} className="relative pb-9 last:pb-0" delay={index * 0.05}>
                  <span className="absolute -left-[38px] top-1 grid size-5 place-items-center rounded-full border-4 border-[var(--surface)] bg-[var(--ember)]" aria-hidden="true" />
                  <p className="font-mono text-xs font-semibold text-[var(--ember)]">{step.number}</p>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 max-w-xl leading-7 text-[var(--ink-secondary)]">{step.body}</p>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <MotionReveal className="lg:order-2">
            <PhoneShot src="/screenshots/workout-light.png" alt={t("screens.workoutAlt")} className="mx-auto" />
          </MotionReveal>
          <MotionReveal className="lg:order-1">
            <ShieldCheck aria-hidden="true" className="size-7 text-[var(--ready)]" />
            <p className="eyebrow mt-7">{t("control.eyebrow")}</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">{t("control.title")}</h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-[var(--ink-secondary)]">{t("control.body")}</p>
            <ul className="mt-8 grid gap-4">
              {(t.raw("control.points") as string[]).map((point) => (
                <li key={point} className="flex gap-3 border-t border-[var(--divider)] pt-4 leading-7">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--ready)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-6 text-[var(--ink-secondary)]">{t("control.disclaimer")}</p>
          </MotionReveal>
        </div>
      </section>

      <section className="border-t border-[var(--divider)] bg-[#101313] py-20 text-[#F4F3EE] sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <MotionReveal>
            <LockKeyhole aria-hidden="true" className="size-8 text-[#FF7840]" />
            <p className="eyebrow mt-7">{t("privacy.eyebrow")}</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">{t("privacy.title")}</h2>
          </MotionReveal>
          <MotionReveal>
            <p className="max-w-2xl text-pretty text-lg leading-8 text-[#B7BCB8]">{t("privacy.body")}</p>
            <DeferredCadenceMotion />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {(t.raw("privacy.points") as string[]).map((point) => (
                <div key={point} className="border-t border-white/15 pt-4 text-sm leading-6 text-[#D5D7D3]">{point}</div>
              ))}
            </div>
            <Button asChild variant="outline" className="mt-8 border-white/25 text-[#F4F3EE] hover:bg-white/10">
              <Link href="/privacy">{t("privacy.cta")}</Link>
            </Button>
          </MotionReveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <MotionReveal className="section-shell text-center">
          <p className="eyebrow">{t("final.eyebrow")}</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-4xl font-semibold leading-tight sm:text-5xl">{t("final.title")}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-8 text-[var(--ink-secondary)]">{t("final.body")}</p>
          <Button asChild variant="outline" className="mt-8">
            <Link href="/support">{t("final.cta")}</Link>
          </Button>
        </MotionReveal>
      </section>
    </>
  );
}
