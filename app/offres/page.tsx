import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '../../components/icon'

const whatsappBase = 'https://wa.me/237659993077?text='
const contactFor = (offer: string) => whatsappBase + encodeURIComponent(
  'Bonjour i-DIGIT, je souhaite recevoir une proposition pour le ' + offer + '.\nEntreprise / activité : \nVille : \nMon besoin : '
)

export const metadata: Metadata = {
  title: 'Nos packs de lancement — Présence digitale, site web et maintenance',
  description: 'Découvrez les offres packagées i-DIGIT pour la présence digitale, la création de sites web professionnels et la maintenance informatique au Cameroun.',
  alternates: { canonical: '/offres/' },
  openGraph: {
    title: 'Les packs i-DIGIT — Préparez votre activité pour 2027',
    description: 'Des offres cadrées pour améliorer votre présence en ligne, votre site web et le suivi de votre informatique.',
    url: 'https://idigit.pages.dev/offres/',
    siteName: 'i-DIGIT',
    locale: 'fr_CM',
    type: 'website',
  },
}

const offers = [
  {
    number: '01',
    category: 'VISIBILITÉ & PRÉSENCE EN LIGNE',
    title: 'Pack Présence Digitale',
    price: '49 000 FCFA',
    priceLabel: 'Forfait ponctuel · mise en place',
    audience: 'Indépendants, commerces, TPE et petites structures',
    attention: 'Vos clients vous recherchent en ligne. Les informations qu’ils trouvent leur donnent-elles envie de vous contacter ?',
    problem: 'Des coordonnées différentes, des pages incomplètes ou des services mal présentés peuvent rendre votre activité difficile à comprendre.',
    agitation: 'Un prospect hésite lorsqu’il ne trouve pas rapidement vos horaires, vos services, vos contacts ou une présentation cohérente de votre entreprise.',
    solution: 'Nous organisons vos principaux points de présence pour que votre activité soit présentée de façon plus claire et professionnelle.',
    includes: [
      'État des lieux rapide de votre présence en ligne',
      'Optimisation d’une page Facebook existante ou accompagnement à sa mise en place',
      'Configuration ou optimisation du profil WhatsApp Business',
      'Présentation structurée de vos services et coordonnées',
      'Catalogue WhatsApp simple jusqu’à 8 services ou produits fournis',
      'Jusqu’à 4 modèles de visuels réutilisables et textes courts de présentation',
    ],
    excludes: 'La gestion quotidienne des pages, les publications récurrentes, les réponses aux clients, les séances photo, le logo, l’identité visuelle complète et le budget publicitaire ne sont pas inclus.',
    format: 'Prestation ponctuelle de mise en place',
    cta: 'Demander le Pack Présence Digitale',
    message: 'Pack Présence Digitale',
  },
  {
    number: '02',
    category: 'SITE INTERNET & CRÉDIBILITÉ',
    title: 'Pack Site Web Professionnel',
    price: '109 000 FCFA',
    priceLabel: 'Forfait par projet · jusqu’à 5 pages',
    audience: 'PME, cabinets, associations, prestataires et entreprises',
    attention: 'Une page sur les réseaux sociaux ne suffit pas toujours à expliquer tout ce que votre entreprise sait faire.',
    problem: 'Vos offres, vos réalisations et vos informations sont parfois dispersées entre plusieurs publications et conversations.',
    agitation: 'Un visiteur doit chercher, faire défiler ou vous écrire simplement pour comprendre vos prestations. Vous perdez une occasion de présenter clairement votre valeur.',
    solution: 'Un site vitrine structuré rassemble vos informations essentielles et facilite les demandes de contact.',
    includes: [
      'Site vitrine responsive, adapté aux mobiles et ordinateurs',
      'Jusqu’à 5 pages définies au cadrage : accueil, entreprise, services, réalisations et contact',
      'Intégration des textes et visuels fournis et validés par le client',
      'Formulaire de demande et accès WhatsApp',
      'Référencement technique de base : titres, descriptions, structure et sitemap',
      'Jusqu’à 2 cycles de retours consolidés avant validation finale',
      'Mise en ligne après fourniture des accès et choix de l’environnement d’hébergement',
      'Séance de prise en main de 45 minutes',
    ],
    excludes: 'Nom de domaine, hébergement, services tiers payants, rédaction complète, photos professionnelles, boutique en ligne, paiement, espace membre et fonctionnalités métier sont chiffrés séparément.',
    format: 'Projet ponctuel, périmètre validé avant démarrage',
    cta: 'Demander le Pack Site Web',
    message: 'Pack Site Web Professionnel',
  },
  {
    number: '03',
    category: 'INFORMATIQUE & CONTINUITÉ',
    title: 'Pack Bilan & Maintenance Préventive',
    price: '35 000 FCFA',
    priceLabel: 'Intervention ponctuelle · jusqu’à 5 postes',
    audience: 'Petites entreprises, bureaux, commerces et associations',
    attention: 'Vos ordinateurs sont-ils prêts à accompagner votre activité lors de la reprise ?',
    problem: 'Des postes lents, des mises à jour oubliées ou des sauvegardes non vérifiées compliquent le travail quotidien.',
    agitation: 'Un incident évitable peut interrompre une tâche importante, retarder une équipe ou fragiliser des fichiers de travail.',
    solution: 'Nous réalisons un contrôle préventif de votre environnement informatique et vous remettons une synthèse des points à traiter.',
    includes: [
      'Inventaire et contrôle initial jusqu’à 5 postes de travail',
      'Vérification de l’état logiciel, des mises à jour et de l’espace disponible',
      'Contrôle de base des paramètres de sécurité et de la situation des sauvegardes',
      'Réglages logiciels simples après accord, dans le périmètre convenu',
      'Une session de contrôle initiale et un rapport synthétique avec recommandations prioritaires',
    ],
    excludes: 'Pièces, réparations matérielles, licences, récupération de données, intervention urgente, nettoyage physique, déplacement sur site et support récurrent ne sont pas inclus. Ces besoins font l’objet d’un devis distinct.',
    format: 'Diagnostic et maintenance préventive ponctuels, à distance lorsque cela est adapté',
    cta: 'Demander le Pack Maintenance',
    message: 'Pack Bilan et Maintenance Préventive',
  },
]

