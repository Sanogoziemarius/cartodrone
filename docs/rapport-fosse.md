# Rapport : la fosse pédologique et l'analyse du sol

**Auteur :** SANOGO Zié Marius
**Établissement :** Digital Farming School
**Projet :** CartoDrone, Brief 3
**Date de la sortie de terrain :** 12 décembre 2026

---

## La parcelle

Le 12 décembre 2026, dans le cadre du cours de pédologie et du projet CartoDrone, nous avons effectué une sortie de terrain sur une parcelle. Nous avons commencé par caractériser le site avant de creuser la fosse.

La parcelle est couverte principalement de graminées. Elle porte aussi des plants d'anacardier et des manguiers. Aux alentours, nous avons observé des champs de maïs et de manioc, ainsi que d'anciennes cultures d'anacardier.

La sortie a eu lieu en saison sèche. Il n'avait pas plu en décembre. Les points de la parcelle ont été relevés au GPS (Garmin).

## Matériel utilisé

Nous avons utilisé :

- des pioches, des dabas et des pelles pour creuser la fosse ;
- des truelles pour nettoyer la paroi ;
- un GPS Garmin pour relever les points ;
- le code de couleurs Munsell pour déterminer la couleur de chaque horizon.

## Réalisation de la fosse

Nous avons d'abord repéré la zone à creuser. La fosse a ensuite été creusée et mesurée. Nous l'avons orientée face au soleil, afin que la lumière éclaire la paroi et permette d'observer le profil pédologique. Avant l'observation, la paroi a été nettoyée à la truelle. Nous avons ensuite mesuré les racines et délimité les horizons.

**Dimensions de la fosse :** 1,20 m de longueur, 1,00 m de largeur et 1,20 m de profondeur.

**Volume de terre extrait :**

V = longueur × largeur × profondeur = 1,20 × 1,00 × 1,20 = **1,44 m³**

## Description des horizons

Quatre horizons ont été identifiés, de la surface vers la profondeur.

