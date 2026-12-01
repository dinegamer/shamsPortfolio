import { whatsappHref } from '@/lib/business';
import { contactHref } from '@/lib/contact-options';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Locale } from '@/i18n';
import { serviceContent, type ServiceSlug } from '@/lib/service-content';
import { personId, organizationId } from '@/lib/structured-data';
import { ServiceEvidence } from '@/components/pages/service-evidence';
import { DeliveryModes } from '@/components/delivery-modes';

export function ServiceDetail({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const page = serviceContent[locale][slug];
  const packageTitleId = slug === 'consultant-si-ong' ? 'reporting-package-title' : 'application-package-title';
  const url = `https://shamsi-dev.vercel.app/${locale}/services/${slug}`;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
    name: page.title, description: page.promise, url,
    provider: { '@id': organizationId }, broker: { '@id': personId },
    areaServed: ['creation-application-sur-mesure-mali', 'developpement-application-mali'].includes(slug)
      ? ['Mali', 'Worldwide (remote development)']
      : ['Mali', 'Guinea', 'Francophone Africa'], inLanguage: locale
  };

  return <main id="content" className="min-h-screen bg-black pt-28 text-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <header className="border-b border-white/10 px-6 pb-20 pt-10">
      <div className="mx-auto max-w-6xl">
        <Link href={`/${locale}#services`} className="inline-flex min-h-11 items-center gap-2 text-sm text-white/65 hover:text-white"><ArrowLeft className="h-4 w-4" />{locale === 'fr' ? 'Retour aux services' : 'Back to services'}</Link>
        <p className="mt-12 text-sm uppercase tracking-[0.3em] text-brand-400">{page.eyebrow}</p>
        <h1 className="mt-4 max-w-5xl text-5xl font-bold leading-tight md:text-7xl">{page.title}</h1>
        <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/70 md:text-xl">{page.promise}</p>
        <ServiceContact locale={locale} slug={slug} />
        {page.contactSafety ? <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/65">{page.contactSafety}</p> : null}
      </div>
    </header>
    {slug === 'kalansup-universites' ? <ServiceEvidence locale={locale} kind="campus" /> : null}
    {slug === 'developpement-application-mali' ? <ServiceEvidence locale={locale} kind="reprise" /> : null}
    {slug === 'creation-application-sur-mesure-mali' ? <section className="mx-auto max-w-6xl space-y-5 px-6 pt-14" aria-labelledby="custom-app-evidence">
      <h2 id="custom-app-evidence" className="text-2xl font-semibold">{locale === 'fr' ? 'Deux exemples de parcours à examiner' : 'Two example workflows to review'}</h2>
      <ul className="list-disc space-y-3 pl-5 text-white/75">
        <li><Link className="text-brand-400 underline" href={`/${locale}/projects/kalansup`}>KalanSUP</Link>{locale === 'fr' ? ' : gestion universitaire, démonstrations sur données fictives.' : ': university management, with demonstrations using fictional data.'}</li>
        <li><Link className="text-brand-400 underline" href={`/${locale}/projects/digital-queue`}>{locale === 'fr' ? 'Prototype de file d’attente' : 'Digital queue prototype'}</Link>{locale === 'fr' ? ' : parcours de prise en charge illustré dans un contexte bancaire.' : ': queue workflows illustrated in a banking context.'}</li>
      </ul>
      <Link className="inline-flex min-h-11 items-center text-brand-400 underline" href={`/${locale}/services/developpement-application-mali`}>{locale === 'fr' ? 'Vous avez déjà une application bloquée ? Voir le service de reprise.' : 'Already have a stalled application? See the recovery service.'}</Link>
    </section> : null}
    {slug === 'developpement-application-mali' ? <div className="mx-auto max-w-6xl px-6 pt-8"><Link className="inline-flex min-h-11 items-center text-brand-400 underline" href={`/${locale}/services/creation-application-sur-mesure-mali`}>{locale === 'fr' ? 'Vous partez de zéro ? Voir la création d’application sur mesure.' : 'Starting from scratch? See custom application development.'}</Link></div> : null}
    <section className="px-6 py-20"><div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
      <Block title={locale === 'fr' ? 'Pour qui ?' : 'Who is it for?'}><p>{page.audience}</p></Block>
      <Block title={locale === 'fr' ? 'Problèmes traités' : 'Problems addressed'}><List items={page.pains} /></Block>
      <Block title={locale === 'fr' ? 'Livrables possibles' : 'Possible deliverables'}><List items={page.deliverables} /></Block>
      <Block title={locale === 'fr' ? 'Preuve et limites' : 'Evidence and limits'}><p>{page.proof}</p></Block>
    </div></section>
    {page.starterPackage ? <section aria-labelledby={packageTitleId} className="px-6 pb-20">
      <div className="mx-auto max-w-6xl rounded-2xl border border-brand-400/25 bg-brand-500/5 p-6 md:p-10">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-400">{locale === 'fr' ? 'Premier lot proposé' : 'Suggested first package'}</p>
        <h2 id={packageTitleId} className="mt-3 text-3xl font-bold">{page.starterPackage.title}</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-white/70">{page.starterPackage.scope}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div><h3 className="mb-4 font-semibold">{locale === 'fr' ? 'Livrables du lot' : 'Package deliverables'}</h3><List items={page.starterPackage.deliverables} /></div>
          <div><h3 className="mb-4 font-semibold">{locale === 'fr' ? 'Périmètre et conditions' : 'Scope and conditions'}</h3><p className="leading-relaxed text-white/70">{page.starterPackage.limits}</p></div>
        </div>
        <p className="mt-8 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/65">{page.starterPackage.preparation}</p>
        <ServiceContact locale={locale} slug={slug} />
      </div>
    </section> : null}
    {page.example ? <section aria-labelledby="service-example-title" className="px-6 pb-20">
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-10">
        <h2 id="service-example-title" className="text-3xl font-bold">{page.example.title}</h2>
        <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-white/70">
          <p>{page.example.context}</p>
          <p>{page.example.change}</p>
          <p>{page.example.verification}</p>
          <p>{page.example.limits}</p>
        </div>
        <a href={page.example.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-400 hover:text-brand-300">{page.example.sourceLabel}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></a>
      </div>
    </section> : null}
    {page.questions ? <section aria-labelledby="service-questions-title" className="px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="service-questions-title" className="text-3xl font-bold">{locale === 'fr' ? 'Questions avant de reprendre une application' : 'Questions before taking over an application'}</h2>
        <dl className="mt-8 grid gap-8 md:grid-cols-2">
          {page.questions.map(({ question, answer }) => <div key={question}>
            <dt className="text-lg font-semibold">{question}</dt>
            <dd className="mt-3 leading-relaxed text-white/70">{answer}</dd>
          </div>)}
        </dl>
      </div>
    </section> : null}
    {['consultant-informatique-bamako', 'developpement-application-mali', 'consultant-si-ong'].includes(slug) ? <div className="mx-auto max-w-6xl px-6 pb-20"><DeliveryModes locale={locale} /></div> : null}
    {slug === 'consultant-informatique-bamako' ? <div className="mx-auto max-w-6xl px-6 pb-10">
      <Link href={`/${locale}/services/developpement-application-mali`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-400 underline underline-offset-4">
        {locale === 'fr' ? 'Application bloquée à Bamako : voir le service de reprise et son test public' : 'Stalled app in Bamako? See the takeover service and public test'}
        <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
      </Link>
    </div> : null}
    {slug === 'consultant-informatique-bamako' ? <section className="px-6 pb-20"><div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10"><p className="text-sm uppercase tracking-[0.25em] text-brand-400">{locale === 'fr' ? 'Ressource acheteur' : 'Buyer resource'}</p><h2 className="mt-3 text-2xl font-bold">{locale === 'fr' ? 'Comment choisir un consultant informatique au Mali ?' : 'How to choose an IT consultant in Mali'}</h2><p className="mt-3 max-w-3xl text-white/65">{locale === 'fr' ? 'Un guide transparent sur les preuves, le cadrage, les données, les pilotes et la recette — même si vous choisissez un autre prestataire.' : 'A transparent guide to evidence, scoping, data, pilots and acceptance — even if you select another provider.'}</p><Link href={`/${locale}/guides/choisir-consultant-informatique-mali`} className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-400 hover:text-brand-300">{locale === 'fr' ? 'Lire le guide' : 'Read the guide'}<ArrowRight className="h-4 w-4"/></Link></div></section> : null}
    {slug === 'kalansup-universites' && (
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <Link href={`/${locale}/projects/kalansup`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-400 underline underline-offset-4 hover:text-brand-300">
          {locale === 'fr' ? 'Voir le cas projet KalanSUP' : 'See the KalanSUP case study'}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    )}
    <section id="demande" className="border-y border-white/10 bg-neutral-950 px-6 py-20 text-center">
      <div className="mx-auto max-w-3xl"><p className="text-sm uppercase tracking-[0.3em] text-brand-400">{locale === 'fr' ? 'Première étape' : 'First step'}</p><h2 className="mt-4 text-3xl font-bold">{page.firstStep}</h2>
      <p className="mt-5 text-white/60">{locale === 'fr' ? 'Décrivez simplement votre besoin. Le calendrier et le budget pourront être précisés ensemble.' : 'Simply describe your needs. We can work out the timeline and budget together.'}</p>
      <ServiceContact locale={locale} slug={slug} centered /></div>
    </section>
  </main>;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) { return <section><h2 className="text-sm uppercase tracking-[0.25em] text-brand-400">{title}</h2><div className="mt-4 leading-relaxed text-white/70">{children}</div></section>; }
function List({ items }: { items: string[] }) { return <ul className="space-y-3">{items.map(item => <li key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-400" />{item}</li>)}</ul>; }

function ServiceContact({ locale, slug, centered = false }: { locale: Locale; slug: ServiceSlug; centered?: boolean }) {
  const page = serviceContent[locale][slug];
  const isWhatsApp = Boolean(page.whatsappMessage);
  return <div className={`mt-8 flex flex-wrap items-center gap-4${centered ? ' justify-center' : ''}`}>
    <a
      href={isWhatsApp ? whatsappHref(locale, false, page.whatsappMessage) : contactHref(locale, { service: slug })}
      target={isWhatsApp ? '_blank' : undefined}
      rel={isWhatsApp ? 'noopener noreferrer' : undefined}
      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-black hover:bg-brand-400"
    >{page.cta}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></a>
    {isWhatsApp ? <a href={contactHref(locale, { service: slug })} className="inline-flex min-h-11 items-center text-sm text-white/75 underline underline-offset-4 hover:text-white">{locale === 'fr' ? 'Préférer le formulaire' : 'Use the contact form instead'}</a> : null}
  </div>;
}
