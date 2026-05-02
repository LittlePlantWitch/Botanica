import { useState, useRef, useEffect, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════════
//  THÈME & COULEURS
// ═══════════════════════════════════════════════════════════════════
const THEMES = {
  vert: {
    dark:"#1a3308", mid:"#2d5016", main:"#4a7c2f", light:"#6aab3f",
    pale:"#f0fdf4", accent:"#c8e6a0", bg:"#f5f2eb", card:"#ffffff",
    border:"#e0d9ce", text:"#1c2b0e", sub:"#6b7c5a", muted:"#a3b08e",
    gradient:"linear-gradient(150deg,#1a3308 0%,#2d5016 50%,#4a7c2f 100%)",
  },
  bleu: {
    dark:"#1e3a5f", mid:"#1d4ed8", main:"#3b82f6", light:"#60a5fa",
    pale:"#eff6ff", accent:"#bfdbfe", bg:"#f0f4ff", card:"#ffffff",
    border:"#bfdbfe", text:"#1e3a5f", sub:"#3b5280", muted:"#93c5fd",
    gradient:"linear-gradient(150deg,#1e3a5f 0%,#1d4ed8 50%,#3b82f6 100%)",
  },
  violet: {
    dark:"#2e1065", mid:"#6d28d9", main:"#7c3aed", light:"#8b5cf6",
    pale:"#faf5ff", accent:"#ddd6fe", bg:"#f5f3ff", card:"#ffffff",
    border:"#ddd6fe", text:"#2e1065", sub:"#5b21b6", muted:"#c4b5fd",
    gradient:"linear-gradient(150deg,#2e1065 0%,#6d28d9 50%,#7c3aed 100%)",
  },
  terracotta: {
    dark:"#7c2d12", mid:"#c2410c", main:"#ea580c", light:"#fb923c",
    pale:"#fff7ed", accent:"#fed7aa", bg:"#fdf4f0", card:"#ffffff",
    border:"#fed7aa", text:"#7c2d12", sub:"#9a3412", muted:"#fdba74",
    gradient:"linear-gradient(150deg,#7c2d12 0%,#c2410c 50%,#ea580c 100%)",
  },
  sombre: {
    dark:"#020617", mid:"#1e293b", main:"#334155", light:"#475569",
    pale:"#1e293b", accent:"#334155", bg:"#0f172a", card:"#1e293b",
    border:"#334155", text:"#e2e8f0", sub:"#94a3b8", muted:"#64748b",
    gradient:"linear-gradient(150deg,#020617 0%,#0f172a 50%,#1e293b 100%)",
  },
};

// ═══════════════════════════════════════════════════════════════════
//  BASE DE DONNÉES (90 espèces)
// ═══════════════════════════════════════════════════════════════════
const DB = [
  // INTÉRIEUR
  {id:"001",nom:"Monstera Deliciosa",latin:"Monstera deliciosa",fam:"Araceae",cat:"int",emoji:"🌿",eau:"1x/semaine",sol:"Humifère bien drainé",lum:"Lumière indirecte",temp:"18-27°C",hum:"Élevée",diff:1,toxic:true,desc:"Iconique plante tropicale aux grandes feuilles perforées. Symbole du design d'intérieur contemporain.",conseils:["Essuyez les feuilles mensuellement","Rempotez tous les 2 ans au printemps","Tuteurez pour guider la croissance","Évitez l'eau calcaire"],tags:["tropical","tendance","grande feuille"]},
  {id:"002",nom:"Ficus Lyrata",latin:"Ficus lyrata",fam:"Moraceae",cat:"int",emoji:"🍃",eau:"1x/semaine",sol:"Terreau drainant",lum:"Lumière vive indirecte",temp:"16-24°C",hum:"Modérée",diff:2,toxic:true,desc:"Le ficus lyre aux grandes feuilles en forme de violon, star des intérieurs design.",conseils:["Ne jamais déplacer","Arrosage réduit en hiver","Vaporisez l'atmosphère","Évitez les courants d'air"],tags:["design","arbre","tendance"]},
  {id:"003",nom:"Pothos",latin:"Epipremnum aureum",fam:"Araceae",cat:"int",emoji:"🌱",eau:"1x/10 jours",sol:"Terreau standard",lum:"Faible à modérée",temp:"15-30°C",hum:"Faible",diff:1,toxic:true,desc:"La plante la plus résistante qui soit. Grimpante ou retombante, elle tolère presque tout.",conseils:["Tolère l'ombre complète","Peut pousser dans l'eau","Taillez pour densifier","Multipliez par bouturage"],tags:["facile","débutant","retombante"]},
  {id:"004",nom:"Sansevieria",latin:"Dracaena trifasciata",fam:"Asparagaceae",cat:"int",emoji:"🌵",eau:"1x/3 semaines",sol:"Sableux bien drainé",lum:"Toutes expositions",temp:"10-35°C",hum:"Faible",diff:1,toxic:true,desc:"Championne de la résistance. Purifie l'air et tolère l'oubli d'arrosage.",conseils:["Arrosage très réduit en hiver","Tolère l'ombre et le soleil","Pot sans excès d'eau","Idéale en chambre à coucher"],tags:["facile","purificateur","résistante"]},
  {id:"005",nom:"Aloe Vera",latin:"Aloe vera",fam:"Asphodelaceae",cat:"int",emoji:"🌵",eau:"1x/2 semaines",sol:"Sableux cactées",lum:"Plein soleil",temp:"10-27°C",hum:"Très faible",diff:1,toxic:false,desc:"Plante médicinale au gel apaisant pour les brûlures légères. Décorative et utile.",conseils:["Plein soleil indispensable","Arrosage espacé","Évitez stagnation d'eau","Gel utilisable sur la peau"],tags:["médicinal","succulent","utile"]},
  {id:"006",nom:"Orchidée Phalaenopsis",latin:"Phalaenopsis spp.",fam:"Orchidaceae",cat:"int",emoji:"🌸",eau:"1x/semaine (trempage)",sol:"Écorce de pin spécifique",lum:"Lumière indirecte vive",temp:"18-28°C",hum:"Modérée",diff:2,toxic:false,desc:"La reine des orchidées d'intérieur. Ses fleurs papillon durent 2 à 3 mois.",conseils:["Trempez le pot 10 min/semaine","Coupez la tige après floraison","Engrais spécial orchidée","Évitez les engrais classiques"],tags:["fleur","élégant","longue floraison"]},
  {id:"007",nom:"Calathea Orbifolia",latin:"Goeppertia orbifolia",fam:"Marantaceae",cat:"int",emoji:"🌀",eau:"2x/semaine",sol:"Terreau humifère riche",lum:"Ombre à mi-ombre",temp:"18-24°C",hum:"Très élevée",diff:3,toxic:false,desc:"Majestueuse aux larges feuilles striées argent-vert. Capricieuse mais spectaculaire.",conseils:["Eau non calcaire obligatoire","Humidité > 60% impérative","Jamais de courant d'air","Groupez avec d'autres plantes"],tags:["feuillage","humidité","spectaculaire"]},
  {id:"008",nom:"Zamioculcas",latin:"Zamioculcas zamiifolia",fam:"Araceae",cat:"int",emoji:"🍃",eau:"1x/3 semaines",sol:"Terreau drainant pauvre",lum:"Faible à modérée",temp:"15-35°C",hum:"Faible",diff:1,toxic:true,desc:"La plante ZZ. Robuste et élégante, stocke l'eau dans ses rhizomes.",conseils:["Très résistante à la sécheresse","Tolère l'ombre complète","Gants conseillés (sève irritante)","Rempotage rare"],tags:["résistante","ombre","facile"]},
  {id:"009",nom:"Spathiphyllum",latin:"Spathiphyllum wallisii",fam:"Araceae",cat:"int",emoji:"🌿",eau:"2x/semaine",sol:"Terreau humifère",lum:"Ombre à mi-ombre",temp:"18-25°C",hum:"Élevée",diff:1,toxic:true,desc:"Le lys de paix. Indicateur naturel d'arrosage — s'affaisse quand il a soif.",conseils:["Brumisez régulièrement","Eau non calcaire","Enlevez les fleurs fanées","Excellente plante purificatrice"],tags:["fleur","ombre","purificateur"]},
  {id:"010",nom:"Anthurium",latin:"Anthurium andraeanum",fam:"Araceae",cat:"int",emoji:"❤️",eau:"1x/semaine",sol:"Terreau orchidée drainant",lum:"Lumière indirecte vive",temp:"18-28°C",hum:"Élevée",diff:2,toxic:true,desc:"Spathes lacquées rouge vif décoratives toute l'année. Tropical et élégant.",conseils:["Eau non calcaire","Brumisez les feuilles","Nettoyez les spathes","Engrais floraison mensuel"],tags:["fleur","tropical","longue floraison"]},
  {id:"011",nom:"Ficus Benjamin",latin:"Ficus benjamina",fam:"Moraceae",cat:"int",emoji:"🌳",eau:"1x/semaine",sol:"Terreau universel",lum:"Lumière vive indirecte",temp:"16-24°C",hum:"Modérée",diff:2,toxic:true,desc:"L'arbre de bureau classique. Perd ses feuilles si déplacé.",conseils:["Ne jamais déplacer","Arrosage régulier uniforme","Vaporisez l'atmosphère","Redoutez les courants d'air"],tags:["arbre","bureau","classique"]},
  {id:"012",nom:"Dracaena Marginata",latin:"Dracaena marginata",fam:"Asparagaceae",cat:"int",emoji:"🌴",eau:"1x/10 jours",sol:"Terreau drainant",lum:"Lumière modérée",temp:"15-25°C",hum:"Faible",diff:1,toxic:true,desc:"Silhouette architecturale aux feuilles rouges marginées. Très résistant.",conseils:["Sensible au fluor — eau filtrée","Réduit en hiver","Taille possible","Redoutez l'excès d'eau"],tags:["architectural","résistant","facile"]},
  {id:"013",nom:"Echeveria",latin:"Echeveria spp.",fam:"Crassulaceae",cat:"int",emoji:"🌵",eau:"1x/2-3 semaines",sol:"Terreau cactées sableux",lum:"Plein soleil",temp:"5-35°C",hum:"Très faible",diff:1,toxic:false,desc:"Succulente en rosette aux feuilles charnues givrées. Collection infinie de variétés.",conseils:["Arrosage à la base uniquement","Plein soleil pour les couleurs","Peu d'eau en hiver","Bouturage facile par feuille"],tags:["succulent","rosette","collection"]},
  {id:"014",nom:"Cactus Saguaro",latin:"Carnegiea gigantea",fam:"Cactaceae",cat:"int",emoji:"🌵",eau:"1x/mois",sol:"Sableux très drainant",lum:"Plein soleil intense",temp:"5-40°C",hum:"Très faible",diff:1,toxic:false,desc:"Le cactus emblématique du désert de Sonora. Quasi indestructible.",conseils:["Quasi zéro eau en hiver","Plein soleil impératif","Pot avec trou de drainage","Ne jamais laisser stagner l'eau"],tags:["cactus","désert","facile"]},
  {id:"015",nom:"Strelitzia",latin:"Strelitzia reginae",fam:"Strelitziaceae",cat:"int",emoji:"🌺",eau:"1x/semaine en été",sol:"Terreau drainant riche",lum:"Plein soleil",temp:"12-30°C",hum:"Faible",diff:2,toxic:true,desc:"L'oiseau du paradis. Fleurs orange et bleu cobalt spectaculaires.",conseils:["Patience — fleurit après 5-7 ans","Plein soleil indispensable","Rempotez rarement","Arrosage réduit en hiver"],tags:["tropical","rare","spectaculaire"]},
  {id:"016",nom:"Orchidée Dendrobium",latin:"Dendrobium spp.",fam:"Orchidaceae",cat:"int",emoji:"💜",eau:"2x/semaine en floraison",sol:"Écorce spécifique",lum:"Lumière vive",temp:"15-30°C",hum:"Modérée à élevée",diff:2,toxic:false,desc:"Orchidée aux longues tiges fleuries, plus robuste que la Phalaenopsis.",conseils:["Repos hivernal au frais","Arrosage réduit hors floraison","Engrais spécifique orchidée","Lumière abondante"],tags:["fleur","orchidée","exotique"]},
  {id:"017",nom:"Tillandsia",latin:"Tillandsia spp.",fam:"Bromeliaceae",cat:"int",emoji:"🌿",eau:"Brumisation 2x/semaine",sol:"Sans substrat (épiphyte)",lum:"Lumière vive indirecte",temp:"15-32°C",hum:"Modérée",diff:1,toxic:false,desc:"Les plantes de l'air ! Vivent sans terre, fixées sur du bois ou du fil.",conseils:["Trempez 1h/semaine","Séchez bien après trempage","Aucun substrat nécessaire","Ultra-tendance en déco"],tags:["épiphyte","tendance","original"]},
  {id:"018",nom:"Hibiscus de Chine",latin:"Hibiscus rosa-sinensis",fam:"Malvaceae",cat:"int",emoji:"🌺",eau:"3x/semaine en été",sol:"Terreau riche drainé",lum:"Plein soleil",temp:"15-35°C",hum:"Modérée",diff:2,toxic:false,desc:"Fleurs géantes éphémères se succédant chaque jour. Tropical spectaculaire.",conseils:["Taille sévère en mars","Rentrez avant 12°C","Sortez en été","Engrais floraison fréquent"],tags:["tropical","fleur","pot"]},
  {id:"019",nom:"Clivia",latin:"Clivia miniata",fam:"Amaryllidaceae",cat:"int",emoji:"🌼",eau:"1x/semaine",sol:"Terreau drainant",lum:"Lumière indirecte",temp:"10-24°C",hum:"Faible",diff:1,toxic:true,desc:"Magnifiques ombelles de fleurs orangées en fin d'hiver. Longévive.",conseils:["Repos hivernal à 10-12°C","Rempotez peu fréquemment","Tolère l'ombre","Ne bloquez pas les racines"],tags:["fleur","hiver","longévif"]},
  {id:"020",nom:"Broméliacée Guzmania",latin:"Guzmania lingulata",fam:"Bromeliaceae",cat:"int",emoji:"🌺",eau:"Dans la rosette centrale",sol:"Terreau épiphyte",lum:"Lumière indirecte",temp:"18-27°C",hum:"Élevée",diff:1,toxic:false,desc:"Bractée rouge flamboyante spectaculaire. Fleurit une fois mais produit des rejets.",conseils:["Remplissez le vase central d'eau","Changez l'eau régulièrement","Récupérez les rejets après floraison","Brumisez les feuilles"],tags:["tropical","fleur","coloré"]},
  // EXTÉRIEUR
  {id:"021",nom:"Lavande",latin:"Lavandula angustifolia",fam:"Lamiaceae",cat:"ext",emoji:"💜",eau:"1x/2 semaines",sol:"Calcaire drainant sec",lum:"Plein soleil",temp:"-15°C à 40°C",hum:"Très faible",diff:1,toxic:false,desc:"L'emblème de la Provence. Parfum enivrant, fleurs séchées, mellifère exceptionnelle.",conseils:["Taille en août après floraison","Évitez tout excès d'humidité","Drainant indispensable","Sol calcaire idéal"],tags:["méditerranéen","parfumé","mellifère"]},
  {id:"022",nom:"Rose trémière",latin:"Alcea rosea",fam:"Malvaceae",cat:"ext",emoji:"🌸",eau:"2x/semaine",sol:"Profond bien drainé",lum:"Plein soleil",temp:"-15°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Grande fleur estivale emblème des jardins de campagne.",conseils:["Tuteurez par vent fort","Semez directement en place","Espace 60cm minimum","Arrosage à la base"],tags:["estival","vivace","campagne"]},
  {id:"023",nom:"Hortensia",latin:"Hydrangea macrophylla",fam:"Hydrangeaceae",cat:"ext",emoji:"💐",eau:"3x/semaine en été",sol:"Acide frais humide",lum:"Mi-ombre",temp:"-15°C à 30°C",hum:"Élevée",diff:2,toxic:true,desc:"Boules de fleurs changeant de couleur selon le pH du sol.",conseils:["Sol acide = fleurs bleues","Sol calcaire = fleurs roses","Taillez peu après floraison","Arrosage copieux en été"],tags:["fleur","arbuste","couleur"]},
  {id:"024",nom:"Géranium (Pélargonium)",latin:"Pelargonium spp.",fam:"Geraniaceae",cat:"ext",emoji:"🌸",eau:"2x/semaine",sol:"Terreau drainant universel",lum:"Plein soleil",temp:"10-30°C",hum:"Faible",diff:1,toxic:false,desc:"La star des balcons. Floraison généreuse toute la saison.",conseils:["Supprimez les fleurs fanées","Rentrez avant les gelées","Taillez en fin de saison","Engrais floraison régulier"],tags:["balcon","coloré","facile"]},
  {id:"025",nom:"Dahlia",latin:"Dahlia spp.",fam:"Asteraceae",cat:"ext",emoji:"🌼",eau:"2x/semaine",sol:"Riche frais drainé",lum:"Plein soleil",temp:"15-30°C (gel = mort)",hum:"Modérée",diff:2,toxic:false,desc:"Tubercules aux fleurs spectaculaires dans toutes les formes.",conseils:["Tuteurez les grandes variétés","Rentrez tubercules en octobre","Supprimez fleurs fanées","Arrosage régulier à la base"],tags:["fleur","automne","spectaculaire"]},
  {id:"026",nom:"Tournesol",latin:"Helianthus annuus",fam:"Asteraceae",cat:"ext",emoji:"🌻",eau:"2x/semaine",sol:"Léger drainant",lum:"Plein soleil impératif",temp:"15-35°C",hum:"Faible",diff:1,toxic:false,desc:"L'emblème de l'été. Annuelle majestueuse jusqu'à 3m.",conseils:["Semez en place directement","Tuteurez les grandes variétés","Laissez graines pour oiseaux","Plein soleil impératif"],tags:["annuelle","géant","facile"]},
  {id:"027",nom:"Iris",latin:"Iris germanica",fam:"Iridaceae",cat:"ext",emoji:"💜",eau:"1x/semaine",sol:"Drainant calcaire",lum:"Plein soleil",temp:"-20°C à 35°C",hum:"Faible",diff:1,toxic:true,desc:"Vivace aristocratique aux fleurs en épée colorées.",conseils:["Rhizomes à moitié enterrés","Division tous les 3-4 ans","Drainant impératif","Plein soleil"],tags:["vivace","rhizome","printemps"]},
  {id:"028",nom:"Tulipe",latin:"Tulipa spp.",fam:"Liliaceae",cat:"ext",emoji:"🌷",eau:"1x/semaine",sol:"Drainant léger",lum:"Plein soleil",temp:"-20°C à 20°C",hum:"Faible",diff:1,toxic:true,desc:"Le bulbe printanier par excellence.",conseils:["Plantez en octobre-novembre","3x la taille du bulbe de profondeur","Laissez le feuillage jaunir","Retirez après dessèchement complet"],tags:["bulbe","printanier","coloré"]},
  {id:"029",nom:"Pivoines",latin:"Paeonia lactiflora",fam:"Paeoniaceae",cat:"ext",emoji:"🌺",eau:"1x/semaine",sol:"Riche bien drainé",lum:"Plein soleil à mi-ombre",temp:"-30°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Vivace spectaculaire aux fleurs somptueuses parfumées. Vit 50 ans.",conseils:["Plantez peu profond","Ne dérangez jamais les racines","Supprimez fleurs fanées","Patience — fleurit après 2-3 ans"],tags:["vivace","parfumé","longévif"]},
  {id:"030",nom:"Clématite",latin:"Clematis spp.",fam:"Ranunculaceae",cat:"ext",emoji:"🌸",eau:"2x/semaine en été",sol:"Frais riche calcaire",lum:"Pied ombre, tête soleil",temp:"-20°C à 35°C",hum:"Modérée",diff:2,toxic:true,desc:"Grimpante aux grandes fleurs étoilées spectaculaires.",conseils:["Paillage du pied obligatoire","Taille selon groupe 1, 2 ou 3","Tuteurez","Pied à l'ombre, tête au soleil"],tags:["grimpante","fleur","mur"]},
  {id:"031",nom:"Basilic",latin:"Ocimum basilicum",fam:"Lamiaceae",cat:"ext",emoji:"🌿",eau:"3x/semaine",sol:"Terreau riche humide",lum:"Plein soleil",temp:"18-30°C",hum:"Modérée",diff:1,toxic:false,desc:"L'aromate incontournable de la cuisine méditerranéenne.",conseils:["Taillez avant floraison","À l'abri du vent","Arrosez le matin à la base","Pincez régulièrement"],tags:["aromatique","cuisine","annuelle"]},
  {id:"032",nom:"Romarin",latin:"Salvia rosmarinus",fam:"Lamiaceae",cat:"ext",emoji:"🌿",eau:"1x/2 semaines",sol:"Calcaire drainant sec",lum:"Plein soleil",temp:"-10°C à 35°C",hum:"Très faible",diff:1,toxic:false,desc:"Arbrisseau aromatique méditerranéen indispensable.",conseils:["Résiste à la sécheresse","Taille après floraison","Excellent pour les abeilles","Sol calcaire idéal"],tags:["aromatique","méditerranéen","vivace"]},
  {id:"033",nom:"Menthe",latin:"Mentha spp.",fam:"Lamiaceae",cat:"ext",emoji:"🌿",eau:"2x/semaine",sol:"Frais humide riche",lum:"Mi-ombre",temp:"-20°C à 35°C",hum:"Élevée",diff:1,toxic:false,desc:"Vivace aromatique très envahissante — plantez en pot !",conseils:["Toujours en pot pour contenir","Arrosage régulier","Taillez souvent pour densifier","Se propage par stolons"],tags:["aromatique","cuisine","invasive"]},
  {id:"034",nom:"Lavande Papillon",latin:"Lavandula stoechas",fam:"Lamiaceae",cat:"ext",emoji:"💜",eau:"1x/2 semaines",sol:"Sableux calcaire",lum:"Plein soleil",temp:"-10°C à 40°C",hum:"Très faible",diff:1,toxic:false,desc:"Lavande papillon aux bractées violettes spectaculaires.",conseils:["Moins rustique que la lavande vraie","Drainant essentiel","Taille légère après floraison","Parfum intense"],tags:["méditerranéen","parfumé","original"]},
  {id:"035",nom:"Thym",latin:"Thymus vulgaris",fam:"Lamiaceae",cat:"ext",emoji:"🌿",eau:"1x/2 semaines",sol:"Calcaire drainant pauvre",lum:"Plein soleil",temp:"-15°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Sous-arbrisseau aromatique méditerranéen mellifère.",conseils:["Taille après floraison","Supporte la sécheresse","Excellent avec les grillades","Sol pauvre apprécié"],tags:["aromatique","méditerranéen","couvre-sol"]},
  {id:"036",nom:"Chêne pédonculé",latin:"Quercus robur",fam:"Fagaceae",cat:"ext",emoji:"🌳",eau:"Pluviométrie naturelle",sol:"Argilo-limoneux profond",lum:"Plein soleil",temp:"-30°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Le roi des forêts européennes. Vit 1000 ans, abrite 500 espèces.",conseils:["Espace minimum 10 mètres","Croissance lente — patience","Taille de formation en jeunesse","Indigène = biodiversité"],tags:["arbre","majestueux","indigène"]},
  {id:"037",nom:"Érable du Japon",latin:"Acer palmatum",fam:"Sapindaceae",cat:"ext",emoji:"🍁",eau:"2x/semaine en été",sol:"Acide humifère frais",lum:"Mi-ombre",temp:"-15°C à 30°C",hum:"Modérée",diff:2,toxic:false,desc:"Feuillage découpé rouge-orange flamboyant en automne.",conseils:["Protégez du vent","Sol acide impératif","Magnifique en bonsaï","Arrosez en canicule"],tags:["japonais","automne","bonsaï"]},
  {id:"038",nom:"Cerisier du Japon",latin:"Prunus serrulata",fam:"Rosaceae",cat:"ext",emoji:"🌸",eau:"1x/semaine (jeune)",sol:"Frais bien drainé",lum:"Plein soleil",temp:"-15°C à 30°C",hum:"Modérée",diff:1,toxic:false,desc:"Symbole du hanami. Floraison éblouissante éphémère en mars.",conseils:["Ne taillez pas en hiver","Beau en isolé","Arrosez en sécheresse","Floraison avant les feuilles"],tags:["arbre","fleur","printemps"]},
  {id:"039",nom:"Olivier",latin:"Olea europaea",fam:"Oleaceae",cat:"ext",emoji:"🫒",eau:"1x/2 semaines (jeune)",sol:"Calcaire drainant pauvre",lum:"Plein soleil impératif",temp:"-10°C à 45°C",hum:"Très faible",diff:1,toxic:false,desc:"L'arbre de la longévité méditerranéenne. Peut vivre des millénaires.",conseils:["Résiste à la sécheresse","Taille de fructification en hiver","Attention aux -10°C prolongés","Sol pauvre apprécié"],tags:["méditerranéen","fruitier","longévif"]},
  {id:"040",nom:"Magnolia",latin:"Magnolia grandiflora",fam:"Magnoliaceae",cat:"ext",emoji:"🌸",eau:"2x/semaine (jeune)",sol:"Acide humifère drainé",lum:"Plein soleil à mi-ombre",temp:"-15°C à 35°C",hum:"Modérée",diff:2,toxic:false,desc:"Arbre ancestral aux spectaculaires fleurs blanches en mai.",conseils:["Jamais calcaire","Ne taillez jamais","Paillage du pied","Plantation définitive dès le début"],tags:["arbre","fleur","majestueux"]},
  {id:"041",nom:"Bambou",latin:"Phyllostachys aurea",fam:"Poaceae",cat:"ext",emoji:"🎋",eau:"2x/semaine",sol:"Frais riche humide",lum:"Plein soleil à mi-ombre",temp:"-20°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Graminée géante très envahissante. Écran végétal parfait.",conseils:["Barrière anti-rhizome OBLIGATOIRE","Arrosez abondamment","Taillez les vieux chaumes","Peut atteindre 8m/an"],tags:["haie","rapide","envahissant"]},
  {id:"042",nom:"Rosier grimpant",latin:"Rosa spp. (climber)",fam:"Rosaceae",cat:"ext",emoji:"🌹",eau:"2x/semaine en été",sol:"Riche argilo-limoneux",lum:"Plein soleil minimum 6h",temp:"-20°C à 35°C",hum:"Modérée",diff:2,toxic:false,desc:"Reine des grimpantes pour pergolas et murs. Parfumée.",conseils:["Paillez généreusement","Taille en février","Traitez préventivement","Engrais rose au printemps"],tags:["grimpante","parfumé","romantique"]},
  {id:"043",nom:"Glycine",latin:"Wisteria sinensis",fam:"Fabaceae",cat:"ext",emoji:"💜",eau:"1x/semaine (jeune)",sol:"Frais bien drainé",lum:"Plein soleil",temp:"-20°C à 35°C",hum:"Modérée",diff:2,toxic:true,desc:"Grappes de fleurs parfumées spectaculaires en mai.",conseils:["Taille stricte 2x/an","Patience 3-5 ans avant floraison","Structure solide obligatoire","Croissance rapide"],tags:["grimpante","parfumé","romantique"]},
  {id:"044",nom:"Forsythia",latin:"Forsythia × intermedia",fam:"Oleaceae",cat:"ext",emoji:"💛",eau:"1x/semaine (jeune)",sol:"Universel",lum:"Plein soleil à mi-ombre",temp:"-20°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Annonce le printemps avec son explosion de fleurs jaunes sur bois nu.",conseils:["Taillez juste après floraison","Ne pas tailler en automne","Floraison sur bois de 2 ans","Très facile"],tags:["printemps","arbuste","jaune"]},
  {id:"045",nom:"Lilas",latin:"Syringa vulgaris",fam:"Oleaceae",cat:"ext",emoji:"💜",eau:"1x/semaine (jeune)",sol:"Calcaire bien drainé",lum:"Plein soleil",temp:"-30°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Arbuste aux grappes très parfumées. Emblème du printemps.",conseils:["Taille après floraison seulement","Sol calcaire idéal","Patience pour premières fleurs","Très rustique"],tags:["parfumé","arbuste","printemps"]},
  {id:"046",nom:"Laurier palme",latin:"Prunus laurocerasus",fam:"Rosaceae",cat:"ext",emoji:"🌿",eau:"1x/semaine (jeune)",sol:"Universel",lum:"Toutes expositions",temp:"-15°C à 35°C",hum:"Modérée",diff:1,toxic:true,desc:"Le roi des haies persistantes. Croissance rapide, résiste à tout.",conseils:["Taille 2x/an","Résiste à l'ombre","Feuilles toxiques pour animaux","Croissance rapide"],tags:["haie","persistant","rapide"]},
  {id:"047",nom:"Photinia Red Robin",latin:"Photinia × fraseri",fam:"Rosaceae",cat:"ext",emoji:"🔴",eau:"1x/semaine (jeune)",sol:"Drainant neutre à acide",lum:"Plein soleil à mi-ombre",temp:"-10°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Haie aux nouvelles pousses rouge vif spectaculaires.",conseils:["Taille fréquente pour pousses rouges","Évitez humidité stagnante","Plein soleil pour couleur","Haie décorative excellente"],tags:["haie","rouge","persistant"]},
  {id:"048",nom:"Tomate",latin:"Solanum lycopersicum",fam:"Solanaceae",cat:"ext",emoji:"🍅",eau:"Quotidien en été",sol:"Riche humifère drainé",lum:"Plein soleil impératif",temp:"15-30°C",hum:"Modérée",diff:1,toxic:false,desc:"Légume-fruit roi du potager. Des centaines de variétés.",conseils:["Tuteurez rapidement","Pincez les gourmands","Arrosage régulier à la base","Engrais tomate toutes les 2 semaines"],tags:["potager","légume","annuelle"]},
  {id:"049",nom:"Fraisier",latin:"Fragaria × ananassa",fam:"Rosaceae",cat:"ext",emoji:"🍓",eau:"3x/semaine",sol:"Riche humifère frais",lum:"Plein soleil",temp:"-15°C à 30°C",hum:"Modérée",diff:1,toxic:false,desc:"Le fruit préféré des enfants. Remontants ou classiques.",conseils:["Renouvelez tous les 3 ans","Paillez le sol","Supprimez les stolons","Récoltez dès maturité"],tags:["fruitier","potager","gourmand"]},
  {id:"050",nom:"Pommier",latin:"Malus domestica",fam:"Rosaceae",cat:"ext",emoji:"🍎",eau:"1x/semaine (jeune)",sol:"Frais profond drainé",lum:"Plein soleil",temp:"-30°C à 35°C",hum:"Modérée",diff:2,toxic:false,desc:"L'arbre fruitier roi du jardin. Hundreds de variétés.",conseils:["Plantez 2 variétés pour pollinisation","Taille en hiver","Traitement tavelure préventif","Badigeonnage de chaux en hiver"],tags:["fruitier","arbre","classique"]},
  {id:"051",nom:"Échinacée pourpre",latin:"Echinacea purpurea",fam:"Asteraceae",cat:"ext",emoji:"🌸",eau:"1x/semaine",sol:"Drainant pauvre à modéré",lum:"Plein soleil",temp:"-30°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Vivace médicinale mellifère aux fleurs en cônes hérissés.",conseils:["Laissez les akènes pour oiseaux","Division tous les 3-4 ans","Sol pauvre = meilleures floraisons","Très rustique"],tags:["médicinal","vivace","mellifère"]},
  {id:"052",nom:"Hellébore",latin:"Helleborus niger",fam:"Ranunculaceae",cat:"ext",emoji:"🌸",eau:"1x/semaine",sol:"Humifère calcaire frais",lum:"Mi-ombre à ombre",temp:"-25°C à 25°C",hum:"Modérée",diff:1,toxic:true,desc:"La rose de Noël, qui fleurit en plein hiver sous la neige.",conseils:["Ne jamais déranger les racines","Paillage d'automne","Supprimez vieilles feuilles en janvier","Plante de longue durée"],tags:["hivernal","vivace","ombre"]},
  {id:"053",nom:"Muguet",latin:"Convallaria majalis",fam:"Asparagaceae",cat:"ext",emoji:"🌿",eau:"1x/semaine",sol:"Humifère frais acide",lum:"Ombre à mi-ombre",temp:"-30°C à 25°C",hum:"Modérée",diff:1,toxic:true,desc:"Symbole du 1er mai. Très parfumé et très toxique.",conseils:["Se propage seul","Ombre complète acceptée","Attention enfants et animaux","Rhizomes colonisants"],tags:["parfumé","printemps","ombre"]},
  {id:"054",nom:"Gaura",latin:"Oenothera lindheimeri",fam:"Onagraceae",cat:"ext",emoji:"🌸",eau:"1x/semaine",sol:"Drainant pauvre",lum:"Plein soleil",temp:"-15°C à 40°C",hum:"Faible",diff:1,toxic:false,desc:"Vivace aérienne aux fleurs papillons qui dansent dans le vent.",conseils:["Résiste à la sécheresse","Taille courte en mars","Superbe avec les graminées","Longue floraison"],tags:["vivace","légèreté","longue floraison"]},
  {id:"055",nom:"Heuchère",latin:"Heuchera spp.",fam:"Saxifragaceae",cat:"ext",emoji:"🍂",eau:"1x/semaine",sol:"Humifère drainé",lum:"Mi-ombre",temp:"-20°C à 30°C",hum:"Modérée",diff:1,toxic:false,desc:"Vivace aux feuillages caramel, pourpre, argenté extraordinaires.",conseils:["Protégez en hiver","Division tous les 3 ans","Idéale en bordure","Persistant semi-persistant"],tags:["feuillage","coloré","vivace"]},
  {id:"056",nom:"Rudbeckia",latin:"Rudbeckia fulgida",fam:"Asteraceae",cat:"ext",emoji:"🌻",eau:"1x/semaine",sol:"Drainant pauvre à modéré",lum:"Plein soleil",temp:"-20°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Vivace soleil aux fleurs jaune-orangé spectaculaires en automne.",conseils:["Division tous les 3-4 ans","Laissez graines pour oiseaux","Très résistante","Se naturalise facilement"],tags:["vivace","automne","papillon"]},
  {id:"057",nom:"Agapanthe",latin:"Agapanthus africanus",fam:"Amaryllidaceae",cat:"ext",emoji:"💙",eau:"1x/semaine en été",sol:"Drainant neutre",lum:"Plein soleil",temp:"-5°C à 35°C",hum:"Faible",diff:1,toxic:true,desc:"Magnifiques ombelles bleu-violet en juillet-août.",conseils:["Rentrez en pot sous -5°C","Peu d'arrosage en hiver","Diviser tous les 4-5 ans","Excellente en pot"],tags:["fleur","bleu","été"]},
  {id:"058",nom:"Miscanthus",latin:"Miscanthus sinensis",fam:"Poaceae",cat:"ext",emoji:"🌾",eau:"1x/semaine (jeune)",sol:"Universel même pauvre",lum:"Plein soleil",temp:"-20°C à 40°C",hum:"Faible",diff:1,toxic:false,desc:"Grande graminée aux panaches soyeux spectaculaires en automne.",conseils:["Coupez à 10cm en mars","Division tous les 3-4 ans","Très graphique en hiver","Résiste à tout"],tags:["graminée","automne","graphique"]},
  {id:"059",nom:"Nénuphar",latin:"Nymphaea spp.",fam:"Nymphaeaceae",cat:"ext",emoji:"🪷",eau:"Aquatique (bassin)",sol:"Argile enrichie",lum:"Plein soleil 6h minimum",temp:"Jusqu'à -20°C (rustiques)",hum:"Aquatique",diff:2,toxic:false,desc:"La star du bassin. Fleurs éphémères d'une beauté mystique.",conseils:["Profondeur 40-80cm","Engrais aquatique en avril","Supprimez feuilles mortes","Enlevez feuilles en automne"],tags:["aquatique","bassin","majestueux"]},
  {id:"060",nom:"Bananier rustique",latin:"Musa basjoo",fam:"Musaceae",cat:"ext",emoji:"🍌",eau:"3x/semaine en été",sol:"Riche humifère profond",lum:"Plein soleil",temp:"-10°C à 40°C",hum:"Élevée",diff:2,toxic:false,desc:"Effet tropical garanti. Résiste au gel jusqu'à -10°C.",conseils:["Buttez le pied en hiver","Arrosage abondant en été","Supprimez rejets pour vigueur","Protection hivernale conseillée"],tags:["tropical","exotique","spectaculaire"]},
  {id:"061",nom:"Agave",latin:"Agave americana",fam:"Asparagaceae",cat:"ext",emoji:"🌵",eau:"1x/mois",sol:"Sableux très drainant",lum:"Plein soleil intense",temp:"-8°C à 50°C",hum:"Très faible",diff:1,toxic:false,desc:"Géant architectural aux feuilles épineuses. Fleurit une seule fois.",conseils:["Arrosage quasi nul","Évitez tout excès d'eau","Beau en pot sur terrasse","Épines dangereuses"],tags:["architectural","succulent","méditerranéen"]},
  {id:"062",nom:"Cordyline",latin:"Cordyline australis",fam:"Asparagaceae",cat:"ext",emoji:"🌴",eau:"1x/semaine",sol:"Drainant neutre",lum:"Plein soleil à mi-ombre",temp:"-5°C à 30°C",hum:"Faible",diff:1,toxic:false,desc:"Effet subtropical garanti en pot ou pleine terre.",conseils:["Protégez sous -5°C","Excellent en pot","Arrosage réduit en hiver","Aspect palmier sans être un palmier"],tags:["architectural","subtropical","pot"]},
  {id:"063",nom:"Yucca",latin:"Yucca filamentosa",fam:"Asparagaceae",cat:"ext",emoji:"🌵",eau:"1x/2 semaines",sol:"Sableux drainant pauvre",lum:"Plein soleil",temp:"-20°C à 40°C",hum:"Très faible",diff:1,toxic:false,desc:"Plante rustique aux feuilles épéiformes. Résiste gel et sécheresse.",conseils:["Très résistant","Sol drainant impératif","Beau en isolé ou en pot","Fleurs en chandelle en été"],tags:["rustique","sec","architectural"]},
  {id:"064",nom:"Palmier des Canaries",latin:"Dypsis lutescens",fam:"Arecaceae",cat:"ext",emoji:"🌴",eau:"1x/semaine",sol:"Drainant sableux",lum:"Plein soleil",temp:"-5°C à 45°C",hum:"Faible",diff:1,toxic:false,desc:"Grand palmier majestueux, ornement architectural par excellence.",conseils:["Plein soleil impératif","Arrosage réduit adulte","Traitement préventif charançon","Très majestueux"],tags:["palmier","méditerranéen","architectural"]},
  {id:"065",nom:"Laurier-rose",latin:"Nerium oleander",fam:"Apocynaceae",cat:"ext",emoji:"🌸",eau:"2x/semaine en été",sol:"Drainant calcaire",lum:"Plein soleil",temp:"-8°C à 45°C",hum:"Faible",diff:1,toxic:true,desc:"Arbuste méditerranéen aux fleurs colorées. Extrêmement toxique.",conseils:["Très toxique — gants obligatoires","Taille après floraison","Résiste à la sécheresse","Ne jamais brûler les tailles"],tags:["méditerranéen","fleur","toxique"]},
  {id:"066",nom:"Lierre commun",latin:"Hedera helix",fam:"Araliaceae",cat:"ext",emoji:"🌿",eau:"1x/2 semaines",sol:"Universel",lum:"Ombre à plein soleil",temp:"-25°C à 35°C",hum:"Faible",diff:1,toxic:true,desc:"Couvre-sol et grimpante universelle. Tolère l'ombre complète.",conseils:["Taille pour contenir","Refuge pour oiseaux","Tolère l'ombre totale","Autofixant sur murs"],tags:["couvre-sol","ombre","grimpante"]},
  {id:"067",nom:"Fuchsia",latin:"Fuchsia magellanica",fam:"Onagraceae",cat:"ext",emoji:"🌸",eau:"3x/semaine",sol:"Riche humifère frais",lum:"Mi-ombre",temp:"-10°C à 25°C",hum:"Élevée",diff:1,toxic:false,desc:"Fleurs pendantes bicolores inimitables en suspension.",conseils:["Arrosage impératif en chaleur","Mi-ombre fraîche","Supprimez fleurs fanées","Hiverne en abri"],tags:["fleur","ombre","suspension"]},
  {id:"068",nom:"Impatiens",latin:"Impatiens walleriana",fam:"Balsaminaceae",cat:"ext",emoji:"🌸",eau:"Quotidien en chaleur",sol:"Humifère frais",lum:"Ombre à mi-ombre",temp:"15-30°C",hum:"Élevée",diff:1,toxic:false,desc:"Reine des zones ombragées. Floraison continue et colorée.",conseils:["Arrosage impératif par chaleur","Ombre fraîche idéale","Pincez pour densifier","Annuelle — ressemez chaque année"],tags:["ombre","coloré","facile"]},
  {id:"069",nom:"Surfinia",latin:"Petunia × atkinsiana",fam:"Solanaceae",cat:"ext",emoji:"🌸",eau:"Quotidien",sol:"Terreau universel enrichi",lum:"Plein soleil",temp:"10-35°C",hum:"Faible",diff:1,toxic:false,desc:"Star des balcons. Cascade de fleurs pendant 5 mois.",conseils:["Engrais floraison hebdomadaire","Arrosage quotidien en chaleur","Supprimez fleurs fanées","Taillez à mi-saison pour relancer"],tags:["balcon","cascade","coloré"]},
  {id:"070",nom:"Courgette",latin:"Cucurbita pepo",fam:"Cucurbitaceae",cat:"ext",emoji:"🥒",eau:"Quotidien",sol:"Très riche humifère",lum:"Plein soleil",temp:"15-35°C",hum:"Modérée",diff:1,toxic:false,desc:"Légume de la générosité. Une plante suffit pour toute la famille.",conseils:["Récoltez jeune pour la saveur","Une plante = abondance","Arrosez à la base","Paillez pour conserver humidité"],tags:["potager","légume","abondant"]},
  // Quelques supplémentaires pour atteindre 90
  {id:"071",nom:"Buis",latin:"Buxus sempervirens",fam:"Buxaceae",cat:"ext",emoji:"🟢",eau:"1x/semaine (jeune)",sol:"Calcaire tous types",lum:"Toutes expositions",temp:"-20°C à 35°C",hum:"Modérée",diff:1,toxic:true,desc:"L'arbuste topiaire classique, sculpté en toutes formes.",conseils:["Taille en juin","Menacé par la pyrale","Traitement préventif pyrale","Formel et élégant"],tags:["topiaire","formel","classique"]},
  {id:"072",nom:"Thuya occidental",latin:"Thuja occidentalis",fam:"Cupressaceae",cat:"ext",emoji:"🌲",eau:"1x/semaine (jeune)",sol:"Frais bien drainé",lum:"Plein soleil à mi-ombre",temp:"-30°C à 35°C",hum:"Modérée",diff:1,toxic:true,desc:"Conifère haie incontournable. Persistant et facile.",conseils:["Taille 2x/an","Arrosez en canicule","Évitez compactage sol","Croissance régulière"],tags:["haie","conifère","persistant"]},
  {id:"073",nom:"Pin sylvestre",latin:"Pinus sylvestris",fam:"Pinaceae",cat:"ext",emoji:"🌲",eau:"Pluviométrie naturelle",sol:"Acide sableux drainant",lum:"Plein soleil",temp:"-40°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Pin de nos forêts, très rustique à l'écorce orangée.",conseils:["Résiste à tout","Sols pauvres acceptés","Beau bonsaï possible","Très grande taille adulte"],tags:["conifère","arbre","forêt"]},
  {id:"074",nom:"Bouleau blanc",latin:"Betula pendula",fam:"Betulaceae",cat:"ext",emoji:"🌲",eau:"1x/semaine (jeune)",sol:"Acide léger frais",lum:"Plein soleil",temp:"-40°C à 30°C",hum:"Modérée",diff:1,toxic:false,desc:"Arbre élégant à l'écorce blanche brillante. Pionnier rustique.",conseils:["Résiste aux conditions difficiles","Écorce ornementale spectaculaire","Beau en groupe de 3","Croissance rapide"],tags:["arbre","écorce","rustique"]},
  {id:"075",nom:"Hêtre",latin:"Fagus sylvatica",fam:"Fagaceae",cat:"ext",emoji:"🌳",eau:"Pluviométrie naturelle",sol:"Frais profond",lum:"Mi-ombre",temp:"-25°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Grand arbre majestueux aux feuilles dorées en automne.",conseils:["Espace minimum 15m","Longévif — 300 ans","Feuilles dorées spectaculaires","Utilisable en haie taillée"],tags:["arbre","indigène","majestueux"]},
  {id:"076",nom:"Sauge officinale",latin:"Salvia officinalis",fam:"Lamiaceae",cat:"ext",emoji:"🌿",eau:"1x/semaine",sol:"Drainant calcaire",lum:"Plein soleil",temp:"-10°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Plante aromatique et médicinale aux feuilles grises parfumées.",conseils:["Taille après floraison","Bien drainé","Tisane et cuisine","Sol calcaire idéal"],tags:["aromatique","médicinal","méditerranéen"]},
  {id:"077",nom:"Camomille",latin:"Chamaemelum nobile",fam:"Asteraceae",cat:"ext",emoji:"🌼",eau:"1x/semaine",sol:"Drainant sableux",lum:"Plein soleil",temp:"-20°C à 35°C",hum:"Faible",diff:1,toxic:false,desc:"Petite vivace mellifère aromatique aux fleurs en tisane.",conseils:["Taillez après floraison","Sèche les fleurs à l'ombre","Couvre-sol odorant si piétiné","Tisane apaisante"],tags:["médicinal","aromatique","tisane"]},
  {id:"078",nom:"Valériane",latin:"Valeriana officinalis",fam:"Caprifoliaceae",cat:"ext",emoji:"🌸",eau:"2x/semaine",sol:"Frais riche humide",lum:"Mi-ombre",temp:"-25°C à 35°C",hum:"Élevée",diff:1,toxic:false,desc:"Grande vivace médicinale. Attire les chats et les papillons.",conseils:["Division tous les 2-3 ans","Attire les chats (enivrant)","Racines médicinales en automne","Grandes fleurs roses"],tags:["médicinal","vivace","papillon"]},
  {id:"079",nom:"Jonquille",latin:"Narcissus pseudonarcissus",fam:"Amaryllidaceae",cat:"ext",emoji:"🌼",eau:"1x/semaine",sol:"Frais bien drainé",lum:"Plein soleil à mi-ombre",temp:"-25°C à 20°C",hum:"Modérée",diff:1,toxic:true,desc:"Bulbe printanier rustique qui se naturalise spontanément.",conseils:["Plantez groupés pour l'effet","Naturalisez dans les pelouses","Laissez sécher avant d'enlever","Très rustique"],tags:["bulbe","printanier","naturalisant"]},
  {id:"080",nom:"Pivoine arbustive",latin:"Paeonia suffruticosa",fam:"Paeoniaceae",cat:"ext",emoji:"🌺",eau:"1x/semaine",sol:"Riche neutre drainé",lum:"Mi-ombre",temp:"-20°C à 30°C",hum:"Modérée",diff:2,toxic:false,desc:"La pivoine des empereurs de Chine. Vit 100 ans.",conseils:["Ne jamais tailler le bois","Patience 3-5 ans","Sol non calcaire","Fleurs monumentales"],tags:["arbuste","chinois","longévif"]},
  {id:"081",nom:"Vigne vierge",latin:"Parthenocissus quinquefolia",fam:"Vitaceae",cat:"ext",emoji:"🍂",eau:"1x/semaine (jeune)",sol:"Universel",lum:"Toutes expositions",temp:"-30°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Grimpante autofixante rouge flamboyant en automne.",conseils:["S'accroche seule par ventouses","Taille annuelle","Couvre un mur rapidement","Magnifique coloration"],tags:["grimpante","automne","rouge"]},
  {id:"082",nom:"Chèvrefeuille",latin:"Lonicera japonica",fam:"Caprifoliaceae",cat:"ext",emoji:"🌼",eau:"1x/semaine",sol:"Frais drainé",lum:"Plein soleil à mi-ombre",temp:"-20°C à 35°C",hum:"Modérée",diff:1,toxic:true,desc:"Grimpante au parfum envoûtant, surtout le soir.",conseils:["Taille légère après floraison","Mellifère","Parfum le soir intense","Peut devenir envahissante"],tags:["grimpante","parfumé","mellifère"]},
  {id:"083",nom:"Coquelicot",latin:"Papaver rhoeas",fam:"Papaveraceae",cat:"ext",emoji:"🌹",eau:"1x/semaine",sol:"Pauvre drainant",lum:"Plein soleil",temp:"0°C à 30°C",hum:"Faible",diff:1,toxic:false,desc:"Fleur sauvage emblématique des champs. Annuelle facile.",conseils:["Semis en automne ou printemps","Sol pauvre = meilleure floraison","Se ressème spontanément","Floraison courte mais intense"],tags:["annuelle","champêtre","facile"]},
  {id:"084",nom:"Capucine",latin:"Tropaeolum majus",fam:"Tropaeolaceae",cat:"ext",emoji:"🟠",eau:"1x/semaine",sol:"Pauvre drainant",lum:"Plein soleil",temp:"10-30°C",hum:"Faible",diff:1,toxic:false,desc:"Annuelle grimpante comestible aux fleurs orange et jaune.",conseils:["Sol pauvre = plus de fleurs","Fleurs et feuilles comestibles","Se ressème seule","Repousse les pucerons"],tags:["annuelle","comestible","grimpante"]},
  {id:"085",nom:"Zinnia",latin:"Zinnia elegans",fam:"Asteraceae",cat:"ext",emoji:"🌸",eau:"2x/semaine",sol:"Riche drainant",lum:"Plein soleil",temp:"15-35°C",hum:"Faible",diff:1,toxic:false,desc:"Annuelle très colorée aux fleurs doubles spectaculaires.",conseils:["Semis après les gelées","Supprimez fleurs fanées","Chaleur indispensable","Attrape les papillons"],tags:["annuelle","coloré","papillon"]},
  {id:"086",nom:"Cosmos",latin:"Cosmos bipinnatus",fam:"Asteraceae",cat:"ext",emoji:"🌸",eau:"1x/semaine",sol:"Pauvre drainant",lum:"Plein soleil",temp:"15-30°C",hum:"Faible",diff:1,toxic:false,desc:"Annuelle légère aux grandes fleurs roses et blanches.",conseils:["Sol pauvre favorise floraison","Se ressème spontanément","Légèreté poétique","Mellifère"],tags:["annuelle","légèreté","champêtre"]},
  {id:"087",nom:"Oeillet d'Inde",latin:"Tagetes patula",fam:"Asteraceae",cat:"ext",emoji:"🟡",eau:"2x/semaine",sol:"Universel drainant",lum:"Plein soleil",temp:"15-35°C",hum:"Faible",diff:1,toxic:false,desc:"Annuelle dorée qui repousse les insectes nuisibles.",conseils:["Excellent compagnon de potager","Repousse nématodes","Fleurs comestibles","Floraison jusqu'aux gelées"],tags:["annuelle","potager","compagnon"]},
  {id:"088",nom:"Alyssum maritime",latin:"Lobularia maritima",fam:"Brassicaceae",cat:"ext",emoji:"⚪",eau:"2x/semaine",sol:"Drainant pauvre",lum:"Plein soleil",temp:"5-30°C",hum:"Faible",diff:1,toxic:false,desc:"Tapissante parfumée aux fleurs blanches ou roses.",conseils:["Idéale en bordure","Parfum de miel","Se ressème spontanément","Mellifère"],tags:["tapissante","parfumé","bordure"]},
  {id:"089",nom:"Jasmin étoilé",latin:"Trachelospermum jasminoides",fam:"Apocynaceae",cat:"ext",emoji:"⭐",eau:"1x/semaine",sol:"Frais drainé",lum:"Plein soleil à mi-ombre",temp:"-10°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Grimpante persistante au parfum envoûtant en été.",conseils:["Parfum intense en juin","Persistant et rustique","Mur ou pergola","Taille légère après floraison"],tags:["grimpante","parfumé","persistant"]},
  {id:"090",nom:"Abélia",latin:"Abelia × grandiflora",fam:"Caprifoliaceae",cat:"ext",emoji:"🌸",eau:"1x/semaine",sol:"Frais drainé acide",lum:"Plein soleil à mi-ombre",temp:"-10°C à 35°C",hum:"Modérée",diff:1,toxic:false,desc:"Arbuste aux petites fleurs blanches mellifères tout l'été.",conseils:["Longue floraison","Très mellifère","Semi-persistant","Taille légère au printemps"],tags:["arbuste","mellifère","longue floraison"]},
];

// ═══════════════════════════════════════════════════════════════════
//  PARTENAIRES BOUTIQUE
// ═══════════════════════════════════════════════════════════════════
const PARTNERS = [
  {id:"willemse",name:"Willemse",logo:"🌿",tagline:"60 ans d'expertise · 6000+ références",color:"#2d6a1f",bg:"#f0fdf4",badge:"⭐ N°1",shipping:"Livraison offerte dès 49€",spec:["vivaces","arbustes","bulbes"],url:(q)=>`https://www.willemsefrance.fr/recherche?q=${encodeURIComponent(q)}`},
  {id:"promesse",name:"Promesse de Fleurs",logo:"🌸",tagline:"Pépinière · Variétés rares",color:"#9d174d",bg:"#fdf2f8",badge:"🏆 Rares",shipping:"Livraison soignée",spec:["rosiers","vivaces","rares"],url:(q)=>`https://www.promessedefleurs.com/recherche-plante?q=${encodeURIComponent(q)}`},
  {id:"planfor",name:"Planfor",logo:"🌳",tagline:"Pépinières pro · Grands sujets",color:"#1a5276",bg:"#eff6ff",badge:"🌳 Pro",shipping:"Livraison frigorifique",spec:["arbres","haies","grands"],url:(q)=>`https://www.planfor.fr/recherche,${encodeURIComponent(q)}.html`},
  {id:"foliflora",name:"Foliflora",logo:"🏠",tagline:"Spécialiste intérieur",color:"#5b4fcf",bg:"#f5f3ff",badge:"🏠 Intérieur",shipping:"Emballage garanti",spec:["intérieur","tropicales"],url:(q)=>`https://www.foliflora.com/recherche?s=${encodeURIComponent(q)}`},
  {id:"jardiland",name:"Jardiland",logo:"🏡",tagline:"1000 magasins en France",color:"#b45309",bg:"#fffbeb",badge:"🏪 Magasins",shipping:"Click & Collect",spec:["généraliste","potager"],url:(q)=>`https://www.jardiland.com/recherche?query=${encodeURIComponent(q)}`},
  {id:"truffaut",name:"Truffaut",logo:"👑",tagline:"Premium · Conseil expert",color:"#7c3aed",bg:"#faf5ff",badge:"👑 Premium",shipping:"Livraison express",spec:["premium","orchidées","bonsaï"],url:(q)=>`https://www.truffaut.com/search?q=${encodeURIComponent(q)}`},
  {id:"gammvert",name:"Gamm Vert",logo:"🌱",tagline:"Réseau coopératif",color:"#065f46",bg:"#ecfdf5",badge:"💰 Coopératif",shipping:"Retrait coopératif",spec:["potager","semences"],url:(q)=>`https://www.gammvert.fr/recherche?query=${encodeURIComponent(q)}`},
];

// ═══════════════════════════════════════════════════════════════════
//  DONNÉES DÉMO
// ═══════════════════════════════════════════════════════════════════
const DEMO_ZONES = [
  {id:"z1",name:"Salon",icon:"🛋️",color:"#dbeafe"},
  {id:"z2",name:"Jardin",icon:"⛰️",color:"#fef9c3"},
  {id:"z3",name:"Serre",icon:"🏡",color:"#dcfce7"},
  {id:"z4",name:"Balcon",icon:"🌅",color:"#fce4ec"},
];

const DEMO_PLANTS = [
  {id:"g1",dbId:"001",name:"Monstera Deliciosa",latin:"Monstera deliciosa",emoji:"🌿",zoneId:"z1",water:"1x/semaine",light:"Lumière indirecte",soil:"Humifère",diff:"Facile",toxic:true,nextWater:3,purchaseDate:"2023-03-12",origin:"Jardinerie Truffaut",notes:"Pousse magnifiquement près de la fenêtre nord.",photos:[]},
  {id:"g2",dbId:"021",name:"Lavande",latin:"Lavandula angustifolia",emoji:"💜",zoneId:"z2",water:"1x/2 semaines",light:"Plein soleil",soil:"Calcaire",diff:"Facile",toxic:false,nextWater:6,purchaseDate:"2022-05-20",origin:"Marché local",notes:"Les abeilles adorent ! Plantation en bordure.",photos:[]},
  {id:"g3",dbId:"023",name:"Hortensia",latin:"Hydrangea macrophylla",emoji:"💐",zoneId:"z3",water:"3x/semaine",light:"Mi-ombre",soil:"Acide",diff:"Moyen",toxic:true,nextWater:0,purchaseDate:"2023-06-10",origin:"Gamm Vert",notes:"Fleurs bleues magnifiques — sol bien acide.",photos:[]},
  {id:"g4",dbId:"050",name:"Pommier",latin:"Malus domestica",emoji:"🍎",zoneId:"z2",water:"1x/semaine",light:"Plein soleil",soil:"Limoneux",diff:"Moyen",toxic:false,nextWater:2,purchaseDate:"2021-03-01",origin:"Pépinière locale",notes:"Variété Gala. Excellente récolte l'an dernier.",photos:[]},
];

const DEMO_WISHLIST = [
  {id:"w1",name:"Strelitzia reginae",emoji:"🌺",note:"Vue chez ma voisine — splendide !",date:"2024-03-20",color:"#fce4ec"},
  {id:"w2",name:"Glycine",emoji:"💜",note:"Pour la pergola du jardin",date:"2024-05-10",color:"#f3e5f5"},
];

const ZONE_ICONS  = ["🛋️","🏡","⛰️","🌊","🌿","🪴","🌞","❄️","🍳","🏠","🌳","💧","🌻","🎋","🌅","🌺"];
const ZONE_COLORS = ["#dbeafe","#dcfce7","#fef9c3","#e0f2fe","#fce4ec","#f3e5f5","#fff8e1","#e8f5e9","#ede7f6","#fef3c7","#ffedd5","#f0fdf4"];
const DIFF_L = ["","Très facile","Facile","Difficile"];
const DIFF_C = ["","#86efac","#6ee7b7","#f87171"];

// ═══════════════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════════════
function nrm(s){ return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
function fmtDate(s){ if(!s) return ""; try{ return new Date(s).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}); }catch{ return s; } }
function load(k,fb){ try{ const r=localStorage.getItem("botanica_"+k); return r?JSON.parse(r):fb; }catch{ return fb; } }
function save(k,v){ try{ localStorage.setItem("botanica_"+k,JSON.stringify(v)); }catch{} }
function uid(){ return Math.random().toString(36).slice(2,9)+Date.now().toString(36); }

