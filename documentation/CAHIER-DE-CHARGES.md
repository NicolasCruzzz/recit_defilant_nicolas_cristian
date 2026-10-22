# *CAHIER DE CHARGES : [Titre du récit]*

**Équipe** : Cristian Mendoza & Nicolas Cruz<br>
**Thème** : Mini-documentaire<br>
**Brainstorm FigJam** : [Consulter notre Brainstorn Figjam](https://www.figma.com/board/hfGF2AFf0DgeL8tjV5wnJh/Recherche-du-th%25C3%25A8me-projet-2-Web-5?node-id=0-1&p=f&t=5cyz0EdGk6XPTU8h-0)<br>
**Storyboard Figma** : [Consulter notre Storyboard Figma](https://www.figma.com/design/40X1LWWh3Cb8p4wuzLi3Gy/nicolas_cristian_cahier_de_charge_582-511MO?node-id=2-449&p=f&t=srgcBV1WtxEc34KK-0)

## **1. Le concept**

[En 3 à 5 phrases : de quoi parle votre récit, quelle émotion ou quelle idée le visiteur doit retenir, et à qui il s'adresse.]

### **Concept détaillé**

Notre mini-documentaire défilant montre comment la ville de Montréal a changé depuis le début du XXe siècle jusqu’à aujourd’hui, à travers six lieux importants (l’Oratoire St-Joseph, le métro, La Ronde, la Biosphère, le Stade olympique et l'édifice le 1000 de La Gauchetière). On veut faire découvrir au visiteur leur histoire tout en faisant ressentir de l’émerveillement, de la nostalgie et de la fierté en voyant comment ces lieux font encore partie de l’identité de Montréal. Ce mini-documentaire s’adresse aux Montréalais et aux personnes curieuses de découvrir l’histoire et l'architecture de la ville.

**En une phrase** : [votre récit résumé en une seule phrase]

### **Concept en résumé**

De l’Oratoire Saint-Joseph aux gratte-ciel du centre-ville, six lieux racontent comment Montréal a changé et s’est développée au fil du temps.

## **2. Le storyboard**

[Consulter notre Storyboard Figma](https://www.figma.com/design/40X1LWWh3Cb8p4wuzLi3Gy/nicolas_cristian_cahier_de_charge_582-511MO?node-id=2-449&p=f&t=srgcBV1WtxEc34KK-0)

2 ou 3 phrases sur le déroulement général : comment le récit commence, où est le point culminant, comment il se termine.

### **Déroulement générale**

Le mini-documentaire commence en 1904 sur le mont Royal, avec la chapelle en bois du frère André, puis descend sous terre pour présenter le métro (1962–1966). Ensuite, le défilement se déplace vers la droite jusqu’à l’île Sainte-Hélène, où l’on découvre La Ronde, puis monte en diagonale vers la Biosphère. Le parcours continue verticalement vers le haut pour faire apparaître le Stade olympique et sa grande tour. Enfin, le mini-documentaire se termine avec le 1000 de La Gauchetière. En montant en diagonale jusqu’à son sommet, le visiteur découvre la ligne d’horizon du centre-ville, qui montre comment Montréal a changé au fil du temps, avant de revenir à aujourd’hui.

## **3. Les chapitres**

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| **#** | **TITRE** | **CE QUE LE CHAPITRE RACONTE** | **ANIMATION SIGNATURE** | **TECHNIQUE** | **MÉDIAS** | **RESPONSABLE** |
|---|---|---|---|---|---|---|
| **1** | ***[Ex. La forêt s'éveille]*** | [Ex. On découvre le lieu, au lever du jour] | [Ex. Parallaxe des arbres au défilement] | [CSS au défilement] | [Ex. Image en calques, 3 plans] | [Prénom] |
| **2** | ***L'Oratoire Saint-Joseph*** | De la petite chapelle en bois du frère André (1904) au chantier de la grande basilique (1924–1967), puis à la beauté du patrimoine actuelle | Parallaxe du mont Royal, le dôme de l'Oratoire se révèle au défilement | CSS au défilement | Image en calques (3 plans) | Cristian |
| **3** | ***Le métro de Montréal*** | Les travaux de creusage (1962–1966), l'inauguration des rames MR-63 (1966), puis les rames AZUR (2016) et le réseau étendu | Le Métro traverse l'écran de gauche à droite dans une section épinglée | GSAP + ScrollTrigger (section épinglée) | Image du Métro sur fond transparent, image de fond | Cristian |
| **4** | ***La Ronde*** | L'ouverture festive (1967), l'expansion et l'arrivée des manèges géants (1980–2000), puis le parc d'aujourd'hui et son International des Feux | Les trois époques apparaissent (fondu + glissement) en entrant à l'écran | IntersectionObserver | 3 images WebP, une par époque | Cristian |
| **5** | ***La Biosphère*** | L'assemblage de la structure métallique en 1967, la renaissance en musée de l'environnement en 1995, puis l'icône lumineuse d'aujourd'hui | La structure de la grande sphère s'assemble puis s'illumine au fil du défilement | GSAP + ScrollTrigger (scrub) | SVG préparé pour GSAP | Nicolas |
| **6** | ***Le Stade olympique*** | La construction (1973-1976) par Roger Taillibert « célèbre architecte français »; l'inauguration lors des Jeux (1976), puis le stade modernisé avec sa tour inclinée | Fondu enchaîné chantier → Jeux → stade illuminé dans une section épinglée | GSAP + ScrollTrigger (section épinglée) | 3 images WebP (chantier, Jeux, nuit) | Nicolas |
| **7** | ***Édifice le 1000 de La Gauchetière*** | La construction (1988–1992); l'inauguration pour le 350ème anniversaire de Montréal, puis l'édifice modernisé et relié à la ville souterraine | Le gratte-ciel s'élève depuis le bas de l'écran | CSS au défilement | 2 images WebP | Nicolas |



Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## **4. La matrice de responsabilités**

| **ÉLÉMENT** | **RESPONSABLE** | **CE QUE ÇA COMPREND** |
|---|---|---|
| Chapitres [1-3] | [Cristian] | Contenu, intégration, animations |
| Chapitres [4-6] | [Nicolas] | Contenu, intégration, animations |
| Média animable 1 : [Image en calques (parallaxe)] | [Cristian] | Préparation et intégration |
| Média animable 2 : [SVG préparé pour GSAP] | [Nicolas] | Préparation et intégration |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Prénom] | |
| *Fetch* externe et dataviz | [Nicolas] | |
| Chargement des chapitres (JSON) | [Cristian] | |
| Structure commune (HTML, CSS de base, mise en page) | [Ensemble ou Prénom] | |

## **5. Le modèle de données**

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

## **6. La dataviz**

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## **7. L'inventaire des médias**

| **MÉDIA** | **CHAPITRE** | **SOURCE (PRODUIT, BANQUE, IA)** | **FORMAT** | **RESPONSABLE** |
|---|---|---|---|---|
| | | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## **8. Les choix technologiques**

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## **9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)**

| **SEMAINE** | **[Prénom]** | **[Prénom]** |
|---|---|---|
| 23 oct. | | |
| 28 oct. | | |
| 4 nov. | | |
| 11 nov. | | |

## **10. Les risques et le plan B**

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]