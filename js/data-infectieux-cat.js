/* ==========================================================================
   Moon Q — Infectiologie Dataset (CAT ECOS — Mode Étude / Contenu Intégral)
   File: js/data-infectieux-cat.js
   Source: Conduite_a_tenir-w8i8ga.pdf (24 fiches CAT)
   ========================================================================== */

(function initInfectieuxCatDataset() {
  window.MOON_Q_DATA = window.MOON_Q_DATA || {
    lessons: [],
    exams: [],
    mindMaps: [],
    cat: [],
    sommaire: []
  };

  window.MOON_Q_DATA.cat = Array.isArray(window.MOON_Q_DATA.cat)
    ? window.MOON_Q_DATA.cat
    : [];

  const INFECTIEUX_CAT_BATCH = [
    {
      id: "inf-cat-01-mlc",
      module: "Infectieux",
      title: "CAT N° 01 — Méningite à Liquide Clair (MLC)",
      context: "Urgence diagnostique et thérapeutique",
      redFlags: "La méningo-encéphalite herpétique (HSV1) est une urgence thérapeutique absolue : débuter l'Aciclovir IV dès la simple suspicion clinique, même si le LCR ou le scanner sont initialement normaux.",
      steps: [
        {
          label: "A. Méningo-encéphalite herpétique (HSV1)",
          points: [
            "Attention : la méningite herpétique représente une urgence thérapeutique absolue ; le traitement doit être institué dès la simple suspicion clinique, même si le LCR ou le scanner sont initialement normaux. C'est le seul traitement capable de stopper l'évolution de la maladie.",
            "• Aciclovir : 10 mg/kg/prise, 3 fois / j, perfusion IV pendant 14 jours (objectif : limiter la réplication virale et l'extension de la nécrose).",
            "• Mesures de réanimation associées : hospitalisation en réanimation, intubation et ventilation assistée (selon l'état du patient), traitement des convulsions et de l'œdème cérébral."
          ]
        },
        {
          label: "B. Méningite Tuberculeuse (MTB)",
          points: [
            "Le traitement est basé sur une antibacillaire associée à une corticothérapie.",
            "• Antibacillaires — Schéma : 2 ERHZ + 7 RH :",
            "– Éthambutol (E) : 15 mg/kg/j — 2 mois (phase intensive).",
            "– Rifampicine (R) : 10 mg/kg/j — 9 mois (total).",
            "– Isoniazide (H) : 5 mg/kg/j — 9 mois (total).",
            "– Pyrazinamide (Z) : 30 mg/kg/j — 2 mois (phase intensive).",
            "• Corticoïdes : Prednisone 2 mg/kg/j pendant 4 semaines.",
            "• Mesures complémentaires : dérivation du LCR si hydrocéphalie active."
          ]
        },
        {
          label: "C. Méningite à Listeria",
          points: [
            "Orientation si MLC lymphocytaire avec hypoglycorachie et protéinorachie élevée (> 1 g/l).",
            "• Amoxicilline : 200 mg/kg/j (voie non spécifiée dans la source, généralement IV pour méningite) pendant 21 jours.",
            "• Association : + Gentamycine."
          ]
        },
        {
          label: "D. Autres Méningites à Liquide Clair",
          points: [
            "• Méningite virale bénigne (ex : Entérovirus) : spontanément curable avec un traitement symptomatique.",
            "• Borréliose de Lyme : Ceftriaxone pendant 3 semaines.",
            "• Méningite brucellienne : Bactrim + Rifampicine + Gentamycine.",
            "• Méningite à Leptospires : Amoxicilline."
          ]
        }
      ],
      rawText: "MLC : HSV1 (Aciclovir 10 mg/kg x3/j IV 14j + réa) | MTB (2 ERHZ + 7 RH + Prednisone 2 mg/kg/j 4 sem + dérivation si hydrocéphalie) | Listeria (Amoxicilline 200 mg/kg/j 21j + Gentamycine) | Autres : virale bénigne (symptomatique), Lyme (Ceftriaxone 3 sem), brucellienne (Bactrim + Rifampicine + Gentamycine), leptospires (Amoxicilline)."
    },
    {
      id: "inf-cat-02-mcs",
      module: "Infectieux",
      title: "CAT N° 02 — Méningococcémie / Méningite Cérébro-Spinale (MCS)",
      context: "Urgence absolue — Maladie à déclaration obligatoire",
      redFlags: "Tout purpura fébrile est considéré comme fulminant et nécessite l'institution du traitement en urgence.",
      steps: [
        {
          label: "A. Antibiothérapie Curative (7 jours)",
          points: [
            "Les antibiotiques doivent être actifs sur le méningocoque et traverser la barrière méningée à forte dose en IV. Durée généralement de 7 jours.",
            "• Choix 1 (Pénicillines) :",
            "– Amoxicilline : Adulte 8–12 g/j | Enfant 200 mg/kg/j — 4 fois/j en IVD.",
            "– Ampicilline : idem.",
            "• Choix 2 (Céphalosporines) :",
            "– Céfotaxime : Adulte 8–12 g/j | Enfant 200 mg/kg/j — 4 fois/j en IVD.",
            "– Ceftriaxone : Adulte 4 g/j | Enfant 100 mg/kg/j — 1 à 2 fois/j."
          ]
        },
        {
          label: "B. Traitements Adjuvants et de Réanimation",
          points: [
            "• Isolement et repos : isolement aérien et repos strict.",
            "• Corticothérapie : Dexaméthasone inj 10 mg/6h (A) et 0,7 mg/6h (E) durant 4 jours en IVD.",
            "• Symptomatique : antalgiques, anticonvulsivants si crises.",
            "• Choc septique / Purpura fulminans : remplissage, Dopamine, Dobutamine.",
            "• CIVD : Plasma Frais Congelé (PFC).",
            "• Surveillance : constantes, complications et effets secondaires du traitement. Surveillance de l'audition (audiogramme)."
          ]
        },
        {
          label: "C. Traitement Préventif (Prophylaxie)",
          points: [
            "La déclaration de la maladie et l'isolement du patient sont obligatoires, ainsi que la chimioprophylaxie des sujets contacts.",
            "• Rifampicine : Adulte 600 mg/j | Enfant 10 mg/kg/j — 2 jours.",
            "• Azithromycine : Adulte 1 cp 500 mg | Enfant 10 mg/kg — 1 seule prise.",
            "• Ciprofloxacine : Adulte 500 mg/j (enfant non spécifié) — 1 seule prise (méthode anglo-saxonne).",
            "• Vaccination : vaccins conjugués (A.C.Y.W135, A+C, B) pour les sujets contacts vivant sous le même toit ou ayant dormi dans la même pièce."
          ]
        }
      ],
      rawText: "MCS : Curatif 7j IV (Amox/Ampi 8-12 g/j A, 200 mg/kg/j E x4 IVD ou Céfotaxime idem ou Ceftriaxone 4 g/j A, 100 mg/kg/j E). Adjuvants : isolement aérien, Dexaméthasone 4j, réa/PFC. Prophylaxie contacts : Rifampicine 2j, Azithromycine DU, Ciprofloxacine DU + vaccination conjuguée + DO."
    },
    {
      id: "inf-cat-03-pno",
      module: "Infectieux",
      title: "CAT N° 03 — Méningite à Pneumocoque (PNO)",
      context: "Urgence thérapeutique — Durée 10 à 14 jours",
      redFlags: "L'antibiothérapie doit être initiée dès la constatation du LCR trouble. Rechercher des signes de gravité imposant l'ajout de Vancomycine.",
      steps: [
        {
          label: "A. Antibiothérapie Curative (Première Intention)",
          points: [
            "La méningite à pneumocoque est une urgence thérapeutique. Durée du traitement : 10 à 14 jours. Le choix dépend de la présence ou non de signes de gravité.",
            "• Sans signe de gravité — Monothérapie C3G :",
            "– Céfotaxime : 200 à 300 mg/kg/j en 4 perfusions.",
            "– OU Ceftriaxone : 70 à 100 mg/kg/j en 1 ou 2 injections.",
            "• Avec signes de gravité — Association C3G + Vancomycine :",
            "– C3G (Céfotaxime ou Ceftriaxone) aux mêmes doses que ci-dessus.",
            "– + Vancomycine : 40 à 60 mg/kg/j en 4 perfusions d'au moins 1 heure."
          ]
        },
        {
          label: "B. Corticothérapie et Traitement Symptomatique",
          points: [
            "• Corticothérapie : indiquée surtout chez l'enfant pour diminuer les séquelles — Dexaméthasone 0,15 mg/6h pendant 2 à 4 jours.",
            "• Symptomatique : traitement de l'œdème cérébral, hydratation, contrôle des convulsions et de la fièvre.",
            "• Chirurgie : en cas de complication mécanique ou de mastoïdite.",
            "• Portes d'entrée : traitement des portes d'entrée, surtout ORL (drainage sinusite, paracentèse)."
          ]
        }
      ],
      rawText: "Méningite à Pneumocoque (10-14j) : sans gravité = C3G (Céfotaxime 200-300 mg/kg/j x4 ou Ceftriaxone 70-100 mg/kg/j x1-2) ; avec gravité = C3G + Vancomycine 40-60 mg/kg/j x4 perf >=1h. Dexaméthasone 0,15 mg/6h 2-4j, traitement œdème/convulsions, porte d'entrée ORL."
    },
    {
      id: "inf-cat-04-staphylocoque",
      module: "Infectieux",
      title: "CAT N° 04 — Infections à Staphylocoque",
      context: "SAMS (communautaire) vs SAMR (nosocomial)",
      redFlags: "Le traitement de la porte d'entrée est essentiel (++++). Rechercher systématiquement les métastases septiques et un choc/IRA.",
      steps: [
        {
          label: "A. Traitement Probabiliste (Avant Antibiogramme)",
          points: [
            "Le choix repose sur le contexte clinique (communautaire vs nosocomial) et la sensibilité du germe (SAMS = sensible à la méticilline, SAMR = résistant à la méticilline). Association de 2 antibiotiques bactéricides synergiques par voie générale.",
            "• Infection communautaire (SAMS supposé) — Péni M + Aminoside :",
            "– Oxacilline : 200 à 300 mg/kg/j IV pendant 4 à 6 semaines.",
            "– Gentamicine : 2 à 4 mg/kg/j en perfusion rapide pendant 2 semaines.",
            "• Infection nosocomiale (SAMR supposé) — Glycopeptide + Aminoside :",
            "– Vancomycine : 25 mg/kg/j IV pendant 4 à 6 semaines.",
            "– Amikacine : non spécifiée dans la source (dose habituelle : 10 à 15 mg/kg/j) pendant 2 semaines."
          ]
        },
        {
          label: "B. Prise en Charge Associée",
          points: [
            "• Traitement de la porte d'entrée : essentiel (++++), inclut le drainage de l'abcès ou de l'empyème, l'ablation d'emblée d'un cathéter intravasculaire, et l'ablation de prothèse ou de matériel d'ostéosynthèse.",
            "• Traitement des métastases septiques : drainage des collections d'abcès, mise en place de prothèse valvulaire en cas d'endocardite persistante, ligature de veine thrombophlébitique, et immobilisation en cas de spondylodiscite ou d'arthrite.",
            "• Traitement symptomatique : intubation endotrachéale et ventilation artificielle, remplissage vasculaire en cas de choc, adaptation des apports hydrosodés, et adaptation des posologies ATB en cas d'insuffisance rénale aiguë (IRA)."
          ]
        }
      ],
      rawText: "Staphylocoque : Communautaire (SAMS) = Oxacilline 200-300 mg/kg/j IV (4-6 sem) + Gentamicine 2-4 mg/kg/j (2 sem). Nosocomial (SAMR) = Vancomycine 25 mg/kg/j IV (4-6 sem) + Amikacine 10-15 mg/kg/j (2 sem). Drainage/ablation KT/prothèse, métastases septiques, réanimation."
    },
    {
      id: "inf-cat-05-dhba",
      module: "Infectieux",
      title: "CAT N° 05 — Dermohypodermites Bactériennes Aiguës (DHBA)",
      context: "DHBNN (Érysipèle) & DHBN (Fasciite nécrosante)",
      redFlags: "DHBN / Fasciite nécrosante : infection gravissime, urgence médico-chirurgicale (mortalité 30 %) — débridement chirurgical large capital. Dans l'érysipèle : pas d'ATB locale, pas de corticoïde ni d'AINS.",
      steps: [
        {
          label: "A. DHBNN (Érysipèle) — Hospitalisation & Antibiothérapie",
          points: [
            "Affection fréquente et bénigne, diagnostic clinique. Agent causal principal : streptocoque β-hémolytique du groupe A (SBHA).",
            "• Hospitalisation : traitement généralement per os en ambulatoire. Hospitalisation en urgence si signes de gravité locaux ou généraux, risque de décompensation (obésité morbide, âge > 75 ans, âge < 1 an), risque de non-observance, ou évolution défavorable 24 à 48h après début de l'ATB.",
            "• 1ère intention : Amoxicilline PO 50 mg/kg/j en 3 prises pendant 7 jours.",
            "• Si allergie aux pénicillines : Pristinamycine PO 3 g/j pendant 7 jours OU Clindamycine PO 600 mg 3 fois/j pendant 7 jours.",
            "Contre-indications : pas d'ATB locale, pas de corticoïde ni d'AINS."
          ]
        },
        {
          label: "A2. DHBNN — Mesures Associées & Prévention",
          points: [
            "• Symptomatique : antalgiques (Paracétamol), repos au lit avec surélévation du membre atteint.",
            "• Prévention de la thrombose : contention veineuse dès l'amélioration de la douleur, anticoagulation préventive si facteurs de risque.",
            "• Porte d'entrée : traitement de la porte d'entrée (ex : intertrigo inter-orteil).",
            "• Prévention des récidives : traitement des facteurs favorisants (insuffisance veino-lymphatique, perte de poids). Antibioprophylaxie (Benzathine benzyl-pénicilline G) seulement après deux épisodes dans l'année et si facteurs de risque non contrôlables."
          ]
        },
        {
          label: "B. DHBN (Fasciite Nécrosante) — Urgence Médico-Chirurgicale",
          points: [
            "• Prise en charge initiale : hospitalisation en urgence et réanimation + débridement chirurgical large de l'ensemble des tissus nécrosés (acte capital).",
            "• Antibiothérapie probabiliste parentérale IV à fortes doses, durée 14 à 21 jours, adaptée à la localisation :",
            "– Membres / Cervico-faciales (SBHA +++) : Amoxicilline + Acide clavulanique + Clindamycine (incluse pour son effet anti-toxinique).",
            "– Abdomen / Périnée (flore polymicrobienne : anaérobies, entérobactéries) : Pipéracilline + Tazobactam ou Imipénème + Métronidazole (action anti-Clostridium) + Aminoside.",
            "– Toxicomanes IV (S. aureus +++) : Amoxicilline + Acide clavulanique (ou Péni M) ± Vancomycine (couverture anti-SARM) + Aminoside.",
            "• Mesures complémentaires : mise à jour de la vaccination antitétanique si nécessaire et traitement de la porte d'entrée."
          ]
        }
      ],
      rawText: "DHBA : DHBNN/Érysipèle (Amox PO 50 mg/kg/j 7j ; allergie Pristinamycine 3g/j ou Clinda 600mg x3/j 7j ; CI AINS/corticoïdes/ATB locale). DHBN/Fasciite (réa + débridement chirurgical + ATB IV 14-21j selon localisation : Amox-clav+Clinda / Pip-Tazo ou Imipénème + Métro + Aminoside / anti-SARM)."
    },
    {
      id: "inf-cat-06-sepsis-bgn",
      module: "Infectieux",
      title: "CAT N° 06 — Sepsis à BGN",
      context: "Réanimation initiale (6 premières heures)",
      redFlags: "Phase vitale à mettre en œuvre immédiatement dès la reconnaissance du sepsis (remplissage + vasopresseurs si hypotension persistante + ATB précoce + contrôle de la source).",
      steps: [
        {
          label: "1. Réanimation Initiale (Premières 6 heures)",
          points: [
            "• Remplissage vasculaire : cristalloïdes.",
            "• Vasopresseurs (si hypotension persiste) :",
            "– 1ère intention : Noradrénaline.",
            "– 2e ligne : Adrénaline ou vasopressine si besoin."
          ]
        },
        {
          label: "2. Antibiothérapie Précoce (Durée standard : 7–10 jours)",
          points: [
            "Bi-antibiothérapie à forte dose, synergique, bactéricide et à durée prolongée :",
            "• Communautaire non compliqué : Ceftriaxone ou Amoxicilline-acide clavulanique ± aminoside.",
            "• Nosocomial ou risque de BGN multi-résistants (BGN-MR) : Carbapénème (Imipénème, Méropénème).",
            "• Probable infection à Pseudomonas : Ceftazidime + aminoside.",
            "• Probable BLSE (β-lactamase à spectre élargi) : Carbapénème.",
            "• Probable KPC (Klebsiella pneumoniae carbapénémase) : Colistine, tétracyclines (tigécycline), carbapénèmes (si CIM faible), associations."
          ]
        },
        {
          label: "3. Traitement Adjuvant et Surveillance",
          points: [
            "• Recherche active et traitement de la porte d'entrée ou de la localisation secondaire.",
            "• Contrôle de la source : drains, ablations de dispositifs infectés (sonde vésicale, cathéter de perfusion, KT de dialyse, prothèse...), ou chirurgie si nécessaire (ex : péritonite).",
            "• Monitorage hémodynamique continu.",
            "• Prévention des ulcères gastriques et des thromboembolismes.",
            "• Nutrition entérale précoce si possible.",
            "• Surveillance des fonctions rénale, hépatique et hématologique."
          ]
        }
      ],
      rawText: "Sepsis à BGN : H0-H6 cristalloïdes + Noradrénaline (2e ligne Adrénaline/vasopressine). ATB 7-10j : communautaire (Ceftriaxone ou Amox-clav ± aminoside), nosocomial/BLSE (Carbapénème), Pseudomonas (Ceftazidime + aminoside), KPC (Colistine/tigécycline/associations). Contrôle source + monitorage."
    },
    {
      id: "inf-cat-07-choc-septique",
      module: "Infectieux",
      title: "CAT N° 07 — Choc Septique : Principes & Protocoles Empiriques",
      context: "Urgence absolue — Antibiothérapie dans l'heure",
      redFlags: "Timing impératif : débuter l'antibiothérapie IV dans l'heure qui suit le diagnostic, après prélèvements bactériologiques.",
      steps: [
        {
          label: "1. Antibiothérapie (Timing et Spectre)",
          points: [
            "• Timing impératif : à débuter dans l'heure qui suit le diagnostic par voie IV.",
            "• Nature de l'antibiothérapie initiale (empirique) : précoce, double antibiotique, bactéricide, synergique, forte dose, large spectre.",
            "• Moment du prélèvement : à débuter après prélèvements bactériologiques (hémocultures, ECBU, etc.).",
            "• Réévaluation : à 48–72 heures pour une antibiothérapie plus ciblée."
          ]
        },
        {
          label: "2. Protocoles Empiriques",
          points: [
            "• Choc septique d'origine communautaire : Ceftriaxone 2 g/j + Gentamicine + Métronidazole 1,5 g/j.",
            "• Choc septique d'origine nosocomiale : Imipénème + Amikacine + Vancomycine."
          ]
        },
        {
          label: "3. Autres Traitements Essentiels",
          points: [
            "• Contrôle de la source infectieuse : éradication du foyer par ATB précoce ou geste chirurgical si accessible ; évacuation chirurgicale ou radioguidée de collections/liquides infectés ; débridement chirurgical de tissus nécrosés ; ablation d'un abord vasculaire infecté.",
            "• Corticothérapie : discutée si persistance du choc malgré remplissage vasculaire et vasopresseurs — Hydrocortisone (HHC) 200 mg/j.",
            "• Contrôle de la glycémie."
          ]
        }
      ],
      rawText: "Choc septique : ATB IV <1h après prélèvements, réévaluation 48-72h. Communautaire : Ceftriaxone 2g/j + Gentamicine + Métronidazole 1,5g/j. Nosocomial : Imipénème + Amikacine + Vancomycine. Contrôle source + HHC 200 mg/j si choc réfractaire + glycémie."
    },
    {
      id: "inf-cat-08-fievre-typhoide",
      module: "Infectieux",
      title: "CAT N° 08 — Fièvre Typhoïde (FT)",
      context: "Hospitalisation, isolement entérique & DO",
      redFlags: "Signes toxiniques importants, atteinte encéphalique +++ ou myocardite : indiquent une corticothérapie (Solumédrol 48 h).",
      steps: [
        {
          label: "1. Mesures Générales & Isolement",
          points: [
            "1. Hospitalisation.",
            "2. Isolement entérique : chambre individuelle, circuit de linge sale à respecter, lavage des mains fréquent.",
            "3. Déclaration du cas (suspect et confirmé)."
          ]
        },
        {
          label: "2. Antibiothérapie (Traitement Long)",
          points: [
            "• 1ère intention — Co-trimoxazole (SMX + TMP : Sulprim®, Bactrim®) — 14 jours :",
            "– Adulte : 2 cp (SMX 400 + TMP 80) × 2/j.",
            "– Enfant : SMX 40 mg/kg + TMP 10 mg/kg en 2 prises.",
            "– Contre-indications : allergie aux sulfamides, femme enceinte, allaitement.",
            "– Effets secondaires : allergies, leucopénie, thrombopénie, cholestase hépatique, anémie par déficit en folates.",
            "• 2e intention — Amoxicilline — 15 jours après apyrexie :",
            "– Posologie : 75–100 mg/kg/j en 4 prises.",
            "– Effets secondaires : allergies. Risque de rechute élevé.",
            "• 3e intention — Thiamphénicol — 15 jours après apyrexie :",
            "– Posologie : 50 mg/kg/j, administration progressive.",
            "– Contre-indications : femme enceinte. Effet secondaire : aplasie médullaire."
          ]
        },
        {
          label: "3. Traitements Adjuvants",
          points: [
            "• Corticoïdes : indication en cas de signes toxiniques importants, atteinte encéphalique +++ ou myocardite.",
            "– Posologie : Solumédrol 3 mg/kg/j le 1er jour, puis 1 mg/kg/j le 2e jour (durée : 48 heures).",
            "• Réhydratation : 100 cc/kg/j per os.",
            "• Régime : régime sans résidus.",
            "• Repos."
          ]
        }
      ],
      rawText: "Fièvre typhoïde : hospit + isolement entérique + DO. 1ère intention Co-trimoxazole 14j ; 2e Amoxicilline 75-100 mg/kg/j 15j après apyrexie ; 3e Thiamphénicol 50 mg/kg/j progressif 15j après apyrexie. Adjuvants : Solumédrol 48h si forme grave, réhydratation 100 cc/kg/j, régime sans résidus, repos."
    },
    {
      id: "inf-cat-09-cholera",
      module: "Infectieux",
      title: "CAT N° 09 — Choléra (Synthèse ECOS)",
      context: "Urgence thérapeutique & maladie épidémique à DO",
      redFlags: "Mortalité liée à la déshydratation aiguë et rapide. Absence de reprise de la diurèse à H18–H20 = évoquer une insuffisance rénale aiguë (IRA).",
      steps: [
        {
          label: "1. Avant Hospitalisation (Urgence Pré-hospitalière)",
          points: [
            "• Adultes : boire abondamment. Perfuser si possible du SSI (Sérum Salé Isotonique) à 50–80 gouttes/min, ou 120 gouttes/min si vomissements.",
            "• Enfants : boire abondamment de l'eau salée et sucrée. Perfuser SSI à 40 gouttes/min, ou 80 gouttes/min si vomissements."
          ]
        },
        {
          label: "2. Après Hospitalisation (Étapes Clés)",
          points: [
            "1. Isolement entérique du malade.",
            "2. Placer le malade sur un lit de cholérique (pour évaluer les pertes).",
            "3. Déclaration obligatoire (maladie épidémique).",
            "4. Prélèvements (selles) pour le diagnostic de certitude.",
            "5. Évaluation clinique des pertes antérieures (DH légère, modérée ou sévère).",
            "6. Commencer la réhydratation le plus rapidement possible.",
            "7. Prescrire l'antibiothérapie per os pendant 3 jours."
          ]
        },
        {
          label: "3. Traitement Curatif (Réhydratation & ATB)",
          points: [
            "• DH légère / modérée (pertes 2–9 %) : voie orale — SRO (Solutés de Réhydratation Orale).",
            "• DH sévère, choc ou vomissements incoercibles (pertes 10–20 %) : voie IV — Soluté de choix : Ringer Lactate.",
            "• Protocole IV d'attaque (DH sévère / choc) : 1er litre en 10 min → 2e litre en 20 min → 3e litre en 2 à 3 heures. Relais per os dès que possible.",
            "• Antibiothérapie (3 jours ; dose unique privilégiée chez l'adulte) : Doxycycline 300 mg en 1 seule fois OU Azithromycine 1 g en 1 seule fois (alternative : Ciprofloxacine 1 g en 1 seule fois)."
          ]
        },
        {
          label: "4. Surveillance et Prévention",
          points: [
            "• Surveillance clinique : conscience, pouls puissant, disparition du pli cutané, absence de soif.",
            "• Diurèse : reprise cruciale. L'absence de reprise à la 18e–20e heure (H18–H20) évoque une IRA.",
            "• Prévention collective : lutte contre le péril fécal, assainissements, stérilisation/javellisation de l'eau potable en cas d'épidémie.",
            "• Prévention individuelle : hygiène des mains, hygiène de l'eau (2 gouttes d'eau de javel dans 1 L d'eau).",
            "• Vaccination : vaccin oral (2 doses à 8 j d'intervalle) recommandé par l'OMS en association avec l'hygiène (efficacité court terme, sans intérêt si épidémie déjà déclarée)."
          ]
        }
      ],
      rawText: "Choléra : lit cholérique, isolement entérique, DO, coproculture. Réhydratation SRO (2-9%) ou Ringer Lactate IV (10-20% : 1L/10min, 2e L/20min, 3e L/2-3h). ATB DU : Doxycycline 300mg ou Azithromycine 1g (alt Cipro 1g). Surveiller diurèse H18-H20. Javel 2 gttes/L."
    },
    {
      id: "inf-cat-10-fbm",
      module: "Infectieux",
      title: "CAT N° 10 — Fièvre Boutonneuse Méditerranéenne (FBM)",
      context: "Maladie à déclaration obligatoire",
      redFlags: "Doxycycline contre-indiquée chez l'enfant < 8 ans et la femme enceinte (utiliser Josamycine).",
      steps: [
        {
          label: "1. Traitement Curatif Spécifique (Antibiothérapie)",
          points: [
            "Antibiotiques actifs sur la bactérie avec bonne pénétration intra-cellulaire.",
            "• 1ère ligne : Doxycycline 200 mg/j (ou 100 mg × 2/j) pendant 5 à 7 jours OU 2 jours après l'apyrexie (la température se normalise rapidement en 2 à 3 jours). Note : l'Azithromycine est citée comme alternative.",
            "• Cas spécifiques (contre-indication de la Doxycycline) :",
            "– Enfant (< 8 ans) : Josamycine 50 mg/kg/j en 2 prises pendant 8 jours.",
            "– Femme enceinte : Josamycine 3 g/j en 2 prises pendant 8 jours."
          ]
        },
        {
          label: "2. Contrôle et Retrait de la Tique",
          points: [
            "• Examen soigneux de la peau après tout séjour en zone à risque pour détacher rapidement une tique fixée.",
            "• Retrait de la tique : utiliser un tire-tique, prendre la tique par le rostre (pièces buccales) contre la peau, effectuer des mouvements de rotation, puis désinfecter la zone après retrait.",
            "• Contrôle animal : prévenir l'infestation des chiens (réservoir principal) par un traitement régulier avec des médicaments anti-tiques."
          ]
        },
        {
          label: "3. Mesures Sanitaires",
          points: [
            "• La FBM est une maladie à déclaration obligatoire."
          ]
        }
      ],
      rawText: "FBM : Doxycycline 200 mg/j (5-7j ou 2j après apyrexie) ; alt Azithromycine. CI Doxy (<8 ans / grossesse) : Josamycine 50 mg/kg/j (E) ou 3 g/j (A) en 2 prises 8j. Retrait tique au tire-tique par le rostre + rotation + désinfection. DO."
    },
    {
      id: "inf-cat-11-brucellose",
      module: "Infectieux",
      title: "CAT N° 11 — Brucellose",
      context: "Traitement associé (≥ 2 molécules) et prolongé (≥ 6 semaines)",
      redFlags: "Adapter obligatoirement le schéma chez l'enfant < 8 ans et la femme enceinte (toxicité de la Doxycycline).",
      steps: [
        {
          label: "A. Traitement Standard (Brucellose Aiguë Septicémique)",
          points: [
            "• Doxycycline (principal ATB) : 200 mg/j en 1 prise, per os (PO), pendant 6 semaines.",
            "• Rifampicine (réduit les rechutes) : 600–900 mg/j en 1 prise, per os (PO), pendant 6 semaines.",
            "• Alternative de 2e intention : Doxycycline (6 semaines) + Gentamicine (80 mg/12h en 2 injections IM) pendant 1 à 2 semaines (10–15 jours)."
          ]
        },
        {
          label: "B. Durées Spécifiques (Formes Focalisées)",
          points: [
            "• Brucellose focalisée (ostéo-articulaire) : Doxycycline + Rifampicine pendant 3 mois.",
            "• Neurobrucellose : Doxycycline + Rifampicine pendant 6 mois.",
            "• Brucellose chronique : pas de traitement antibiotique."
          ]
        },
        {
          label: "C. Cas Particuliers (Adaptation des ATB)",
          points: [
            "• Enfant < 8 ans : Rifampicine (25 mg/kg/j) + Amoxicilline (50 mg/kg/j) ou Co-trimoxazole — durée 6 à 8 semaines.",
            "• Enfant 8–15 ans : Rifampicine (25 mg/kg/j) + Doxycycline (4 mg/kg/j).",
            "• Femme enceinte : Rifampicine (900 mg/j) + Amoxicilline (2–4 g/j) ou Bactrim — durée 6 à 8 semaines."
          ]
        }
      ],
      rawText: "Brucellose : Doxycycline 200 mg/j + Rifampicine 600-900 mg/j PO 6 sem (alt Doxy + Genta 10-15j). Ostéo-articulaire 3 mois, neurobrucellose 6 mois, chronique pas d'ATB. <8 ans / enceinte : Rifampicine + Amoxicilline (ou Bactrim) 6-8 sem."
    },
    {
      id: "inf-cat-12-leptospirose",
      module: "Infectieux",
      title: "CAT N° 12 — Leptospirose",
      context: "Traitement d'autant plus efficace si débuté avant J4",
      redFlags: "Formes sévères (Maladie de Weil) : épuration extra-rénale continue précoce si IRA/rhabdomyolyse, ventilation si SDRA, transfusion si hémorragies massives, vasopresseurs si choc.",
      steps: [
        {
          label: "A. Antibiothérapie Spécifique",
          points: [
            "Plus efficace si débutée précocement (avant le 4e jour).",
            "• Formes non sévères : Doxycycline 200 mg/j (si TRT < 3 jours) OU Amoxicilline 100 mg/kg/j — PO ou IVD/PO — 7 jours (ou 7 à 10 jours).",
            "• Formes sévères (hospitalisation) : Ceftriaxone 1 g/j OU Pénicilline G 6–10 MUI/j OU Amoxicilline — perfusion IV — 7 à 10 jours."
          ]
        },
        {
          label: "B. Traitement Symptomatique (Soutien — Maladie de Weil)",
          points: [
            "Traitement symptomatique très important (+++) dans les formes sévères :",
            "• Insuffisance rénale sévère / Rhabdomyolyse : épuration extra-rénale continue très précoce.",
            "• Atteinte pulmonaire grave (SDRA) : ventilation mécanique.",
            "• Hémorragies massives : transfusion (PFC, culots, plaquettes).",
            "• Choc cardio-vasculaire : drogues vasoactives."
          ]
        },
        {
          label: "C. Prophylaxie Post-Exposition (Chimioprophylaxie)",
          points: [
            "• Molécule : Doxycycline 200 mg par semaine.",
            "• Indication : petits groupes exposés (ex : militaires), efficacité 95 %."
          ]
        }
      ],
      rawText: "Leptospirose (<J4) : non sévère = Doxy 200 mg/j ou Amox 100 mg/kg/j 7-10j ; sévère = Ceftriaxone 1g/j ou Péni G 6-10 MUI/j IV 7-10j. Maladie de Weil : EER précoce, ventilation, transfusion, drogues vasoactives. Prophylaxie : Doxy 200 mg/semaine."
    },
    {
      id: "inf-cat-13-diphterie",
      module: "Infectieux",
      title: "CAT N° 13 — Diphtérie",
      context: "Urgence thérapeutique & sanitaire — DO",
      redFlags: "Initier la sérothérapie antidiphtérique (SAD) dès une forte suspicion clinique sans attendre la biologie. Risque vital : myocardite (ECG biquotidien dès J2) et croup.",
      steps: [
        {
          label: "A1. Sérothérapie Antidiphtérique (SAD)",
          points: [
            "Initiée devant une forte suspicion clinique (diagnostic de présomption), sans attendre les résultats biologiques. Agit uniquement sur la toxine circulante.",
            "• Formes pharyngées ou laryngées (< 48h) : 20 000 à 40 000 UI — IM (légères/modérées) ou IV (test de sensibilité de Besredka avant injection ; en IV : diluée dans sérum physiologique, perfusée sur 2 à 4 heures).",
            "• Formes nasopharyngées : 40 000 à 60 000 UI IV (même dose chez l'enfant).",
            "• Formes extensives (ou > 72h) : 80 000 à 100 000 UI IV."
          ]
        },
        {
          label: "A2. Antibiothérapie (ATB)",
          points: [
            "Vise l'éradication du foyer bactérien toxinogène. Durée : non précisée dans la source, mais jusqu'à négativation des prélèvements.",
            "• Pénicilline G (IV) / Pénicilline V (relais oral) : Adulte 2 MUI/j (3 à 4 prises en IVL) | Enfant 100 000 UI/kg/j.",
            "• Amoxicilline (IV puis relais oral) : Adulte 3 g/24h | Enfant 50 mg/kg/24h.",
            "• Si allergie : Macrolides (ex : Érythromycine 50 mg/kg/24h chez l'enfant)."
          ]
        },
        {
          label: "B. Traitement Adjuvant et Surveillance",
          points: [
            "• Repos strict au lit pendant 15 jours.",
            "• Surveillance clinique et recherche des complications.",
            "• ECG biquotidien (dès le 2e jour) pour détecter les anomalies électriques (élément péjoratif) en cas de myocardite.",
            "• Complications : tonique cardiaque (myocardite), trachéotomie et/ou ventilation assistée (croup), corticothérapie (dyspnée du croup)."
          ]
        },
        {
          label: "C. Mesures Sanitaires et Prophylaxie",
          points: [
            "• Déclaration obligatoire.",
            "• Isolement respiratoire du malade jusqu'à la fin du traitement ATB ET négativation de 2 prélèvements nasopharyngés à 24h d'intervalle.",
            "• Vaccination après guérison (la diphtérie n'immunise pas) : 3 doses à J1, J3, J15. Si la SAD a été administrée, vaccination 3 mois après.",
            "• Antibioprophylaxie des contacts étroits : ATB de 7 jours par Amoxicilline ou Macrolide. Vérification et mise à jour du statut vaccinal de l'entourage."
          ]
        }
      ],
      rawText: "Diphtérie : SAD sans attendre bio (Besredka) : 20-40k UI (<48h), 40-60k UI (nasopharyngée), 80-100k UI (extensive/>72h). ATB Péni G/Amox (ou macrolide). Repos 15j, ECG x2/j dès J2. DO, isolement jusqu'à 2 prélèvements négatifs à 24h, vaccin après guérison (ou +3 mois si SAD), prophylaxie contacts 7j."
    },
    {
      id: "inf-cat-14-tetanos",
      module: "Infectieux",
      title: "CAT N° 14 — Tétanos",
      context: "Hospitalisation en réanimation dès le diagnostic",
      redFlags: "Pronostic vital engagé par atteinte des muscles respiratoires et syndrome dysautonomique. Traiter la porte d'entrée APRÈS l'antitoxine.",
      steps: [
        {
          label: "A. Principes de Traitement Curatif (USI / Réanimation)",
          points: [
            "• Neutraliser la toxine circulante (immunisation passive) : Immunoglobuline humaine tétanique IM — dose minimale 250 UI (doublée à 500 UI si plaie à haut risque, blessure > 24h ou adulte > 80 kg).",
            "• Éradiquer le foyer bactérien (ATB anti-anaérobie) : Métronidazole 500 mg IV/8h pendant 7 à 10 jours (alternative : Pénicilline G 5–10 MUI/j).",
            "• Éliminer la porte d'entrée (après antitoxine) : traitement chirurgical (mise à plat, débridement, nettoyage, désinfection à l'eau oxygénée, excision des tissus nécrosés).",
            "• Assurer l'immunité future (la maladie n'immunise pas) : vaccin antitétanique (1ère dose avec le sérum, 2e à 1 mois, 3e à 1 an)."
          ]
        },
        {
          label: "B. Traitement Symptomatique",
          points: [
            "• Relaxation musculaire & spasmes : Benzodiazépines (Diazépam/Valium®) produit de choix, 15 à 100 mg/h ; curares dans les formes sévères.",
            "• Soutien respiratoire : intubation (voie nasotrachéale) ; trachéotomie limitée aux troubles de la déglutition, encombrement bronchique et spasmes de la glotte.",
            "• Syndrome dysautonomique (instabilité neurovégétative) : Magnésium 4 g en bolus puis 2 à 3 g/h en perfusion IV continue ; opiacés (Morphine, Fentanyl) et benzodiazépines."
          ]
        },
        {
          label: "C. Plaie Tétanigène (Prophylaxie Post-Exposition)",
          points: [
            "Selon le risque de la plaie (modéré : mineure | important : étendue, souillée, brûlure) et le statut vaccinal :",
            "• Complète et certaine, dernier rappel < 5 ans : Rien (modéré) | Rien (important).",
            "• Complète et certaine, dernier rappel 5 à 10 ans : Rien (modéré) | Rappel (important).",
            "• Complète et certaine, dernier rappel > 10 ans : Rappel (modéré) | Rappel + Ig 250 UI (important).",
            "• Vaccination incomplète ou douteuse : Vaccin + Ig 250 UI (modéré) | Vaccin + Ig 500 UI (important)."
          ]
        }
      ],
      rawText: "Tétanos (réa) : Ig humaine 250 UI (500 si haut risque/>24h/>80kg) + Métronidazole 500mg IV/8h 7-10j + parage après sérum + vaccin (J0, M1, A1). Diazépam 15-100 mg/h, curares, intubation/trachéo, MgSO4 4g puis 2-3g/h. Prophylaxie plaie selon rappel (<5, 5-10, >10 ans, douteuse)."
    },
    {
      id: "inf-cat-15-diarrhees-tiac",
      module: "Infectieux",
      title: "CAT N° 15 — Diarrhées Infectieuses / TIAC",
      context: "Réhydratation & antibiothérapie ciblée",
      redFlags: "Voie IV indispensable si déshydratation aiguë (DHA) ≥ 10 %, vomissements, signes de collapsus ou troubles de la conscience.",
      steps: [
        {
          label: "1. Réhydratation (Essentiel du Traitement)",
          points: [
            "• Voie orale : essentiel du traitement (formes non sévères) — apports sodés et sucrés.",
            "• Voie IV : DHA ≥ 10 %, vomissements, signes de collapsus, troubles de la conscience — 100 à 120 ml/kg administrés sur les 6 premières heures."
          ]
        },
        {
          label: "2. Antibiothérapie Spécifique",
          points: [
            "Inutile en 1ère intention dans la majorité des cas, sauf diarrhées invasives, terrain fragile ou persistance/aggravation > 3 jours :",
            "• Salmonella : Fluoroquinolone 5 jours (alternatives : Bactrim, C3G).",
            "• Shigella : Fluoroquinolone 5 jours (alternatives : Bactrim, C3G, Aminopénicilline).",
            "• Campylobacter : Macrolides 14 jours (alternative : Fluoroquinolones).",
            "• Y. enterocolitica : Doxycycline 10 jours (alternatives : Bactrim, Fluoroquinolones).",
            "• Clostridium difficile : Métronidazole 10 jours (alternative : Vancomycine).",
            "• Vibrio cholerae : Doxycycline 3 jours (alternative : Bactrim)."
          ]
        },
        {
          label: "3. Traitement Symptomatique et Mesures Adjuvantes",
          points: [
            "• Antispasmodiques et pansements (adsorbants) : autorisés.",
            "• Antiémétiques (peu d'intérêt si réhydratation orale) et antipyrétiques (si fièvre).",
            "• Réalimentation sélective : à privilégier (yaourts, riz, carottes cuites, bananes, pâtes) ; à éviter (crudités, fruits, laitages)."
          ]
        }
      ],
      rawText: "Diarrhées infectieuses / TIAC : Réhydratation PO ou IV (DHA >=10% : 100-120 ml/kg sur 6h). ATB selon germe si invasive/terrain/>3j (Salmo/Shigella FQ 5j, Campy Macrolide 14j, Yersinia Doxy 10j, C. diff Métro 10j, Choléra Doxy 3j). Réalimentation sélective."
    },
    {
      id: "inf-cat-16-coqueluche",
      module: "Infectieux",
      title: "CAT N° 16 — Coqueluche",
      context: "Hautement contagieuse — Grave chez le nouveau-né — DO",
      redFlags: "Risque de quintes asphyxiantes chez le nourrisson : position ½ assise, oxygénothérapie, intubation/ventilation artificielle.",
      steps: [
        {
          label: "A. Traitement Curatif et Soutien",
          points: [
            "• Antibiothérapie (but : réduire la contagiosité ; inefficace sur les quintes déclarées) — Macrolides 1ère intention :",
            "– Érythromycine (référence) : Enfant 50 mg/kg/24h | Adulte 2 g/24h — durée 14 jours.",
            "– Azithromycine (schéma court) : J1 dose de charge (10 mg/kg ou 500 mg), puis 5 mg/kg ou 250 mg/j pendant 4 jours (total 5 jours).",
            "• Soutien respiratoire (nourrisson grave) : position ½ assise, oxygénothérapie ; intubation et ventilation artificielle si quintes asphyxiantes.",
            "• Traitement adjuvant : corticoïdes par voie générale dans les formes sévères pour réduire l'intensité des quintes."
          ]
        },
        {
          label: "B. Mesures Sanitaires et Prophylaxie",
          points: [
            "• Hospitalisation des enfants en bas âge et déclaration obligatoire.",
            "• Isolement : contagieux jusqu'à 5 jours (3 jours si Azithromycine) après début de l'ATB efficace, ou 21 jours après début de la toux sans traitement.",
            "• Antibioprophylaxie (Macrolides, schéma identique au curatif) : la plus précoce possible, max 21 jours après le dernier contact ; cible les contacts proches (nourrissons non/mal vaccinés, femmes enceintes, parents de nourrissons non vaccinés).",
            "• Vaccination : rattrapage pour les sujets non vaccinés (la coqueluche est non immunisante)."
          ]
        }
      ],
      rawText: "Coqueluche : Macrolides (Érythromycine 14j ou Azithromycine 5j). Nourrisson grave : 1/2 assise, O2, intubation si asphyxie, corticoïdes. DO, isolement 5j (3j Azithro, 21j sans TRT), antibioprophylaxie contacts <=21j, rattrapage vaccinal."
    },
    {
      id: "inf-cat-17-rage",
      module: "Infectieux",
      title: "CAT N° 17 — La Rage : CAT après exposition",
      context: "Prévention post-exposition immédiate",
      redFlags: "Catégorie III (face, tête, cou, mains, pieds, OGE, morsure profonde/multiple, muqueuses, animal sauvage) = Immunoglobulines + Vaccin immédiatement.",
      steps: [
        {
          label: "Étape 1 — Traitement Local (Obligatoire)",
          points: [
            "1. Lavage : au savon de Marseille.",
            "2. Rinçage : à l'eau sous un jet pendant au moins 15 minutes.",
            "3. Désinfection : rinçage à l'eau javellisée à 12°, puis application d'alcool à 70°, solution d'alcool iodé ou polyvidone iodée. Si muqueuse : lavage abondant à l'eau ou sérum physiologique.",
            "4. Suture : éviter de suturer dans la mesure du possible. Si inévitable, suturer après infiltration des immunoglobulines dans toute la plaie et après soins locaux."
          ]
        },
        {
          label: "Étape 2 — Traitements Associés",
          points: [
            "• Antibiotique : prévention d'une infection bactérienne (cycline ou Amoxicilline-Acide clavulanique) pendant 5 à 10 jours.",
            "• Tétanos : vérifier l'immunité antitétanique du patient.",
            "• Observation animale : mettre l'animal mordeur sous observation vétérinaire (fixée à 14 jours)."
          ]
        },
        {
          label: "Étape 3 — Sérovaccination selon la Catégorie",
          points: [
            "• Catégorie I (léchage sur peau saine, sans blessure) : aucun traitement.",
            "• Catégorie II (léchage sur peau lésée, morsures/griffures bénignes hors tête, extrémités, OGE) : Vaccin immédiatement.",
            "• Catégorie III (face, tête, cou, mains, pieds, OGE ; morsure profonde ou multiple ; léchage/contamination muqueuses ; morsure par animal sauvage) : Immunoglobulines + Vaccin immédiatement.",
            "• Arrêt du TRT (Cat II & III) : si l'animal est en bonne santé après 10 jours d'observation."
          ]
        },
        {
          label: "Doses, Protocoles & Cas Particuliers",
          points: [
            "• Immunoglobulines anti-rabiques : origine humaine 20 UI/kg (non disponibles en Algérie) ; origine équine 40 UI/kg. Injection locale dans la blessure + le reste en IM.",
            "• Vaccin anti-rabique (IM dans la région deltoïdienne, culture cellulaire) :",
            "– ESSEN : J0, J3, J7, J14, J28 (obligatoire chez l'immunodéprimé, avec immunoglobulines).",
            "– ZAGREB : 2 injections en 2 sites différents à J0, 1 injection à J7, 1 injection à J21.",
            "• Cas particuliers : morsure par animal sauvage → sérovaccination (Ig + vaccin) ; morsure de rongeur → vaccination sans sérothérapie."
          ]
        }
      ],
      rawText: "Rage : lavage savon Marseille + rinçage 15 min + javel 12° / alcool 70° / polyvidone, éviter suture. ATB 5-10j + tétanos + observation animale 14j (arrêt TRT si sain à J10). Cat I rien, Cat II vaccin, Cat III Ig (équine 40 UI/kg) + vaccin (ESSEN J0-3-7-14-28 ou ZAGREB 2xJ0-J7-J21)."
    },
    {
      id: "inf-cat-18-amoebose",
      module: "Infectieux",
      title: "CAT N° 18 — Amoebose : Traitement curatif",
      context: "Antiamibiens tissulaires + relais de contact",
      redFlags: "Abcès hépatique collecté = ponctions échoguidées associées au Métronidazole. Toujours associer un antiamibien de contact après la forme colique aiguë ou hépatique non collectée.",
      steps: [
        {
          label: "1. Classes d'Antiamibiens",
          points: [
            "• Antiamibiens tissulaires : agissent sur les formes végétatives (trophozoïtes) dans les tissus (ex : foie) — Nitro-5-imidazolés (Métronidazole, Tinidazole, Ornidazole, Secnidazole).",
            "• Antiamibiens de contact : agissent directement sur les kystes dans le côlon — Tiliquinol/Tilbroquinol (Intetrix®), Paromomycine (HUMATIN®)."
          ]
        },
        {
          label: "2. Protocoles par Forme Clinique",
          points: [
            "• Amoebose colique aiguë : Métronidazole PO 500 mg × 3/j (A) / 30 mg/kg/j (E) pendant 7 à 10 jours, PUIS antiamibien de contact (Intetrix®) pendant 10 jours.",
            "• Amoebome (colite granulomateuse) : Métronidazole PO 1,5 à 2 g/j pendant 10 à 20 jours + surveillance endoscopique.",
            "• Amoebose hépatique non collectée : Métronidazole PO (similaire à la forme aiguë) pendant 7 à 10 jours, PUIS Intetrix® pendant 10 jours.",
            "• Amoebose hépatique (abcès collecté) : Métronidazole IV ou PO + ponctions échoguidées.",
            "• Amoebose pleuro-pulmonaire : Métronidazole injectable ou PO 1,5 à 2 g/j pendant 10 à 15 jours + drainage si pleurésie/pyothorax."
          ]
        }
      ],
      rawText: "Amoebose : Tissulaires (Métronidazole) + Contact (Intetrix 10j). Colique aiguë : Métro 500mg x3/j (E 30mg/kg/j) 7-10j puis Intetrix 10j. Amoebome : 1,5-2g/j 10-20j. Hépatique collectée : IV/PO + ponctions échoguidées. Pleuro-pulmonaire : 1,5-2g/j 10-15j + drainage."
    },
    {
      id: "inf-cat-19-paludisme",
      module: "Infectieux",
      title: "CAT N° 19 — Paludisme (Malaria) : Traitement",
      context: "Accès simple vs Paludisme grave (USI)",
      redFlags: "Paludisme grave (neuro-paludisme) : hospitalisation en USI et traitement injectable dans les 24h (Artésunate IV en 1er choix), suivi d'un relais oral OBLIGATOIRE.",
      steps: [
        {
          label: "A. Accès de Paludisme Simple",
          points: [
            "• Thérapeutique commune (toutes espèces) : Artéméther-Luméfantrine (cp 20/120 mg). Règle mémotechnique « 423 » (si > 35 kg) : 4 cp, 2 fois/j, pendant 3 jours.",
            "• Thérapeutique spécifique selon l'espèce :",
            "– Plasmodium falciparum (P.F) : Primaquine cp (15 mg ou 10 mg) en 1 seule dose pendant 1 jour.",
            "– P. vivax (P.V) & P. ovale (P.O) : Primaquine 0,25 mg/kg/j cp pendant 14 jours.",
            "– P. malariae (P.M) & P. knowlesi (P.K) : pas de deuxième thérapie.",
            "• Alternatives : Quinine (P.F) 8 mg/kg × 3/j pendant 7 jours ; Chloroquine (P.V, P.O, P.M, P.K) pendant 3 jours (J1 et J2 : 10 mg/kg/j ; J3 : 5 mg/kg/j)."
          ]
        },
        {
          label: "B. Paludisme Grave (Neuro-paludisme)",
          points: [
            "Prise en charge initiale : USI + traitement dans les 24h.",
            "• Traitement de choix — Artésunate injectable (IV de préférence) : 2,4 mg/kg à H0, H12 et H24, puis 1 fois/j jusqu'à la reprise orale.",
            "• Alternative — Quinine base (perfusion IV lente sur 4h) : dose de charge 16 mg/kg, dose d'entretien 8 mg/kg toutes les 8 heures (durée max : 7 jours).",
            "• Relais oral OBLIGATOIRE dans les deux cas : Artéméther-Luméfantrine en comprimés pendant 3 jours."
          ]
        },
        {
          label: "C. Cas Particulier : Femme Enceinte",
          points: [
            "• Accès simple P.F : 1er trimestre = Quinine PO + Clindamycine injectable (7 jours) | 2e et 3e trimestres = Artéméther-Luméfantrine PO.",
            "• Accès grave (toutes espèces) : 1er, 2e et 3e trimestres = Artésunate IV (choix) ou Quinine IV (alternative)."
          ]
        }
      ],
      rawText: "Paludisme : Simple = Artéméther-Luméfantrine 4 cp x2/j 3j (+ Primaquine DU si PF, 14j si PV/PO). Grave = USI <24h, Artésunate IV 2,4 mg/kg H0-H12-H24 puis /j (alt Quinine 16 puis 8 mg/kg/8h) + relais oral OBLIGATOIRE 3j. Enceinte T1 simple PF = Quinine + Clindamycine."
    },
    {
      id: "inf-cat-20-toxoplasmose",
      module: "Infectieux",
      title: "CAT N° 20 — Toxoplasmose : Traitement curatif",
      context: "Immunocompétent vs Immunodéprimé",
      redFlags: "Associer systématiquement l'Acide Folinique au couple Pyriméthamine + Sulfadiazine pour prévenir la toxicité hématologique.",
      steps: [
        {
          label: "A. Toxoplasmose Acquise (Immunocompétent)",
          points: [
            "• Primo-infection chez le sujet immunocompétent : pas de traitement. L'évolution est en règle bénigne sans séquelles."
          ]
        },
        {
          label: "B. Toxoplasmose chez l'Immunodéprimé (ID)",
          points: [
            "• Toxoplasmose cérébrale / forme disséminée (ID) : Pyriméthamine (100 mg/j à J1 puis 50–75 mg/j) + Sulfadiazine (4–6 g/j PO) + Acide Folinique (ou Bactrim). Durée : 6 semaines, suivie d'un traitement d'entretien.",
            "• Choriorétinite : même traitement ID + Prednisone (1 mg/kg/j) pendant 6 semaines."
          ]
        },
        {
          label: "C. Prévention (Prophylaxie chez l'ID séropositif)",
          points: [
            "• Infection VIH (CD4 < 200) : Cotrimoxazole 1 cp/jour."
          ]
        }
      ],
      rawText: "Toxoplasmose : Immunocompétent = abstention. ID cérébrale/disséminée = Pyriméthamine (100mg J1 puis 50-75mg/j) + Sulfadiazine (4-6g/j) + Acide folinique (ou Bactrim) 6 sem + entretien. Choriorétinite = idem + Prednisone 1 mg/kg/j 6 sem. Prophylaxie VIH CD4<200 = Cotrimoxazole 1 cp/j."
    },
    {
      id: "inf-cat-21-vih",
      module: "Infectieux",
      title: "CAT N° 21 — Infection à VIH (Simplifiée)",
      context: "Urgence diagnostique et thérapeutique",
      redFlags: "Débuter le traitement ARV immédiatement pour tout patient séropositif quel que soit le taux de CD4. PEP : trithérapie dans les 48 h pendant 28 jours.",
      steps: [
        {
          label: "1. Traitement Antirétroviral (ARV — 1ère ligne)",
          points: [
            "Objectifs : indétectabilité de la charge virale (< 50 copies/mL) et immunorestoration (CD4 > 500/mm³). Traitement immédiat quel que soit le taux de CD4.",
            "Trithérapie combinant :",
            "• Base — 2 INTI : Truvada (Ténofovir + Emtricitabine) ou Kivexa (Abacavir + Lamivudine).",
            "• 3e molécule la plus utilisée — + INI : Dolutégravir (DLG) ou Raltégravir (Raltg).",
            "• Ou si résistance / comorbidité — + IP/r : Lopinavir/ritonavir (LPV/r) ou Atazanavir/ritonavir (ATV/r)."
          ]
        },
        {
          label: "2. Traitement Curatif des Infections Opportunistes (IO)",
          points: [
            "• Pneumocystose (CD4 < 200) : TMP-SMX (Cotrimoxazole) forte dose pendant 21 jours.",
            "• Toxoplasmose cérébrale (CD4 < 200) : Pyriméthamine + Sulfadiazine + Acide folinique pendant 6 semaines.",
            "• Tuberculose (CD4 < 400) : RHZE (2 mois) puis RH (4 mois), avec ajustement nécessaire avec les ARV.",
            "• Candidose œsophagienne (CD4 < 200) : Fluconazole pendant 14–21 jours.",
            "• Infection à CMV (rétinite) : Ganciclovir IV."
          ]
        },
        {
          label: "3. Prévention Médicamenteuse (Non Séropositif)",
          points: [
            "• PrEP (prophylaxie pré-exposition) : Ténofovir/Emtricitabine (quotidien ou à la demande).",
            "• PEP (prophylaxie post-exposition) : trithérapie débutée dans les 48h après l'exposition, prise pendant 28 jours."
          ]
        }
      ],
      rawText: "VIH : ARV immédiat quel que soit CD4 (CV<50, CD4>500). Trithérapie 2 INTI (Truvada/Kivexa) + INI (DLG/Raltg) ou IP/r. IO : Pneumocystose (TMP-SMX 21j), Toxo (6 sem), TB (2RHZE/4RH), Candidose œso (Fluconazole 14-21j), CMV (Ganciclovir IV). PrEP & PEP (<48h, 28j)."
    },
    {
      id: "inf-cat-22-rubeole",
      module: "Infectieux",
      title: "CAT N° 22 — Rubéole",
      context: "Risque d'embryofœtopathie chez la femme enceinte",
      redFlags: "Vaccin vivant atténué (ROR) formellement contre-indiqué chez la femme enceinte et l'immunodéprimé.",
      steps: [
        {
          label: "A. Rubéole Acquise — Traitement & Diagnostic",
          points: [
            "• Pas de traitement spécifique de la rubéole ; traitement uniquement symptomatique ++.",
            "• Évolution généralement bénigne. Clinique orientante mais certitude sérologique, surtout chez la femme enceinte."
          ]
        },
        {
          label: "B. CAT Spécifique : Femme Enceinte",
          points: [
            "La sérologie est obligatoire pendant la grossesse (systématique au début).",
            "• Séronégative (IgM et IgG négatifs) : contrôler à 18–20 SA → vaccination post-partum.",
            "• Primo-infection (séroconversion ou IgM+ sans IgG stables) : si < 18 SA, amniocentèse 5 semaines après + échographie mensuelle. Si < 13 SA : Interruption Médicale de Grossesse (IMG) possible."
          ]
        },
        {
          label: "C. Prévention (Vaccination)",
          points: [
            "• Type : vaccin vivant atténué, administration en sous-cutané (SC).",
            "• Efficacité : 95 % de séroconversion en 2 à 4 semaines.",
            "• Programme : vaccin ROR (Rougeole-Oreillons-Rubéole) au PEV depuis 2015 — schéma 2 doses (11 mois et 18 mois).",
            "• Contre-indications : femme enceinte et immunodépression."
          ]
        }
      ],
      rawText: "Rubéole : TRT symptomatique. Enceinte séronégative -> contrôle 18-20 SA + vaccin post-partum. Primo-infection <18 SA -> amniocentèse +5 sem + écho mensuelle (<13 SA : IMG possible). ROR vivant atténué SC (11 et 18 mois), CI grossesse & ID."
    },
    {
      id: "inf-cat-23-mni",
      module: "Infectieux",
      title: "CAT N° 23 — Mononucléose Infectieuse (MNI)",
      context: "Virus Epstein-Barr (EBV)",
      redFlags: "Pénicillines A à proscrire (éruption dans 90 % des cas à J9–J11). Arrêt du sport obligatoire (risque de rupture splénique).",
      steps: [
        {
          label: "A. Formes Communes (Majorité des cas)",
          points: [
            "• Repos strict en phase aiguë et arrêt du sport (risque de rupture splénique).",
            "• Mesures hygiéno-diététiques : antiseptiques pharyngés, nasaux, oculaires.",
            "• Antibiotiques inutiles.",
            "• Pénicillines A à proscrire : entraînent une éruption cutanée dans 90 % des cas au 9e–11e jour (pas une allergie vraie, mais grande valeur diagnostique)."
          ]
        },
        {
          label: "B. Formes Évoluées / Compliquées",
          points: [
            "• Indications : tuméfaction amygdalienne ou œdème pharyngé gênant respiration et déglutition ; complications hématologiques (anémie hémolytique, thrombopénie sévère), neurologiques ou cardiaques.",
            "• Traitement : corticothérapie — Prednisone 1 mg/kg/j pendant 10 jours per os."
          ]
        },
        {
          label: "C. Traitement Préventif",
          points: [
            "• Pas de vaccin ni d'immunoglobulines spécifiques anti-EBV.",
            "• Règles d'hygiène (virus fragile).",
            "• Sélection des donneurs séronégatifs de tissus ou d'organes."
          ]
        }
      ],
      rawText: "MNI (EBV) : repos + arrêt sport (rupture rate), pas d'ATB, proscrire Pénicillines A (éruption 90% J9-11). Complications (dyspnée/hémato/neuro/cardio) : Prednisone 1 mg/kg/j PO 10j. Pas de vaccin."
    },
    {
      id: "inf-cat-24-vzv",
      module: "Infectieux",
      title: "CAT N° 24 — Varicelle et Zona (VZV)",
      context: "Primo-infection (varicelle) & réactivation (zona)",
      redFlags: "Varicelle : Aspirine et AINS formellement contre-indiqués (syndrome de Reye). Zona ophtalmique = urgence ; antiviral avant la 72e heure.",
      steps: [
        {
          label: "1. Varicelle — Symptomatique & Complications",
          points: [
            "• Interdictions formelles : Aspirine et AINS contre-indiqués (risque de syndrome de Reye).",
            "• Soins de support : anti-histaminiques (prurit ++), bains quotidiens, ongles coupés et propres (éviter surinfection), ne pas appliquer de topiques locaux.",
            "• Surinfection bactérienne (cellulite, fasciite) : antibiotique anti-staphylococcique.",
            "• Prophylaxie : éviction scolaire et isolement strict en milieu hospitalier."
          ]
        },
        {
          label: "2. Varicelle — Antiviral (Aciclovir)",
          points: [
            "Réservé aux cas à risque (non nécessaire dans la forme commune de l'enfant immunocompétent) :",
            "• Indications : sujet immunodéprimé (ID), femme enceinte, nouveau-né (surtout si mère atteinte 5 j avant ou 2 j après l'accouchement), adulte (forme plus grave).",
            "• Protocole (Aciclovir injectable) : 10 à 15 mg/kg / 8h pendant 7 à 10 jours."
          ]
        },
        {
          label: "3. Zona — Antiviral (avant la 72e heure)",
          points: [
            "• Zona ophtalmique (urgence) : Aciclovir (Zovirax®) PO 800 mg, 5 cp/j pendant 7 jours OU Valaciclovir (Zelitrex®) PO 1 g × 3/j pendant 7 jours.",
            "• Prévention des algies post-zostériennes (APZ — > 50 ans ou facteurs de risque) : Valaciclovir (1 g × 3/j) ou Famciclovir (500 mg × 3/j) pendant 7 jours.",
            "• Patient immunodéprimé (ID) : Aciclovir injectable IV (posologie non précisée dans la source)."
          ]
        },
        {
          label: "4. Zona — Symptomatique, APZ & Vaccination",
          points: [
            "• Soins locaux : douches quotidiennes au savon dermatologique, application locale de Chlorhexidine aqueuse ; éviter talc, crèmes, pommades, gels, antibiotiques ou aciclovir locaux.",
            "• Douleur aiguë : antalgiques banals (paracétamol-codéine).",
            "• Algies post-zostériennes (APZ) : Amitriptyline (Elavil®) 75 mg/j, Carbamazépine (Tégrétol®) 400 à 1 200 mg/j, Gabapentine.",
            "• Vaccination : Zostavax (vivant atténué), sujets immunocompétents ≥ 50 ans ; contre-indiqué chez les immunodéprimés ; non disponible en Algérie."
          ]
        }
      ],
      rawText: "VZV : Varicelle (CI Aspirine/AINS ; Aciclovir IV 10-15 mg/kg/8h 7-10j si ID/enceinte/NN/adulte ; isolement). Zona (<H72) : ophtalmique Aciclovir 800mg x5/j ou Valaciclovir 1g x3/j 7j ; >50 ans Valaciclovir/Famciclovir 7j ; ID Aciclovir IV. Chlorhexidine aqueuse, APZ (Elavil/Tégrétol/Gabapentine). Zostavax >=50 ans (non dispo Algérie)."
    }
  ];

  const existingIds = new Set(
    window.MOON_Q_DATA.cat.map((item) => item && item.id).filter(Boolean)
  );

  for (const item of INFECTIEUX_CAT_BATCH) {
    if (item && item.id && !existingIds.has(item.id)) {
      window.MOON_Q_DATA.cat.push(item);
      existingIds.add(item.id);
    }
  }
})();
