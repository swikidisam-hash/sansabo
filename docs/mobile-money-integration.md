# Intégration Mobile Money — SANSABO

## Décision produit

- Moyen de paiement autorisé : Mobile Money uniquement.
- Tarifs mensuels inchangés : utilisateur 1 USD, prestataire 5 USD, hôpital / établissement 20 USD.
- Aucun frais SANSABO d'inscription, d'activation, de transaction ou de renouvellement ne s'ajoute à ces montants. Les frais éventuels du fournisseur sont supportés par SANSABO.
- Marchés visés : RDC (CD) et République du Congo (CG).
- Aucun opérateur ni agrégateur n'est encore confirmé pour SANSABO. Ne pas réutiliser automatiquement les identifiants d'un autre projet KUMBA TECH.

## Contrat technique

Le fichier `src/lib/payments/mobileMoney.ts` définit le contrat commun des adaptateurs Mobile Money. Une implémentation réelle doit être côté serveur, idéalement dans une Supabase Edge Function. Le navigateur ne contacte jamais directement l'API privée du fournisseur.

Le serveur doit :
1. Authentifier le compte et vérifier qu'il est autorisé à souscrire au forfait demandé.
2. Relire le prix en cents dans le catalogue de forfaits fiable côté serveur.
3. Vérifier le pays, l'opérateur et le format du numéro selon les règles confirmées par le fournisseur.
4. Créer une demande avec une clé d'idempotence et retourner une référence de paiement.
5. Attendre le webhook signé du fournisseur ; ne jamais se fier à une redirection navigateur ou à une capture d'écran comme preuve de paiement.
6. Vérifier la signature sur le corps brut, enregistrer l'événement de façon idempotente, puis activer l'abonnement uniquement si le paiement est confirmé.
7. Émettre un reçu et conserver un historique minimal et sécurisé.

## Particularités des abonnements

Un abonnement mensuel ne signifie pas qu'un portefeuille Mobile Money autorise un prélèvement automatique récurrent. Tant que cette capacité n'est pas explicitement confirmée par le fournisseur et acceptée par l'abonné, utiliser un renouvellement par demande de paiement : rappel avant échéance, nouvelle autorisation Mobile Money, période de grâce définie et suspension après expiration.

Les forfaits sont libellés en USD. Si un fournisseur règle en CDF ou XAF, le serveur doit afficher le montant local exact avant validation, enregistrer le taux et l'horodatage de conversion, et ne pas dépasser le prix dû à l'abonné. Aucun taux de change ne doit être inventé ou fixé côté navigateur.

## Configuration nécessaire avant les paiements réels

- Choix et contrat du fournisseur/agrégateur pour chaque marché.
- Confirmation écrite des opérateurs, pays, devises, limites, frais, paiements push/USSD et remboursements pris en charge.
- Identifiants sandbox, documentation API, secret de webhook et URL de callback.
- Secrets conservés dans l'environnement serveur / Supabase secrets, jamais dans Git ou le navigateur.
- Tests sandbox réussis : paiement confirmé, refus, expiration, webhook dupliqué, signature invalide, montant incorrect, numéro invalide, interruption réseau, remboursement et renouvellement.

## État actuel

L'interface et le contrat technique préparent le paiement Mobile Money, mais aucun paiement réel n'est activé. Aucun fournisseur n'est confirmé, aucun secret n'est configuré et aucun webhook réel n'a été testé. Ne pas afficher « payé » ni activer un abonnement tant que la confirmation serveur n'a pas été vérifiée.