export default function OffersPage() {
  return (
    <>
      <section className="offers-hero">
        <div className="container offers-hero-layout">
          <div className="offers-hero-copy">
            <span className="offers-season"><span/> CAP SUR 2027 · OFFRES DE LANCEMENT</span>
            <p className="section-eyebrow">LES PACKS I-DIGIT</p>
            <h1>La bonne organisation numérique pour <span>bien commencer l’année.</span></h1>
            <p className="offers-hero-lead">Présence digitale, site web professionnel et maintenance informatique : trois offres cadrées pour aider les petites structures à mieux présenter leur activité et préparer leur reprise.</p>
            <div className="offers-hero-actions">
              <a className="button button-primary" href={contactFor('une offre i-DIGIT')}>Présenter mon besoin <Icon name="arrow" size={17}/></a>
              <Link className="button button-secondary" href="#packs">Découvrir les packs</Link>
            </div>
            <p className="offers-hero-note">Une proposition précise est établie après qualification du besoin et validation du périmètre.</p>
          </div>
          <div className="offers-hero-panel" aria-label="Les trois domaines des offres de lancement">
            <div className="offers-panel-top"><span/> i-DIGIT · OFFRES STRUCTURÉES</div>
            <div className="offers-panel-line"><span>01</span><div><b>Présence digitale</b><small>Des informations cohérentes et visibles</small></div></div>
            <div className="offers-panel-line"><span>02</span><div><b>Site web professionnel</b><small>Vos services réunis au même endroit</small></div></div>
            <div className="offers-panel-line"><span>03</span><div><b>Maintenance informatique</b><small>Des postes mieux suivis</small></div></div>
            <div className="offers-panel-foot">Comprendre · Cadrer · Proposer</div>
          </div>
        </div>
      </section>

      <section className="offers-season-band">
        <div className="container offers-season-inner">
          <div><span className="section-eyebrow">FIN D’ANNÉE & REPRISE DE JANVIER</span><h2>Faites le point maintenant. Préparez la suite sereinement.</h2></div>
          <p>La période de fin d’année est un bon moment pour identifier les améliorations utiles, organiser les priorités et préparer les outils de travail. Pas de remise artificielle ni de délai irréaliste : chaque prestation démarre après accord sur son contenu.</p>
        </div>
      </section>

      <section className="section offers-section" id="packs">
        <div className="container">
          <div className="section-heading">
            <span className="section-eyebrow">TROIS BESOINS, TROIS RÉPONSES</span>
            <h2>Choisissez le pack qui correspond <span>à votre priorité.</span></h2>
            <p>Chaque offre présente un périmètre de départ. Nous vérifions ensemble votre situation avant de confirmer le contenu, le tarif et les conditions.</p>
          </div>
          <div className="offers-grid">
            {offers.map((offer) => (
              <article className="offer-card" key={offer.number}>
                <div className="offer-card-head">
                  <span className="offer-number">{offer.number}</span>
                  <span className="offer-category">{offer.category}</span>
                </div>
                <h3>{offer.title}</h3>
                <div className="offer-price"><strong>{offer.price}</strong><span>{offer.priceLabel}</span></div>
                <p className="offer-audience">{offer.audience}</p>
                <div className="offer-copy-block">
                  <span>ATTENTION</span><p>{offer.attention}</p>
                </div>
                <div className="offer-copy-block">
                  <span>PROBLÈME</span><p>{offer.problem}</p>
                </div>
                <div className="offer-copy-block">
                  <span>AGITATION</span><p>{offer.agitation}</p>
                </div>
                <div className="offer-copy-block offer-solution">
                  <span>SOLUTION I-DIGIT</span><p>{offer.solution}</p>
                </div>
                <div className="offer-includes">
                  <h4>Ce qui est inclus</h4>
                  <ul>{offer.includes.map((item) => <li key={item}><Icon name="check" size={15}/>{item}</li>)}</ul>
                </div>
                <div className="offer-excludes"><b>Hors périmètre :</b> {offer.excludes}</div>
                <div className="offer-card-bottom">
                  <span>{offer.format}</span>
                  <p className="offer-price-note">Tarif du périmètre décrit. Les options et coûts externes sont chiffrés séparément.</p>
                  <a className="button button-primary" href={contactFor(offer.message)}>{offer.cta} <Icon name="arrow" size={16}/></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="offers-method-section">
        <div className="container offers-method-layout">
          <div>
            <span className="section-eyebrow">NOTRE MÉTHODE</span>
            <h2>Pas de pack imposé. <span>Une réponse adaptée.</span></h2>
            <p>Nous partons de votre activité et de votre priorité. Si le pack ne couvre pas votre besoin, nous le signalons et préparons un périmètre spécifique plutôt que d’ajouter des prestations inutiles.</p>
          </div>
          <div className="offers-method-steps">
            <div><b>01 · Échanger</b><span>Vous décrivez votre activité et votre besoin.</span></div>
            <div><b>02 · Cadrer</b><span>Nous précisons le contenu, les prérequis et les exclusions.</span></div>
            <div><b>03 · Chiffrer</b><span>Vous recevez une proposition avant tout engagement.</span></div>
            <div><b>04 · Décider</b><span>Le travail commence après validation écrite des conditions.</span></div>
          </div>
        </div>
      </section>

      <section className="cta-section offers-final-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-eyebrow">PRÊT À FAIRE LE POINT ?</span>
            <h2>Parlons de la priorité de votre entreprise.</h2>
            <p>Présentez votre besoin. Nous vous orienterons vers le pack adapté ou vers une étude sur mesure.</p>
          </div>
          <a className="button button-white" href={contactFor('un échange sur mes besoins numériques')}>Décrire mon projet <Icon name="arrow" size={18}/></a>
        </div>
      </section>
    </>
  )
}
