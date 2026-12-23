[🇺🇸 EN](../../README.md) · [🇨🇳 简中](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [**🇫🇷 FR**](README.fr.md) · [🇧🇷 PT-BR](README.pt-BR.md) · [🇹🇷 TR](README.tr.md) · [🇮🇩 ID](README.id.md) · [🇪🇸 ES](README.es.md)

# 🎬 Stickman Video Director

Animations stickman pour chaînes sans visage : un message à votre agent IA → validez script et aperçu → vidéo terminée (script, voix off, sous-titres, son), dans l'un des 20 styles. Pensé pour Claude Code et Codex ; tout agent avec fichiers et terminal peut l'utiliser, résultat variable selon modèle et outils — de solides capacités de programmation rapprochent le plus des exemples. Ni After Effects, ni abonnement SaaS pour le Skill.

Upstream : [github.com/doorlessai/stickman-video-director](https://github.com/doorlessai/stickman-video-director) · [Guide sur X](https://x.com/AveryRunsAI/status/2124444676937621723) · licence MIT (voir ci-dessous). Dans cette copie installée, `../../SKILL.md` et `../../references/` portent les instructions exécutables par style ; ce README est la présentation et l'index des styles.

<a id="creation-modes"></a>

## Deux modes de création

Partez d'une idée, d'un article, d'un lien ou d'un script complet. Les deux modes, dans le respect strict des règles du style choisi : vidéos courtes ou longues, `16:9` ou `9:16`, sous-titres, voix off, musique et effets adaptables au style.

### A · Model Engine

Prompts et storyboards vont à un modèle de génération vidéo qui produit directement des séquences fluides : mouvements naturels, éclairage cinématographique, riche dynamique. Pour les créateurs ayant accès à la génération vidéo (Google Flow, API abordable ou modèle auto-hébergé) et visant des formats courts à fort impact visuel.

- Production : validez script et style, recevez les prompts par scène, puis générez les séquences vous-même ou laissez l'agent utiliser un navigateur pour les générer, assembler les scènes et gérer sous-titres et audio.
- Livrables : script du storyboard + prompts par scène + (fichier vidéo complet).
- Coût : consomme des crédits/points de génération vidéo ; les vidéos longues augmentent sensiblement le coût et le surcoût des nouvelles tentatives.
- Les exemples A actuels ont été réalisés avec [Google Flow](https://flow.google.com/) ; une autre plateforme peut le remplacer. Avant de confier la production automatique à un agent, vérifiez que vous êtes connecté et disposez de crédits suffisants.
- Cohérence du personnage par texte→vidéo : si coiffure, vêtements ou autres traits sont complexes à reproduire par le texte seul, ajoutez une image de référence du personnage et réutilisez-la pour les clips suivants.

### B · Code Engine

Éléments visuels en calques que le code anime, compose et rend en local : personnages cohérents et éléments réutilisables, rythme précis sur la timeline, maîtrise de la mise en page, ajustements locaux faciles. Pour mettre à profit un quota Codex ou Claude Code sans payer de crédits de génération vidéo.

- Production : validez le script et un extrait sonorisé de 20 s dans le style choisi, puis l'agent prend en charge préparation des éléments, code, animation, sous-titres, audio et rendu local.
- Livrables : bibliothèque d'éléments en calques (personnages/scènes/accessoires) + fichier vidéo complet.
- Coût : aucun crédit de génération vidéo ; rendu local avec votre quota d'agent existant et des outils de base pour les images et la synthèse vocale.
- Les exemples B ont été réalisés avec Codex : son modèle d'image intégré `gpt-image-2` a généré les éléments, puis le code a animé les calques. Un autre modèle d'image est possible ; Codex n'exige pas d'API d'image distincte. Avant la production automatique, l'agent doit pouvoir lire/écrire des fichiers, exécuter des commandes en terminal et disposer des outils configurés.
- Les noms sous les exemples (Bodi, Fola, Brian, Claire, The Pharaoh 3, Myrrdin) sont les voix de synthèse de ces exemples ; toute voix peut être choisie.

<a id="quick-start"></a>

## 🧭 Bien démarrer

### 1. Installer le Skill

Lors de la première utilisation, l'assistant vérifie la configuration nécessaire et vous explique ce qui manque et comment le compléter :

```text
Installe ce Skill :
https://github.com/doorlessai/stickman-video-director

Une fois l'installation terminée, lis SKILL.md et dis-moi que tu es prêt.
```

Installation manuelle : `../../references/installation-troubleshooting.md` dans cette copie (upstream : `skills/directing-stickman-videos/references/installation-troubleshooting.md`).

### 2. Choisir un style et un mode

**A · Model Engine** — adaptez ce prompt :

```text
Utilise le moteur de modèles (mode A) pour transformer le sujet ou le texte suivant en vidéo stickman :
[Indique un sujet, colle un texte ou décris simplement ton idée]

Exigences : format paysage 16:9, style A3 « Préhistoire et cavernes », commencer par 30 secondes.

Propose d’abord la structure du récit, la direction sonore et un storyboard ;
après mon approbation, fournis des prompts de génération vidéo utilisables indépendamment pour chaque séquence.
```

Après validation du storyboard, générez les plans vous-même ou via le navigateur de l'agent, en testant d'abord en basse résolution ; approuvé, il poursuit production et montage (sous-titres, audio). Une séquence générée est un matériau de montage, pas un plan final : durée selon récit et modèle, puis raccourcie, découpée ou assemblée. Google Flow rapproche le plus des exemples ; voir le [tutoriel détaillé sur X](https://x.com/AveryRunsAI/status/2124444676937621723?a=ONRkcoLggSVni_b78rQ&s=20).

**B · Code Engine** — adaptez ce prompt :

```text
Utilise le moteur de code (mode B) pour transformer le sujet ou l’article suivant en une vidéo stickman captivante :
[Colle un article long, une actualité ou un lien, ou décris le sujet souhaité]

Exigences : format paysage 16:9, durée de 8 minutes, style B1 « Trait minimaliste », avec voix off, sous-titres et effets sonores.

Vérifie d’abord l’environnement local de génération d’images et de composition vidéo, puis fournis le script complet et un extrait sonorisé des 20 premières secondes ;
après mon approbation, réalise automatiquement la préparation des éléments, l’écriture du code et le rendu local de l’ensemble, puis livre directement la vidéo complète.
```

Après validation du script et de l'extrait, l'agent prépare éléments, animation, sous-titres et son selon le style, rend la vidéo complète en local et fournit un aperçu. Pour une retouche ciblée, demandez de ne modifier que la séquence concernée en conservant les parties validées.

### 3. Miniature et textes de publication

```text
Génère une miniature et les textes de publication pour la vidéo précédente, en conservant le style validé.
```

L'IA génère miniature, titre, description et commentaire épinglé assortis au style, sans changer de mode ni reconfigurer les outils (détail du kit ci-dessous).

<a id="style-gallery"></a>

## Index des styles

Descriptions complètes, exemples, GIF et liens d'exemples : `../../README.fr-style-gallery.md` (Detail Files). Nombres d'abonnés selon le README upstream.

<a id="a-styles"></a>

### A · Styles Model Engine

- **A1 Noir et blanc classique** — encre noire sur blanc (A1.1) ou blanc sur noir (A1.2), quelques touches vives, métaphores visuelles (l'anxiété en cage, l'attention en batterie à plat). Science, psychologie, développement personnel, décryptages économiques, concepts abstraits.
- **A2 Pop moderne** — bonnet rouge, t-shirt jaune. A2.1 Tech minimaliste : espace blanc, interfaces vitrées, lueurs cyan. A2.2 Récit en couleurs : décors colorés, profondeur, lumière expressive. Outils d'IA, produits tech, tutoriels, progrès personnels, aventures du quotidien.
- **A3 Préhistoire et cavernes** — inspiré de [@Zenn0009](https://www.youtube.com/@Zenn0009) (200 000 abonnés). Traits bruts, tons terreux, réactions exagérées, échanges et pauses comiques ; nos problèmes transposés au temps des feux de camp. Satire du travail, nature humaine, scénarios préhistoriques, humour noir, fables, histoires d'anglais pour enfants.
- **A4 Histoires réconfortantes** — décors colorés du quotidien (gare, chambre, café), lumière douce, gestes discrets, gros plans émotionnels. Relations, émotions, habitudes, développement personnel, épuisement.
- **A5 Cartoon historique** — têtes rondes blanches, contours affirmés, décors d'époque colorés ; costumes et bâtiments situent l'action (samouraï d'Edo, Égypte antique). Histoire du monde, civilisations, vie quotidienne d'autrefois, personnages historiques, anecdotes. Contribution style et prompts : [Lawal Ridwan / @leksautomate](https://github.com/leksautomate).
- **A6 Amber Noir** — inspiré de [@IfverseTales](https://www.youtube.com/@IfverseTales) (60 000 abonnés gagnés en 3 semaines). Silhouette en sweat orange, reflets ambrés, ombres prune, villes en profondeur, caméra retenue. Scénarios hypothétiques, fables modernes, psychologie, découvertes insolites, retournements.
- **A7 Rubber Hose Animation** — personnage filiforme (visage blanc circulaire, deux mèches courbes) en décors rétro ; vert sauge, ivoire, rouge passé ; gestes élastiques, expressions marquées, interaction avec les accessoires. Comédie absurde, fables du quotidien, récits à chute, courts métrages musicaux.
- **A8 Inspiré de Ghibli** — peint à la main : ciel et mer bleu profond, grands cumulus, décors à la gouache, aplats vifs, ombres nettes ; personnages en aplats unis, tête ronde, yeux en points, membres fins. Voyages, petites aventures du quotidien, histoires de métiers, fables teintées de fantaisie.
- **A9 Bac à sable voxel** — tête cubique blanche, deux yeux carrés, membres noirs fins, dans un monde de blocs (bois de champignons lumineux à toits ensoleillés) ; chaque mécanisme produit un effet visible. Petites aventures, énigmes de construction, sauvetages, récits de jeu à objectif clair.
- **A10 Animation image par image en papier** — théâtre miniature en couches de papier découpé ; tête en papier ivoire, membres fins anthracite, fibres et ombres entre couches visibles ; rythme posé à la main, accessoires qui se transforment. Fables du quotidien, courts métrages sans dialogue, petites comédies, rebondissements par un accessoire.

<a id="b-styles"></a>

### B · Styles Code Engine

- **B1 Trait minimaliste** — papier presque blanc, traits vivants, titres utiles, visages expressifs et quelques accessoires colorés, micro-animations. Vulgarisation YouTube, éducation, psychologie, développement personnel, travail, présentations de produits.
- **B2 Dessin à la main en couleur** — inspiré de [@PsychToonsHQ](https://www.youtube.com/@PsychToonsHQ) (200 000 abonnés). Papier chaleureux, traits fins, couleurs douces, sous-titres sur papier ivoire, métaphores et mouvements doux. Psychologie quotidienne, sommeil, habitudes, attention, développement personnel.
- **B3 Style TV rétro** — inspiré de [@BradikininVideos](https://www.youtube.com/@BradikininVideos) (55 000 abonnés gagnés en 3 semaines). Personnages blancs et gris, halo discret, texture analogique, fines lignes de balayage, texte blanc épuré sur fond sombre. Science du quotidien, psychologie, comportement animal, curiosités, petits mystères.
- **B4 Thriller de survie** — inspiré de [@BeanieSurvives](https://www.youtube.com/@BeanieSurvives) (100 000 abonnés gagnés en 3 semaines). Têtes rondes blanches, gants blancs, contrastes tranchés, ouvertures à demi dans l'ombre, menaces surgissant du noir. Son : narration Brian, ambiance discrète continue, effets liés au récit. Règles de survie, légendes urbaines, évasions face au désastre, suspense à retournement.
- **B5 Explications par un personnage** — présentateur dans un coin de l'écran (personnages connus : autorisation nécessaire), stickmen qui jouent l'idée ; papier aux tons chauds, mots-clés noirs et rouges, poids exagéré et accessoires qui se transforment. Son : narration claire, lèvres et sous-titres calés sur la voix, effets sur les gestes. Vulgarisation, psychologie du quotidien, culture populaire, commentaires pleins d'humour.
- **B6 Meme Story Animation** — inspiré de [@RicksClips3000](https://www.youtube.com/@RicksClips3000) (environ 180 000 abonnés). Expressions de meme, traits d'épaisseur variable, peinture mate, couleurs douces ; meilleur rendu en vertical. Travellings latéraux, profondeur par plans, gros plans de réaction, pauses pour les gags. Anecdotes historiques, escroqueries, comédies absurdes, récits à chute.
- **B7 Théâtre pixel** — pixel art net, personnages blancs expressifs, palette propre à chaque scène, sans flou ni imitation vectorielle lissée ; réflexion finale, frappes rétro, texte doucement pulsé, musique adaptée. Récits à choix, leçons de vie ironiques, humour noir, fables à l'esprit jeu vidéo.
- **B8 Mythologie grecque** — inspiré de [@HeyHistorically](https://www.youtube.com/@HeyHistorically) (environ 1,65 million d'abonnés). Visages blancs expressifs, dieux aux silhouettes distinctes, ombres franches en cel-shading ; calques indépendants, révélations en profondeur, caméra motivée par le récit. Mythes grecs, légendes, pouvoir, destin, choix difficiles.
- **B9 Whiteboard Animation** — inspiré de [@abettermind](https://www.youtube.com/@abettermind) (environ 40 000 abonnés). Personnages, objets, flèches et notes trait par trait en schéma qui se construit, sélections et corrections lisibles ; fond blanc, fins traits noirs, sous-titres manuscrits gris sur une ligne. Explications pédagogiques, psychologie, habitudes, étapes, comparaisons. Musique d'exemple : [Tiptoes — Myuu (Nicolas Gasparini)](https://www.youtube.com/watch?v=lJKeIzPzrWE).
- **B10 Tranches de vie** — personnages arrondis blancs sans visage, décors 2D en plusieurs plans ; nuits froides à halo cyan ou scènes chaudes à lumière douce ; sans narration par défaut, meilleur rendu en vertical ; gestes, textes courts et son racontent. Habitudes, attention, procrastination, choix personnels et leurs conséquences.
- **B11** — nouveaux styles Code Engine et animations par code en préparation upstream.

<a id="thumbnail-publishing-kit"></a>

## 🖼️ Kit miniature et publication à fort taux de clic

Pack de finition pour les deux modes, assorti au personnage, style, palette et conflit validés, métadonnées YouTube prêtes. Proposé après validation de la vidéo finale, facultatif, le passer ne retarde pas la livraison. Ou demandez-le directement :

```text
Génère le kit de miniature et de publication pour cette vidéo :
- 1 image de miniature horizontale 16:9 correspondant au style approuvé
- 5 propositions de titres YouTube
- Une description, des tags pertinents et des repères temporels vérifiés si disponibles
- 1 question engageante pour le commentaire épinglé
- Une checklist avant publication indiquant clairement les vérifications en attente
```

Contenu du kit :

- **Image de miniature** : couverture horizontale 16:9, générée si un outil d'image adapté est disponible et si les frais éventuels sont autorisés. Contradictions visuelles fortes, silhouettes nettes, typographie lisible sur mobile. Exemples : « NO CAMERA? », « THE FIRST JOB », « SAMURAI VS TAXES », « YOU vs YOU », « BUSY ≠ BETTER », « 3AM. AGAIN. » (`../../assets/readme/thumbnails/` ; images dans la galerie).
- **5 variantes de titres à fort potentiel de clic**, pour l'intention de recherche, les ressorts de curiosité et un large public.
- **Description YouTube Studio et SEO** : résumé du sujet, tags pertinents et repères temporels fondés sur le montage final ou une timeline vérifiée.
- **Accroche pour le commentaire épinglé** : une question pertinente invitant à une vraie discussion.
- **Checklist avant publication** : zones de sécurité mobile, contraste, exactitude du contenu et état de vérification des droits. Aucune garantie de validation Content-ID ni d'éligibilité à la monétisation.

Sans outil d'image disponible, l'assistant explique la limite et livre le texte. Une demande anticipée sur le script approuvé produit des brouillons ; les contrôles dépendant du montage final restent en attente. Téléchargez la miniature et copiez le texte dans YouTube Studio ou TikTok ; aucun envoi ni publication automatique.

<a id="faq"></a>

## ❓ Questions fréquentes

**Est-ce vraiment gratuit ?** Le Skill oui : open source sous licence MIT, projets personnels et commerciaux, sans abonnement (contre 30 à 60 $/mois pour les SaaS). Les services connectés ont leurs coûts : abonnement de l'agent (Codex, Claude Code), API tierces image ou voix (Google Gemini, ElevenLabs) et, en mode A, crédits de génération vidéo (Google Flow).

**Quels outils recommander ?** Ceux des modes ci-dessus (Flow pour A, Codex pour B) ; dans tous les cas, commencez par un court extrait sonorisé pour valider style, sous-titres et audio avant la vidéo complète.

**Puis-je créer sans script déjà rédigé ?** Oui : collez une idée brute, une réflexion, un lien d'actualité ou un article entier. Le réalisateur extrait le conflit central, écrit une accroche de 3 secondes et adapte récit et plans au sujet, à la durée visée et au style, avec rythme comique et indications de voix off.

**Comment éviter l'ennui ?** Accroche des 3 secondes (contradiction visuelle immédiate ou question intrigante), métaphores visuelles pour les notions abstraites (l'anxiété en roue de hamster qui rétrécit, l'épuisement en batterie à 1 %) et rythme avec pauses structurées, plans de réaction et indications d'effets sonores, dans l'esprit de Casually Explained.

**Puis-je monétiser sur YouTube et TikTok ?** Oui, les vidéos vous appartiennent ; chacune a son script, rythme et mise en scène, sans séquences réutilisées. YouTube Partner Program et TikTok Creator Rewards décident selon votre chaîne dans son ensemble : ajoutez vos idées et votre voix, publiez régulièrement, respectez les règles IA de chaque plateforme.

**Faut-il savoir programmer ou posséder un GPU coûteux ?** Non. En mode A, les plateformes vidéo en ligne génèrent les plans ; en mode B, un agent écrit le code et rend en local. Les performances de l'ordinateur influencent la vitesse de production, pas la faisabilité.

## Sécurité, ressources et licence

- Exécution locale via Python, Node.js et `ffmpeg`, zéro télémétrie selon upstream. Clés API lues uniquement depuis les variables d'environnement, pour `generativelanguage.googleapis.com`, `api.apimart.ai` ou `deeptimetoken.com` selon configuration. Résumé lisible par IA : [aperçu Web officiel](https://doorlessai.github.io/stickman-video-director/) et `../../llms.txt`.
- La bibliothèque audio B (`../../references/b-audio-library.md`) contient 774 effets et transitions, 31 musiques et 85 jingles courts, avec licences, prêts à l'emploi.
- [Licence MIT](https://github.com/doorlessai/stickman-video-director/blob/main/LICENSE) : utilisation, modification, distribution et exploitation commerciale libres ; conservez la mention de droit d'auteur et la licence en distribuant le projet ou une partie substantielle. Musiques, effets sonores et ressources de tiers restent soumis à leurs propres licences et exigences d'attribution ; voir leurs mentions. Projet fourni « en l'état », sans garantie.

## Detail Files

- `../../README.fr-style-gallery.md` — galerie upstream en français : descriptions complètes par style, titres et légendes d'exemples, GIF d'aperçu et liens vers les vidéos d'exemple A1–A10 et B1–B10, plus les images d'exemple de miniatures. Ouvrez-le avec `muse.read` pour choisir un style sur ses exemples ou quand un lien d'exemple/d'aperçu est nécessaire.
- `../../README.fr-upstream-extras.md` — offres de partenaires API/sponsors upstream, roadmap d'étoiles, styles prévus, liens de communauté, projet frère (Explainer Video) et tableau comparatif. Les prix et offres y sont des affirmations upstream, non vérifiées comme actuelles ; ouvrez-le avec `muse.read` seulement si l'utilisateur demande les sponsors, la roadmap, les styles prévus ou la communauté.
