import { useState } from 'react';

type Props = { onComplete: () => void };
const screens = [
  { tag: 'ONBOARDING INTELLIGENT · 01/04', title: 'Bienvenue dans SANSABO', body: 'Un espace santé conçu pour vous connecter aux patients, aux professionnels et aux établissements de santé.', icon: '✦' },
  { tag: 'ONBOARDING INTELLIGENT · 02/04', title: 'Une expérience adaptée', body: 'Choisissez votre profil : patient, prestataire de santé ou établissement. Votre espace s’adapte à votre activité.', icon: '◈' },
  { tag: 'ONBOARDING INTELLIGENT · 03/04', title: 'Vos informations restent sous contrôle', body: 'Gérez vos préférences, vos autorisations et les accès à vos informations. Les services médicaux réels nécessitent une infrastructure sécurisée validée.', icon: '⬡' },
  { tag: 'ONBOARDING INTELLIGENT · 04/04', title: 'Votre parcours commence ici', body: 'Découvrez les services essentiels et les outils disponibles selon votre profil.', icon: '✧' },
  { tag: 'ONBOARDING UTILE · 01/04', title: 'SOS et services de santé', body: 'Repérez les services utiles et accédez aux fonctions d’urgence. Cette démonstration ne déclenche pas encore de secours réel.', icon: '✚' },
  { tag: 'ONBOARDING UTILE · 02/04', title: 'Consultez et suivez', body: 'Retrouvez vos rendez-vous, votre dossier et les échanges avec les professionnels lorsque ces services seront activés.', icon: '⌕' },
  { tag: 'ONBOARDING UTILE · 03/04', title: 'Un abonnement clair', body: 'Un seul abonnement mensuel selon votre profil. Aucun frais supplémentaire SANSABO ne doit être ajouté au prix affiché.', icon: '◇' },
  { tag: 'ONBOARDING UTILE · 04/04', title: 'Prêt à commencer ?', body: 'Votre espace SANSABO vous attend. Vous pourrez modifier vos préférences depuis votre compte.', icon: '✓' },
];

export default function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const current = screens[step];
  return <div className="onboarding-overlay" role="dialog" aria-modal="true" aria-label="Découverte de SANSABO">
    <div className="onboarding-card">
      <div className="onboarding-top"><span className="brand-name">SANSABO</span><button className="onboarding-skip" onClick={onComplete}>Passer</button></div>
      <div className="onboarding-progress">{screens.map((_, i) => <span key={i} className={i <= step ? 'filled' : ''} />)}</div>
      <div className="onboarding-art"><div className="icon-3d onboarding-emblem">{current.icon}</div><span className="orbit orbit-one"/><span className="orbit orbit-two"/></div>
      <span className="eyebrow">{current.tag}</span>
      <h1>{current.title}</h1><p>{current.body}</p>
      <div className="onboarding-actions">
        <button className="ghost-button" disabled={step === 0} onClick={() => setStep(s => s - 1)}>Retour</button>
        {step < screens.length - 1 ? <button className="primary-sos" onClick={() => setStep(s => s + 1)}>Continuer <span aria-hidden>→</span></button> : <button className="primary-sos" onClick={onComplete}>Découvrir SANSABO</button>}
      </div>
      <small>{step + 1} sur 8 · Découverte intelligente et guide pratique</small>
    </div>
  </div>;
}
