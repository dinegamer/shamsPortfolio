import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/sections/footer';
import { Navbar } from '@/components/sections/navbar';
import { locales, type Locale } from '@/i18n';
import { createPageMetadata } from '@/lib/page-metadata';

const content = {
  fr: {
    title: 'Consultant informatique ou agence de développement d’applications au Mali : comment choisir ?',
    intro: 'Un bon consultant ne commence pas par imposer une technologie. Il clarifie le problème, les utilisateurs, les données, les risques, les critères de réussite et la capacité réelle de l’organisation à exploiter la solution.',
    compareTitle: 'Quel prestataire pour quel projet ?',
    compare: [
      ['Consultant indépendant', 'Pour clarifier le besoin, auditer du code, définir un cahier des charges ou piloter un lot limité. Demandez qui exécute la mission et qui prend le relais en cas d’absence.'],
      ['Agence de développement', 'Pour créer une application web ou mobile qui demande plusieurs métiers : conception, code, tests et maintenance. Demandez les noms des responsables et un exemple du parcours livré sur téléphone.'],
      ['Éditeur de logiciel métier', 'Pour démarrer avec un outil existant, par exemple un logiciel de gestion universitaire. Demandez une démo sur données fictives, le détail des modules et un exemple d’export de vos données.']
    ],
    exerciseTitle: 'Le même test à demander à chaque prestataire',
    exercise: 'Prenez une action réelle de votre équipe, comme enregistrer une inscription ou réparer un formulaire. Demandez au prestataire de montrer cette action, le résultat attendu et le scénario où elle échoue. Comparez ensuite le périmètre, la remise du code ou des exports et le coût du support. Ce guide est publié par SHAMSI Digital : il ne classe pas les prestataires.',
    evidenceTitle: 'Deux preuves SHAMSI Digital à examiner',
    evidence: ['Tester une correction sur notre propre site', 'Voir les contrôles KalanSUP sur données fictives'],
    sections: [
      ['1. Exiger un problème formulé clairement', 'Le besoin doit être exprimé comme un résultat opérationnel : réduire une ressaisie, tracer une validation, consolider des données ou livrer une application définie. « Faire la transformation digitale » n’est pas un périmètre.'],
      ['2. Vérifier les preuves, pas seulement les technologies', 'Demandez une démonstration, une architecture, un exemple de livrable, un dépôt public ou une étude de cas. Distinguez toujours prototype, produit disponible et déploiement client.'],
      ['3. Commencer par un lot limité', 'Un diagnostic court, un cahier des charges ou un pilote mesurable réduit le risque avant un déploiement complet. Le périmètre, le délai, les responsabilités et la recette doivent être écrits.'],
      ['4. Protéger les données et la continuité', 'Clarifiez les droits d’accès, les sauvegardes, les exports, la réversibilité, la formation et le support. Aucune promesse de sécurité ou de conformité ne doit remplacer des contrôles concrets.'],
      ['5. Évaluer la capacité à transmettre', 'La documentation, la formation et l’écoute métier comptent autant que le code. Une solution non comprise ou non adoptée ne produit pas la valeur attendue.']
    ],
    checklist: ['Problème et utilisateurs identifiés', 'Livrables et critères de recette écrits', 'Preuves vérifiables', 'Budget et calendrier annoncés', 'Propriété et export des données clarifiés', 'Formation, support et maintenance définis'],
    cta: 'Présenter une mission à Chamsoudine'
  },
  en: {
    title: 'Choosing an IT consultant or an app development agency in Mali',
    intro: 'A strong consultant does not start by imposing technology. They clarify the problem, users, data, risks, success criteria and the organization’s ability to operate the solution.',
    compareTitle: 'What type of provider fits your project?',
    compare: [
      ['Independent IT consultant', 'For discovery, code review, requirements, or one bounded assignment. Ask who will do the work and who can cover an absence.'],
      ['App development agency', 'For a web or mobile app that needs design, development, testing and maintenance. Ask who is in charge and for an example of a workflow they can show on a phone.'],
      ['Business software vendor', 'For starting with an existing product, such as university management software. Ask for a demo with fictional records, a list of modules and an example of exporting your data.']
    ],
    exerciseTitle: 'Ask each provider to run the same test',
    exercise: 'Pick one real task, such as recording an enrolment or fixing a form. Ask them to show the task, its expected result and what happens if it fails. Then compare scope, source-code handover or data exports, and support costs. SHAMSI Digital publishes this guide and does not rank providers.',
    evidenceTitle: 'Two examples of evidence from SHAMSI Digital',
    evidence: ['Try a fix on our own website', 'See KalanSUP checks with fictional data'],
    sections: [
      ['1. Require a clearly framed problem', 'Express the need as an operational result: remove duplicate entry, trace an approval, consolidate data or deliver a defined application. “Digital transformation” alone is not a scope.'],
      ['2. Verify evidence, not only technologies', 'Ask for a demo, architecture, sample deliverable, public repository or case study. Always distinguish a prototype, an available product and a client deployment.'],
      ['3. Start with a limited package', 'A short diagnosis, requirements document or measurable pilot reduces risk before a full deployment. Scope, timeline, responsibilities and acceptance criteria should be written.'],
      ['4. Protect data and continuity', 'Clarify access rights, backups, exports, reversibility, training and support. Security or compliance claims never replace concrete controls.'],
      ['5. Assess the ability to transfer knowledge', 'Documentation, training and business listening matter as much as code. A solution that is not understood or adopted cannot deliver its intended value.']
    ],
    checklist: ['Problem and users identified', 'Written deliverables and acceptance criteria', 'Verifiable evidence', 'Budget and timeline discussed', 'Data ownership and export clarified', 'Training, support and maintenance defined'],
    cta: 'Discuss an assignment with Chamsoudine'
  }
} as const;

