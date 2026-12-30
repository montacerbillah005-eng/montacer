/* Moon Q — Pneumo : fiches CAT (ECOS) */
(function () {
  window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [] };
  window.MOON_Q_DATA.cat = (window.MOON_Q_DATA.cat || []).concat([
  {
    "id": "pneumo-cat-abces",
    "module": "Pneumo",
    "title": "CAT Abcès pulmonaire",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• État civil : 40-50 ans ou nourrisson ; sexe masculin (4H/1F)",
          "• Habitudes : tabac (facteur majeur), alcool (troubles de la déglutition), mauvais état dentaire",
          "• Antécédents : AVC, épilepsie, anesthésie, diabète, VIH, TBC, kyste hydatique, toxicomanie IV",
          "• Phase 1 (foyer fermé) : fièvre, toux sèche",
          "• Phase 2 (vomique) : expectoration fétide, chute de la fièvre",
          "• Phase 3 (foyer ouvert) : AEG"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Signes généraux : fièvre (baisse à la vomique), AEG, faciès infecté, tachycardie",
          "• Signes fonctionnels : toux, expectoration fétide, douleur thoracique, dyspnée",
          "• Inspection : asymétrie, cyanose ; palpation : VV augmentées, adénopathies",
          "• Percussion : matité ; auscultation : crépitants, souffle tubaire, râles",
          "• Extra-thoracique : bucco-dentaire, ORL, neurologique"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Radio : opacité floue puis image hydro-aérique (niveau horizontal)",
          "• TDM : précise le siège",
          "• Biologie : NFS (hyperleucocytose), CRP, VS, hémocultures, ECBC",
          "• Fibroscopie bronchique : rechercher une cause (cancer, corps étranger)"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Mesures générales : réhydratation, nutrition hypercalorique, kinésithérapie respiratoire, traitement du terrain",
          "• Antibiothérapie : bithérapie parentérale prolongée (8 semaines) : C3G + Aminoside + Métronidazole",
          "• Étiologique : soins dentaires et ORL, extraction de corps étranger, endoscopie si cancer",
          "• Chirurgie : lobectomie si échec"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Favorable si prise en charge précoce",
          "• Complications : empyème, septicémie ; séquelle : cavité résiduelle",
          "• Prévention : traiter pneumopathies et infections dentaires, équilibrer le diabète, sevrage tabac/alcool, vaccination antipneumococcique"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• Vomique = évacuation de pus fétide ; niveau hydro-aérique = signe clé",
          "• Anaérobies : germes les plus fréquents ; fibroscopie +++ si fumeur ; kinésithérapie +++",
          "• Pièges : monothérapie de 7 jours, fièvre toujours élevée, virus comme cause, image en « grelot »"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-pneumonie",
    "module": "Pneumo",
    "title": "CAT Infections respiratoires basses (Pneumonies)",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Âge : jeune (Mycoplasme), âgé (Pneumocoque)",
          "• ATCD : BPCO, diabète, splénectomie, immunodépression, cancer",
          "• Habitudes : tabac, alcool, voyage, thermes (Légionelle), contexte épidémique",
          "• Installation brutale ou progressive ; fièvre, frissons, asthénie",
          "• Toux sèche ou productive (rouillée, fétide), dyspnée, douleur thoracique",
          "• Signes extra-respiratoires : ORL, digestifs, confusion"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Fièvre, frissons, AEG ; polypnée, tirage, cyanose",
          "• Vibrations vocales augmentées, matité",
          "• PFLA : crépitants + souffle tubaire",
          "• Atypique : auscultation souvent pauvre",
          "• Bronchite : râles bronchiques, pas de crépitants",
          "• Légionelle : bradycardie"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• En ambulatoire : aucun bilan",
          "• Rx thorax : PFLA (opacité lobaire + bronchogramme aérien), atypique (infiltrats hilifuges)",
          "• Écho thoracique : alternative ; TDM si doute ou complication",
          "• Si hospitalisé : bilan rénal, hépatique, coagulation, gaz du sang si hypoxie, sérologie VIH",
          "• Si hospitalisé : hémocultures, antigènes urinaires (Légionelle, Pneumocoque), ECBC (PNN > 25/champ), PCR multiplex"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• CRB-65 : Confusion, FR ≥ 30/min, PAS < 90 ou PAD ≤ 60 mmHg, Âge ≥ 65 ans",
          "• 0 critère : ambulatoire ; ≥ 1 : hospitalisation",
          "• Réanimation : choc, détresse respiratoire ou ≥ 3 critères mineurs",
          "• Terrain : adulte sain (Pneumocoque, Mycoplasme, virus), éthylique (Pneumocoque, Klebsiella, anaérobies), BPCO (Pneumocoque, Haemophilus)",
          "• ATB urgente, ambulatoire : Amoxicilline 3 g/j (Macrolide si atypique)",
          "• Hospitalier : selon le terrain (Légionelle : Macrolide)",
          "• Durée : 7 jours max (3 à 5 jours si stabilité)"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Réévaluation à 48-72 h : disparition de la fièvre = critère clé ; si échec, modifier l'ATB",
          "• Stabilité : T ≤ 37,8 °C, PAS ≥ 90, FC ≤ 100, FR ≤ 24, SpO2 ≥ 90 %",
          "• Complications : pleurésie, abcès, choc septique, IRA",
          "• Prévention : vaccins, arrêt du tabac"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• PFLA (brutal, crachats rouillés) vs atypique (progressif, extra-respiratoire)",
          "• Légionelle = eau + confusion + diarrhée",
          "• ATB urgente, sans attendre la bactériologie ; Rx d'abord"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-pit",
    "module": "Pneumo",
    "title": "CAT Primo-infection tuberculeuse (PIT)",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Rechercher un contage, évaluer le terrain, identifier les signes de forme patente",
          "• Âge (+++ enfant < 5 ans), tabac, précarité",
          "• ATCD : immunodépression, statut vaccinal BCG",
          "• Contage : contact étroit avec un sujet tuberculeux"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Différencier forme latente (asymptomatique) et patente",
          "• Syndrome d'imprégnation : asthénie, amaigrissement, fièvre",
          "• Toux, dyspnée ; diarrhée, splénomégalie ; kérato-conjonctivite ; érythème noueux",
          "• Chercher ADP et lésions cutanées ; auscultation, examen ophtalmologique, rate"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• IDR : lecture à 72 h (jusqu'à 120 h) ; induration ≥ 10 mm = infection ; souvent négative dans la miliaire",
          "• Radio : latente (subnormale), patente (ADP + nodule / atélectasie), miliaire (micronodules répartis également)",
          "• Bactériologie : BAAR (Ziehl-Neelsen), culture Löwenstein-Jensen (28-72 j) ; BK souvent négatif dans la miliaire",
          "• Retentissement : localisations extra-pulmonaires (foie, os, méninges)"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• But : stériliser les foyers et éviter les complications",
          "• Latente avec facteurs de risque (< 5 ans, immunodéprimé) : Isoniazide 6 mois",
          "• Patente / miliaire : 2RHZE / 4RH = 6 mois ; miliaire : urgence",
          "• Corticoïdes en PIT : si trouble de ventilation (1 mg/kg/j, 4-6 semaines)",
          "• Corticoïdes en miliaire : seulement si IR aiguë, méningite ou état général très altéré",
          "• Kinésithérapie si trouble de ventilation"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Vaccin BCG à la naissance",
          "• Dépister et traiter les sujets contacts"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• PIT = 1er contact avec le BK ; miliaire = dissémination hématogène",
          "• IDR : mesurer l'induration, pas la rougeur",
          "• Corticothérapie : cas graves seulement"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-tp-suspicion",
    "module": "Pneumo",
    "title": "CAT Suspicion de tuberculose pulmonaire",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Âges extrêmes, milieu défavorisé, vie en communauté",
          "• Tabac, alcool, toxicomanie, malnutrition",
          "• ATCD : BCG, tuberculose, immunodépression (anti-TNF, corticoïdes, VIH), diabète ; cas dans l'entourage",
          "• Asthénie, amaigrissement, fièvre, sueurs",
          "• Toux (souvent productive), hémoptysies, dyspnée, douleur thoracique ; évolution sur des semaines à des mois"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Poids et température",
          "• Examen pulmonaire souvent normal ; chercher des complications",
          "• Adénopathies, signes méningés, atteinte osseuse (mal de Pott)"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Rx thorax : nodules (3-10 mm), infiltrats, cavernes ; sommets et apex",
          "• Prélèvements : expectoration 3 jours, aspiration gastrique",
          "• BAAR (Ziehl-Neelsen) ; culture 2-3 semaines (10-15 j en milieu liquide) ; PCR Xpert MTB/RIF",
          "• Pré-thérapeutique : sérologie VIH, FNS, CRP, glycémie, TGO, TGP, PAL, ionogramme, créatinine"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Isolement respiratoire (environ 15 jours), déclaration obligatoire, enquête contacts, alimentation hypercalorique",
          "• 2 mois HRZE puis 4 mois HR = 6 mois",
          "• Prise unique orale à jeun",
          "• Adjuvants : corticoïdes (0,5 mg/kg/j) selon indication, pyridoxine",
          "• Hospitaliser si forme grave, complication (hémoptysie, pneumothorax), comorbidité (VIH, diabète), cas chronique ou MDR"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Observance et tolérance",
          "• Contrôle d'efficacité aux 2e, 5e et 6e mois"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• Certitude = bactériologie (direct, culture, PCR)",
          "• IDR et radio orientent mais ne confirment pas"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-tp",
    "module": "Pneumo",
    "title": "CAT Tuberculose pulmonaire (cas clinique)",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Cas : homme de 42 ans, chauffeur, originaire d'un pays de forte endémie",
          "• AEG : asthénie, anorexie, amaigrissement ; fièvre vespéro-nocturne",
          "• Toux productive ≥ 4 semaines, crachats parfois hémoptoïques ; évolution progressive"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Fièvre 38,5 °C, asthénie, perte de 6 kg en 2 mois, sueurs nocturnes",
          "• Pas de dyspnée ni de douleur thoracique : suspicion de TP"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Rx : infiltrats, cavernes",
          "• BAAR sur 3 crachats (Ziehl), culture (Löwenstein), tubage gastrique ou fibroscopie",
          "• GeneXpert MTB/RIF : diagnostic rapide + résistance à la rifampicine",
          "• IDR : plutôt pour l'infection latente",
          "• Confirmation : BAAR dans les expectorations"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Buts : guérir, éviter la transmission, prévenir rechutes et résistances",
          "• Attaque 2 mois HRZE, entretien 4 mois HR",
          "• Posologie HRZE/HR : 25-39 kg 2 cp ; 40-54 kg 3 cp ; 55-70 kg 4 cp ; ≥ 71 kg 5 cp",
          "• Prise unique, à jeun, sous supervision",
          "• Extra-pulmonaire : 6 mois ; ostéo-articulaire : 9 mois ; vertébrale et neuro-méningée : 12 mois"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Clinique, bilan hépatique, BK (2e, 5e, 6e mois), radio (2 et 6 mois), effets secondaires",
          "• Déclaration obligatoire, dépistage des contacts, éducation, observance",
          "• Alimentation hypercalorique et hyperprotéique"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• Toux chronique (> 3 semaines) + AEG + contexte = penser TB",
          "• Isolement - déclaration - dépistage ; adhérence = guérison"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-tep",
    "module": "Pneumo",
    "title": "CAT Suspicion de tuberculose extrapulmonaire (TEP)",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Âges extrêmes, milieu défavorisé, malnutrition, alcoolisme, toxicomanie",
          "• BCG, TB déjà traitée, immunodépression (VIH, corticoïdes, diabète), cas dans l'entourage",
          "• Fièvre, AEG, sueurs, amaigrissement",
          "• Ganglionnaire : masse cervicale ; pleurale : douleur, toux, dyspnée ; méningée : céphalées, fièvre, signes neuro",
          "• Rénale : colique, hématurie ; osseuse : douleur, limitation ; digestive : troubles du transit, masse de la FID"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Poids et température",
          "• ADP cervicales fermes, indolores, pouvant fistuliser ; épanchement pleural ; signes méningés",
          "• Ascite, masse FID ; raideur, cyphose (mal de Pott) ; lupus, scrofuloderme ; masse pelvienne"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Présomption : IDR ou Quantiféron, syndrome inflammatoire, lymphocytose, granulome sans nécrose, imagerie (Rx, TDM, écho, UIV)",
          "• Certitude : examen direct, culture, PCR ; follicule caséeux / caséum",
          "• Pré-thérapeutique : sérologie VIH, bilan hépatique et rénal, Rx thorax"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Déclaration obligatoire, dépistage des contacts ; pas d'isolement sauf atteinte pulmonaire",
          "• TEP commune : 2 HRZE / 4 HR (6 mois)",
          "• Osseuse : 2 HRZE / 7 HR (9 mois)",
          "• Vertébrale et neuro-méningée : 2 HRZE / 10 HR (12 mois)",
          "• Corticoïdes (séreuses, méningo-miliaire), ponction-évacuation, kinésithérapie, chirurgie (abcès froid, ADP persistante)"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Observance, efficacité, tolérance"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• TEP = paucibacillaire, non contagieuse",
          "• Certitude = BK ou histologie ; IDR ≠ certitude ; sérologie VIH +++"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-kyste",
    "module": "Pneumo",
    "title": "CAT Kyste hydatique du poumon",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Tous âges ; paysan, éleveur ; zone d'élevage, milieu rural défavorisé",
          "• Légumes crus ou fruits souillés, eau non potable, contact avec les chiens ; tabac",
          "• ATCD : kyste hydatique, tuberculose, hémoptysie, chirurgie abdominale ; hydatidose familiale"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Souvent asymptomatique ; clinique dominée par les complications",
          "• Toux, hémoptysie, dyspnée, douleur thoracique",
          "• Vomique : liquide clair + « peaux de raisin »",
          "• Fièvre si rupture, AEG, rash, choc anaphylactique (rare)",
          "• Asymétrie, cyanose ; VV diminuées ; matité, tympanisme ; MV diminué, râles ; hépatomégalie"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Rx (1er choix) : kyste sain = opacité ronde en « boulet de canon »",
          "• Fissuré : croissant gazeux, nénuphar, grelot, double arc, calcifications ; surinfecté : niveau hydro-aérique",
          "• TDM (densité liquidienne), écho abdominale (foie +++), échocœur",
          "• Endoscopie : membrane hydatique ; contre-indiquée si kyste sain",
          "• Hyperéosinophilie (inconstante), NFS, TP, bilan hépatique",
          "• Sérologie : associer 2 techniques ; protoscolex dans la vomique"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Chirurgie (essentielle) conservatrice : énucléation, ponction, périkystectomie, fermeture des fistules",
          "• Non conservatrice : résection pulmonaire",
          "• Albendazole (inopérables, multiples) : 400 mg × 2/j, 6 mois ; surveillance à 1 mois"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Éducation sanitaire, lavage des mains et des légumes",
          "• Surveillance et nettoyage des abattoirs, pas de chiens errants, vermifugation (praziquantel)",
          "• Cuisson ≥ 5 min à 70 °C"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• Hôte définitif : chien ; intermédiaire : mouton, bovin ; accidentel : homme",
          "• Poumon : 2e localisation après le foie (20-40 %)",
          "• Opacité ronde + zone d'élevage = penser au kyste hydatique"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-pleuresie",
    "module": "Pneumo",
    "title": "CAT Pleurésie",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Tabac ; ATCD cardiaques, rénaux, hépatiques, PR, lupus, cancers (sein, côlon, poumon), tuberculose, médicaments",
          "• Douleur thoracique pleurale, toux sèche douloureuse, dyspnée proportionnelle"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Fièvre (toujours rechercher), AEG, adénopathies",
          "• Immobilité d'un hémithorax, VV abolies, matité, MV diminué ou aboli",
          "• ± frottement pleural (disparaît en apnée)"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Radio (1re intention) puis échographie ; scanner non en 1re intention (exsudats, poches cloisonnées)",
          "• Ponction pleurale = examen clé : aspect, odeur, bactériologie, biochimie, cytologie",
          "• Protides < 25 g/L : transsudat ; > 35 g/L : exsudat",
          "• 25-35 g/L : exsudat si LDH > 200 UI/L, ou protides plèvre/sérum > 0,5, ou LDH plèvre/sérum > 0,6",
          "• Biopsie pleurale percutanée ou par thoracoscopie"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Transsudat : traiter la cause (insuffisance cardiaque, cirrhose)",
          "• Exsudat tumoral : oncologie",
          "• Neutrophiles : infection (ATB), pancréatite, embolie",
          "• Lymphocytes : TBC, cancer, collagénoses",
          "• Éosinophiles : hémothorax, pneumothorax",
          "• Poches cloisonnées : scanner de repérage avant drainage"
        ]
      },
      {
        "label": "5. Points clés",
        "points": [
          "• « Radio oriente, ponction confirme »",
          "• Liquide clair 60 %, hémorragique 20 %, purulent 10 %, chyleux < 1 %",
          "• Pièges : se fier à la radio seule, oublier la fièvre, négliger les LDH"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-ddb",
    "module": "Pneumo",
    "title": "CAT Dilatation des bronches (DDB)",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Âge, sexe, tabac (paquets-années), toxiques inhalés, dysphagie, niveau socio-économique",
          "• ATCD : infections respiratoires, TB, asthme, radiothérapie, maladies auto-immunes, mucoviscidose familiale",
          "• Toux chronique, bronchorrhée purulente, hémoptysie (à quantifier), infections répétées, dyspnée"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Fièvre, AEG, FR, SpO2",
          "• Thorax en tonneau, hippocratisme digital, matité ou tympanisme",
          "• Râles bronchiques, sibilants, crépitants"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• TDM HR (référence) : bague à chaton (rapport bronche/artère > 1) ; Rx : images en rails",
          "• ECBC : H. influenzae, S. pneumoniae, Pseudomonas (mauvais pronostic), BK, mycobactéries atypiques",
          "• NFS, IgE (ABPA), électrophorèse, VIH, α1-antitrypsine, AAN, ANCA, test de la sueur",
          "• Endoscopie si obstacle ou hémoptysie ; spirométrie, gaz du sang, test de marche"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Buts : contrôler les symptômes, prévenir les exacerbations, qualité de vie",
          "• Kinésithérapie de drainage (central), hydratation, réhabilitation",
          "• ATB 10-14 j ; Azithromycine 250 mg × 3/semaine si ≥ 2 exacerbations/an",
          "• ATB inhalés (colimycine, tobramycine) si Pseudomonas",
          "• Pas de corticoïdes inhalés systématiques ; bronchodilatateurs si BPCO ou asthme",
          "• Chirurgie : formes localisées (hémoptysie massive)",
          "• Vaccins antigrippal et antipneumococcique"
        ]
      },
      {
        "label": "5. Points clés",
        "points": [
          "• TDM HR + kinésithérapie = clé",
          "• Localisée : chirurgie possible ; diffuse : non",
          "• Ne pas se fier à une Rx normale"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-pneumothorax",
    "module": "Pneumo",
    "title": "CAT Pneumothorax",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• 15-40 ans, sexe masculin, tabac (90 % des cas)",
          "• ATCD : BPCO, asthme, TB, mucoviscidose ; iatrogène (ponction, cathéter) ; cataménial",
          "• Douleur latérale en coup de poignard, majorée par la toux ; toux sèche, dyspnée"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Emphysème sous-cutané, immobilité ; VV diminuées ; tympanisme ; MV abolis",
          "• Compressif : dyspnée, cyanose, hypotension",
          "• Hémopneumothorax : pâleur, choc, matité + tympanisme"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Rx : hyperclarté sans trame vasculaire ; > 2 cm = important",
          "• Gravité : médiastin refoulé, emphysème, compressif, controlatéral, bride, hémopneumothorax, lésions sous-jacentes",
          "• TDM : bulle, maladie sous-jacente, avant chirurgie"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Buts : réexpansion, éviter complications et récidives, traiter la cause",
          "• Repos (< 2 cm, asymptomatique) : O2, antalgiques, arrêt du tabac, contrôle à 7 j",
          "• Exsufflation à l'aiguille (2e-3e EIC) : PNO complet mal toléré",
          "• Drainage : échec, complet, compressif, hémopneumothorax, récidive",
          "• Thoracoscopie / pleurodèse : CI à l'AG, sujet âgé, poumon détruit",
          "• Chirurgie (VATS ou thoracotomie) : bilatéral, secondaire, métier à risque",
          "• Compressif : décompression immédiate"
        ]
      },
      {
        "label": "5. Évolution, surveillance et prévention",
        "points": [
          "• Arrêt du tabac, pas d'avion pendant 4-6 semaines, plongée interdite"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• Tolérance avant tout ; < 2 cm repos, > 2 cm drainage",
          "• Différencier pneumothorax et bulle d'emphysème"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-bpco",
    "module": "Pneumo",
    "title": "CAT BPCO",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Âge > 40 ans, profession ; tabac +++, pollution, risques professionnels",
          "• ATCD : bronchite chronique, asthme, cardio-vasculaire, infections ; déficit familial en α1-antitrypsine",
          "• Toux chronique + expectoration, dyspnée d'effort puis de repos",
          "• Exacerbations : dyspnée et toux majorées, expectoration purulente, fièvre"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• Amaigrissement, sueurs, cyanose",
          "• Thorax en tonneau, lèvres pincées, MV diminué, râles",
          "• Cœur pulmonaire chronique : turgescence jugulaire, OMI, éclat du B2"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• Spirométrie +++ : VEMS/CVF < 70 % ; distension : CPT > 120 %, VR/CPT > 30 %",
          "• Radio si doute ou complication ; TDM : emphysème",
          "• NFS (polyglobulie), α1-AT (sujet jeune non fumeur), gaz du sang, oxymétrie",
          "• Comorbidités : cardio-vasculaires, dénutrition, ostéoporose, diabète"
        ]
      },
      {
        "label": "4. Classification GOLD 2017",
        "points": [
          "• GOLD 1 : VEMS ≥ 80 % ; GOLD 2 : 50-80 % ; GOLD 3 : 30-50 % ; GOLD 4 : < 30 %",
          "• A : 0-1 exacerbation, mMRC 0-1 ; B : 0-1 exacerbation, mMRC ≥ 2",
          "• C : ≥ 2 exacerbations, mMRC 0-1 ; D : ≥ 2 exacerbations, mMRC ≥ 2"
        ]
      },
      {
        "label": "5. Prise en charge",
        "points": [
          "• Buts : améliorer la fonction, prévenir les complications, qualité de vie",
          "• Arrêt du tabac",
          "• Bronchodilatateurs inhalés (β2 + anticholinergiques) ; corticoïdes inhalés si exacerbations répétées",
          "• Réhabilitation respiratoire, vaccinations",
          "• Exacerbation : adapter le traitement",
          "• Urgence : obnubilation, cyanose, FC > 120"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• Toux + dyspnée + tabac = penser BPCO ; diagnostic par spirométrie"
        ]
      }
    ]
  },
  {
    "id": "pneumo-cat-asthme",
    "module": "Pneumo",
    "title": "CAT Crise d'asthme (exacerbation)",
    "steps": [
      {
        "label": "1. Interrogatoire",
        "points": [
          "• Aggravation aiguë ou subaiguë ; asthme connu ou crise inaugurale",
          "• Facteurs : infection, arrêt du traitement de fond, allergènes, air froid, irritants, effort, stress, aspirine (Widal)"
        ]
      },
      {
        "label": "2. Examen clinique",
        "points": [
          "• FR augmentée (> 30/min si sévère) ; FC 100-120 (modérée), > 120 (sévère)",
          "• SaO2 90-95 % (modérée), < 90 % (sévère) ; agitation ou somnolence",
          "• Position assise penchée en avant, parole par mots, muscles accessoires",
          "• Sibilants (ou silence), oppression, détresse respiratoire"
        ]
      },
      {
        "label": "3. Examens complémentaires",
        "points": [
          "• DEP (élément clé) : > 50 % légère à modérée ; ≤ 50 % sévère",
          "• SpO2 à l'air ambiant ; rechercher une infection bactérienne"
        ]
      },
      {
        "label": "4. Prise en charge",
        "points": [
          "• Objectifs : lever l'obstruction, prévenir la rechute",
          "• Moyens : salbutamol ou terbutaline, ipratropium, corticoïdes PO ou IV, O2, ATB si infection",
          "• Légère : β2-mimétiques 2 à 8 bouffées avec chambre",
          "• Modérée : fortes doses (≥ 3 prises en 1 h) + corticoïdes PO ; réévaluer à H1",
          "• Sévère : débuter à domicile, O2, nébulisations 5 mg/20 min (≥ 3) ou en continu, corticoïdes, transport médicalisé et hospitalisation"
        ]
      },
      {
        "label": "5. Sortie et suivi",
        "points": [
          "• Traitement de secours à la demande ; débuter ou augmenter le traitement de fond",
          "• Vérifier la technique d'inhalation et l'observance",
          "• Corticoïdes PO 5 à 7 jours ; suivi dans la semaine"
        ]
      },
      {
        "label": "6. Points clés",
        "points": [
          "• Toute exacerbation est une urgence",
          "• Crises répétées = prise en charge de fond insuffisante"
        ]
      }
    ]
  }
]);
})();
