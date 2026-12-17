# **_CAHIER DE CHARGES : « Montréal en fragments »_**

**Équipe** : Cristian Mendoza & Nicolas Cruz<br>
**Thème** : Mini-documentaire<br>
**Brainstorm FigJam** : [Consulter notre Brainstorn Figjam](https://www.figma.com/board/hfGF2AFf0DgeL8tjV5wnJh/Recherche-du-th%25C3%25A8me-projet-2-Web-5?node-id=0-1&p=f&t=5cyz0EdGk6XPTU8h-0)<br>
**Storyboard Figma** : [Consulter notre Storyboard Figma](https://www.figma.com/design/40X1LWWh3Cb8p4wuzLi3Gy/nicolas_cristian_cahier_de_charge_582-511MO?node-id=2-449&p=f&t=srgcBV1WtxEc34KK-0)

## **1. Le concept**

### **Concept détaillé**

Notre mini-documentaire défilant montre comment la ville de Montréal a changé depuis le début du XXe siècle jusqu’à aujourd’hui, à travers six lieux importants (l’Oratoire St-Joseph, le métro, La Ronde, la Biosphère, le Stade olympique et l'édifice le 1000 de La Gauchetière). On veut faire découvrir au visiteur leur histoire tout en faisant ressentir de l’émerveillement, de la nostalgie et de la fierté en voyant comment ces lieux font encore partie de l’identité de Montréal. Ce mini-documentaire s’adresse aux Montréalais et aux personnes curieuses de découvrir l’histoire et l'architecture de la ville.

### **Concept en résumé**

De l’Oratoire Saint-Joseph aux gratte-ciel du centre-ville, six lieux racontent comment Montréal a changé et s’est développée au fil du temps.

## **2. Le storyboard**

[Consulter notre Storyboard Figma](https://www.figma.com/design/40X1LWWh3Cb8p4wuzLi3Gy/nicolas_cristian_cahier_de_charge_582-511MO?node-id=2-449&p=f&t=srgcBV1WtxEc34KK-0)

### **Déroulement générale**

Le mini-documentaire commence en 1904 sur le mont Royal, avec la chapelle en bois du frère André, puis descend sous terre pour présenter le métro (1962–1966). Ensuite, le défilement se déplace vers la droite jusqu’à l’île Sainte-Hélène, où l’on découvre La Ronde, puis monte en diagonale vers la Biosphère. Le parcours continue verticalement vers le haut pour faire apparaître le Stade olympique et sa grande tour. Enfin, le mini-documentaire se termine avec le 1000 de La Gauchetière. En montant en diagonale jusqu’à son sommet, le visiteur découvre la ligne d’horizon du centre-ville, qui montre comment Montréal a changé au fil du temps, avant de revenir à aujourd’hui.

## **3. Les chapitres**

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| **#** | **TITRE**                               | **CE QUE LE CHAPITRE RACONTE**                                                                                                                                       | **ANIMATION SIGNATURE**                                                          | **TECHNIQUE**                                                        | **MÉDIAS**                                 | **RESPONSABLE** |
| ----- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------ | --------------- |
| **1** | **_L'Oratoire Saint-Joseph_**           | De la petite chapelle en bois du frère André (1904) au chantier de la grande basilique (1924–1967), puis à la beauté du patrimoine actuelle                          | Parallaxe du mont Royal, le dôme de l'Oratoire se révèle au défilement           | CSS au défilement                                                    | Image en calques (3 plans)                 | Cristian        |
| **2** | **_Le métro de Montréal_**              | Les travaux de creusage (1962–1966), l'inauguration des rames MR-63 (1966), puis les rames AZUR (2016) et le réseau étendu                                           | Le Métro traverse l'écran de gauche à droite dans une section épinglée           | GSAP + ScrollTrigger (scrub)                                         | SVG préparé pour GSAP                      | Cristian        |
| **3** | **_La Ronde_**                          | L'ouverture festive (1967), l'expansion et l'arrivée des manèges géants (1980–2000), puis le parc d'aujourd'hui et son International des Feux                        | Les trois époques apparaissent (fondu + glissement) en entrant à l'écran         | IntersectionObserver                                                 | Svg Feux d'artifices                       | Nicolas         |
| **4** | **_La Biosphère_**                      | L'assemblage de la structure métallique (1967), Incendie de la strcuture (1976), puis la biosphère lumineuse d'aujourd'hui                                           | La structure de la grande sphère s'assemble puis s'illumine au fil du défilement | GSAP + ScrollTrigger (section épinglée)                              | Image de la biosphère sur fond transparent | Nicolas         |
| **5** | **_Le Stade olympique_**                | La construction (1973-1976) par Roger Taillibert « célèbre architecte français »; l'inauguration lors des Jeux (1976), puis le stade modernisé avec sa tour inclinée | Fondu enchaîné chantier → Jeux → stade illuminé dans une section épinglée        | GSAP + ScrollTrigger (section épinglée)                              | 3 images WebP (chantier, Jeux, nuit)       | Cristian        |
| **6** | **_Édifice le 1000 de La Gauchetière_** | La construction (1988–1992); l'inauguration pour le 350ème anniversaire de Montréal, puis l'édifice modernisé                                                        | Le gratte-ciel s'élève depuis le bas de l'écran                                  | GSAP + ScrollTrigger (section épinglée) + CSS au défilement (nuages) | 2 images WebP(skyline + édifices)          | Nicolas         |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## **4. La matrice de responsabilités**

| **ÉLÉMENT**                                                     | **RESPONSABLE** | **CE QUE ÇA COMPREND**                                                                                                                         |
| --------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Chapitres 1-3                                                   | Cristian        | Contenu, intégration, animations                                                                                                               |
| Chapitres 4-6                                                   | Nicolas         | Contenu, intégration, animations                                                                                                               |
| Média animable 1 : Image en calques (parallaxe)                 | Cristian        | Préparation et intégration                                                                                                                     |
| Média animable 2 : SVG préparé pour GSAP                        | Nicolas         | Préparation et intégration                                                                                                                     |
| Composant Vue : navigateur de chapitres ou barre de progression | Cristian        | Une barre de progression en haut de page synchronisée avec une pagination numérotée (1, 2, 3...) qui évolue en temps réel selon le défilement. |
| _Fetch_ externe et _dataviz_                                    | Nicolas         | Appel à l'API et intégration soit au chapitre 2 ou 3 tout dépendamment des données trouvées                                                    |
| Chargement des chapitres (JSON)                                 | Cristian        | Fichier « chapitres.json » et « fetch() »                                                                                                      |
| Structure commune (HTML, CSS de base, mise en page)             | En équipe       | Structure du site scrollytelling, styles de base, formats responsive                                                                           |
| Extention GSAP choisie                                          | En équipe       |                                                                                                                                                |

## **5. Le modèle de données**

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 3,
  "titre": "Biosphère de Montréal",
  "periode": "Date",
  "scenes": [
    { "annee": "1904", "titre": "Le debut du chantier", "texte": "..." },
    { "annee": "1924–1967", "titre": "L'incendie", "texte": "..." },
    { "annee": "Aujourd'hui", "titre": "Actualité", "texte": "..." }
  ],
  "medias": [
    {
      "type": "image",
      "plan": "fond",
      "src": "assets/images/ciel_nuages.webp",
      "alt": ""
    },
    {
      "type": "image",
      "plan": "milieu",
      "src": "assets/images/structure_biosphere.webp",
      "alt": ""
    },
    {
      "type": "image",
      "plan": "avant",
      "src": "assets/images/Arbres.webp",
      "alt": ""
    }
  ]
}
```

### **Explication du modèle de données JSON**

On a décidé de garder un peu pareil la structure du code JSON donnée par l'enseignante, par contre on a ajouté deux nouvelles propiétés « Scenes » et « medias » car ça s'adapte mieux à nos besoins. On a aura une carte dans chaque scène qui contiendra un « Titre » et un « Texte explicatif de l'histoire ». Puis en arrière plan de cette carte explicative, on aura les images de la scène.

## **6. La dataviz**

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : 2 (Métro) ou 3 (La ronde)
- **Genre de données souhaitées** : Le nombre de passagers/visiteurs par année du STM/La ronde
- **Ce qu'elles racontent dans le récit** : Les vrais chiffres de nombres de personnes qui visitent ces endroits là actuellement.
- **Pistes d'API, si vous en avez trouvé** : On n'a pas encore trouvé.

## **7. L'inventaire des médias**

| **MÉDIA**                                                                                                    | **CHAPITRE** | **SOURCE (PRODUIT, BANQUE, IA)**                    | **FORMAT** | **RESPONSABLE** |
| ------------------------------------------------------------------------------------------------------------ | ------------ | --------------------------------------------------- | ---------- | --------------- |
| Image de l'Oratoire Saint-Joseph + Images d'environnement (Arbres, Montagne, Ciel, Nuages, etc)              | 1            | Principalement IA Gemini, sinon Magnific ou Pixabay | Webp       | Cristian        |
| Image du Métro de Montréal + Images d'environnement (Terre, Tunnel, rail, etc)                               | 2            | Principalement IA Gemini, sinon Magnific ou Pixabay | Svg        | Cristian        |
| Image de la Ronde + Images d'environnement (Arbres, Ciel, Nuages, etc)                                       | 3            | Principalement IA Gemini, sinon Magnific ou Pixabay | Webp       | Cristian        |
| Image de la Biosphère + Images d'environnement (Arbres, Ciel, Nuages, etc)                                   | 4            | Principalement IA Gemini, sinon Magnific ou Pixabay | Webp       | Cristian        |
| Image du Stade Olympique + Images d'environnement (Arbres, Ciel, Nuages, etc)                                | 5            | Principalement IA Gemini, sinon Magnific ou Pixabay | Webp       | Cristian        |
| Image de l'édifice Le 1000 de la Gauchetière + Images d'environnement (Bâtiments, Arbres, Ciel, Nuages, etc) | 6            | Principalement IA Gemini, sinon Magnific ou Pixabay | Webp       | Cristian        |

### **Médias animables choisis :**

- Cristian : Svg préparé pour GSAP (Métro), pour le chapitre 2
- Nicolas : Svg préparé pour GSAP (Feux d'artifices), pour le chapitre 3

## **8. Les choix technologiques**

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : pour les animations qui demandent du contrôle. Par exemple, le train du métro et le fondu enchaîné du stade avec sections épinglées, et l'assemblage puis l'illumination de la Biosphère.
- **Vue.js (CDN)** : pour le composant navigateur de chapitres, qui lit chapitres.json et met en évidence le chapitre actif (Pagination numérotée). Pas de build, donc simple à déployer.
- **Hébergement** : GitHub Pages, gratuit et exigé pour le projet; chaque mise à jour du dépôt met le site à jour.
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : Aucun pour l'instant, mais ça se peut on utilise comme option b en animation l'Anime JS.

## **9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)**

| **SEMAINE** | **Cristian**                                                                                   | **Nicolas**                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 23 oct.     | Dépot Github du projet : Fichier du cahier de charges + Fichiers de journax de bords de chacun | Dépot Github du projet : Fichier du cahier de charges + Fichiers de journax de bords de chacun |
| 28 oct.     | Génération des images Webp et Svg à l'aide de l'IA ou des banques libre de droits              | Création des dossiers et fichiers nécessaires + Rédaction des textes des chapitres             |
| 4 nov.      | Cristian commence à coder sa partie des chapitres                                              | Nicolas commence à coder sa partie des chapitres                                               |
| 11 nov.     | Cristian finalise et corrige son code à partir des erreurs lors des test version beta          | Nicolas finalise et corrige son code à partir des erreurs lors des test version beta           |

## **10. Les risques et le plan B**

- Si le poids des médias est lourd, on compresse les images en WebP.

- Si les sections épinglées sont lourdes sur mobile, on désactive l'épinglage sur petit écran et on garde un simple fondu à la place.

- On a ajoutera du Lazy Loading pour différer le rendu et le chargement des ressources multimédias jusqu'à leur entrée dans la zone d'affichage (viewport).
