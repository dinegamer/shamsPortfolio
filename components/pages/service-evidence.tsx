import Link from 'next/link';
import { contactHref } from '@/lib/contact-options';
import { ClipboardCheck, Database, GitPullRequest, ShieldCheck } from 'lucide-react';

const icons = [ClipboardCheck, Database, ShieldCheck];

const campus = {
  fr: [
    ['Présences : mode QR ou appel manuel', 'Couper le QR bloque le pointage depuis un QR. Le personnel autorisé peut toujours faire l’appel manuel et consulter l’historique. Le parcours complet de scan hors ligne reste à valider.'],
    ['Un espace par établissement', 'Deux installations d’essai ont fonctionné avec des bases et des comptes PostgreSQL distincts. Le compte applicatif d’un établissement ne pouvait pas ouvrir la base de l’autre. Test réalisé sur un banc privé, pas chez un client.'],
    ['Cartes étudiantes : ce que voit un tiers', 'Dans la version testée, un QR de carte affiche son statut, l’établissement, des initiales et un identifiant partiellement masqué. Ni le nom complet ni le matricule complet ne sont affichés.']
  ],
  en: [
    ['Attendance: QR mode or manual roll call', 'Turning off QR attendance prevents QR check-in. Authorized staff can still take attendance manually and see its history. The full offline scanning flow remains unverified.'],
    ['A separate space for each institution', 'Two test installations ran with separate PostgreSQL databases and accounts. One institution’s application account could not open the other database. This was a private test, not a customer deployment.'],
    ['Student cards: what a third party sees', 'In the tested version, a card QR shows its status, the institution, initials and a partially masked identifier. Neither the full name nor the full student number is displayed.']
  ]
};

export function ServiceEvidence({ locale, kind }: { locale: 'fr' | 'en'; kind: 'campus' | 'reprise' }) {
  const fr = locale === 'fr';
  const isCampus = kind === 'campus';
  return <section aria-labelledby="service-evidence-heading" className="px-6 pb-16 pt-10">
    <div className="mx-auto max-w-6xl rounded-3xl border border-brand-400/25 bg-neutral-950 p-6 sm:p-9">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">{isCampus ? (fr ? 'Recette sur données fictives' : 'Testing with fictional data') : (fr ? 'Correction et tests publics' : 'Public fix and tests')}</p>
      <h2 id="service-evidence-heading" className="mt-3 max-w-3xl text-3xl font-bold sm:text-4xl">{isCampus ? (fr ? 'Trois usages KalanSUP vérifiés' : 'Three verified KalanSUP capabilities') : (fr ? 'Vérifiez la correction par vous-même' : 'See the fix for yourself')}</h2>
      {isCampus ? <>
        <p className="mt-3 max-w-3xl leading-relaxed text-white/75">{fr ? 'Ouvrez chaque contrôle pour voir ce qui a été vérifié et ce qui reste à valider. Ce parcours décrit les résultats de test, sans ouvrir un compte ni accéder à une vraie scolarité.' : 'Open each check to see what was verified and what still needs validation. This walkthrough describes test results without opening an account or accessing real student records.'}</p>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-3" id="kalansup-controles">
          {campus[locale].map(([title, detail], i) => {
            const Icon = icons[i];
            return <details className="rounded-xl border border-white/15 bg-white/5" key={title}>
              <summary className="min-h-14 cursor-pointer rounded-xl px-4 py-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-400"><Icon aria-hidden="true" className="mr-2 inline h-4 w-4 text-brand-400" />{title}</summary>
              <p className="px-4 pb-4 leading-relaxed text-white/75">{detail}</p>
            </details>;
          })}
        </div>
      </> : <>
        <p className="mt-3 max-w-3xl leading-relaxed text-white/75">{fr ? 'Sur notre propre site : écrivez quelques mots fictifs dans le formulaire, passez à l’autre langue et revenez. Votre texte reste en place. N’envoyez rien : le test ne nécessite aucune donnée ni aucun message.' : 'On our own site: type a few fictional words in the contact form, switch languages and switch back. Your draft stays in place. Do not submit anything: no actual data or message is needed for this test.'}</p>
        <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
          <li><Link href={contactHref(locale, { service: 'developpement-application-mali' })} className="inline-flex min-h-11 items-center font-semibold text-brand-400 underline underline-offset-4">{fr ? 'Essayer sur le formulaire' : 'Try it on the contact form'}</Link></li>
          <li><a href="https://github.com/dinegamer/shamsPortfolio/commit/1e3c898ccafc9c61e6796e7ffcc37880360fadb8" className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-400 underline underline-offset-4"><GitPullRequest aria-hidden="true" className="h-4 w-4" />{fr ? 'Lire la correction sur GitHub' : 'Read the fix on GitHub'}</a></li>
        </ul>
      </>}
    </div>
  </section>;
}
