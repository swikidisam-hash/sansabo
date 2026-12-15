export default function SubscriptionPlans() {
  const plans = [
    { role: 'Utilisateur', price: '$1', detail: 'Par mois', features: ['Accès à votre espace utilisateur', 'Fonctions santé selon disponibilité', 'Gestion de profil et préférences'] },
    { role: 'Prestataire', price: '$5', detail: 'Par mois', features: ['Espace professionnel', 'Gestion de profil et disponibilités', 'Outils de suivi selon activation'], featured: true },
    { role: 'Hôpital / établissement', price: '$20', detail: 'Par mois', features: ['Espace établissement', 'Gestion des services et équipes', 'Outils administratifs selon activation'] },
  ];
  return <section className="panel-block subscription-section" id="abonnements">
    <span className="eyebrow subtle">Tarification transparente</span><h2>Un abonnement. Aucun frais supplémentaire SANSABO.</h2>
    <p className="subscription-intro">Prix mensuels fixes selon le type de compte. Aucun frais d’inscription, de mise en service ou de commission SANSABO n’est ajouté. Les éventuels frais externes imposés par un opérateur de paiement doivent être annoncés avant paiement et ne sont pas inclus dans ces tarifs.</p>
    <div className="subscription-grid">{plans.map(plan => <article className={plan.featured ? 'subscription-card featured' : 'subscription-card'} key={plan.role}>
      {plan.featured && <span className="plan-ribbon">Professionnel</span>}<h3>{plan.role}</h3><div className="plan-price">{plan.price}<small>/ mois</small></div><p>{plan.detail}</p><ul>{plan.features.map(f => <li key={f}>{f}</li>)}</ul><button className={plan.featured ? 'primary-sos' : 'secondary-button'} onClick={() => document.dispatchEvent(new CustomEvent('sansabo:select-plan', { detail: { role: plan.role, price: plan.price } }))}>Choisir ce forfait</button>
    </article>)}</div>
    <small className="pricing-note">L’activation réelle de l’abonnement et les prélèvements nécessitent une passerelle de paiement configurée et testée. Aucun paiement n’est simulé ici.</small>
  </section>;
}
