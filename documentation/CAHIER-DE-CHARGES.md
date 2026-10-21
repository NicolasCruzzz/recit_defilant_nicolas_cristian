# Cahier de charges : [Titre du récit]

**Équipe** : Cristian Mendoza & Nicolas Cruz
**Thème** : [une cause / un mini-documentaire / une vitrine / un explicatif / une fiction]
**Brainstorm FigJam** : [Consulter notre Brainstorn Figjam](https://www.figma.com/board/hfGF2AFf0DgeL8tjV5wnJh/Recherche-du-th%25C3%25A8me-projet-2-Web-5?node-id=0-1&p=f&t=5cyz0EdGk6XPTU8h-0)
**Storyboard Figma** : [Consulter notre Storyboard Figma](https://www.figma.com/design/40X1LWWh3Cb8p4wuzLi3Gy/nicolas_cristian_cahier_de_charge_582-511MO?node-id=2-449&p=f&t=srgcBV1WtxEc34KK-0)

## 1. Le concept

[En 3 à 5 phrases : de quoi parle votre récit, quelle émotion ou quelle idée le visiteur doit retenir, et à qui il s'adresse.]

Notre récit défilant présente l’évolution de Montréal, du début du XXe siècle jusqu’à aujourd’hui, à travers six lieux importants : l’Oratoire Saint-Joseph, le métro, La Ronde, la Biosphère, le Stade olympique et le 1000 de La Gauchetière. Pour chaque lieu, on raconte ses débuts, les moments importants de son histoire et ce qu’il est devenu aujourd’hui. On veut que le visiteur ressente de l’émerveillement en découvrant les grands projets qui ont marqué la ville, un peu de nostalgie en revivant des événements comme l’Expo 67 et les Jeux olympiques de 1976, ainsi que de la fierté en voyant comment ces lieux font encore partie de l’identité de Montréal. Le récit s’adresse autant aux Montréalais qu’aux visiteurs qui s’intéressent à l’histoire et à l’architecture.

**En une phrase** : [votre récit résumé en une seule phrase]

De l’Oratoire Saint-Joseph aux gratte-ciel du centre-ville, six lieux racontent comment Montréal a changé et s’est développée au fil du temps.

## 2. Le storyboard

[Consulter notre Storyboard Figma](https://www.figma.com/design/40X1LWWh3Cb8p4wuzLi3Gy/nicolas_cristian_cahier_de_charge_582-511MO?node-id=2-449&p=f&t=srgcBV1WtxEc34KK-0)

et 2 ou 3 phrases sur le déroulement général : comment le récit commence, où est le point culminant, comment il se termine.

Le récit s'ouvre en 1904 sur le mont Royal, avec la chapelle en bois du frère André, puis descend sous terre avec le métro (1962–1966) avant de rejoindre l'île Sainte-Hélène, où l'Expo 67 donne naissance à La Ronde et à la Biosphère. Le point culminant est le chapitre 5, le Stade olympique et les Jeux de 1976, avec l'animation la plus spectaculaire du récit. Il se termine avec le 1000 de La Gauchetière, qui redessine la ligne d'horizon du centre-ville, puis revient au présent.

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | [Ex. La forêt s'éveille] | [Ex. On découvre le lieu, au lever du jour] | [Ex. Parallaxe des arbres au défilement] | [CSS au défilement] | [Ex. Image en calques, 3 plans] | [Prénom] |
| 2 | L'Oratoire Saint-Joseph | De la petite chapelle en bois du frère André (1904) au chantier de la grande basilique (1924–1967), puis à la beauté du patrimoine actuelle | Parallaxe du mont Royal : le dôme se révèle au défilement | CSS au défilement | Image en calques (3 plans) | Cristian |
| 3 | Le métro de Montréal | Les travaux de creusage (1962–1966), l'inauguration des rames MR-63 en 1966, puis les rames AZUR et le réseau étendu | Le train traverse l'écran de gauche à droite dans une section épinglée | GSAP + ScrollTrigger (section épinglée) | Image du train sur fond transparent, image de fond | Cristian |
| 4 | La Ronde | L'ouverture festive de 1967, l'ère des sensations fortes (1980–2000), puis le parc d'aujourd'hui et son International des Feux | Les trois époques apparaissent (fondu + glissement) en entrant à l'écran | IntersectionObserver | 3 images WebP, une par époque | Cristian |
| 5 | La Biosphère : la géode qui s'illumine | L'assemblage géodésique de 1967, la renaissance en musée de l'environnement (1995), puis l'icône lumineuse d'aujourd'hui | La géode s'assemble puis s'illumine au fil du défilement | GSAP + ScrollTrigger (scrub) | SVG préparé pour GSAP | Nicolas |
| 6 | Le Stade olympique : le chantier titanesque | La construction de 1973 à 1976 (Roger Taillibert), l'éclat des Jeux de 1976, puis le stade modernisé avec sa tour inclinée | Fondu enchaîné chantier → Jeux → stade illuminé dans une section épinglée | GSAP + ScrollTrigger (section épinglée) | 3 images WebP (chantier, Jeux, nuit) | Nicolas |
| 7 | Le 1000 de La Gauchetière : le nouveau skyline | La construction (1988–1992), l'inauguration pour le 350ᵉ de Montréal avec sa patinoire intérieure, puis l'édifice modernisé et relié à la ville souterraine | Le gratte-ciel s'élève depuis le bas de l'écran | CSS au défilement | 2 images WebP | Nicolas |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres [1-3] | [Cristian] | Contenu, intégration, animations |
| Chapitres [4-6] | [Nicolas] | Contenu, intégration, animations |
| Média animable 1 : [Image en calques (parallaxe)] | [Cristian] | Préparation et intégration |
| Média animable 2 : [SVG préparé pour GSAP] | [Nicolas] | Préparation et intégration |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Prénom] | |
| *Fetch* externe et dataviz | [Nicolas] | |
| Chargement des chapitres (JSON) | [Cristian] | |
| Structure commune (HTML, CSS de base, mise en page) | [Ensemble ou Prénom] | |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | | |
| 28 oct. | | |
| 4 nov. | | |
| 11 nov. | | |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]