import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/sections/footer';
import { Navbar } from '@/components/sections/navbar';
import { locales, type Locale } from '@/i18n';
import { createPageMetadata } from '@/lib/page-metadata';
import { siteUrl } from '@/lib/portfolio-content';

const path = '/guides/file-attente-clinique-mali';
const content = {
  fr: {
    eyebrow: 'Guide pratique · Accueil administratif',
    title: 'File d’attente en clinique au Mali : les tests à faire avant d’acheter',
    description: 'Comparez une file d’attente locale et une prise de ticket à distance. Testez une coupure Internet, un téléphone en 4G et les informations affichées au guichet.',
    beforeTitle: 'Quel mode choisir pour votre accueil ?',
    modes: [
      ['Local : tickets sur place', 'Le guichet et l’écran d’appel utilisent le réseau interne. Une coupure du lien Internet n’est pas une coupure du réseau local ni du courant. Vérifiez ce qui reste utilisable et prévoyez une procédure papier si le réseau interne ou l’alimentation tombe.'],
      ['Connecté : tickets depuis l’extérieur', 'Une personne peut demander un ticket depuis un téléphone, hors du Wi-Fi de la clinique, si le service est accessible. Clarifiez les horaires, le délai d’arrivée et le traitement des absences. Un ticket n’est pas un rendez-vous médical.']
    ],
    testTitle: 'Trois tests à faire avec le responsable de l’accueil',
    tests: [
      ['Coupez Internet, pas le réseau interne.', 'Sur des appareils de test, créez et appelez les tickets fictifs A-001 et A-002. Le guichet et l’écran doivent rester d’accord. Notez qui passe en mode papier si le réseau interne ne répond plus.'],
      ['Passez sur les données mobiles.', 'Désactivez le Wi-Fi du téléphone. Créez un ticket fictif, vérifiez qu’il apparaît au bon guichet et notez ce que voit la personne si la connexion ou le service est indisponible. Ce test est à refaire sur le réseau réel du pilote.'],
      ['Vérifiez l’écran public et les droits.', 'L’écran doit afficher le numéro et l’orientation utiles, jamais un diagnostic, un motif de visite ni un résultat de laboratoire. Demandez qui peut appeler, annuler un ticket ou consulter le journal.']
    ],
    pilotTitle: 'Un pilote : un guichet, un responsable, un critère de décision',
    pilot: 'Avant le pilote, comptez les tickets et relevez le délai médian entre émission et appel sur deux créneaux comparables. Comparez ensuite les mêmes mesures, notez les interruptions, et demandez à l’équipe si elle peut reprendre la main sans aide. Fixez avec le responsable le seuil qui justifiera de poursuivre.',
    proofTitle: 'Ce que SHAMSI Digital a testé sur Kabala',
    proof: 'La recette Windows en HTTPS local a validé 31 contrôles sur des données fictives. Deux installations de test simultanées ont gardé leurs tickets séparés. Ce résultat n’est ni un déploiement chez un client ni un test d’accès public sur un téléphone en 4G. Kabala vise l’accueil administratif non urgent, pas le triage ni les dossiers médicaux.',
    checklistTitle: 'À écrire avant le démarrage',
    checklist: ['Guichet, horaires et personne responsable', 'Scénarios d’arrêt et protocole papier', 'Règles de confidentialité et droits par rôle', 'Mesures, critères de recette et décision de sortie', 'Export, support et limites de l’installation'],
    cta: 'Discuter d’un pilote Kabala',
    related: 'Comparer les consultants et agences au Mali'
  },
  en: {
    eyebrow: 'Practical guide · Administrative reception',
    title: 'Choosing a clinic queue system in Mali: what to test first',
    description: 'Compare local and remote ticketing at a clinic. Test an internet outage, a phone on mobile data and what the reception display shows.',
    beforeTitle: 'Which setup suits your reception desk?',
    modes: [
      ['Local: onsite tickets', 'The reception desk and call display use the internal network. Losing the internet link is not the same as losing the internal network or power. Check what still works and have a paper fallback for a network or power failure.'],
      ['Connected: offsite tickets', 'A person can request a ticket using a phone outside the clinic Wi-Fi if the service is reachable. Specify hours, arrival windows and how no-shows are handled. A ticket is not a medical appointment.']
    ],
    testTitle: 'Three tests to run with your reception lead',
    tests: [
      ['Disconnect the internet, not the internal network.', 'On test devices, create and call fictional tickets A-001 and A-002. The desk and display should agree. Write down who switches to paper if the internal network fails.'],
      ['Switch to mobile data.', 'Turn Wi-Fi off on the phone. Create a fictional ticket and check that it reaches the right reception desk. Note what the visitor sees if the connection or service is unavailable. Run this test again on the pilot’s actual network.'],
      ['Check the public display and permissions.', 'Show only the ticket number and useful directions, never diagnoses, reasons for visiting or lab results. Ask who can call or cancel a ticket or read the logs.']
    ],
    pilotTitle: 'One pilot: one desk, one owner, one decision criterion',
    pilot: 'Before the pilot, count tickets and record the median time from ticket issue to call during two comparable periods. Compare the same measures after launch, record interruptions, and ask staff if they can recover unaided. Agree on a threshold for continuing with the reception lead.',
    proofTitle: 'What SHAMSI Digital tested with Kabala',
    proof: 'The local HTTPS acceptance test on Windows passed 31 checks using fictional data. Two simultaneous test installations kept their tickets separate. This is not a client deployment or a public 4G phone test. Kabala is for non-emergency administrative reception, not triage or medical records.',
    checklistTitle: 'Write these down before starting',
    checklist: ['Reception desk, opening hours and named owner', 'Outage scenarios and paper fallback', 'Privacy rules and permissions by role', 'Measurements, acceptance criteria and go/no-go decision', 'Data export, support and deployment limits'],
    cta: 'Discuss a Kabala pilot',
    related: 'Compare IT consultants and app agencies in Mali'
  }
} as const;