| Horizon | Profondeur (cm) | Couleur (Munsell) | Texture | Structure | Racines | Observations |
|---|---|---|---|---|---|---|
| AP | 0 à 6-7 (épaisseur d'environ 7 cm) | 5YR 4/1, gris foncé | Boudin non formé | Massive | Abondantes | Horizon de surface sous graminées |
| A1 | 6-7 à 37-38 (épaisseur d'environ 30 cm) | 5YR 5/2, gris rougeâtre | Boudin non formé | Massive | Abondantes | |
| AB | 37-38 à 50-52 (épaisseur d'environ 13 cm) | 5YR 4/4, brun rougeâtre | Boudin non formé | Massive | Faible abondance | Horizon de transition |
| 4e horizon | 50-52 à 120 (épaisseur d'environ 68 cm) | 5YR 5/6, rouge jaunâtre | Boudin non formé | Massive | Faible abondance | Le plus épais du profil |

Les limites sont données avec une marge de 1 à 2 cm. Nous avons relevé une activité biologique liée aux termites.

La couleur a été lue avec le code Munsell (teinte, clarté, saturation). Cette méthode est utilisée en Côte d'Ivoire pour décrire les sols ferrallitiques, car la couleur renseigne sur certaines de leurs propriétés physiques et chimiques (Koné et Assa, 2008).

La texture a été estimée par le test du boudin. D'après les repères du test, un boudin se forme lorsque la teneur en argile dépasse environ 30 %, et ne se forme pas en dessous d'environ 20 %. Dans notre cas, le boudin ne s'est pas formé : la teneur en argile est donc probablement inférieure à 20 %.

## Prélèvement des échantillons

Des échantillons ont été prélevés dans les différents horizons, et les points de prélèvement ont été relevés au GPS. Chaque échantillon pèse environ 100 g (quantité estimée, non pesée).

Les échantillons n'ont pas été transmis à un laboratoire. Aucune analyse physico-chimique n'a donc été réalisée.

## Résultats des analyses physico-chimiques

Aucune valeur n'a été mesurée, faute d'analyse en laboratoire. Le tableau indique l'état des paramètres et, à titre indicatif, une estimation déduite du type de sol et de la végétation. Ces estimations devront être confirmées par des analyses.

| Paramètre | Valeur | Unité | Méthode ou laboratoire | Interprétation |
|---|---|---|---|---|
| pH eau | Non mesuré | - | Non analysé | Sol probablement acide |
| Azote | Non mesuré | - | Non analysé | Teneur probablement faible à moyenne |
| Phosphore assimilable | Non mesuré | - | Non analysé | Teneur probablement faible |
| Potassium échangeable | Non mesuré | - | Non analysé | Non estimable sans analyse |
| Carbone organique ou matière organique | Non mesuré | - | Non analysé | Probablement concentrée en surface |
| Texture (granulométrie) | Boudin non formé | - | Test du boudin sur le terrain | Argile probablement inférieure à 20 % |

Ces estimations reposent sur trois éléments :

1. Les sols de cette région sont majoritairement des sols ferrallitiques, souvent désaturés, c'est-à-dire pauvres en bases échangeables (Perraud ; notice pédologique ORSTOM de Beaudou et Sayol, 1980). Cela va dans le sens d'une acidité et d'une fertilité chimique limitée.
2. Dans ces sols, l'horizon humifère de surface a généralement un pH plus élevé que les horizons profonds (Perraud). La matière organique se concentre donc près de la surface.
3. À titre de repère, des sols ferrallitiques désaturés du sud de la Côte d'Ivoire ont un pH d'environ 4,3 à 5,5 (Osseni, 1985). Il s'agit d'une autre région : cette valeur donne un ordre de grandeur et non un résultat pour notre parcelle.

La présence de graminées indique un milieu de savane, mais elle ne permet pas de déduire un pH précis. Seule une mesure donne la valeur réelle, par exemple avec un pH-mètre ou un kit de terrain sur nos échantillons.

## Conversion en kg/ha pour l'outil de recommandation

Cette conversion exige des teneurs mesurées et la densité apparente du sol, que nous n'avons pas, faute d'analyse. Les valeurs utilisées dans l'outil de recommandation CartoDrone (`analyseSol`) seront donc des estimations. Voici la méthode que nous appliquerons dès que les données seront disponibles :

- Masse de terre par hectare (kg/ha) = profondeur (m) × 10 000 × densité apparente (kg/m³).
- Quantité d'un élément (kg/ha) = teneur (mg/kg) × masse de terre (kg/ha) ÷ 1 000 000.

**Exemple chiffré, uniquement pour illustrer la méthode :** pour une profondeur de 0,20 m et une densité apparente de 1 300 kg/m³, la masse de terre est de 2 600 000 kg/ha. Une teneur de 10 mg/kg correspond alors à 26 kg/ha.

## Interprétation : que peut-on cultiver sur ce sol ?

Cette interprétation s'appuie sur nos observations de terrain et sur les estimations ci-dessus. Une analyse devra la confirmer.

### Points favorables

- Le profil est profond : 120 cm observés, avec quatre horizons distincts.
- Les anacardiers et les manguiers présents sur la parcelle montrent que des cultures arborées s'y développent.
- Les champs de maïs et de manioc voisins montrent que ces cultures sont pratiquées dans le secteur.

### Limites probables

- Les racines sont abondantes dans les deux premiers horizons (environ 38 premiers centimètres) et rares en dessous.
- Le sol est probablement acide et de fertilité chimique limitée.

### Cultures à envisager, sous réserve d'analyse

- Le manioc et l'igname tolèrent des sols très acides (pH jusqu'à 4,5 environ), alors que le maïs et l'arachide préfèrent un pH supérieur à 5 (Osseni, 1985).
- Nous retenons l'arachide et le manioc. Le manioc convient dans tous les cas. Pour l'arachide, la mesure du pH est nécessaire pour confirmer.
- L'anacardier et le manguier, déjà présents, restent cohérents avec le secteur.

### Apports à prévoir

Selon le pH mesuré : apport de matière organique (compost, résidus de culture), chaulage éventuel si l'acidité est forte, et fertilisation adaptée à la culture choisie. Les doses dépendront des résultats d'analyse.

## Sources

- Koné B. et Assa A., 2008. Utilisation des données pour l'évaluation de l'hétérogénéité des sols ferrallitiques par la couleur selon le code Munsell. *Agronomie Africaine* 20 (2) : 179-190. https://ajol.info/index.php/aga/article/view/1745/643
- Osseni B., 1985. Les cultures vivrières dans les sols ferrallitiques désaturés du Sud de la Côte d'Ivoire à monoculture d'ananas : détermination d'un seuil minimum de pH convenable pour quelques cultures. *Fruits* 40 (12) : 797-805. https://revues.cirad.fr/index.php/fruits/article/download/34849/35656/39161
- Perraud A. Étude de quelques caractères analytiques de la matière organique des sols forestiers de la Côte d'Ivoire. ORSTOM, Centre d'Adiopodoumé. https://core.ac.uk/download/39888309.pdf
- Beaudou A.G. et Sayol R., 1980. Étude pédologique de la région de Boundiali-Korhogo (Côte d'Ivoire). Notice explicative n° 84, ORSTOM. https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_5/notexp/10054.pdf
- Cours de pédologie, Digital Farming School, et notes de terrain du 12 décembre 2026.