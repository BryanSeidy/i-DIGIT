# i-DIGIT — Site vitrine et catalogue d'offres

Site institutionnel Next.js App Router, TypeScript et CSS personnalisé, configuré pour un export statique et un hébergement Cloudflare Pages.

## Positionnement
i-DIGIT accompagne les indépendants, petites entreprises et organisations dans leurs besoins numériques et technologiques. Le parcours commercial privilégie désormais les offres packagées et les demandes entrantes ; la prospection à froid est suspendue.

Offres de lancement :
- Présence digitale : structuration des informations, optimisation de Facebook et WhatsApp Business, modèles de visuels.
- Site web professionnel : site vitrine responsive jusqu'à cinq pages, formulaire, accès WhatsApp et SEO technique de base.
- Maintenance informatique : contrôle préventif de départ jusqu'à cinq postes et rapport de recommandations.

Autres expertises :
- Énergie et continuité électrique.
- Sécurité électronique et contrôle d'accès.
- Réseaux, connectivité et domotique.
- Développement logiciel et automatisation.

Les offres publiées ne contiennent pas encore de prix publics : le tarif est communiqué après qualification et validation du périmètre. Les domaines, hébergements, licences, matériels, déplacements, budgets publicitaires et interventions partenaires sont explicitement exclus lorsqu'ils ne sont pas chiffrés dans le devis.

## Pages
- `/` : présentation, offres de lancement et autres solutions techniques.
- `/offres/` : catalogue détaillé des trois packs de lancement.
- `/carte/` : carte professionnelle de Chris Seidy — Fondateur · Consultant, coordonnées et formulaire de demande.
- `/confidentialite/` : notice d'information du site.

## Identité et contacts
- URL publique actuelle : `https://idigit.pages.dev`.
- Domaine personnalisé `idigit.tech` : à connecter après achat/configuration.
- Base : Akwa, Douala — Cameroun.
- Zone d'intervention : Cameroun, à distance et sur site selon la prestation.
- WhatsApp / téléphone principal : `+237 659 993 077`.
- E-mail professionnel : `idigit.dev.1@gmail.com`.
- Couleurs : `#00B7FF`, `#222E3A`, `#F4F7FB`.

## Développement
Prérequis : Node.js 20.9+.

```bash
npm install
npm run dev
```

Build statique : `npm run build`, résultat dans `out/`.

## Déploiement Cloudflare Pages
1. Importer ce dépôt depuis GitHub.
2. Preset : **Next.js (Static HTML Export)**.
3. Build command : `npx next build`.
4. Output directory : `out`.
5. Vérifier le sous-domaine `*.pages.dev`, puis connecter le domaine personnalisé.

## Vérifications avant publication
- Exécuter `npm run build` sur la branche de mise à jour.
- Vérifier tous les liens WhatsApp, l'adresse e-mail, le formulaire et la vCard.
- Vérifier le rendu sur mobile et desktop.
- Vérifier les périmètres et tarifs des packs avant publication des prix.
- Confirmer les responsabilités, les partenaires, les garanties et exclusions avant toute promesse d'installation technique.

Le projet utilise l'export statique Next.js, sans SSR, API dynamique ni base de données. Les liens WhatsApp ouvrent une conversation préremplie ; l'utilisateur doit vérifier puis envoyer lui-même le message.
