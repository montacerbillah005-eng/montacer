/* ==========================================================================
   Moon Q — Hématologie Dataset (CAT ECOS — Mode Étude / Contenu Intégral)
   File: js/data-hemato.js
   ========================================================================== */

(function initHematoDataset() {
  const HEMATO_CAT_BATCH = [
    {
      id: "hemato-cat-01-fbm",
      module: "Hémato",
      title: "CAT N° 01 — Fièvre Boutonneuse Méditerranéenne (FBM)",
      context: "Série CAT Zabarjady — Hématologie (pp. 1–5)",
      redFlags: "Forme grave ataxo-adynamique/hémorragique (sujet âgé), purpura des membres inférieurs, immunodépression, déficit en G6PD, éthylisme, retard diagnostique (mortalité jusqu'à 32% dans les formes graves).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "État civil : adulte 20-40 ans (forme commune), sujet âgé (forme grave ataxo-adynamique et hémorragique), enfant (forme bénigne, ADP et SPM+++, tache noire au cuir chevelu), homme +++, profession (élevage de chien, travail/activité forestière), vie ou voyage en zone endémique.",
            "Habitudes toxiques : éthylisme (facteur de gravité). ATCD : immunodépression, déficit en G6PD.",
            "Histoire de la maladie : mai à octobre, tique brune du chien (Rhipicephalus sanguineus), incubation 3-16 j (20 h de transmission), début brutal, fièvre 39°C-40°C, frissons, myalgies, céphalées violentes, rachialgies, asthénie, tache noire de Pieri (escarre)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Triade caractéristique : fièvre (39°C-40°C), escarre (tache noire de Pieri), éruption.",
            "Signes généraux : syndrome algique fébrile, anorexie, asthénie, dissociation pouls/T°, AEG.",
            "Examen cutané systématique : exanthème maculo-papuleux puis purpurique, paumes des mains et plantes des pieds, épargne la face, aspect de peau de léopard, éléments d'âge différent, énanthème.",
            "Autres : ADP satellites, atteintes systémiques (digestive, neurologique, cardio-vasculaire, pulmonaire, rénale, oculaire, thrombopénie fréquente)."
          ]
        },
        {
          label: "3. Examens complémentaires et bilans",
          points: [
            "Orientation/retentissement : NFS (normoleucocytose, leuconeutropénie, anémie, thrombopénie, hyperleucocytose si compliquée), VS/CRP peu élevées, LDH/transaminases parfois élevés, bilans viscéraux.",
            "Indirects : sérologie (ELISA, Western blot, hémagglutination). Directs : biopsie de l'escarre + IFD, culture, PCR.",
            "Diagnostic différentiel : avant éruption (infections fébriles aiguës) ; après éruption (rubéole, rougeole, syphilis, primo-infection VIH)."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Symptomatique : antalgiques, réhydratation, réanimation si forme grave.",
            "Curatif : Doxycycline (adulte 200 mg/j ; enfant > 8 ans 4 mg/kg/j max 100 mg/j ; CI < 8 ans et grossesse ; prise unique si simple, 5-7 j ou 2 j après apyrexie si grave), Azithromycine (500 mg/j ou 10 mg/kg/j pendant 3 j), Josamicine (3 g/j ou 50 mg/kg/j pendant 8 j).",
            "Préventif : sensibilisation, inspection cutanée, répulsifs, vêtements longs, pas de chimioprophylaxie systématique."
          ]
        }
      ],
      rawText: "CAT N° 01 Fièvre Boutonneuse Méditerranéenne (FBM) — Interrogatoire, Examen clinique, Examens complémentaires, PEC (Doxycycline / Azithromycine / Josamicine)."
    },
    {
      id: "hemato-cat-02-anemie-ferriprive",
      module: "Hémato",
      title: "CAT N° 02 — Anémie Ferriprive",
      context: "Série CAT Zabarjady — Hématologie (pp. 6–8)",
      redFlags: "Rechercher systématiquement une étiologie hémorragique (digestive chez l'homme et la femme ménopausée, gynécologique chez la femme en âge de procréer).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Âge et sexe, régime alimentaire (malnutrition, régimes lactés exclusifs, consommation importante de thé), niveau socio-économique.",
            "ATCD : saignements chroniques (hémorroïdes, ulcères, cancers, fibrome, ménométrorragies, hématuries), malabsorption (résection digestive haute, MICI, maladie cœliaque), besoins augmentés (grossesse, allaitement)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Généraux : pâleur cutanéo-muqueuse, asthénie, dyspnée, polypnée, tachycardie, angor, souffle fonctionnel, vertiges.",
            "Sidropénie : koïlonychie, cheveux secs/cassants, perlèche, glossite atrophique, syndrome de Plummer-Vinson, syndrome de Pica (géophagie, trichophagie, pagophagie).",
            "Examen physique : cardio-vasculaire, cutanéo-muqueux, abdominal (SPM/HPM), neurologique."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "1ère intention : NFS (anémie microcytaire VGM < 80 fl, hypochrome CCMH < 32% / TGMH < 27 pg, arégénérative réticulocytes < 120 000/mm³, thrombocytose réactionnelle possible), frottis sanguin, bilan martial (fer sérique < 70 µg/dl, TIBC > 350 µg/dl, CS < 16%, ferritine < 12 µg/L).",
            "2ème intention : test thérapeutique (crise réticulocytaire J7-J14), endoscopies digestives haute/basse, échographie pelvienne."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Buts : corriger l'anémie, restaurer les réserves, traiter l'étiologie.",
            "Orale : sels de fer (100-200 mg/j fer élément adulte ; 5 mg/kg/j enfant) pendant 6 mois (2 mois correction + 4 mois réserves) ; selles noires, troubles digestifs.",
            "Parentérale (IV préférée) : malabsorption ou intolérance ; formule de Ganzoni.",
            "Surveillance : réticulocytes J7-J14, 1/2 déficit Hb à J21, correction anémie à 2 mois, disparition troubles trophiques 3-6 mois."
          ]
        }
      ],
      rawText: "CAT N° 02 Anémie Ferriprive — Interrogatoire, Clinique, NFS/Bilan martial, PEC orale/IV, Surveillance."
    },
    {
      id: "hemato-cat-03-anemie-megaloblastique",
      module: "Hémato",
      title: "CAT N° 03 — Anémie Mégaloblastique",
      context: "Série CAT Zabarjady — Hématologie (pp. 9–12)",
      redFlags: "Ne jamais administrer l'acide folique seul tant qu'une carence en vitamine B12 n'est pas exclue (risque d'aggravation des troubles neurologiques).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Âge/sexe (Biermer : femme > 40 ans), régimes (végétarien, lacté exclusif prolongé), alcoolisme chronique, médicaments (méthotrexate, triméthoprime, hydantoïne, gardénal, antituberculeux, néomycine, colchicine).",
            "ATCD : grossesse/allaitement, gastrectomie, Biermer, Crohn, maladie cœliaque, syndrome d'Imerslund, hypothyroïdie, cirrhose ; familiaux (malformations du tube neural)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Syndrome anémique (pâleur, asthénie, sub-ictère, SPM modérée possible).",
            "Digestif : glossite atrophique (glossite de Hunter), troubles dyspeptiques, diarrhée.",
            "Neuro-anémique (B12) : sclérose combinée de la moelle (syndrome cordonal postérieur, Romberg, syndrome pyramidal, Babinski bilatéral, hyperréflexie), troubles psy, hyperpigmentation."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "NFS : anémie macrocytaire VGM > 100 fl, normochrome, arégénérative, pancytopénie possible. Frottis : ovalocytes, corps de Jolly, PNN hypersegmentés, macrothrombocytes.",
            "Médullogramme : moelle riche bleue, mégaloblastes. Hémolyse intra-médullaire : bilirubine libre ↑, LDH ↑.",
            "2ème intention : folates sériques/érythrocytaires, Vit B12 sérique, tests thérapeutiques (commencer par B12 si doute), bilan Biermer (AC anti-FI, anti-cellules pariétales, FDH)."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Symptomatique : transfusion si anémie mal tolérée.",
            "Acide folique : 5 mg/j (adulte/nourrisson), 10 mg/j (enfant) pendant 2 mois (+ entretien si hémolyse chronique).",
            "Vitamine B12 (Biermer) : attaque 1000 µg/j IM pendant 2 mois, puis entretien 1 amp/mois à vie ; fibroscopie gastrique annuelle."
          ]
        }
      ],
      rawText: "CAT N° 03 Anémie Mégaloblastique — B12/B9, Biermer, Sclérose combinée, PEC."
    },
    {
      id: "hemato-cat-04-pti",
      module: "Hémato",
      title: "CAT N° 04 — Purpura Thrombopénique (PTI)",
      context: "Série CAT Zabarjady — Hématologie (pp. 13–15)",
      redFlags: "Bulles hémorragiques endo-buccales, hémorragies viscérales, troubles de conscience/flou visuel ; FO systématique si plaquettes ≤ 20 000/mm³.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Âge (adulte jeune 20-40 ans, enfant 4-10 ans), sexe (prédominance féminine adulte), médicaments (héparine, sulfamides, chimio), infections récentes (VIH, VHC, EBV, HP, COVID-19), maladies auto-immunes (lupus, Evans, SAPL), hépatopathie, carences, grossesse."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Absence de fièvre et d'AEG. Syndrome hémorragique cutanéo-muqueux (pétéchies, ecchymoses, vibices, épistaxis, gingivorragies, bulles hémorragiques).",
            "Absence de splénomégalie. Examen neurologique et ophtalmologique."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "NFS : thrombopénie < 100 000/mm³, Hb/GB normaux ou modérément altérés. Frottis : rares plaquettes, pas de blastes. Myélogramme : richesse normale, mégacaryocytes normaux. Hémostase : TCA/TP/fibrinogène normaux, TS allongé.",
            "2ème intention : sérologies virales, bilan immunologique (AAN, anti-DNA, APL), EPP/Ig, bilan hépatique."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Proscrire : AINS, AVK, héparines, injections IM. Transfusion plaquettaire uniquement si pronostic vital engagé.",
            "Urgence : bolus corticoïdes (15 mg/kg max 1 g), Ig IV (400 mg/kg/j 3-5 j).",
            "Si PLQ < 30 000/mm³ : 1ère ligne corticoïdes (1 mg/kg/j 3 semaines puis dégression) ; 2ème ligne Rituximab, Danazol, immunosuppresseurs ; 3ème ligne splénectomie (> 12 mois), ARTPO (Romiplostim, Eltrombopag)."
          ]
        }
      ],
      rawText: "CAT N° 04 PTI — Thrombopénie périphérique, Urgence hémorragique, Corticoïdes/IgIV/Rituximab/ARTPO."
    },
    {
      id: "hemato-cat-05-aplasies-medullaires",
      module: "Hémato",
      title: "CAT N° 05 — Cytopénies et Aplasies Médullaires",
      context: "Série CAT Zabarjady — Hématologie (pp. 16–19)",
      redFlags: "AMA sévère = urgence thérapeutique (critères de Camitta : cellularité < 25% + ≥ 2 critères : PN < 500, PLQ < 20 000, réticulocytes < 20 000/mm³).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Âge (acquise : adulte jeune ; Fanconi : 5-7 ans), médicaments (cotrimoxazole, AINS, carbimazole, psychotropes, chimio), toxiques (benzène, pesticides, radiations, ecstasy), infections, hémopathies, tumeurs, ATCD familiaux (Fanconi)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Syndrome d'insuffisance médullaire : anémie, thrombopénie, neutropénie (angine ulcéro-nécrotique). Signes de gravité : bulles jugales, baisse AV, saignements SNC.",
            "Absence de SPM, d'ADP et de douleurs osseuses. Fanconi : retard de croissance, anomalies des doigts, taches café au lait."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "NFS : pancytopénie arégénérative. Myélogramme : désertique/pauvre sans blastes. BOM : indispensable (aplasie/hypoplasie, élimine myélofibrose).",
            "2ème intention : caryotype (cassures chromosomiques), sérologies, B12/B9, bilan immunologique."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Symptomatique : CGR, plaquettes si saignement, prévention infectieuse, ATB large spectre si fièvre.",
            "AMA sévère : allogreffe CSH (< 40 ans avec donneur HLA compatible) ; sinon ATG + ciclosporine ± eltrombopag. Support : androgènes/Danazol.",
            "Fanconi : allogreffe d'emblée si possible."
          ]
        }
      ],
      rawText: "CAT N° 05 Aplasies Médullaires — Pancytopénie, BOM, Camitta, Allogreffe/ATG+Ciclosporine."
    },
    {
      id: "hemato-cat-06-coagulopathies-acquises",
      module: "Hémato",
      title: "CAT N° 06 — Coagulopathies Acquises",
      context: "Série CAT Zabarjady — Hématologie (pp. 20–24)",
      redFlags: "CIVD = urgence diagnostique et thérapeutique ; traitement étiologique urgent (notamment LAM 3).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Âge/sexe, AVK, toxiques (venin, scorpions), dénutrition, sepsis/COVID-19, obstétrique, chirurgie/polytraumatisme, cancers/LAM 3, hépatopathies, maladies auto-immunes, ATCD familiaux."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Syndrome hémorragique aigu, syndrome thrombotique (ischémie, nécrose digitale), défaillance multi-viscérale, hépatomégalie/splénomégalie."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "NFS (thrombopénie de consommation), hémostase (TCA et TQ allongés, fibrinogène ↓, facteurs ↓), fibrinolyse (PDF ↑, D-dimères ↑, complexes solubles).",
            "Critères CIVD, test de Koller (Vit K 10 mg IV x 3 j -> TP J4), bilan étiologique."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Étiologique (ATB, LAM 3), soins critiques, contre-indication gestes invasifs et antithrombotiques hors indications précises.",
            "Substitutif : plaquettes (> 50 000/mm³ ou saignement actif), PFC (20 ml/kg si TP < 40% et/ou fibrinogène < 1,5 g/L), héparine selon profil.",
            "Autres : IHC, hypovitaminose K, fibrinolyse primitive, hémophilie A acquise, COVID-19."
          ]
        }
      ],
      rawText: "CAT N° 06 Coagulopathies Acquises — CIVD, Koller, IHC, Vit K, PFC/Plaquettes."
    },
    {
      id: "hemato-cat-07-hemophilies",
      module: "Hémato",
      title: "CAT N° 07 — Hémophilies et Coagulopathies Congénitales",
      context: "Série CAT Zabarjady — Hématologie (pp. 25–29)",
      redFlags: "Interdiction stricte des injections IM, plâtres circulaires, aspirine et AINS ; pas de geste invasif sans substitution préalable.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Révélation selon sévérité, transmission récessive liée à l'X (garçons symptomatiques, filles conductrices ; mutations spontanées ~30%), hémarthroses/hématomes, inhibiteurs (ACC), sérologies virales."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Hémarthroses (genoux, coudes, chevilles ; articulation cible, arthropathie), hématomes superficiels/profonds, hémorragies extériorisées, anémie."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Hémostase : TQ normal, TCA allongé. Certitude : dosage facteurs VIII et IX (< 1% grave, 1-5% modérée, 5-40% légère).",
            "Diagnostic différentiel : maladie de Willebrand (TS ↑, TCA ↑, TQ normal, FVW), déficit XI, déficits II/V/VII/X."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Carte d'hémophilie, éducation, règles de conduite.",
            "Substitutif : FVIII (1 UI/kg = +2% ; /8-12h), FIX (1 UI/kg = +1% ; /18-24h), PFC/cryoprécipité si besoin.",
            "Prophylaxie primaire/secondaire, RICE + substitution pour hémarthroses/hématomes, surveillance complications orthopédiques/immunologiques/infectieuses."
          ]
        }
      ],
      rawText: "CAT N° 07 Hémophilies — FVIII/FIX, TCA allongé, Substitution, Prophylaxie."
    },
    {
      id: "hemato-cat-08-transfusion",
      module: "Hémato",
      title: "CAT N° 08 — Groupes Sanguins et Transfusion Sanguine",
      context: "Série CAT Zabarjady — Hématologie (pp. 30–33)",
      redFlags: "Deux déterminations ABO-RH obligatoires, RAI, ultime contrôle pré-transfusionnel au lit du malade ; arrêt immédiat en cas d'accident transfusionnel.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Donneur/receveur : âge, sexe (6 dons/an H, 4 dons/an F), ATCD transfusionnels/allergiques (IgA), cardiopathies (risque OAP), sérologies, délais chirurgie (4 mois) et soins dentaires."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Constantes avant, pendant (15 premières min puis régulier) et après transfusion.",
            "Signes de choc (malaise, douleurs lombaires, frissons) ou de surcharge/OAP (toux, dyspnée, crépitants), ictère, hémoglobinurie."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "ABO-RH (Beth-Vincent + Simonin-Michon + anti-D) en 2 déterminations, RAI, contrôle ultime au lit du malade, sérologies virales du donneur."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Règle : isogroupe isorhésus ; voie unique avec filtre ; début lent (5 ml/min) puis 10 ml/min.",
            "Accidents : immunologiques (hémolyse ABO, frisson-hyperthermie, allergique, TRALI, ictère retardé, ACC) et non immunologiques (choc endotoxinique, OAP, hémochromatose).",
            "Hémovigilance : conservation poches ≥ 2 h, déclaration FEIR."
          ]
        }
      ],
      rawText: "CAT N° 08 Groupes Sanguins et Transfusion — ABO-RH, RAI, Accidents transfusionnels, FEIR."
    },
    {
      id: "hemato-cat-09-lymphomes",
      module: "Hémato",
      title: "CAT N° 09 — Lymphomes (Hodgkinien et Non Hodgkiniens)",
      context: "Série CAT Zabarjady — Hématologie (pp. 34–37)",
      redFlags: "Syndromes compressifs (syndrome cave supérieur, compression médullaire) et urgences abdominales (Burkitt).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "LH (pic 15-35 ans et > 50 ans), LNH (croissance avec âge, agressifs chez enfant/jeune), sexe masculin, benzène/radiations/tabac, EBV/HHV-6/VIH, immunodépression, cas familiaux."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "LH : fièvre vespérale > 8 j, sueurs nocturnes, amaigrissement > 10% en 6 mois, prurit, ADP cervicales fermes isolées.",
            "LNH : AEG (ECOG), ADP multiples/compressives, atteintes extra-ganglionnaires, SPM/HPM."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "LH : ponction ganglionnaire, IDR anergique, VS ↑ ; certitude : biopsie ganglionnaire (cellules de Reed-Sternberg, CD30+, CD15+). Extension : TDM TAP, TEP, PBO.",
            "LNH : histologie/micro-biopsie, IHC (B 85%, T 15%), biologie moléculaire, LDH, β2-microglobuline."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "LH : ABVD / BEACOPP ± radiothérapie, thérapies ciblées (anti-CD30, anti-PD1), évaluation Lugano/Deauville.",
            "LNH : polychimiothérapie, anti-CD20 (type B), radiothérapie locorégionale, prophylaxie neuroméningée.",
            "Surveillance toxicités : cardiaque, pulmonaire, gonadique, cancers secondaires, dysthyroïdie."
          ]
        }
      ],
      rawText: "CAT N° 09 Lymphomes — Reed-Sternberg, ABVD, LNH, TEP/Lugano."
    },
    {
      id: "hemato-cat-10-dysglobulinemies",
      module: "Hémato",
      title: "CAT N° 10 — Dysglobulinémies (Myélome Multiple et Maladie de Waldenström)",
      context: "Série CAT Zabarjady — Hématologie (pp. 38–42)",
      redFlags: "Compression médullaire, hypercalcémie sévère (> 130 mg/L), syndrome d'hyperviscosité (plasmaphérèse urgente), infections pulmonaires.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "MM (médian 65-72 ans) et MW (médian 63 ans), radiations, agriculteurs, ATCD osseux/rénaux/infectieux/métaboliques, cas familiaux."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "MM : douleurs osseuses axiales nocturnes, fractures pathologiques, plasmocytomes, signes d'hypercalcémie, syndrome anémique.",
            "MW : hémorragies muqueuses/cutanées, syndrome d'hyperviscosité, SPM (~15%), ADP."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "MM : NFS, frottis (rouleaux), médullogramme (plasmocytose ≥ 10%), VS ↑, EPP (pic monoclonal), immunofixation, chaînes légères, Bence-Jones, bilan rénal/calcémie, Rx squelette, IRM rachis. Critères IMWG / CRAB.",
            "MW : hyperlymphocytose, infiltration lympho-plasmocytaire ≥ 10%, IgM monoclonale."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "MM : abstention si indolent ; symptomatique : antalgiques, biphosphonates, hydratation, dialyse, protocoles (VTD, VRD, VMP) ± autogreffe ; scores ISS/R-ISS.",
            "MW : chimiothérapie, plasmaphérèses si hyperviscosité. MGUS : surveillance."
          ]
        }
      ],
      rawText: "CAT N° 10 Dysglobulinémies — MM (CRAB), Waldenström (IgM), MGUS."
    },
    {
      id: "hemato-cat-11-leucemies-aigues",
      module: "Hémato",
      title: "CAT N° 11 — Leucémies Aiguës",
      context: "Série CAT Zabarjady — Hématologie (pp. 43–45)",
      redFlags: "Urgence diagnostique et thérapeutique : CIVD, syndrome de lyse tumorale, leucostase cérébrale/pulmonaire, compression médullaire.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "LAL (enfant surtout) vs LAM (adulte surtout), radiations, benzène, tabac, trisomie 21, Fanconi, SMD, chimiothérapies antérieures."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Début aigu (< 1 mois), insuffisance médullaire (anémie, hémorragie, fièvre), syndrome tumoral (ADP, SPM, HPM, hypertrophie gingivale dans LAM, leucémides), signes neurologiques."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "NFS + frottis, médullogramme (blastose > 20%), cytométrie en flux (CMF), classifications FAB et OMS, bilan pré-thérapeutique (biochimie, sérologies, échocœur, TLT, écho abdo-pelvienne)."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Symptomatique : transfusions, anti-infectieux, prévention métabolique, préservation fertilité.",
            "Spécifique : polychimiothérapie (induction, consolidation), immunothérapie, allogreffe CSH."
          ]
        }
      ],
      rawText: "CAT N° 11 Leucémies Aiguës — Blastose > 20%, LAM/LAL, Induction/Consolidation/Allogreffe."
    },
    {
      id: "hemato-cat-12-lmc",
      module: "Hémato",
      title: "CAT N° 12 — Leucémie Myéloïde Chronique (LMC)",
      context: "Série CAT Zabarjady — Hématologie (pp. 46–49)",
      redFlags: "Leucostase, priapisme, passage en phase d'accélération ou blastique (blastose > 20%).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Adulte jeune 30-50 ans, prédominance masculine, radiations, benzène (maladie professionnelle), découverte fortuite ou complications (priapisme, goutte, hémorragie)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Splénomégalie majeure ferme non douloureuse à bord crénelé, HPM (2%), signes de leucostase, thromboses, douleurs osseuses."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "NFS (GB > 100 000/mm³), frottis (myélémie > 20%, éosinophilie, basophilie), myélogramme + caryotype (chromosome Philadelphie 95%), FISH/PCR BCR-ABL, PAL effondré, B12/LDH ↑."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Symptomatique : hydratation alcaline, allopurinol, cytaphérèse si urgence.",
            "Spécifique : ITK (Imatinib 400 mg/j en phase chronique ; Dasatinib, Nilotinib, Bosutinib, Ponatinib), Hydréa.",
            "Suivi : FNS, jalons ELN BCR-ABL1 (3, 6, 12 mois), PCR tous les 3 mois ; score de Sokal."
          ]
        }
      ],
      rawText: "CAT N° 12 LMC — BCR-ABL, Philadelphie, ITK (Imatinib), Jalons ELN."
    },
    {
      id: "hemato-cat-13-llc",
      module: "Hémato",
      title: "CAT N° 13 — Leucémie Lymphoïde Chronique (LLC)",
      context: "Série CAT Zabarjady — Hématologie (pp. 50–53)",
      redFlags: "Infections (1ère cause de mortalité), cytopénies auto-immunes (AHAI/PTI), syndrome de Richter (transformation en lymphome agressif).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Sujet âgé (moyenne 70 ans, H > F), découverte fortuite ou ADP/SPM, ATCD AHAI/PTI, infections récidivantes, néoplasies, hypogammaglobulinémie."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "État général souvent conservé, ADP superficielles bilatérales symétriques indolores (80%), SPM (50%), HPM (20%), signes d'anémie/thrombopénie."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "NFS (GB > 10 000/mm³, hyperlymphocytose > 3 mois, lymphocytes monoclonaux > 5 000/mm³), frottis (ombres de Gumprecht), CMF (CD5+, CD19+, CD20+, CD23+, score de Matutes 4-5).",
            "2ème intention : EPP, TCD (Coombs direct), LDH, acide urique, TLT, échographie abdominale."
          ]
        },
        {
          label: "4. Prise en charge (PEC)",
          points: [
            "Stade A de Binet : abstention et surveillance. Stades B/C actifs : selon âge et délétion 17p (RFC, R-Bendamustine, Ibrutinib, Vénétoclax, anti-CD20).",
            "Symptomatique : corticoïdes si cytopénie auto-immune, Ig IV si hypogammaglobulinémie, anti-infectieux."
          ]
        }
      ],
      rawText: "CAT N° 13 LLC — Matutes, Gumprecht, Binet, Ibrutinib/Vénétoclax/RFC."
    }
  ];

  try {
    window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [], mindMaps: [], cat: [] };
    if (typeof window.registerMoonQBatch === "function") {
      window.registerMoonQBatch("cat", HEMATO_CAT_BATCH);
    } else {
      window.MOON_Q_DATA.cat = Array.isArray(window.MOON_Q_DATA.cat)
        ? window.MOON_Q_DATA.cat.concat(HEMATO_CAT_BATCH)
        : HEMATO_CAT_BATCH.slice();
    }
  } catch (err) {
    console.error("data-hemato.js error:", err);
  }
})();