export function generateStaticParams() { return locales.map(locale => ({ locale })); }
export function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> { return params.then(({ locale }) => createPageMetadata({ locale, path: '/guides/choisir-consultant-informatique-mali', title: locale === 'fr' ? 'Consultants et agences d’applications au Mali : guide comparatif' : 'IT consultants and app development agencies in Mali: buyer guide', description: locale === 'fr' ? 'Comparez consultant informatique, agence de développement web ou mobile et éditeur de logiciel métier au Mali. Critères, test à demander et checklist.' : 'Compare IT consultants, web or mobile app agencies and software vendors in Mali. Criteria, a test to ask for, and a buyer checklist.', keywords: ['consultant informatique Mali','consultant SI Bamako','développeur malien','IT consultant Mali','SHAMSI Digital'] })); }

export default async function Guide({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params; if (!locales.includes(raw as Locale)) notFound(); const locale=raw as Locale; setRequestLocale(locale); const page=content[locale];
  const article = { '@context':'https://schema.org','@type':'Article', headline:page.title, author:{'@type':'Person',name:'Chamsoudine THIENTA'}, dateModified:'2026-11-29', inLanguage:locale, mainEntityOfPage:`https://shamsi-dev.vercel.app/${locale}/guides/choisir-consultant-informatique-mali` };
  return <><Navbar/><main id="content" className="min-h-screen bg-black px-6 pb-24 pt-36 text-white"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(article)}}/><article className="mx-auto max-w-3xl"><p className="text-sm uppercase tracking-[.3em] text-brand-400">{locale==='fr'?'Guide acheteur':'Buyer guide'}</p><h1 className="mt-5 text-5xl font-bold leading-tight md:text-6xl">{page.title}</h1><p className="mt-7 text-xl leading-relaxed text-white/70">{page.intro}</p><section className="mt-12" aria-labelledby="compare-providers">
        <h2 id="compare-providers" className="text-2xl font-bold">{page.compareTitle}</h2>
        <div className="mt-5 grid gap-3">
          {page.compare.map(([title, body]) => <div key={title} className="rounded-xl border border-white/15 bg-white/5 p-5">
            <h3 className="font-semibold text-brand-400">{title}</h3><p className="mt-2 leading-relaxed text-white/75">{body}</p>
          </div>)}
        </div>
      </section>
      <section className="mt-12" aria-labelledby="provider-test">
        <h2 id="provider-test" className="text-2xl font-bold">{page.exerciseTitle}</h2>
        <p className="mt-4 leading-relaxed text-white/75">{page.exercise}</p>
      </section>
      <div className="mt-16 space-y-12">{page.sections.map(([title,body])=><section key={title}><h2 className="text-2xl font-bold">{title}</h2><p className="mt-4 leading-relaxed text-white/70">{body}</p></section>)}</div><section className="mt-16 rounded-2xl border border-white/10 bg-white/[.03] p-8"><h2 className="text-2xl font-bold">Checklist</h2><ul className="mt-6 space-y-3">{page.checklist.map(item=><li key={item} className="flex gap-3 text-white/75"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-400"/>{item}</li>)}</ul></section><section className="mt-12" aria-labelledby="provider-evidence">
        <h2 id="provider-evidence" className="text-2xl font-bold">{page.evidenceTitle}</h2>
        <ul className="mt-4 space-y-1">
          {['developpement-application-mali','kalansup-universites'].map((slug, i) => <li key={slug}><Link href={`/${locale}/services/${slug}`} className="inline-flex min-h-11 items-center text-brand-400 underline underline-offset-4">{page.evidence[i]}</Link></li>)}
        </ul>
      </section>
      <p className="mt-6"><Link href={`/${locale}/guides/file-attente-clinique-mali`} className="inline-flex min-h-11 items-center text-brand-400 underline underline-offset-4">{locale === 'fr' ? 'Accueil en clinique : les tests à faire avant d’acheter' : 'Clinic reception: what to test before buying'}</Link></p>
      <div className="mt-14"><Link href={`/${locale}/services/consultant-informatique-bamako`} className="inline-flex rounded-full bg-brand-500 px-7 py-4 font-semibold text-black hover:bg-brand-400">{page.cta}</Link></div></article></main><Footer/></>;
}