type Props = { params: Promise<{ locale: string }> };
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const { title, description } = content[locale as Locale];
  return createPageMetadata({ path, locale: locale as Locale, title, description, modifiedTime: '2026-11-29' });
}

export default async function ClinicQueueGuide({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);
  const page = content[locale as Locale];
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.title,
    description: page.description,
    inLanguage: locale,
    publisher: { '@type': 'Organization', name: 'SHAMSI Digital', url: `${siteUrl}/${locale}/shamsi-digital` },
    datePublished: '2026-11-29',
    mainEntityOfPage: `${siteUrl}/${locale}${path}`
  };

  return <><Navbar/><main id="content" className="min-h-screen bg-black px-6 pb-24 pt-32 text-white md:pt-36">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}/>
    <article className="mx-auto max-w-4xl">
      <header className="max-w-3xl border-b border-white/15 pb-10">
        <p className="text-sm font-semibold uppercase tracking-[.18em] text-brand-400">{page.eyebrow}</p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">{page.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{page.description}</p>
      </header>
      <section className="mt-12" aria-labelledby="queue-mode-heading">
        <h2 id="queue-mode-heading" className="text-2xl font-bold">{page.beforeTitle}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">{page.modes.map(([title, body]) => <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
          <h3 className="font-semibold text-brand-400">{title}</h3><p className="mt-2 leading-relaxed text-white/75">{body}</p>
        </div>)}</div>
      </section>
      <section className="mt-12" aria-labelledby="queue-tests-heading">
        <h2 id="queue-tests-heading" className="text-2xl font-bold">{page.testTitle}</h2>
        <ol className="mt-5 space-y-5">{page.tests.map(([title, body], index) => <li key={title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-white/10 pb-5">
          <span aria-hidden="true" className="text-lg font-semibold text-brand-400">0{index + 1}</span>
          <div><h3 className="font-bold">{title}</h3><p className="mt-2 leading-relaxed text-white/75">{body}</p></div>
        </li>)}</ol>
      </section>
      <section className="mt-12 max-w-3xl" aria-labelledby="queue-pilot-heading">
        <h2 id="queue-pilot-heading" className="text-2xl font-bold">{page.pilotTitle}</h2><p className="mt-4 leading-relaxed text-white/75">{page.pilot}</p>
      </section>
      <section className="mt-10 max-w-3xl rounded-2xl border border-brand-400/40 bg-white/5 p-5 sm:p-7" aria-labelledby="queue-proof-heading">
        <h2 id="queue-proof-heading" className="text-xl font-bold">{page.proofTitle}</h2><p className="mt-3 leading-relaxed text-white/75">{page.proof}</p>
      </section>
      <section className="mt-12" aria-labelledby="queue-checklist-heading">
        <h2 id="queue-checklist-heading" className="text-2xl font-bold">{page.checklistTitle}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-white/75">{page.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <div className="mt-12 flex flex-col items-start gap-4">
        <Link href={`/${locale}#contact`} className="inline-flex min-h-11 items-center rounded-full bg-brand-500 px-6 py-3 font-semibold text-black hover:bg-brand-400">{page.cta}</Link>
        <Link href={`/${locale}/guides/choisir-consultant-informatique-mali`} className="inline-flex min-h-11 items-center text-brand-400 underline underline-offset-4">{page.related}</Link>
      </div>
    </article>
  </main><Footer/></>;
}
