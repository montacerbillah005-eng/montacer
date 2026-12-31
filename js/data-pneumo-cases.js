/* Moon Q — Cas cliniques Pneumologie : deux cas par CAT */
(function () {
  window.MOON_Q_DATA = window.MOON_Q_DATA || {};
  window.MOON_Q_DATA.cases = (window.MOON_Q_DATA.cases || []).concat([
  {
    "id": "pneumo-case-01",
    "module": "Pneumo",
    "catId": "pneumo-cat-abces",
    "catTitle": "Abcès pulmonaire",
    "title": "Expectoration fétide après pneumopathie",
    "level": "ECOS",
    "scenario": "Homme de 49 ans, alcoolo-tabagique, présente fièvre prolongée, toux productive avec expectoration fétide et altération de l’état général. La radiographie montre une cavité avec niveau hydro-aérique au lobe inférieur droit.",
    "questions": [
      "Quel diagnostic évoquez-vous ? Quels facteurs favorisants rechercher ? Quels examens microbiologiques et radiologiques demander ? Quels principes de prise en charge retenir ?"
    ],
    "correction": [
      "Abcès pulmonaire probablement infectieux, souvent polymicrobien avec anaérobies. Rechercher troubles de déglutition, fausses routes, mauvaise dentition, alcool, immunodépression et obstruction bronchique. TDM thoracique, hémocultures si fièvre/sepsis et prélèvements respiratoires adaptés ; rechercher une cause obstructive, notamment tumorale, selon le contexte. Antibiothérapie prolongée adaptée aux germes et à l'écologie locale, soins de support et contrôle du foyer ; drainage ou chirurgie si complication/échec après avis spécialisé."
    ]
  },
  {
    "id": "pneumo-case-02",
    "module": "Pneumo",
    "catId": "pneumo-cat-abces",
    "catTitle": "Abcès pulmonaire",
    "title": "Absence d’amélioration sous traitement",
    "level": "ECOS",
    "scenario": "Une patiente de 63 ans traitée pour abcès pulmonaire reste fébrile après plusieurs jours. La TDM montre une cavité volumineuse et un épanchement pleural associé.",
    "questions": [
      "Quels éléments expliquent un échec thérapeutique ? Quelles complications rechercher ? Quels examens compléter ? Quand discuter un geste invasif ?"
    ],
    "correction": [
      "Vérifier observance, couverture antibiotique, résistance, obstruction bronchique, diagnostic différentiel (cancer, tuberculose, kyste hydatique) et complication pleurale. Rechercher empyème, sepsis et hémoptysie. TDM de contrôle et prélèvements microbiologiques ciblés, éventuellement bronchoscopie. Drainage pleural si empyème et discussion drainage de l'abcès/chirurgie en réunion spécialisée si échec ou complication."
    ]
  },
  {
    "id": "pneumo-case-03",
    "module": "Pneumo",
    "catId": "pneumo-cat-pneumonie",
    "catTitle": "Pneumonie communautaire",
    "title": "Pneumonie fébrile avec foyer auscultatoire",
    "level": "ECOS",
    "scenario": "Homme de 42 ans, fièvre à 39 °C, toux productive, douleur basithoracique et crépitants localisés. La radiographie montre une opacité alvéolaire lobaire.",
    "questions": [
      "Quels arguments soutiennent une pneumonie ? Quels signes de gravité évaluer ? Quels examens sont nécessaires en ambulatoire ou à l’hôpital ? Comment choisir le traitement initial ?"
    ],
    "correction": [
      "Pneumonie communautaire probable. Évaluer fréquence respiratoire, SpO₂, pression artérielle, conscience, âge, comorbidités et score de gravité. Radiographie confirme le foyer ; microbiologie surtout si forme grave/hospitalisée. Antibiothérapie probabiliste selon recommandations locales, terrain et allergies, réévaluation clinique précoce."
    ]
  },
  {
    "id": "pneumo-case-04",
    "module": "Pneumo",
    "catId": "pneumo-cat-pneumonie",
    "catTitle": "Pneumonie communautaire",
    "title": "Pneumonie avec sepsis et hypoxémie",
    "level": "ECOS",
    "scenario": "Femme de 76 ans, confusion, FR 34/min, SpO₂ 86 % à l’air ambiant, PA 88/54 mmHg et opacité pulmonaire droite.",
    "questions": [
      "Quels critères indiquent une forme grave ? Quelle prise en charge immédiate organiser ? Quels prélèvements ne doivent pas retarder le traitement ? Quelle surveillance prévoir ?"
    ],
    "correction": [
      "Pneumonie grave avec insuffisance respiratoire et choc possible. Alerte réanimation, oxygénation/assistance ventilatoire selon réponse, monitorage, accès veineux et évaluation hémodynamique. Hémocultures et prélèvements respiratoires si réalisables rapidement, sans retarder antibiothérapie IV probabiliste. Réévaluer perfusion, lactate, diurèse, gaz du sang et évolution respiratoire."
    ]
  },
  {
    "id": "pneumo-case-05",
    "module": "Pneumo",
    "catId": "pneumo-cat-pit",
    "catTitle": "Primo-infection tuberculeuse (PIT)",
    "title": "Intradermoréaction positive chez un contact",
    "level": "ECOS",
    "scenario": "Un adolescent de 15 ans, contact familial d’un cas de tuberculose pulmonaire contagieuse, présente un test immunologique positif, sans symptôme ni anomalie radiographique.",
    "questions": [
      "Comment distinguer infection tuberculeuse latente et maladie active ? Quels examens réaliser ? Quels facteurs augmentent le risque de progression ? Quel principe de prise en charge proposer ?"
    ],
    "correction": [
      "Rechercher systématiquement symptômes et signes de tuberculose active, examen clinique et radiographie thoracique ; examens microbiologiques si anomalie ou symptômes. Si maladie active exclue, infection tuberculeuse latente probable. Évaluer âge, immunodépression et exposition récente ; proposer traitement préventif selon protocole national, interactions et surveillance hépatique."
    ]
  },
  {
    "id": "pneumo-case-06",
    "module": "Pneumo",
    "catId": "pneumo-cat-pit",
    "catTitle": "Primo-infection tuberculeuse (PIT)",
    "title": "Contact récent avec symptômes discrets",
    "level": "ECOS",
    "scenario": "Une jeune femme vivant avec un patient bacillifère présente fatigue et toux occasionnelle. Son test IGRA initial est négatif, réalisé peu après le dernier contact.",
    "questions": [
      "Pourquoi un test négatif précoce n’exclut-il pas l’infection ? Quelle évaluation immédiate effectuer ? Quand répéter le test ? Quelles mesures de prévention appliquer ?"
    ],
    "correction": [
      "La fenêtre immunologique peut rendre IGRA/TST négatif après exposition récente. Évaluer symptômes, examen et radiographie ; rechercher maladie active et obtenir prélèvements si suspicion. Répéter le test après le délai recommandé depuis la dernière exposition. Évaluer les contacts et appliquer dépistage/prophylaxie selon âge, risque et recommandations."
    ]
  },
  {
    "id": "pneumo-case-07",
    "module": "Pneumo",
    "catId": "pneumo-cat-tp-suspicion",
    "catTitle": "Suspicion de tuberculose pulmonaire",
    "title": "Toux chronique, sueurs nocturnes et amaigrissement",
    "level": "ECOS",
    "scenario": "Homme de 37 ans, toux depuis six semaines, hémoptysie minime, sueurs nocturnes et perte de poids. Radiographie : opacités apicales excavées.",
    "questions": [
      "Quels éléments évoquent une tuberculose pulmonaire ? Quelles précautions immédiates prendre ? Quels prélèvements demander ? Quels diagnostics différentiels considérer ?"
    ],
    "correction": [
      "Suspicion forte de tuberculose pulmonaire. Précautions respiratoires/isolement adapté, masque patient et protection des soignants selon protocole. Prélèvements d'expectorations pour examen direct, culture et test moléculaire rapide, radiographie/TDM selon indication. Différentiels : cancer, abcès, mycose et autres infections."
    ]
  },
  {
    "id": "pneumo-case-08",
    "module": "Pneumo",
    "catId": "pneumo-cat-tp-suspicion",
    "catTitle": "Suspicion de tuberculose pulmonaire",
    "title": "Radiographie suspecte chez patient paucisymptomatique",
    "level": "ECOS",
    "scenario": "Une femme de 52 ans, sans fièvre, présente une toux modérée. La radiographie révèle des lésions apicales et une cavité ; elle a vécu avec un proche traité pour tuberculose.",
    "questions": [
      "Peut-on écarter la tuberculose en l’absence de symptômes généraux ? Quelle stratégie microbiologique adopter ? Quelles mesures de prévention mettre en place ? Quel bilan initial compléter ?"
    ],
    "correction": [
      "L'absence de syndrome général n'exclut pas une tuberculose active. Isolement respiratoire si contagiosité possible, examens répétés d'expectorations pour microscopie, culture et test moléculaire ; induire les expectorations ou bronchoscopie si besoin. Bilan VIH, comorbidités, fonction hépatique/rénale et recherche des contacts après confirmation."
    ]
  },
  {
    "id": "pneumo-case-09",
    "module": "Pneumo",
    "catId": "pneumo-cat-tp",
    "catTitle": "Tuberculose pulmonaire",
    "title": "Tuberculose confirmée avec bacilloscopie positive",
    "level": "ECOS",
    "scenario": "Homme de 30 ans, toux, fièvre vespérale et amaigrissement. Les prélèvements respiratoires sont positifs pour Mycobacterium tuberculosis, sans résistance détectée au test rapide.",
    "questions": [
      "Quelles informations rechercher avant traitement ? Quels principes du traitement standard retenir ? Quelle surveillance organiser ? Quelles mesures concernant l’entourage ?"
    ],
    "correction": [
      "Tuberculose pulmonaire confirmée. Évaluer sensibilité, antécédents thérapeutiques, VIH, comorbidités, interactions et fonctions hépatique/rénale. Traitement combiné standard selon programme national et antibiogramme, observance accompagnée. Surveiller tolérance, vision si éthambutol, fonction hépatique et conversion microbiologique. Déclaration, isolement jusqu'à non-contagiosité selon critères et dépistage des contacts."
    ]
  },
  {
    "id": "pneumo-case-10",
    "module": "Pneumo",
    "catId": "pneumo-cat-tp",
    "catTitle": "Tuberculose pulmonaire",
    "title": "Suspicion de résistance ou rechute",
    "level": "ECOS",
    "scenario": "Un patient ayant interrompu un traitement antituberculeux revient avec toux et bacilloscopie positive. Il a déjà reçu plusieurs mois de traitement auparavant.",
    "questions": [
      "Quels facteurs font suspecter une résistance ? Quels prélèvements sont indispensables ? Pourquoi ne pas reprendre simplement l’ancien schéma ? Quel suivi spécialisé est nécessaire ?"
    ],
    "correction": [
      "Interruption et exposition antérieure augmentent le risque de résistance. Réaliser tests moléculaires de résistance et culture avec antibiogramme complet, prélèvements avant traitement si possible. Ne pas réutiliser un schéma standard à l'aveugle : avis expert/programme TB et traitement guidé par sensibilité. Évaluer contagiosité, adhésion, effets indésirables et organiser soutien au suivi."
    ]
  },
  {
    "id": "pneumo-case-11",
    "module": "Pneumo",
    "catId": "pneumo-cat-tep",
    "catTitle": "Tuberculose extrapulmonaire (TEP)",
    "title": "Adénopathie cervicale fistulisée",
    "level": "ECOS",
    "scenario": "Une femme de 28 ans présente adénopathie cervicale chronique, peu douloureuse, avec fistulisation cutanée. Elle rapporte amaigrissement modéré.",
    "questions": [
      "Quels diagnostics évoquer ? Quel prélèvement est le plus informatif ? Quels examens rechercher une atteinte associée ? Comment confirmer l’étiologie ?"
    ],
    "correction": [
      "Tuberculose ganglionnaire possible, mais lymphome et infection bactérienne restent différentiels. Ponction/biopsie ganglionnaire pour histologie, examen direct, culture et PCR mycobactérienne ; éviter de se limiter à un écouvillon superficiel. Radiographie thoracique et bilan d'extension orienté. Confirmation microbiologique/histologique et traitement selon programme spécialisé."
    ]
  },
  {
    "id": "pneumo-case-12",
    "module": "Pneumo",
    "catId": "pneumo-cat-tep",
    "catTitle": "Tuberculose extrapulmonaire (TEP)",
    "title": "Méningite subaiguë",
    "level": "Urgence",
    "scenario": "Homme de 41 ans, céphalées progressives depuis deux semaines, fièvre modérée, vomissements et raideur méningée ; scanner évoque une hydrocéphalie débutante.",
    "questions": [
      "Quelle forme grave suspecter ? Quels examens sont nécessaires ? Quels traitements ne doivent pas attendre la confirmation complète ? Quelles complications surveiller ?"
    ],
    "correction": [
      "Méningite tuberculeuse probable, urgence neurologique. Imagerie et PL uniquement si sûres, analyse LCR (cellules, protéines, glucose, PCR/culture TB) et prélèvements associés. Avis infectiologie/neurologie urgent ; traitement antituberculeux et corticothérapie adjuvante selon protocole dès forte suspicion, sans attendre culture. Surveiller hydrocéphalie, AVC, troubles de conscience et hyponatrémie."
    ]
  },
  {
    "id": "pneumo-case-13",
    "module": "Pneumo",
    "catId": "pneumo-cat-kyste",
    "catTitle": "Kyste hydatique pulmonaire",
    "title": "Kyste pulmonaire découvert à l’imagerie",
    "level": "ECOS",
    "scenario": "Homme de 34 ans vivant en zone d’élevage, toux et douleur thoracique modérée. La radiographie montre une opacité arrondie bien limitée.",
    "questions": [
      "Quels éléments orientent vers un kyste hydatique ? Quels examens compléter ? Quels gestes faut-il éviter ? Quels éléments déterminent la stratégie thérapeutique ?"
    ],
    "correction": [
      "Évoquer kyste hydatique selon exposition et imagerie. TDM thoracique, échographie abdominale à la recherche d'autres localisations et sérologie en complément, sans exclure le diagnostic si négative. Éviter ponction ou biopsie non planifiée en raison du risque de dissémination/réaction anaphylactique. Prise en charge spécialisée, souvent chirurgicale selon taille, siège, complications et protocoles."
    ]
  },
  {
    "id": "pneumo-case-14",
    "module": "Pneumo",
    "catId": "pneumo-cat-kyste",
    "catTitle": "Kyste hydatique pulmonaire",
    "title": "Rupture de kyste avec vomique",
    "level": "Urgence",
    "scenario": "Une patiente présente brutalement toux, douleur thoracique et expectoration de liquide clair contenant des membranes blanchâtres. Elle devient dyspnéique.",
    "questions": [
      "Quelle complication suspecter ? Quels risques immédiats évaluer ? Quelle prise en charge urgente proposer ? Quels examens rechercher d’autres localisations ?"
    ],
    "correction": [
      "Rupture de kyste hydatique dans une bronche probable. Évaluer détresse respiratoire, hémoptysie, surinfection et réaction anaphylactique ; stabilisation et avis chirurgical urgent. Imagerie thoracique et bilan d'extension, notamment hépatique. Éviter manipulation invasive non contrôlée ; traitement spécialisé selon état et complications."
    ]
  },
  {
    "id": "pneumo-case-15",
    "module": "Pneumo",
    "catId": "pneumo-cat-pleuresie",
    "catTitle": "Pleurésie",
    "title": "Épanchement pleural fébrile",
    "level": "ECOS",
    "scenario": "Homme de 56 ans, fièvre, douleur thoracique latérale augmentée à l’inspiration et matité basale. L’échographie confirme un épanchement pleural unilatéral.",
    "questions": [
      "Quels éléments cliniques et échographiques caractériser ? Quand réaliser une ponction pleurale ? Quelles analyses demander ? Quels résultats orientent vers un exsudat compliqué ?"
    ],
    "correction": [
      "Épanchement pleural symptomatique et fébrile nécessitant caractérisation. Échographie guide la ponction si indication et sécurité. Analyser protéines/LDH avec sérum, pH, glucose, cellules, Gram et culture, cytologie selon contexte. Pus, Gram/culture positifs, pH bas ou cloisonnements évoquent infection compliquée et imposent drainage selon avis spécialisé."
    ]
  },
  {
    "id": "pneumo-case-16",
    "module": "Pneumo",
    "catId": "pneumo-cat-pleuresie",
    "catTitle": "Pleurésie",
    "title": "Pleurésie récidivante unilatérale",
    "level": "ECOS",
    "scenario": "Une femme de 65 ans présente un épanchement pleural droit récidivant, amaigrissement et antécédent de tabagisme. La ponction montre un exsudat lymphocytaire.",
    "questions": [
      "Quelles étiologies principales discuter ? Quels examens cytologiques et microbiologiques demander ? Quelle place pour la biopsie pleurale ? Quels signes nécessitent une prise en charge accélérée ?"
    ],
    "correction": [
      "Exsudat lymphocytaire récidivant : malignité et tuberculose notamment, selon contexte. Cytologie pleurale, cultures et examens TB, TDM thoracique/abdominale orientée. Biopsie pleurale guidée ou thoracoscopie si diagnostic non obtenu. Accélérer si détresse respiratoire, hémoptysie, suspicion néoplasique ou infection pleurale."
    ]
  },
  {
    "id": "pneumo-case-17",
    "module": "Pneumo",
    "catId": "pneumo-cat-ddb",
    "catTitle": "Dilatation des bronches (DDB)",
    "title": "Expectorations chroniques et infections répétées",
    "level": "ECOS",
    "scenario": "Femme de 45 ans, toux productive quotidienne depuis plusieurs années, expectorations purulentes et épisodes infectieux répétés. Crépitants bronchiques à l’auscultation.",
    "questions": [
      "Quel diagnostic suspecter ? Quel examen confirme et cartographie ? Quels examens étiologiques demander ? Quels principes de prise en charge au long cours ?"
    ],
    "correction": [
      "Dilatation des bronches probable. TDM thoracique haute résolution confirme et précise distribution. ECBC en exacerbation et à l'état stable, recherche de Pseudomonas/mycobactéries selon contexte, bilan immunitaire et causes associées. Kinésithérapie de drainage, vaccinations, activité physique, antibiothérapie guidée par cultures lors exacerbations et suivi pneumologique."
    ]
  },
  {
    "id": "pneumo-case-18",
    "module": "Pneumo",
    "catId": "pneumo-cat-ddb",
    "catTitle": "Dilatation des bronches (DDB)",
    "title": "Exacerbation avec hémoptysie",
    "level": "ECOS",
    "scenario": "Un patient connu pour DDB présente augmentation du volume et de la purulence des expectorations, fièvre et hémoptysie modérée.",
    "questions": [
      "Comment définir l’exacerbation ? Quels signes de gravité rechercher ? Quels prélèvements réaliser ? Comment adapter le traitement ?"
    ],
    "correction": [
      "Aggravation aiguë des symptômes respiratoires compatible avec exacerbation infectieuse. Évaluer oxygénation, quantité d'hémoptysie, sepsis et retentissement. ECBC avant antibiothérapie si possible, radiographie et bilan selon gravité. Antibiothérapie ciblée par cultures antérieures et écologie, drainage bronchique adapté ; hémoptysie importante ou persistante nécessite hospitalisation et exploration urgente."
    ]
  },
  {
    "id": "pneumo-case-19",
    "module": "Pneumo",
    "catId": "pneumo-cat-pneumothorax",
    "catTitle": "Pneumothorax",
    "title": "Douleur thoracique brutale chez un sujet jeune",
    "level": "ECOS",
    "scenario": "Homme de 22 ans, grand et mince, douleur thoracique droite brutale et dyspnée modérée. Diminution du murmure vésiculaire à droite, stabilité hémodynamique.",
    "questions": [
      "Quel diagnostic suspecter ? Quels examens confirment si le patient est stable ? Quels facteurs déterminent observation, aspiration ou drainage ? Quelles consignes de suivi donner ?"
    ],
    "correction": [
      "Pneumothorax spontané probable. Évaluer constantes et tolérance ; radiographie ou échographie selon contexte, TDM rarement en première intention. Taille, symptômes, stabilité, récidive et maladie pulmonaire sous-jacente guident observation/prise en charge ambulatoire, aspiration ou drainage selon recommandations. Conseiller arrêt tabac, suivi et éviter avion/plongée jusqu'à autorisation spécialisée."
    ]
  },
  {
    "id": "pneumo-case-20",
    "module": "Pneumo",
    "catId": "pneumo-cat-pneumothorax",
    "catTitle": "Pneumothorax",
    "title": "Pneumothorax compressif après traumatisme",
    "level": "Urgence",
    "scenario": "Après traumatisme thoracique, un homme devient très dyspnéique, hypotendu et tachycarde. L’hémithorax gauche est peu mobile avec abolition du murmure vésiculaire.",
    "questions": [
      "Quel diagnostic vital retenir ? Quelle action immédiate ne doit pas attendre l’imagerie ? Quel traitement définitif est nécessaire ? Quels paramètres surveiller ?"
    ],
    "correction": [
      "Pneumothorax compressif avec choc obstructif jusqu'à preuve du contraire. Décompression immédiate par personnel formé selon protocole, sans attendre radiographie, puis drainage thoracique. Oxygénation, réanimation et recherche de lésions associées. Surveiller hémodynamique, saturation, réexpansion pulmonaire et fuite aérienne."
    ]
  },
  {
    "id": "pneumo-case-21",
    "module": "Pneumo",
    "catId": "pneumo-cat-bpco",
    "catTitle": "BPCO",
    "title": "Dyspnée chronique chez un fumeur",
    "level": "ECOS",
    "scenario": "Homme de 61 ans, tabagisme important, toux et expectoration chroniques, dyspnée progressive. La spirométrie après bronchodilatateur montre un rapport VEMS/CVF abaissé de façon persistante.",
    "questions": [
      "Quels éléments définissent la BPCO ? Comment évaluer symptômes et risque d’exacerbation ? Quels facteurs modifiables traiter ? Quels principes thérapeutiques proposer ?"
    ],
    "correction": [
      "BPCO confirmée par obstruction persistante post-bronchodilatateur dans le contexte clinique. Quantifier symptômes, exacerbations, VEMS et comorbidités. Sevrage tabagique, vaccinations, activité/réadaptation et éducation sont essentiels. Bronchodilatateurs inhalés selon symptômes et exacerbations, technique d'inhalation vérifiée ; corticoïdes inhalés uniquement chez profils sélectionnés."
    ]
  },
  {
    "id": "pneumo-case-22",
    "module": "Pneumo",
    "catId": "pneumo-cat-bpco",
    "catTitle": "BPCO",
    "title": "Exacerbation aiguë avec hypercapnie",
    "level": "Urgence",
    "scenario": "Patient BPCO de 69 ans, dyspnée aggravée depuis 48 h, expectorations purulentes, FR 30/min, SpO₂ 84 % à l’air ambiant et somnolence.",
    "questions": [
      "Quels critères de gravité rechercher ? Quels examens sont urgents ? Comment administrer l’oxygène ? Quand discuter ventilation non invasive ?"
    ],
    "correction": [
      "Exacerbation sévère avec risque d'insuffisance respiratoire hypercapnique. Gaz du sang, ECG, radiographie, bilan infectieux et recherche de diagnostic différentiel. Oxygène contrôlé avec cible généralement 88–92 % en attendant gaz du sang. Bronchodilatateurs inhalés, corticothérapie systémique courte et antibiotiques si critères ; VNI si acidose respiratoire hypercapnique persistante et absence de contre-indication, surveillance rapprochée."
    ]
  },
  {
    "id": "pneumo-case-23",
    "module": "Pneumo",
    "catId": "pneumo-cat-asthme",
    "catTitle": "Crise d’asthme",
    "title": "Exacerbation modérée chez l’adulte",
    "level": "ECOS",
    "scenario": "Femme de 24 ans asthmatique, dyspnée sifflante après exposition allergénique, parle en phrases, FR 24/min, SpO₂ 95 %, DEP diminué.",
    "questions": [
      "Quels éléments évaluent la sévérité ? Quel traitement initial administrer ? Quand réévaluer ? Quels facteurs de risque d’évolution grave rechercher ?"
    ],
    "correction": [
      "Évaluer parole, FR, FC, SpO₂, DEP, muscles accessoires et antécédents de crise grave. Bronchodilatateur bêta-2 inhalé répété avec chambre, oxygène si hypoxémie et corticoïde systémique selon sévérité/protocole. Réévaluer rapidement clinique et DEP. Rechercher antécédent réanimation, surconsommation SABA, absence de corticoïde inhalé et mauvaise observance."
    ]
  },
  {
    "id": "pneumo-case-24",
    "module": "Pneumo",
    "catId": "pneumo-cat-asthme",
    "catTitle": "Crise d’asthme",
    "title": "Asthme aigu grave silencieux",
    "level": "Urgence",
    "scenario": "Un homme de 35 ans arrive épuisé, ne peut terminer ses phrases, présente tirage, SpO₂ 88 %, agitation puis somnolence et murmure vésiculaire très diminué.",
    "questions": [
      "Quels signes indiquent une menace vitale ? Quelle prise en charge immédiate organiser ? Quels traitements répétés ou associés envisager ? Quels signes imposent l’escalade ventilatoire ?"
    ],
    "correction": [
      "Asthme aigu grave avec signes de menace vitale : silence auscultatoire, épuisement, troubles de conscience et hypoxémie. Alerte réanimation, monitorage continu, oxygène titré, bêta-2 agoniste inhalé répété/continu, ipratropium et corticoïdes systémiques ; magnésium IV dans certaines formes réfractaires. Gaz du sang et préparation à l'intubation si épuisement, altération conscience ou dégradation, par équipe experte."
    ]
  }
]);
})();