// ═══════════════════════════════════════════════════════════════════
//  GÉNÉRATION PDF (Journal vacances)
// ═══════════════════════════════════════════════════════════════════
function generatePDF(plants, zones, opts={}){
  const {ownerName="Mon Jardin",vacDates="",contactName="",contactPhone=""} = opts;
  const today = new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const urgent = plants.filter(p=>p.nextWater<=1);
  const week   = plants.filter(p=>p.nextWater>1&&p.nextWater<=7);
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">
<title>Journal de Jardin — ${ownerName}</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lato:wght@300;400;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Lato',sans-serif;color:#1a1a1a;background:#fff}
.cover{page-break-after:always;min-height:100vh;background:linear-gradient(150deg,#1a3308,#2d5016,#4a7c2f);color:#fff;padding:60px 50px;display:flex;flex-direction:column;justify-content:space-between}
.cover h1{font-family:'Playfair Display',serif;font-size:42px;margin-bottom:10px}.cover .sub{color:#a8d87f;font-size:16px;font-style:italic;margin-bottom:40px}
.meta{background:rgba(255,255,255,0.12);border-radius:14px;padding:22px;margin-bottom:20px}.meta h2{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#c8e6a0;margin-bottom:14px}
.meta-row{display:flex;gap:10px;margin-bottom:8px;font-size:13px}.meta-label{color:#a8d87f;min-width:130px}
.stats{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:24px}
.stat{background:rgba(255,255,255,0.1);border-radius:10px;padding:14px;text-align:center}
.stat .n{font-size:28px;font-weight:700}.stat .l{font-size:10px;color:#a8d87f;text-transform:uppercase;letter-spacing:1px;margin-top:4px}
.urgences{padding:40px 50px;page-break-after:always}
.urgences h2{font-family:'Playfair Display',serif;font-size:26px;color:#2d5016;margin-bottom:20px}
.section{margin-bottom:24px}.section h3{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:2px;padding:7px 12px;border-radius:7px;margin-bottom:12px}
.red h3{background:#fee2e2;color:#dc2626}.orange h3{background:#fff8e1;color:#b45309}.green h3{background:#f0fdf4;color:#166534}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.item{background:#fafaf7;border-radius:8px;padding:10px 12px;display:flex;align-items:center;gap:10px;border-left:3px solid #e0dbd2}
.item.r{border-left-color:#dc2626;background:#fff5f5}.item.o{border-left-color:#f59e0b;background:#fffbeb}.item.g{border-left-color:#4a7c2f;background:#f7fbf4}
.item-emoji{font-size:22px}.item-name{font-weight:700;font-size:13px}.item-detail{font-size:11px;color:#888}
.plants-title{padding:36px 50px 14px}.plants-title h2{font-family:'Playfair Display',serif;font-size:26px;color:#2d5016}
.plant{page-break-inside:avoid;margin:0 50px 28px;padding:22px;border:1.5px solid #e0dbd2;border-radius:14px}
.plant-header{display:flex;gap:14px;align-items:flex-start;margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid #f0ede6}
.plant-emoji{font-size:40px;flex-shrink:0}.plant-info h3{font-family:'Playfair Display',serif;font-size:18px;color:#1c2b0e;margin-bottom:2px}
.plant-info .latin{font-style:italic;color:#888;font-size:11px;margin-bottom:5px}
.urgency{text-align:center;font-size:10px;font-weight:700;padding:8px 10px;border-radius:8px;flex-shrink:0}
.urgency.urgent{background:#fee2e2;color:#dc2626;border:1px solid #fca5a5}
.urgency.ok{background:#f0fdf4;color:#166534;border:1px solid #86efac}
.care{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.care-item{background:#f4f1ea;border-radius:8px;padding:8px 10px}
.care-item strong{font-size:9px;text-transform:uppercase;letter-spacing:0.8px;color:#888;display:block;margin-bottom:2px}
.care-item span{font-size:11px;color:#1c2b0e;font-weight:600}
.notes-box{background:#fffbf0;border-left:3px solid #fcd34d;padding:8px 12px;border-radius:0 8px 8px 0;font-size:11px;color:#78470f;margin-bottom:10px}
.toxic-box{background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:7px 12px;font-size:11px;color:#dc2626;font-weight:700;margin-bottom:10px}
.watering-log{margin-top:12px;padding-top:12px;border-top:1px dashed #e0dbd2}
.watering-log strong{font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#888;display:block;margin-bottom:8px}
.log-boxes{display:flex;gap:7px;flex-wrap:wrap}
.log-box{text-align:center}.log-date{font-size:8px;color:#aaa;display:block;margin-bottom:3px}
.log-check{width:30px;height:30px;border:1.5px solid #d4c9b8;border-radius:6px;background:#fafaf8}
.notes-page{padding:40px 50px;page-break-before:always}
.notes-page h2{font-family:'Playfair Display',serif;font-size:26px;color:#2d5016;margin-bottom:20px}
.note-line{border-bottom:1px solid #e0dbd2;height:34px}
@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}.cover{min-height:100vh}}
</style></head><body>
<div class="cover">
  <div>
    <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#c8e6a0;margin-bottom:16px">Botanica · Journal de Jardin</div>
    <h1>${ownerName}</h1>
    <div class="sub">Guide d'entretien pendant mon absence</div>
    <div class="meta">
      <h2>Informations générales</h2>
      ${vacDates?`<div class="meta-row"><span class="meta-label">📅 Période :</span><span>${vacDates}</span></div>`:""}
      <div class="meta-row"><span class="meta-label">🌿 Plantes :</span><span>${plants.length} plante${plants.length>1?"s":""} à surveiller</span></div>
      <div class="meta-row"><span class="meta-label">🚨 Urgentes :</span><span>${urgent.length} à arroser dans les 24h</span></div>
      <div class="meta-row"><span class="meta-label">📅 Généré le :</span><span>${today}</span></div>
    </div>
    ${contactName||contactPhone?`<div class="meta" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2)">
      <h2 style="color:#fcd34d">🆘 En cas de problème</h2>
      ${contactName?`<div class="meta-row"><span class="meta-label">Nom :</span><span>${contactName}</span></div>`:""}
      ${contactPhone?`<div class="meta-row"><span class="meta-label">Téléphone :</span><span>${contactPhone}</span></div>`:""}
    </div>`:""}
    <div class="stats">
      <div class="stat"><div class="n">${urgent.length}</div><div class="l">Urgentes 🚨</div></div>
      <div class="stat"><div class="n">${week.length}</div><div class="l">Cette semaine</div></div>
      <div class="stat"><div class="n">${plants.filter(p=>p.toxic).length}</div><div class="l">Toxiques ⚠️</div></div>
    </div>
  </div>
  <div style="font-size:11px;color:#6aab3f;text-align:center;margin-top:30px">Généré par Botanica · Application de jardinage intelligent</div>
</div>
<div class="urgences">
  <h2>⚡ Priorités d'arrosage</h2>
  ${urgent.length>0?`<div class="section red"><h3>🚨 À arroser aujourd'hui ou demain (${urgent.length})</h3><div class="grid">${urgent.map(p=>`<div class="item r"><span class="item-emoji">${p.emoji}</span><div><div class="item-name">${p.name}</div><div class="item-detail">💧 ${p.water}</div></div></div>`).join("")}</div></div>`:`<div class="section green"><h3>✅ Aucune urgence immédiate</h3></div>`}
  ${week.length>0?`<div class="section orange"><h3>📅 Cette semaine (${week.length})</h3><div class="grid">${week.map(p=>`<div class="item o"><span class="item-emoji">${p.emoji}</span><div><div class="item-name">${p.name}</div><div class="item-detail">Dans ${p.nextWater} jour${p.nextWater>1?"s":""} · ${p.water}</div></div></div>`).join("")}</div></div>`:""}
</div>
<div class="plants-title"><h2>🌿 Fiches détaillées</h2></div>
${plants.map(p=>{
  const z=zones.find(z=>z.id===p.zoneId);
  return `<div class="plant">
    <div class="plant-header">
      <span class="plant-emoji">${p.emoji}</span>
      <div class="plant-info" style="flex:1">
        <h3>${p.name}</h3>
        <div class="latin">${p.latin||""}</div>
        ${z?`<span style="background:${z.color};font-size:10px;font-weight:700;padding:2px 8px;border-radius:8px">${z.icon} ${z.name}</span>`:""}
      </div>
      <div class="urgency ${p.nextWater<=1?"urgent":"ok"}">${p.nextWater===0?"💧 Arroser<br>AUJOURD'HUI":p.nextWater===1?"💧 Arroser<br>demain":`💧 Dans<br>${p.nextWater} jours`}</div>
    </div>
    <div class="care">
      <div class="care-item"><strong>💧 Arrosage</strong><span>${p.water||"—"}</span></div>
      <div class="care-item"><strong>☀️ Lumière</strong><span>${p.light||"—"}</span></div>
      <div class="care-item"><strong>🪨 Sol</strong><span>${p.soil||"—"}</span></div>
      <div class="care-item"><strong>🌡️ Difficulté</strong><span>${p.diff||"—"}</span></div>
      ${p.purchaseDate?`<div class="care-item"><strong>📅 Achat</strong><span>${fmtDate(p.purchaseDate)}</span></div>`:""}
      ${p.origin?`<div class="care-item"><strong>🏪 Origine</strong><span>${p.origin}</span></div>`:""}
    </div>
    ${p.notes?`<div class="notes-box">📝 ${p.notes}</div>`:""}
    ${p.toxic?`<div class="toxic-box">⚠️ PLANTE TOXIQUE — Manipulez avec précaution, tenir hors de portée</div>`:""}
    <div class="watering-log">
      <strong>Suivi d'arrosage :</strong>
      <div class="log-boxes">${Array(10).fill(0).map((_,i)=>`<div class="log-box"><span class="log-date">J${i===0?"1":"+"+i}</span><div class="log-check"></div></div>`).join("")}</div>
    </div>
  </div>`;
}).join("")}
<div class="notes-page">
  <h2>📝 Notes & Observations</h2>
  <p style="font-size:12px;color:#888;margin-bottom:20px">À remplir par la personne qui s'occupe du jardin :</p>
  ${Array(20).fill(0).map(()=>`<div class="note-line"></div>`).join("")}
</div>
</body></html>`;
  const w=window.open("","_blank");
  w.document.write(html);
  w.document.close();
  setTimeout(()=>w.print(),800);
}

// ═══════════════════════════════════════════════════════════════════
//  COMPOSANTS UI
// ═══════════════════════════════════════════════════════════════════
function Badge({label,bg,color,small=false}){
  return <span style={{background:bg,color,fontSize:small?9:10,fontWeight:700,padding:small?"2px 6px":"3px 9px",borderRadius:20,whiteSpace:"nowrap",display:"inline-block",lineHeight:1.4}}>{label}</span>;
}

function Card({children,style={},onClick,onMouseEnter,onMouseLeave}){
  return (
    <div onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
      style={{background:"#fff",borderRadius:14,border:"1px solid #e0d9ce",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",overflow:"hidden",...style}}>
      {children}
    </div>
  );
}

function Toggle({label,desc,value,onChange,icon}){
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,padding:"11px 16px",borderBottom:"1px solid #f5f2eb"}}>
      {icon&&<span style={{fontSize:18,flexShrink:0}}>{icon}</span>}
      <div style={{flex:1}}>
        <div style={{fontWeight:600,fontSize:13,color:"#1c2b0e"}}>{label}</div>
        {desc&&<div style={{fontSize:10,color:"#a3b08e",marginTop:1}}>{desc}</div>}
      </div>
      <button onClick={onChange} style={{width:46,height:26,borderRadius:13,border:"none",background:value?"#4a7c2f":"#d1d5db",cursor:"pointer",position:"relative",transition:"background 0.2s",flexShrink:0}}>
        <div style={{width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:3,left:value?23:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
      </button>
    </div>
  );
}

function SectionTitle({icon,title}){
  return (
    <div style={{fontSize:10,fontWeight:700,color:"#6b7c5a",textTransform:"uppercase",letterSpacing:1.5,marginBottom:8,display:"flex",alignItems:"center",gap:6}}>
      {icon} {title}
    </div>
  );
}

function PlantThumb({plant,zone,onClick,T}){
  const last=plant.photos.filter(p=>p.url)[plant.photos.filter(p=>p.url).length-1];
  const [hov,setHov]=useState(false);
  return (
    <div onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:T.card,borderRadius:16,overflow:"hidden",boxShadow:hov?"0 8px 24px rgba(0,0,0,0.12)":"0 2px 8px rgba(0,0,0,0.06)",cursor:"pointer",border:`1px solid ${T.border}`,transition:"all 0.2s",transform:hov?"translateY(-3px)":"translateY(0)"}}>
      <div style={{height:95,background:last?"#000":T.accent,display:"flex",alignItems:"center",justifyContent:"center",fontSize:42,position:"relative",overflow:"hidden"}}>
        {last?<img src={last.url} alt="" style={{width:"100%",height:"100%",objectFit:"cover",position:"absolute",inset:0}}/>:plant.emoji}
        {plant.nextWater<=1&&<span style={{position:"absolute",top:6,right:6,background:"#dc2626",color:"#fff",fontSize:8,fontWeight:700,padding:"2px 7px",borderRadius:10}}>🚨</span>}
        {plant.photos.filter(p=>p.url).length>0&&<span style={{position:"absolute",bottom:6,right:6,background:"rgba(0,0,0,0.45)",color:"#fff",fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:10}}>📷{plant.photos.filter(p=>p.url).length}</span>}
        {plant.toxic&&<span style={{position:"absolute",top:6,left:6,background:"rgba(0,0,0,0.35)",color:"#fff",fontSize:8,fontWeight:700,padding:"2px 6px",borderRadius:8}}>⚠️</span>}
      </div>
      <div style={{padding:"9px 11px 10px"}}>
        <div style={{fontWeight:700,fontSize:12,color:T.text,marginBottom:2,lineHeight:1.3}}>{plant.name}</div>
        <div style={{fontSize:9,color:T.muted,fontStyle:"italic",marginBottom:5}}>{plant.latin}</div>
        {zone&&<Badge label={zone.icon+" "+zone.name} bg={zone.color} color="#2d3a1f" small/>}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  APP PRINCIPALE
// ═══════════════════════════════════════════════════════════════════
const DEFAULT_SETTINGS = {
  theme:"vert", userName:"Mon Jardin", userEmoji:"🌿",
  showLatinName:true, showFamily:false, showTemp:false, showHum:false,
  showDiff:true, showWater:true, showLight:true, showSoil:true,
  showToxic:true, showPurchaseDate:true, showOrigin:true, showNotes:true,
  showPhotos:true, showUrgentBanner:true, showZoneFilter:true,
  showShop:true, showWishlist:true, showHistorique:true, showZones:true,
  cardSize:"normal",
};

export default function App(){
  const [tab,      setTab]      = useState("book");
  const [plants,   setPlants]   = useState(()=>load("plants",  DEMO_PLANTS));
  const [zones,    setZones]    = useState(()=>load("zones",   DEMO_ZONES));
  const [wishlist, setWishlist] = useState(()=>load("wishlist",DEMO_WISHLIST));
  const [settings, setSettings] = useState(()=>({...DEFAULT_SETTINGS,...load("settings",{})}));
  const [loaded,   setLoaded]   = useState(false);

  // Book
  const [selPlant,    setSelPlant]    = useState(null);
  const [zoneFilter,  setZoneFilter]  = useState("all");

  // Recherche
  const [query,       setQuery]       = useState("");
  const [catFilter,   setCatFilter]   = useState("all");
  const [selDB,       setSelDB]       = useState(null);
  const [addingDB,    setAddingDB]    = useState(null);
  const [addForm,     setAddForm]     = useState({zoneId:"",purchaseDate:"",origin:"",notes:""});

  // Zones
  const [showZoneForm,setShowZoneForm]= useState(false);
  const [newZone,     setNewZone]     = useState({name:"",icon:"🌿",color:"#dcfce7"});

  // Modals
  const [showAddPhoto,setShowAddPhoto]= useState(false);
  const [newPhoto,    setNewPhoto]    = useState({label:"",date:new Date().toISOString().split("T")[0],url:null});
  const [photoView,   setPhotoView]   = useState(null);
  const [showAddWish, setShowAddWish] = useState(false);
  const [newWish,     setNewWish]     = useState({name:"",emoji:"🌸",note:""});
  const [showShare,   setShowShare]   = useState(false);
  const [shareOpts,   setShareOpts]   = useState({ownerName:"Mon Jardin",vacDates:"",contactName:"",contactPhone:""});
  const [shopPlant,   setShopPlant]   = useState(null);

  const photoRef  = useRef(null);
  const importRef = useRef(null);

  const T = THEMES[settings.theme] || THEMES.vert;

  // ── Persistance ──────────────────────────────────────────────────
  useEffect(()=>{setLoaded(true);},[]);
  useEffect(()=>{ if(loaded) save("plants",  plants);  },[plants,  loaded]);
  useEffect(()=>{ if(loaded) save("zones",   zones);   },[zones,   loaded]);
  useEffect(()=>{ if(loaded) save("wishlist",wishlist); },[wishlist,loaded]);
  useEffect(()=>{ save("settings",settings); },[settings]);

  const setSetting = (k,v) => setSettings(p=>({...p,[k]:v}));
  const toggleSetting = (k) => setSettings(p=>({...p,[k]:!p[k]}));

  // ── Recherche ─────────────────────────────────────────────────────
  const dbResults = query.trim().length>=2
    ? DB.filter(p=>{
        if(catFilter==="int"&&p.cat!=="int") return false;
        if(catFilter==="ext"&&p.cat!=="ext") return false;
        return nrm([p.nom,p.latin,p.fam,...(p.tags||[])].join(" ")).includes(nrm(query));
      }).slice(0,18) : [];

  // ── Dérivés ───────────────────────────────────────────────────────
  const urgent    = plants.filter(p=>p.nextWater===0);
  const demain    = plants.filter(p=>p.nextWater===1);
  const semaine   = plants.filter(p=>p.nextWater>1&&p.nextWater<=7);
  const plusTard  = plants.filter(p=>p.nextWater>7);
  const filtered  = zoneFilter==="all"?plants:plants.filter(p=>p.zoneId===zoneFilter);
  const allPhotos = plants.flatMap(p=>p.photos.map(ph=>({...ph,plant:p}))).sort((a,b)=>new Date(b.date)-new Date(a.date));
  const hasModal  = showAddPhoto||photoView||showAddWish||showShare||(showZoneForm&&tab==="zones")||(addingDB&&tab==="recherche");

  // ── Actions ───────────────────────────────────────────────────────
  const confirmAdd = () => {
    if(!addingDB) return;
    const p={id:uid(),dbId:addingDB.id,name:addingDB.nom,latin:addingDB.latin,emoji:addingDB.emoji,
      zoneId:addForm.zoneId,water:addingDB.eau,light:addingDB.lum,soil:addingDB.sol,
      diff:DIFF_L[addingDB.diff]||"Facile",toxic:addingDB.toxic,nextWater:7,
      purchaseDate:addForm.purchaseDate,origin:addForm.origin||"Base Botanica",notes:addForm.notes,photos:[]};
    setPlants(prev=>[...prev,p]);
    setAddingDB(null); setSelDB(null); setQuery(""); setTab("book");
    setAddForm({zoneId:"",purchaseDate:"",origin:"",notes:""});
  };

  const savePhoto = () => {
    if(!selPlant) return;
    const ph={id:uid(),...newPhoto};
    setPlants(prev=>prev.map(p=>p.id===selPlant.id?{...p,photos:[...p.photos,ph]}:p));
    setSelPlant(prev=>({...prev,photos:[...prev.photos,ph]}));
    setNewPhoto({label:"",date:new Date().toISOString().split("T")[0],url:null});
    setShowAddPhoto(false);
  };

  const addZone = () => {
    if(!newZone.name.trim()) return;
    setZones(prev=>[...prev,{...newZone,id:uid()}]);
    setNewZone({name:"",icon:"🌿",color:"#dcfce7"});
    setShowZoneForm(false);
  };

  const addWish = () => {
    if(!newWish.name.trim()) return;
    setWishlist(prev=>[...prev,{id:uid(),...newWish,date:new Date().toISOString().split("T")[0],color:"#fce4ec"}]);
    setNewWish({name:"",emoji:"🌸",note:""});
    setShowAddWish(false);
  };

  const arroserPlant = (id) => {
    setPlants(prev=>prev.map(p=>p.id===id?{...p,nextWater:7}:p));
    if(selPlant?.id===id) setSelPlant(prev=>({...prev,nextWater:7}));
  };

  const exportData = () => {
    const d={plants,zones,wishlist,settings,date:new Date().toISOString(),v:"2.0"};
    const b=new Blob([JSON.stringify(d,null,2)],{type:"application/json"});
    const u=URL.createObjectURL(b);
    const a=document.createElement("a");
    a.href=u; a.download=`botanica-${new Date().toISOString().split("T")[0]}.json`;
    a.click(); URL.revokeObjectURL(u);
  };

  const importData = (e) => {
    const f=e.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=ev=>{
      try{
        const d=JSON.parse(ev.target.result);
        if(d.plants) setPlants(d.plants);
        if(d.zones) setZones(d.zones);
        if(d.wishlist) setWishlist(d.wishlist);
        if(d.settings) setSettings({...DEFAULT_SETTINGS,...d.settings});
        alert("✅ Données importées avec succès !");
      }catch{ alert("❌ Fichier invalide."); }
    };
    r.readAsText(f);
  };

  const shareWA = () => {
    const lines=["🌿 *Mon Jardin Botanica*",""];
    plants.forEach(p=>{
      const z=zones.find(z=>z.id===p.zoneId);
      lines.push(`${p.emoji} *${p.name}*`);
      if(z) lines.push(`   📍 ${z.name}`);
      lines.push(`   💧 ${p.water}`);
      if(p.nextWater<=1) lines.push(`   🚨 ${p.nextWater===0?"À arroser AUJOURD'HUI !":"À arroser demain !"}`);
      if(p.notes) lines.push(`   📝 ${p.notes}`);
      lines.push("");
    });
    lines.push("_Partagé depuis Botanica 🌱_");
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join("\n"))},"_blank"`);
  };

  // ── Styles réutilisables ──────────────────────────────────────────
  const IS={width:"100%",padding:"9px 12px",borderRadius:10,border:`1px solid ${T.border}`,fontSize:13,fontFamily:"inherit",outline:"none",background:T.pale,boxSizing:"border-box",marginBottom:8,color:T.text};
  const LS={fontSize:10,fontWeight:700,color:T.sub,textTransform:"uppercase",letterSpacing:1,marginBottom:4,display:"block",marginTop:10};

  // ── Onglets actifs selon paramètres ──────────────────────────────
  const TABS = [
    {id:"book",icon:"📖",label:"Mon Book"},
    {id:"recherche",icon:"🔍",label:"Recherche"},
    {id:"entretien",icon:"💧",label:"Entretien"},
    settings.showShop&&{id:"boutique",icon:"🛒",label:"Boutique"},
    settings.showZones&&{id:"zones",icon:"🗂️",label:"Zones"},
    settings.showHistorique&&{id:"historique",icon:"📅",label:"Historique"},
    settings.showWishlist&&{id:"envies",icon:"💫",label:"Envies"},
    {id:"parametres",icon:"⚙️",label:"Paramètres"},
  ].filter(Boolean);

  return (
    <div style={{fontFamily:"Georgia,'Times New Roman',serif",background:T.bg,minHeight:"100vh",maxWidth:430,margin:"0 auto",position:"relative",paddingBottom:80}}>

      {/* ════ HEADER ════ */}
      <div style={{background:T.gradient,padding:"24px 20px 16px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,width:150,height:150,background:"rgba(255,255,255,0.05)",borderRadius:"50%"}}/>
        <div style={{position:"absolute",bottom:-30,left:10,fontSize:90,opacity:0.07,lineHeight:1}}>🌿</div>
        <div style={{position:"relative",display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
          <div>
            <div style={{color:"rgba(255,255,255,0.55)",fontSize:9,letterSpacing:3,textTransform:"uppercase",marginBottom:4}}>Mon Application</div>
            <h1 style={{color:"#fff",fontSize:24,margin:"0 0 3px",fontWeight:700,letterSpacing:-0.5}}>Botanica {settings.userEmoji}</h1>
            <p style={{color:"rgba(255,255,255,0.65)",fontSize:10,margin:0,fontStyle:"italic"}}>
              {settings.userName} · {plants.length} plante{plants.length>1?"s":""} · {zones.length} zones · 💾
            </p>
          </div>
          <button onClick={()=>setShowShare(true)} style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)",borderRadius:10,padding:"6px 11px",color:"#fff",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"inherit",flexShrink:0}}>
            📤 Partager
          </button>
        </div>
      </div>

      {/* Bannière urgence */}
      {settings.showUrgentBanner&&urgent.length>0&&(
        <div style={{background:"#fff8e1",borderLeft:"4px solid #f59e0b",padding:"8px 14px",display:"flex",alignItems:"center",gap:8,fontSize:12}}>
          <span>🚨</span>
          <span style={{color:"#92400e",fontWeight:700}}>{urgent.length} plante{urgent.length>1?"s":""} à arroser aujourd'hui !</span>
          <button onClick={()=>setTab("entretien")} style={{marginLeft:"auto",background:"#f59e0b",border:"none",borderRadius:7,color:"#fff",fontSize:9,fontWeight:700,padding:"3px 8px",cursor:"pointer",fontFamily:"inherit"}}>Voir →</button>
        </div>
      )}

      {/* ════ TABS ════ */}
      <div style={{display:"flex",background:"#fff",borderBottom:`1px solid ${T.border}`,position:"sticky",top:0,zIndex:20,overflowX:"auto"}}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>{setTab(t.id);setSelPlant(null);setSelDB(null);setAddingDB(null);}}
            style={{flex:"0 0 auto",padding:"10px 10px",border:"none",background:"none",cursor:"pointer",fontSize:9,fontWeight:700,
              color:tab===t.id?T.mid:T.muted,borderBottom:tab===t.id?`2.5px solid ${T.main}`:"2.5px solid transparent",
              fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",gap:2,whiteSpace:"nowrap",transition:"color 0.15s"}}>
            <span style={{fontSize:14}}>{t.icon}</span>{t.label}
          </button>
        ))}
      </div>

      <div style={{padding:"14px 14px 20px"}}>

        {/* ════════════════════════════════════
            📖  MON BOOK
        ════════════════════════════════════ */}
        {tab==="book"&&!selPlant&&(
          <>
            {settings.showZoneFilter&&(
              <div style={{display:"flex",gap:6,marginBottom:12,overflowX:"auto",paddingBottom:2}}>
                {[{id:"all",icon:"🌍",name:"Toutes",color:T.main},...zones].map(z=>(
                  <button key={z.id} onClick={()=>setZoneFilter(z.id)}
                    style={{padding:"5px 11px",borderRadius:20,border:`1.5px solid ${zoneFilter===z.id?T.main:T.border}`,
                      background:zoneFilter===z.id?(z.id==="all"?T.main:z.color||T.pale):"#fff",
                      color:zoneFilter===z.id?(z.id==="all"?"#fff":T.text):T.sub,
                      fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",flexShrink:0}}>
                    {z.icon} {z.name}
                  </button>
                ))}
              </div>
            )}

            {filtered.length===0&&(
              <div style={{textAlign:"center",padding:"40px 20px",color:T.muted}}>
                <div style={{fontSize:52,marginBottom:10}}>🌱</div>
                <div style={{fontSize:14,marginBottom:16,lineHeight:1.6}}>Votre jardin est vide.<br/>Commencez par rechercher des plantes !</div>
                <button onClick={()=>setTab("recherche")} style={{padding:"11px 22px",borderRadius:12,border:"none",background:T.gradient,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                  🔍 Rechercher des plantes
                </button>
              </div>
            )}

            <div style={{display:"grid",gridTemplateColumns:settings.cardSize==="compact"?"1fr 1fr 1fr":settings.cardSize==="large"?"1fr":"1fr 1fr",gap:settings.cardSize==="large"?10:10,marginBottom:12}}>
              {filtered.map(p=><PlantThumb key={p.id} plant={p} zone={zones.find(z=>z.id===p.zoneId)} onClick={()=>setSelPlant(p)} T={T}/>)}
              <div onClick={()=>setTab("recherche")}
                style={{borderRadius:16,border:`2px dashed ${T.accent}`,background:T.pale,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",minHeight:130,color:T.main,gap:6,transition:"background 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.background=T.accent+"44"}
                onMouseLeave={e=>e.currentTarget.style.background=T.pale}>
                <span style={{fontSize:26,opacity:0.7}}>＋</span>
                <span style={{fontSize:10,fontWeight:700}}>Ajouter</span>
              </div>
            </div>
          </>
        )}

        {/* ── Détail plante ── */}
        {tab==="book"&&selPlant&&(
          <div>
            <button onClick={()=>setSelPlant(null)} style={{background:"none",border:"none",color:T.main,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:700,padding:"0 0 14px",display:"flex",alignItems:"center",gap:6}}>
              ← Retour
            </button>

            {/* Hero photo */}
            <div style={{borderRadius:16,height:165,background:selPlant.photos.filter(p=>p.url)[0]?"#000":T.accent,display:"flex",alignItems:"center",justifyContent:"center",fontSize:76,marginBottom:14,position:"relative",overflow:"hidden"}}>
              {selPlant.photos.filter(p=>p.url).reverse()[0]
                ?<img src={selPlant.photos.filter(p=>p.url).reverse()[0].url} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                :selPlant.emoji}
              {selPlant.toxic&&<div style={{position:"absolute",top:10,right:10,background:"#fee2e2",color:"#dc2626",fontSize:10,fontWeight:700,padding:"3px 11px",borderRadius:14}}>⚠️ Toxique</div>}
              {selPlant.nextWater<=1&&<div style={{position:"absolute",top:10,left:10,background:"#dc2626",color:"#fff",fontSize:10,fontWeight:700,padding:"3px 11px",borderRadius:14}}>🚨 {selPlant.nextWater===0?"Arroser aujourd'hui !":"Arroser demain"}</div>}
            </div>

            <h2 style={{margin:"0 0 3px",fontSize:20,color:T.text}}>{selPlant.name}</h2>
            {settings.showLatinName&&<div style={{fontSize:12,color:T.muted,fontStyle:"italic",marginBottom:7}}>{selPlant.latin}</div>}
            {(()=>{const z=zones.find(z=>z.id===selPlant.zoneId);return z?<div style={{display:"inline-flex",alignItems:"center",gap:5,background:z.color,fontSize:11,fontWeight:700,padding:"4px 11px",borderRadius:16,marginBottom:14}}>{z.icon} {z.name}</div>:null;})()}

            {/* Infos grid */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
              {[
                settings.showWater&&{l:"💧 Arrosage",v:selPlant.water},
                settings.showLight&&{l:"☀️ Lumière",v:selPlant.light},
                settings.showSoil&&{l:"🪨 Sol",v:selPlant.soil},
                settings.showDiff&&{l:"🌡️ Difficulté",v:selPlant.diff},
                settings.showPurchaseDate&&{l:"📅 Achat",v:fmtDate(selPlant.purchaseDate)},
                settings.showOrigin&&{l:"🏪 Origine",v:selPlant.origin},
              ].filter(Boolean).filter(i=>i.v).map(i=>(
                <div key={i.l} style={{background:T.pale,borderRadius:10,padding:"9px 11px"}}>
                  <div style={{fontSize:9,color:T.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:0.8,marginBottom:2}}>{i.l}</div>
                  <div style={{fontSize:11,color:T.text,fontWeight:600,lineHeight:1.3}}>{i.v}</div>
                </div>
              ))}
            </div>

            {settings.showNotes&&selPlant.notes&&(
              <div style={{background:"#fffbf0",border:`1px solid #fde68a`,borderRadius:10,padding:"10px 13px",marginBottom:12,fontSize:12,color:"#78470f",lineHeight:1.5}}>
                📝 {selPlant.notes}
              </div>
            )}

            {/* Arrosage manager */}
            <div style={{background:T.pale,border:`1px solid ${T.accent}`,borderRadius:12,padding:"12px 14px",marginBottom:12}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div>
                  <div style={{fontSize:10,fontWeight:700,color:T.sub,textTransform:"uppercase",letterSpacing:1}}>Prochain arrosage</div>
                  <div style={{fontSize:14,color:selPlant.nextWater===0?"#dc2626":selPlant.nextWater<=2?T.main:T.text,fontWeight:700,marginTop:3}}>
                    {selPlant.nextWater===0?"Aujourd'hui !":selPlant.nextWater===1?"Demain":`Dans ${selPlant.nextWater} jours`}
                  </div>
                </div>
                <div style={{display:"flex",gap:6,alignItems:"center"}}>
                  <button onClick={()=>{const n=Math.max(0,selPlant.nextWater-1);setPlants(prev=>prev.map(p=>p.id===selPlant.id?{...p,nextWater:n}:p));setSelPlant(prev=>({...prev,nextWater:n}));}} style={{width:32,height:32,borderRadius:8,border:`1px solid ${T.border}`,background:"#fff",fontSize:16,cursor:"pointer",color:T.text,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                  <button onClick={()=>{const n=selPlant.nextWater+1;setPlants(prev=>prev.map(p=>p.id===selPlant.id?{...p,nextWater:n}:p));setSelPlant(prev=>({...prev,nextWater:n}));}} style={{width:32,height:32,borderRadius:8,border:`1px solid ${T.border}`,background:"#fff",fontSize:16,cursor:"pointer",color:T.text,display:"flex",alignItems:"center",justifyContent:"center"}}>＋</button>
                  <button onClick={()=>arroserPlant(selPlant.id)} style={{padding:"0 12px",height:32,borderRadius:8,border:"none",background:T.gradient,color:"#fff",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>💧 Arrosé !</button>
                </div>
              </div>
            </div>

            {/* Photos */}
            {settings.showPhotos&&(
              <div style={{marginBottom:14}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                  <div style={{fontSize:12,fontWeight:700,color:T.mid}}>📷 Suivi photos ({selPlant.photos.length})</div>
                  <button onClick={()=>setShowAddPhoto(true)} style={{background:T.main,color:"#fff",border:"none",borderRadius:8,padding:"5px 11px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>＋</button>
                </div>
                {selPlant.photos.length===0&&<div style={{textAlign:"center",padding:"16px",background:T.pale,borderRadius:10,color:T.muted,fontSize:12,fontStyle:"italic"}}>Ajoutez votre première photo 📸</div>}
                <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4}}>
                  {selPlant.photos.map(ph=>(
                    <div key={ph.id} onClick={()=>setPhotoView({plant:selPlant,photo:ph})} style={{flexShrink:0,width:88,borderRadius:10,overflow:"hidden",cursor:"pointer",border:`1px solid ${T.border}`}}>
                      <div style={{height:70,background:ph.url?"#000":T.accent,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>
                        {ph.url?<img src={ph.url} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:selPlant.emoji}
                      </div>
                      <div style={{background:"#fff",padding:"5px 7px"}}>
                        <div style={{fontSize:8,color:T.muted}}>{fmtDate(ph.date)}</div>
                        <div style={{fontSize:9,fontWeight:700,color:T.sub,lineHeight:1.2}}>{ph.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div style={{display:"flex",gap:8,marginBottom:8}}>
              {settings.showShop&&<button onClick={()=>{setShopPlant({nom:selPlant.name,emoji:selPlant.emoji,cat:selPlant.category});setTab("boutique");}} style={{flex:1,padding:"10px",borderRadius:11,border:"none",background:"linear-gradient(135deg,#1a3a08,#2d6a1f)",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🛒 Acheter</button>}
              <button onClick={()=>setShowShare(true)} style={{flex:1,padding:"10px",borderRadius:11,border:`1.5px solid ${T.main}`,background:"#fff",color:T.main,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>📤 Partager</button>
            </div>
            <button onClick={()=>{setPlants(prev=>prev.filter(p=>p.id!==selPlant.id));setSelPlant(null);}} style={{width:"100%",padding:"9px",borderRadius:10,border:"1.5px solid #fca5a5",background:"#fff5f5",color:"#dc2626",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
              🗑️ Retirer du jardin
            </button>
          </div>
        )}

        {/* ════════════════════════════════════
            🔍  RECHERCHE
        ════════════════════════════════════ */}
        {tab==="recherche"&&!selDB&&(
          <>
            <div style={{background:T.gradient,borderRadius:14,padding:"13px 16px",marginBottom:14,color:"#fff",display:"flex",gap:12,alignItems:"center"}}>
              <span style={{fontSize:26}}>📚</span>
              <div>
                <div style={{fontWeight:700,fontSize:13}}>Base Botanica</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.7)"}}>{DB.length} espèces · disponible hors connexion</div>
              </div>
            </div>

            <div style={{position:"relative",marginBottom:10}}>
              <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,pointerEvents:"none"}}>🔍</span>
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Monstera, Lavande, Rosier, Tomate..."
                style={{...IS,paddingLeft:36,marginBottom:0,borderRadius:12,border:`2px solid ${T.accent}`}}/>
              {query&&<button onClick={()=>setQuery("")} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",fontSize:16,cursor:"pointer",color:T.muted}}>✕</button>}
            </div>

            <div style={{display:"flex",gap:8,marginBottom:14}}>
              {[{id:"all",l:"🌍 Toutes"},{id:"int",l:"🏠 Intérieur"},{id:"ext",l:"🌳 Extérieur"}].map(f=>(
                <button key={f.id} onClick={()=>setCatFilter(f.id)} style={{flex:1,padding:"7px",borderRadius:10,border:`1.5px solid ${catFilter===f.id?T.main:T.border}`,background:catFilter===f.id?T.main:"#fff",color:catFilter===f.id?"#fff":T.sub,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                  {f.l}
                </button>
              ))}
            </div>

            {query.length<2&&(
              <div>
                <SectionTitle icon="⭐" title="Populaires"/>
                <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:16}}>
                  {["Monstera","Lavande","Rosier","Olivier","Bambou","Orchidée","Tomate","Hortensia","Cactus","Ficus","Glycine","Lilas"].map(s=>(
                    <button key={s} onClick={()=>setQuery(s)} style={{padding:"5px 13px",borderRadius:20,border:`1px solid ${T.accent}`,background:T.pale,color:T.mid,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            {dbResults.length>0&&(
              <div>
                <div style={{fontSize:11,fontWeight:700,color:T.mid,marginBottom:8}}>📚 {dbResults.length} résultat{dbResults.length>1?"s":""}</div>
                {dbResults.map(p=>(
                  <div key={p.id} style={{background:"#fff",borderRadius:12,padding:"11px 14px",marginBottom:8,display:"flex",alignItems:"center",gap:12,border:`1px solid ${T.border}`,cursor:"pointer",transition:"background 0.1s"}}
                    onClick={()=>setSelDB(p)}
                    onMouseEnter={e=>e.currentTarget.style.background=T.pale}
                    onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
                    <span style={{fontSize:24,flexShrink:0}}>{p.emoji}</span>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:700,fontSize:13,color:T.text}}>{p.nom}</div>
                      <div style={{fontSize:10,color:T.muted,fontStyle:"italic"}}>{p.latin} · {p.fam}</div>
                      <div style={{display:"flex",gap:5,flexWrap:"wrap",marginTop:4}}>
                        <Badge label={p.cat==="int"?"🏠 Intérieur":"🌳 Extérieur"} bg={p.cat==="int"?"#dbeafe":"#dcfce7"} color={p.cat==="int"?"#1e40af":"#166534"} small/>
                        <Badge label={DIFF_L[p.diff]} bg={DIFF_C[p.diff]+"33"} color={T.mid} small/>
                        {p.toxic&&<Badge label="⚠️ Toxique" bg="#fee2e2" color="#dc2626" small/>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {query.length>=2&&dbResults.length===0&&<div style={{textAlign:"center",padding:"24px",color:T.muted,fontSize:13}}>Aucun résultat pour "{query}"</div>}
          </>
        )}

        {/* ── Détail DB ── */}
        {tab==="recherche"&&selDB&&(
          <div>
            <button onClick={()=>{setSelDB(null);setAddingDB(null);}} style={{background:"none",border:"none",color:T.main,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:700,padding:"0 0 14px",display:"flex",alignItems:"center",gap:6}}>
              ← Retour
            </button>
            <div style={{background:T.gradient,borderRadius:14,padding:"20px",marginBottom:14,color:"#fff"}}>
              <div style={{fontSize:30,marginBottom:6}}>{selDB.emoji}</div>
              <div style={{fontSize:19,fontWeight:700,marginBottom:2}}>{selDB.nom}</div>
              <div style={{fontSize:12,fontStyle:"italic",color:"rgba(255,255,255,0.7)",marginBottom:3}}>{selDB.latin}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,0.5)"}}>{selDB.fam}</div>
            </div>
            <p style={{fontSize:13,color:T.sub,lineHeight:1.7,marginBottom:14}}>{selDB.desc}</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
              {[{l:"💧 Eau",v:selDB.eau},{l:"☀️ Lumière",v:selDB.lum},{l:"🪨 Sol",v:selDB.sol},{l:"🌡️ Difficulté",v:DIFF_L[selDB.diff]},{l:"🌡️ Température",v:selDB.temp},{l:"💦 Humidité",v:selDB.hum}].filter(i=>i.v).map(i=>(
                <div key={i.l} style={{background:T.pale,borderRadius:10,padding:"9px 11px"}}>
                  <div style={{fontSize:9,color:T.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:0.8,marginBottom:2}}>{i.l}</div>
                  <div style={{fontSize:11,color:T.text,fontWeight:600}}>{i.v}</div>
                </div>
              ))}
            </div>
            {selDB.toxic&&<div style={{background:"#fee2e2",border:"1px solid #fca5a5",borderRadius:10,padding:"9px 13px",marginBottom:12,fontSize:12,color:"#dc2626",fontWeight:600}}>⚠️ Plante toxique — tenir hors de portée</div>}
            {selDB.conseils?.length>0&&(
              <div style={{background:T.pale,borderRadius:12,padding:"13px 14px",marginBottom:14,border:`1px solid ${T.accent}`}}>
                <div style={{fontSize:11,fontWeight:700,color:T.mid,marginBottom:10}}>💡 Conseils d'entretien</div>
                {selDB.conseils.map((c,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:6,fontSize:12,color:T.sub,lineHeight:1.4}}><span style={{color:T.main,fontWeight:700,flexShrink:0}}>•</span>{c}</div>)}
              </div>
            )}
            {addingDB?.id===selDB.id?(
              <div style={{background:T.pale,borderRadius:12,padding:"16px",border:`1.5px solid ${T.accent}`}}>
                <div style={{fontWeight:700,fontSize:13,color:T.mid,marginBottom:12}}>🪴 Ajouter à mon jardin</div>
                <label style={LS}>Zone</label>
                <select style={{...IS,appearance:"none"}} value={addForm.zoneId} onChange={e=>setAddForm(p=>({...p,zoneId:e.target.value}))}>
                  <option value="">— Choisir une zone —</option>
                  {zones.map(z=><option key={z.id} value={z.id}>{z.icon} {z.name}</option>)}
                </select>
                <label style={LS}>Date d'achat</label>
                <input type="date" style={IS} value={addForm.purchaseDate} onChange={e=>setAddForm(p=>({...p,purchaseDate:e.target.value}))}/>
                <label style={LS}>Origine / Jardinerie</label>
                <input style={IS} placeholder="Ex: Jardinerie Truffaut, don..." value={addForm.origin} onChange={e=>setAddForm(p=>({...p,origin:e.target.value}))}/>
                <label style={LS}>Notes personnelles</label>
                <textarea style={{...IS,height:60,resize:"none"}} placeholder="Emplacement, anecdotes..." value={addForm.notes} onChange={e=>setAddForm(p=>({...p,notes:e.target.value}))}/>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>setAddingDB(null)} style={{flex:1,padding:"10px",borderRadius:10,border:`1px solid ${T.border}`,background:"#fff",color:T.sub,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Annuler</button>
                  <button onClick={confirmAdd} style={{flex:2,padding:"10px",borderRadius:10,border:"none",background:T.gradient,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>✅ Confirmer</button>
                </div>
              </div>
            ):(
              <button onClick={()=>setAddingDB(selDB)} style={{width:"100%",padding:"13px",borderRadius:12,border:"none",background:T.gradient,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginBottom:8}}>
                🪴 Ajouter à mon jardin
              </button>
            )}
            {settings.showShop&&(
              <button onClick={()=>{setShopPlant(selDB);setTab("boutique");}} style={{width:"100%",padding:"11px",borderRadius:12,border:"none",background:"linear-gradient(135deg,#1a3a08,#2d6a1f)",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                🛒 Acheter cette plante
              </button>
            )}
          </div>
        )}

        {/* ════════════════════════════════════
            💧  ENTRETIEN
        ════════════════════════════════════ */}
        {tab==="entretien"&&(
          <div>
            {/* Bandeau date */}
            <div style={{background:T.gradient,borderRadius:14,padding:"14px 16px",marginBottom:16,color:"#fff"}}>
              <div style={{fontSize:9,color:"rgba(255,255,255,0.6)",letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Calendrier d'entretien</div>
              <div style={{fontSize:16,fontWeight:700}}>{new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.7)",marginTop:4}}>
                {urgent.length>0?`🚨 ${urgent.length} plante${urgent.length>1?"s":""} à arroser maintenant`:"✅ Aucune urgence aujourd'hui"}
              </div>
            </div>

            {/* Stats rapides */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
              {[{n:urgent.length+demain.length,l:"Urgentes",c:"#dc2626",bg:"#fee2e2"},{n:semaine.length,l:"Cette sem.",c:T.main,bg:T.pale},{n:plusTard.length,l:"Tranquilles",c:T.sub,bg:"#f4f1ea"}].map(s=>(
                <div key={s.l} style={{background:s.bg,borderRadius:10,padding:"10px",textAlign:"center",border:`1px solid ${T.border}`}}>
                  <div style={{fontSize:22,fontWeight:700,color:s.c}}>{s.n}</div>
                  <div style={{fontSize:9,color:s.c,fontWeight:700,marginTop:2,textTransform:"uppercase"}}>{s.l}</div>
                </div>
              ))}
            </div>

            {urgent.length>0&&(
              <div style={{marginBottom:14}}>
                <SectionTitle icon="🚨" title="Aujourd'hui — Urgent"/>
                {urgent.map(p=>(
                  <div key={p.id} style={{background:"#fff5f5",border:"1.5px solid #fca5a5",borderRadius:12,padding:"10px 14px",marginBottom:8,display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:24}}>{p.emoji}</span>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:13,color:T.text}}>{p.name}</div>
                      <div style={{fontSize:11,color:"#dc2626",fontWeight:600}}>💧 {p.water}</div>
                    </div>
                    <button onClick={()=>arroserPlant(p.id)} style={{background:"#dc2626",color:"#fff",border:"none",borderRadius:8,padding:"5px 10px",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Arrosé ✓</button>
                  </div>
                ))}
              </div>
            )}

            {demain.length>0&&(
              <div style={{marginBottom:14}}>
                <SectionTitle icon="⚠️" title="Demain"/>
                {demain.map(p=>(
                  <div key={p.id} style={{background:"#fffbeb",border:"1px solid #fcd34d",borderRadius:12,padding:"10px 14px",marginBottom:8,display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:22}}>{p.emoji}</span>
                    <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:T.text}}>{p.name}</div><div style={{fontSize:11,color:"#92400e"}}>💧 {p.water}</div></div>
                    <Badge label="J+1" bg="#fcd34d" color="#92400e"/>
                  </div>
                ))}
              </div>
            )}

            {semaine.length>0&&(
              <div style={{marginBottom:14}}>
                <SectionTitle icon="📅" title="Cette semaine"/>
                {semaine.map(p=>(
                  <div key={p.id} style={{background:T.pale,border:`1px solid ${T.accent}`,borderRadius:12,padding:"10px 14px",marginBottom:8,display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:22}}>{p.emoji}</span>
                    <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:T.text}}>{p.name}</div><div style={{fontSize:11,color:T.sub}}>💧 Dans {p.nextWater} jour{p.nextWater>1?"s":""}</div></div>
                    <Badge label={`J+${p.nextWater}`} bg={T.accent} color={T.mid}/>
                  </div>
                ))}
              </div>
            )}

            {plusTard.length>0&&(
              <div style={{marginBottom:14}}>
                <SectionTitle icon="🗓️" title="Plus tard"/>
                <div style={{background:"#fff",borderRadius:12,border:`1px solid ${T.border}`,overflow:"hidden"}}>
                  {plusTard.map((p,i)=>(
                    <div key={p.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",borderBottom:i<plusTard.length-1?`1px solid ${T.bg}`:"none"}}>
                      <span style={{fontSize:20}}>{p.emoji}</span>
                      <div style={{flex:1,fontSize:12,color:T.text,fontWeight:600}}>{p.name}</div>
                      <div style={{fontSize:11,color:T.muted}}>Dans {p.nextWater}j</div>
                      <button onClick={()=>arroserPlant(p.id)} style={{background:T.pale,border:`1px solid ${T.accent}`,color:T.main,borderRadius:7,padding:"4px 8px",fontSize:9,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Arrosé</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {plants.length===0&&(
              <div style={{textAlign:"center",padding:"40px 20px",color:T.muted}}>
                <div style={{fontSize:48,marginBottom:12}}>🌱</div>
                <div style={{fontSize:13}}>Ajoutez des plantes pour voir votre calendrier d'entretien.</div>
              </div>
            )}

            {/* Journal PDF */}
            <div style={{background:"#fff",borderRadius:14,padding:"16px",border:`1px solid ${T.border}`,marginTop:16}}>
              <div style={{fontWeight:700,fontSize:13,color:T.mid,marginBottom:8}}>📄 Journal PDF — Partir en vacances</div>
              <p style={{fontSize:12,color:T.sub,lineHeight:1.5,marginBottom:12}}>Générez un document complet à laisser à quelqu'un pendant votre absence.</p>
              <button onClick={()=>setShowShare(true)} style={{width:"100%",padding:"11px",borderRadius:10,border:"none",background:T.gradient,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                📄 Créer le journal de vacances
              </button>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════
            🛒  BOUTIQUE
        ════════════════════════════════════ */}
        {tab==="boutique"&&settings.showShop&&(
          <div>
            <div style={{background:"linear-gradient(135deg,#1a3a08,#2d6a1f)",borderRadius:14,padding:"14px 16px",marginBottom:14,color:"#fff"}}>
              <div style={{fontSize:17,fontWeight:700,marginBottom:2}}>🛒 Boutique Botanica</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.7)"}}>{PARTNERS.length} partenaires sélectionnés · Meilleurs sites français</div>
            </div>

            {shopPlant&&(
              <div style={{background:T.pale,border:`1.5px solid ${T.accent}`,borderRadius:12,padding:"10px 14px",marginBottom:14,display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:24}}>{shopPlant.emoji||"🌿"}</span>
                <div style={{flex:1,fontWeight:700,fontSize:13,color:T.mid}}>{shopPlant.nom||shopPlant.name}</div>
                <button onClick={()=>setShopPlant(null)} style={{background:"none",border:"none",fontSize:16,cursor:"pointer",color:T.muted}}>✕</button>
              </div>
            )}

            {PARTNERS.sort((a,b)=>{
              if(!shopPlant) return 0;
              const hay=(shopPlant.nom||shopPlant.name||"").toLowerCase();
              const aM=a.spec.some(s=>hay.includes(s)||(shopPlant.cat||"").includes(s));
              const bM=b.spec.some(s=>hay.includes(s)||(shopPlant.cat||"").includes(s));
              return (aM?0:1)-(bM?0:1);
            }).map((p,i)=>(
              <div key={p.id} style={{background:"#fff",borderRadius:14,marginBottom:10,overflow:"hidden",border:`1.5px solid ${i<2?p.color+"44":T.border}`,boxShadow:i<2?"0 4px 14px rgba(0,0,0,0.08)":"none"}}>
                <div style={{padding:"12px 14px",display:"flex",alignItems:"center",gap:10,background:i<2?`${p.color}09`:"transparent"}}>
                  <div style={{width:40,height:40,borderRadius:10,background:p.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,border:`1px solid ${p.color}22`,flexShrink:0}}>{p.logo}</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                      <span style={{fontWeight:700,fontSize:13,color:T.text}}>{p.name}</span>
                      {i<2&&<span style={{background:p.color,color:"#fff",fontSize:8,fontWeight:700,padding:"2px 6px",borderRadius:8}}>{p.badge}</span>}
                    </div>
                    <div style={{fontSize:10,color:T.muted}}>{p.tagline}</div>
                  </div>
                </div>
                <div style={{padding:"5px 14px",background:p.bg,fontSize:10,color:p.color,fontWeight:600,borderTop:`1px solid ${p.color}18`}}>📦 {p.shipping}</div>
                <div style={{padding:"10px 14px"}}>
                  <button onClick={()=>window.open(p.url(shopPlant?.nom||shopPlant?.name||"plantes"),"_blank")} style={{width:"100%",padding:"9px",borderRadius:9,border:"none",background:`linear-gradient(135deg,${p.color},${p.color}cc)`,color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                    {shopPlant?`🔍 Voir "${(shopPlant.nom||shopPlant.name||"").split(" ")[0]}" chez ${p.name} →`:`Visiter ${p.name} →`}
                  </button>
                </div>
              </div>
            ))}
            <p style={{fontSize:11,color:T.muted,textAlign:"center",lineHeight:1.5}}>Botanica vous redirige vers les sites partenaires. Willemse est partenaire affilié officiel.</p>
          </div>
        )}

        {/* ════════════════════════════════════
            🗂️  ZONES
        ════════════════════════════════════ */}
        {tab==="zones"&&settings.showZones&&(
          <>
            <p style={{fontSize:13,color:T.sub,marginBottom:14,lineHeight:1.6}}>Organisez votre jardin en zones personnalisées pour mieux classer vos plantes.</p>
            {zones.map(z=>{
              const zp=plants.filter(p=>p.zoneId===z.id);
              return (
                <div key={z.id} style={{background:"#fff",borderRadius:14,padding:"13px 15px",border:`2px solid ${z.color}`,display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                  <div style={{fontSize:24,width:44,height:44,background:z.color,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{z.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:14,color:T.text}}>{z.name}</div>
                    <div style={{fontSize:11,color:T.sub,marginTop:2}}>
                      {zp.length===0?"Aucune plante":`${zp.length} plante${zp.length>1?"s":""} : ${zp.map(p=>p.emoji).join(" ")}`}
                    </div>
                  </div>
                  <button onClick={()=>{setZoneFilter(z.id);setTab("book");}} style={{background:T.pale,border:"none",borderRadius:8,color:T.main,fontSize:10,padding:"5px 10px",cursor:"pointer",fontFamily:"inherit",fontWeight:700}}>Voir →</button>
                </div>
              );
            })}
            {!showZoneForm?(
              <button onClick={()=>setShowZoneForm(true)} style={{width:"100%",padding:"12px",borderRadius:12,border:"none",background:T.gradient,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>＋ Créer une zone</button>
            ):(
              <div style={{background:T.pale,borderRadius:14,padding:"16px",border:`1.5px solid ${T.accent}`}}>
                <div style={{fontWeight:700,color:T.mid,fontSize:14,marginBottom:12}}>🗂️ Nouvelle zone</div>
                <label style={LS}>Nom *</label>
                <input style={IS} placeholder="Ex: Serre, Balcon, Chambre..." value={newZone.name} onChange={e=>setNewZone(p=>({...p,name:e.target.value}))}/>
                <label style={LS}>Icône</label>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:10}}>
                  {ZONE_ICONS.map(ic=><button key={ic} onClick={()=>setNewZone(p=>({...p,icon:ic}))} style={{fontSize:20,padding:6,borderRadius:8,border:`2px solid ${newZone.icon===ic?T.main:T.border}`,background:newZone.icon===ic?T.pale:"#fff",cursor:"pointer"}}>{ic}</button>)}
                </div>
                <label style={LS}>Couleur</label>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
                  {ZONE_COLORS.map(c=><button key={c} onClick={()=>setNewZone(p=>({...p,color:c}))} style={{width:28,height:28,borderRadius:7,background:c,border:`3px solid ${newZone.color===c?T.mid:"transparent"}`,cursor:"pointer"}}/>)}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>setShowZoneForm(false)} style={{flex:1,padding:"10px",borderRadius:10,border:`1px solid ${T.border}`,background:"#fff",color:T.sub,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Annuler</button>
                  <button onClick={addZone} style={{flex:2,padding:"10px",borderRadius:10,border:"none",background:T.gradient,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>✅ Créer</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ════════════════════════════════════
            📅  HISTORIQUE
        ════════════════════════════════════ */}
        {tab==="historique"&&settings.showHistorique&&(
          <>
            <p style={{fontSize:13,color:T.sub,marginBottom:14}}>Toutes vos photos, de la plus récente à la plus ancienne.</p>
            {allPhotos.length===0&&(
              <div style={{textAlign:"center",padding:"40px 20px",color:T.muted}}>
                <div style={{fontSize:48,marginBottom:12}}>📷</div>
                <div>Ajoutez des photos à vos plantes<br/>pour voir votre historique ici !</div>
              </div>
            )}
            {allPhotos.map((ph,i)=>(
              <div key={ph.id} style={{display:"flex",gap:12,marginBottom:18,alignItems:"flex-start"}}>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",flexShrink:0}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:T.accent,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,border:"2px solid #fff",boxShadow:"0 2px 6px rgba(0,0,0,0.1)"}}>{ph.plant.emoji}</div>
                  {i<allPhotos.length-1&&<div style={{width:2,flex:1,background:T.border,marginTop:4,minHeight:16}}/>}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:10,color:T.muted,marginBottom:3}}>{fmtDate(ph.date)}</div>
                  <div style={{background:"#fff",borderRadius:12,overflow:"hidden",border:`1px solid ${T.border}`,cursor:"pointer"}} onClick={()=>setPhotoView({plant:ph.plant,photo:ph})}>
                    {ph.url&&<img src={ph.url} alt="" style={{width:"100%",maxHeight:160,objectFit:"cover"}}/>}
                    <div style={{padding:"9px 12px"}}>
                      <div style={{fontWeight:700,fontSize:13,color:T.text}}>{ph.plant.name}</div>
                      <div style={{fontSize:11,color:T.sub,marginTop:2}}>{ph.label}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* ════════════════════════════════════
            💫  ENVIES
        ════════════════════════════════════ */}
        {tab==="envies"&&settings.showWishlist&&(
          <>
            <p style={{fontSize:13,color:T.sub,marginBottom:14,lineHeight:1.5}}>Plantes souhaitées, repérées en promenade ou chez des amis.</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              {wishlist.map(w=>(
                <div key={w.id} style={{background:"#fff",borderRadius:14,overflow:"hidden",border:`1px solid ${T.border}`,boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>
                  <div style={{height:85,background:w.color||"#fce4ec",display:"flex",alignItems:"center",justifyContent:"center",fontSize:38}}>
                    {w.emoji}
                  </div>
                  <div style={{padding:"9px 11px 11px"}}>
                    <div style={{fontWeight:700,fontSize:12,color:T.text,marginBottom:3,lineHeight:1.3}}>{w.name}</div>
                    {w.note&&<div style={{fontSize:10,color:T.muted,marginBottom:5,fontStyle:"italic",lineHeight:1.4}}>{w.note}</div>}
                    <div style={{fontSize:9,color:T.muted,marginBottom:7}}>{fmtDate(w.date)}</div>
                    <div style={{display:"flex",gap:6}}>
                      <button onClick={()=>{setQuery(w.name);setTab("recherche");}} style={{flex:1,background:T.pale,border:`1px solid ${T.accent}`,color:T.mid,borderRadius:7,padding:"5px",fontSize:9,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🔍 Chercher</button>
                      {settings.showShop&&<button onClick={()=>{setShopPlant({nom:w.name,emoji:w.emoji});setTab("boutique");}} style={{flex:1,background:"linear-gradient(135deg,#1a3a08,#2d6a1f)",border:"none",color:"#fff",borderRadius:7,padding:"5px",fontSize:9,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🛒 Acheter</button>}
                      <button onClick={()=>setWishlist(prev=>prev.filter(x=>x.id!==w.id))} style={{background:"#fee2e2",border:"none",color:"#dc2626",borderRadius:7,padding:"5px 7px",fontSize:9,cursor:"pointer",fontFamily:"inherit"}}>✕</button>
                    </div>
                  </div>
                </div>
              ))}
              <div onClick={()=>setShowAddWish(true)} style={{borderRadius:14,border:"2px dashed #f0a0c0",background:"#fff8fb",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",cursor:"pointer",minHeight:140,color:"#c06080",gap:6}}
                onMouseEnter={e=>e.currentTarget.style.background="#fff0f6"}
                onMouseLeave={e=>e.currentTarget.style.background="#fff8fb"}>
                <span style={{fontSize:28,opacity:0.7}}>＋</span>
                <span style={{fontSize:10,fontWeight:700}}>Ajouter</span>
              </div>
            </div>
          </>
        )}

        {/* ════════════════════════════════════
            ⚙️  PARAMÈTRES
        ════════════════════════════════════ */}
        {tab==="parametres"&&(()=>{
          const Sec=({title,icon,children})=>(
            <div style={{marginBottom:18}}>
              <SectionTitle icon={icon} title={title}/>
              <div style={{background:"#fff",borderRadius:14,overflow:"hidden",border:`1px solid ${T.border}`}}>{children}</div>
            </div>
          );
          return (
            <div>
              <Sec title="Mon profil" icon="👤">
                <div style={{padding:"12px 16px",borderBottom:`1px solid ${T.bg}`}}>
                  <div style={{fontWeight:600,fontSize:13,color:T.text,marginBottom:8}}>Nom du jardin</div>
                  <input value={settings.userName} onChange={e=>setSetting("userName",e.target.value)} style={{width:"100%",padding:"8px 11px",borderRadius:9,border:`1px solid ${T.border}`,fontSize:13,fontFamily:"inherit",outline:"none",background:T.pale,color:T.text,boxSizing:"border-box"}}/>
                </div>
                <div style={{padding:"12px 16px"}}>
                  <div style={{fontWeight:600,fontSize:13,color:T.text,marginBottom:8}}>Emoji</div>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                    {["🌿","🌺","🌸","🌻","🍃","🌱","🪴","🌳","🌵","🎋","🫒","🌼"].map(e=>(
                      <button key={e} onClick={()=>setSetting("userEmoji",e)} style={{fontSize:22,padding:5,borderRadius:8,border:`2px solid ${settings.userEmoji===e?T.main:T.border}`,background:settings.userEmoji===e?T.pale:"transparent",cursor:"pointer"}}>{e}</button>
                    ))}
                  </div>
                </div>
              </Sec>

              <Sec title="Thème de couleur" icon="🎨">
                <div style={{padding:"14px 16px"}}>
                  <div style={{display:"flex",gap:8}}>
                    {[{id:"vert",c:"#4a7c2f",l:"Vert"},{id:"bleu",c:"#3b82f6",l:"Bleu"},{id:"violet",c:"#7c3aed",l:"Violet"},{id:"terracotta",c:"#ea580c",l:"Terra"},{id:"sombre",c:"#1e293b",l:"Sombre"}].map(th=>(
                      <button key={th.id} onClick={()=>setSetting("theme",th.id)} style={{flex:1,padding:"10px 4px",borderRadius:10,border:`2px solid ${settings.theme===th.id?th.c:"transparent"}`,background:th.c,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                        <div style={{width:18,height:18,borderRadius:"50%",background:"rgba(255,255,255,0.3)",border:"2px solid rgba(255,255,255,0.8)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9}}>{settings.theme===th.id?"✓":""}</div>
                        <div style={{fontSize:8,color:"#fff",fontWeight:700}}>{th.l}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{padding:"12px 16px",borderTop:`1px solid ${T.bg}`}}>
                  <div style={{fontWeight:600,fontSize:13,color:T.text,marginBottom:8}}>Taille des cartes</div>
                  <div style={{display:"flex",gap:8}}>
                    {[{id:"compact",l:"🗜️ Compact"},{id:"normal",l:"📱 Normal"},{id:"large",l:"🔲 Grand"}].map(s=>(
                      <button key={s.id} onClick={()=>setSetting("cardSize",s.id)} style={{flex:1,padding:"7px",borderRadius:9,border:`1.5px solid ${settings.cardSize===s.id?T.main:T.border}`,background:settings.cardSize===s.id?T.main:"#fff",color:settings.cardSize===s.id?"#fff":T.sub,fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{s.l}</button>
                    ))}
                  </div>
                </div>
              </Sec>

              <Sec title="Fiche plante — affichage" icon="🌿">
                <Toggle label="Nom latin" desc="Ex: Monstera deliciosa" value={settings.showLatinName} onChange={()=>toggleSetting("showLatinName")} icon="🔬"/>
                <Toggle label="Arrosage" value={settings.showWater} onChange={()=>toggleSetting("showWater")} icon="💧"/>
                <Toggle label="Lumière" value={settings.showLight} onChange={()=>toggleSetting("showLight")} icon="☀️"/>
                <Toggle label="Type de sol" value={settings.showSoil} onChange={()=>toggleSetting("showSoil")} icon="🪨"/>
                <Toggle label="Difficulté" value={settings.showDiff} onChange={()=>toggleSetting("showDiff")} icon="🌡️"/>
                <Toggle label="Date d'achat" value={settings.showPurchaseDate} onChange={()=>toggleSetting("showPurchaseDate")} icon="📅"/>
                <Toggle label="Origine / Jardinerie" value={settings.showOrigin} onChange={()=>toggleSetting("showOrigin")} icon="🏪"/>
                <Toggle label="Notes personnelles" value={settings.showNotes} onChange={()=>toggleSetting("showNotes")} icon="📝"/>
                <Toggle label="Galerie photos" value={settings.showPhotos} onChange={()=>toggleSetting("showPhotos")} icon="📷"/>
                <Toggle label="Indicateur toxicité" value={settings.showToxic} onChange={()=>toggleSetting("showToxic")} icon="⚠️"/>
              </Sec>

              <Sec title="Mon Book — affichage" icon="📖">
                <Toggle label="Filtre par zones" value={settings.showZoneFilter} onChange={()=>toggleSetting("showZoneFilter")} icon="🗂️"/>
                <Toggle label="Bannière d'urgence arrosage" value={settings.showUrgentBanner} onChange={()=>toggleSetting("showUrgentBanner")} icon="🚨"/>
              </Sec>

              <Sec title="Fonctionnalités actives" icon="🔧">
                <Toggle label="Boutique partenaires" desc="Onglet 🛒 Boutique" value={settings.showShop} onChange={()=>toggleSetting("showShop")} icon="🛒"/>
                <Toggle label="Gestion des zones" desc="Onglet 🗂️ Zones" value={settings.showZones} onChange={()=>toggleSetting("showZones")} icon="🗂️"/>
                <Toggle label="Historique photos" desc="Onglet 📅 Historique" value={settings.showHistorique} onChange={()=>toggleSetting("showHistorique")} icon="📅"/>
                <Toggle label="Liste d'envies" desc="Onglet 💫 Envies" value={settings.showWishlist} onChange={()=>toggleSetting("showWishlist")} icon="💫"/>
              </Sec>

              <Sec title="Sauvegarde & données" icon="💾">
                <div style={{padding:"12px 16px",borderBottom:`1px solid ${T.bg}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:"#22c55e"}}/>
                    <span style={{fontSize:12,color:T.text,fontWeight:600}}>Sauvegarde automatique active</span>
                  </div>
                  <div style={{fontSize:11,color:T.sub}}>{plants.length} plantes · {zones.length} zones · {wishlist.length} envies</div>
                </div>
                <div style={{padding:"12px 16px",borderBottom:`1px solid ${T.bg}`}}>
                  <button onClick={exportData} style={{width:"100%",padding:"10px",borderRadius:10,border:"none",background:T.gradient,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                    📤 Exporter mes données (.json)
                  </button>
                </div>
                <div style={{padding:"12px 16px",borderBottom:`1px solid ${T.bg}`}}>
                  <input type="file" accept=".json" ref={importRef} style={{display:"none"}} onChange={importData}/>
                  <button onClick={()=>importRef.current?.click()} style={{width:"100%",padding:"10px",borderRadius:10,border:`1px solid ${T.border}`,background:T.pale,color:T.text,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                    📥 Importer une sauvegarde
                  </button>
                </div>
                <div style={{padding:"12px 16px"}}>
                  <button onClick={()=>{if(window.confirm("⚠️ Tout supprimer ? Cette action est irréversible.")){setPlants(DEMO_PLANTS);setZones(DEMO_ZONES);setWishlist(DEMO_WISHLIST);setSettings(DEFAULT_SETTINGS);["plants","zones","wishlist","settings"].forEach(k=>localStorage.removeItem("botanica_"+k));}}} style={{width:"100%",padding:"10px",borderRadius:10,border:"1.5px solid #fca5a5",background:"#fff5f5",color:"#dc2626",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                    🗑️ Réinitialiser toutes les données
                  </button>
                </div>
              </Sec>

              <div style={{background:"#fff",borderRadius:14,padding:"16px",border:`1px solid ${T.border}`,textAlign:"center",marginBottom:20}}>
                <div style={{fontSize:28,marginBottom:6}}>{settings.userEmoji}</div>
                <div style={{fontWeight:700,color:T.text,marginBottom:2}}>{settings.userName}</div>
                <div style={{fontSize:11,color:T.muted,marginBottom:10}}>{plants.length} plantes · {zones.length} zones · {DB.length} espèces en base</div>
                <div style={{fontSize:10,color:T.muted,background:T.pale,borderRadius:8,padding:"8px",lineHeight:1.6}}>
                  🌿 <strong>Botanica v2.0</strong> · Version bêta<br/>
                  Application de jardinage intelligent
                </div>
              </div>
            </div>
          );
        })()}

      </div>{/* fin padding div */}

      {/* ════════════════════════════════════
          MODALS
      ════════════════════════════════════ */}
      {hasModal&&<div onClick={()=>{setShowAddPhoto(false);setPhotoView(null);setShowAddWish(false);setShowShare(false);}} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:40}}/>}

      {/* ── Ajouter photo ── */}
      {showAddPhoto&&(
        <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"#fff",borderRadius:"20px 20px 0 0",padding:"20px 18px 32px",zIndex:50}}>
          <div style={{fontWeight:700,color:T.mid,fontSize:15,marginBottom:14}}>📷 Ajouter une photo</div>
          <input type="file" accept="image/*" capture="environment" ref={photoRef} style={{display:"none"}} onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setNewPhoto(p=>({...p,url:ev.target.result}));r.readAsDataURL(f);}}/>
          <button onClick={()=>photoRef.current?.click()} style={{width:"100%",padding:"30px 10px",borderRadius:12,border:`2px dashed ${T.main}`,background:newPhoto.url?"#000":T.pale,cursor:"pointer",marginBottom:10,overflow:"hidden"}}>
            {newPhoto.url?<img src={newPhoto.url} alt="" style={{width:"100%",maxHeight:130,objectFit:"cover",borderRadius:8}}/>:<div style={{color:T.main,fontSize:13,fontWeight:700}}>📷 Prendre ou choisir une photo</div>}
          </button>
          <label style={LS}>Description</label>
          <input style={IS} placeholder="Ex: Première floraison !" value={newPhoto.label} onChange={e=>setNewPhoto(p=>({...p,label:e.target.value}))}/>
          <label style={LS}>Date</label>
          <input type="date" style={IS} value={newPhoto.date} onChange={e=>setNewPhoto(p=>({...p,date:e.target.value}))}/>
          <div style={{display:"flex",gap:10,marginTop:4}}>
            <button onClick={()=>{setShowAddPhoto(false);setNewPhoto({label:"",date:new Date().toISOString().split("T")[0],url:null});}} style={{flex:1,padding:"11px",borderRadius:10,border:`1px solid ${T.border}`,background:"#fff",color:T.sub,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Annuler</button>
            <button onClick={savePhoto} style={{flex:2,padding:"11px",borderRadius:10,border:"none",background:T.gradient,color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>✅ Enregistrer</button>
          </div>
        </div>
      )}

      {/* ── Lightbox photo ── */}
      {photoView&&(
        <div onClick={()=>setPhotoView(null)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.93)",zIndex:60,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:20,cursor:"pointer"}}>
          <div style={{fontSize:46,marginBottom:10}}>{photoView.plant.emoji}</div>
          {photoView.photo.url&&<img src={photoView.photo.url} alt="" style={{maxWidth:"100%",maxHeight:320,borderRadius:14,objectFit:"contain",marginBottom:14}}/>}
          <div style={{color:"#fff",fontWeight:700,fontSize:14,textAlign:"center"}}>{photoView.photo.label}</div>
          <div style={{color:"rgba(255,255,255,0.5)",fontSize:11,marginTop:4}}>{fmtDate(photoView.photo.date)}</div>
          <div style={{color:"rgba(255,255,255,0.3)",fontSize:10,marginTop:18}}>Cliquez pour fermer</div>
        </div>
      )}

      {/* ── Ajouter envie ── */}
      {showAddWish&&(
        <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"#fff",borderRadius:"20px 20px 0 0",padding:"20px 18px 32px",zIndex:50}}>
          <div style={{fontWeight:700,color:"#c06080",fontSize:15,marginBottom:14}}>💫 Nouvelle envie</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12}}>
            {["🌺","🌸","🌻","🌹","🌼","🌷","🌿","🌵","🌳","🍁","🌴","🎋","🫒","💙","🟡"].map(e=>(
              <button key={e} onClick={()=>setNewWish(p=>({...p,emoji:e}))} style={{fontSize:20,padding:5,borderRadius:8,border:`2px solid ${newWish.emoji===e?"#c06080":T.border}`,background:newWish.emoji===e?"#fff0f4":"#fff",cursor:"pointer"}}>{e}</button>
            ))}
          </div>
          <label style={LS}>Nom de la plante *</label>
          <input style={IS} placeholder="Ex: Strelitzia, Bougainvillée..." value={newWish.name} onChange={e=>setNewWish(p=>({...p,name:e.target.value}))}/>
          <label style={LS}>Note (où l'avez-vous vue ?)</label>
          <input style={IS} placeholder="Chez ma voisine, parc Borély..." value={newWish.note} onChange={e=>setNewWish(p=>({...p,note:e.target.value}))}/>
          <div style={{display:"flex",gap:10,marginTop:4}}>
            <button onClick={()=>setShowAddWish(false)} style={{flex:1,padding:"11px",borderRadius:10,border:`1px solid ${T.border}`,background:"#fff",color:T.sub,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Annuler</button>
            <button onClick={addWish} style={{flex:2,padding:"11px",borderRadius:10,border:"none",background:"linear-gradient(135deg,#c06080,#e090b0)",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>💫 Ajouter</button>
          </div>
        </div>
      )}

      {/* ── Partage & PDF ── */}
      {showShare&&(
        <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"#fff",borderRadius:"20px 20px 0 0",padding:"20px 18px 36px",zIndex:50,maxHeight:"85vh",overflowY:"auto"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
            <div style={{fontWeight:700,color:T.mid,fontSize:15}}>📤 Partager & Journal PDF</div>
            <button onClick={()=>setShowShare(false)} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:T.muted}}>✕</button>
          </div>

          {/* Résumé */}
          <div style={{background:T.pale,borderRadius:10,padding:"11px 14px",marginBottom:14,border:`1px solid ${T.accent}`}}>
            <div style={{fontSize:12,color:T.text,fontWeight:600}}>🌿 {plants.length} plante{plants.length>1?"s":""} · {urgent.length} urgente{urgent.length>1?"s":""}</div>
          </div>

          {/* Options PDF */}
          <div style={{marginBottom:14}}>
            <label style={LS}>Nom du jardin</label>
            <input style={IS} placeholder="Mon Jardin de Marie..." value={shareOpts.ownerName} onChange={e=>setShareOpts(p=>({...p,ownerName:e.target.value}))}/>
            <label style={LS}>Période de vacances</label>
            <input style={IS} placeholder="Ex: 15 juillet — 5 août 2025" value={shareOpts.vacDates} onChange={e=>setShareOpts(p=>({...p,vacDates:e.target.value}))}/>
            <div style={{display:"flex",gap:8}}>
              <div style={{flex:1}}>
                <label style={LS}>Contact d'urgence</label>
                <input style={{...IS,marginBottom:0}} placeholder="Nom..." value={shareOpts.contactName} onChange={e=>setShareOpts(p=>({...p,contactName:e.target.value}))}/>
              </div>
              <div style={{flex:1}}>
                <label style={LS}>Téléphone</label>
                <input style={{...IS,marginBottom:0}} placeholder="06..." value={shareOpts.contactPhone} onChange={e=>setShareOpts(p=>({...p,contactPhone:e.target.value}))}/>
              </div>
            </div>
          </div>

          {/* Boutons */}
          <button onClick={()=>generatePDF(plants,zones,shareOpts)} style={{width:"100%",padding:"13px",borderRadius:12,border:"none",background:T.gradient,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginBottom:8}}>
            📄 Générer le Journal PDF (impression)
          </button>
          <div style={{display:"flex",gap:8}}>
            <button onClick={shareWA} style={{flex:1,padding:"11px",borderRadius:11,border:"none",background:"#25d366",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>💬 WhatsApp</button>
            <button onClick={()=>{const lines=["🌿 Mon Jardin Botanica",""];plants.forEach(p=>{lines.push(`${p.emoji} ${p.name}`);if(p.nextWater<=1)lines.push(`   🚨 À arroser ${p.nextWater===0?"aujourd'hui":"demain"} !`);lines.push(`   💧 ${p.water}`);if(p.notes)lines.push(`   📝 ${p.notes}`);lines.push("");});window.open(`mailto:?subject=Mon Jardin Botanica&body=${encodeURIComponent(lines.join("\n"))}`);}} style={{flex:1,padding:"11px",borderRadius:11,border:"none",background:"#4a90d9",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>📧 Email</button>
            <button onClick={()=>navigator.clipboard.writeText(plants.map(p=>`${p.emoji} ${p.name}\n💧 ${p.water}${p.nextWater<=1?"\n🚨 À arroser !":`\nDans ${p.nextWater} jours`}`).join("\n\n")).then(()=>alert("✅ Copié dans le presse-papier !"))} style={{flex:1,padding:"11px",borderRadius:11,border:`1px solid ${T.border}`,background:"#fff",color:T.sub,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>📋 Copier</button>
          </div>
        </div>
      )}

      {/* ════ FOOTER ════ */}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:settings.theme==="sombre"?"rgba(15,23,42,0.97)":"rgba(245,242,235,0.96)",borderTop:`1px solid ${T.border}`,padding:"8px 0",textAlign:"center",fontSize:9,color:T.muted,backdropFilter:"blur(10px)",zIndex:10}}>
        {settings.userEmoji} Botanica v2.0 · {settings.userName} · 💾 Sauvegarde automatique
      </div>
    </div>
  );
}
