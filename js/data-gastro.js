/* ==========================================================================
   Moon Q — Gastro-entérologie Dataset (Mind Maps + CAT ECOS)
   File: js/data-gastro.js
   ========================================================================== */

(function initGastroDataset() {
  window.MOON_Q_DATA = window.MOON_Q_DATA || {
    lessons: [],
    exams: [],
    mindMaps: [],
    cat: []
  };
  window.MOON_Q_DATA.lessons = Array.isArray(window.MOON_Q_DATA.lessons)
    ? window.MOON_Q_DATA.lessons
    : [];
  window.MOON_Q_DATA.exams = Array.isArray(window.MOON_Q_DATA.exams)
    ? window.MOON_Q_DATA.exams
    : [];
  window.MOON_Q_DATA.mindMaps = Array.isArray(window.MOON_Q_DATA.mindMaps)
    ? window.MOON_Q_DATA.mindMaps
    : [];
  window.MOON_Q_DATA.cat = Array.isArray(window.MOON_Q_DATA.cat)
    ? window.MOON_Q_DATA.cat
    : [];

  const GASTRO_MINDMAPS_BATCH = [
    {
      id: "gastro-mm-cancer-colorectal-anaux",
      module: "Gastro",
      title: "Tumeurs du Côlon, du Rectum et du Canal Anal",
      center: "Cancers colorectaux & anaux",
      branches: [
        {
          title: "1. Généralités & FDR",
          items: [
            "Algérie : 3,2→11/100k, <60 ans, >90% sporadiques",
            "Séquence adénome-cancer : 80%, >10 ans",
            "FDR : >50 ans, MICI (Crohn/RCH), PAF/Lynch",
            "Moyen : dès 50 ans | Élevé/Très élevé : endoscopie"
          ]
        },
        {
          title: "2. Diagnostic & Clinique",
          items: [
            "Rectorragies, anémie ferriprive, occlusion/perforation",
            "TR et TV obligatoires, OMS, IMC",
            "Coloscopie totale + biopsies (formol 10%)",
            "Polype : taille, siège, sessile/pédiculé, dysplasie"
          ]
        },
        {
          title: "3. TNM & Bilans",
          items: [
            "TNM (8e éd. 2017) : Tis-T4b, N0-N2b, M0-M1b",
            "ACE sérique + TDM TAP (+ contraste iodé)",
            "Bilan pré-thérapeutique : groupage, crase, ECG"
          ]
        },
        {
          title: "4. Traitement Côlon",
          items: [
            "RCP : marge ≥5 cm, mésocôlon, ≥12 ganglions",
            "Urgence : stomie / résection ; Colectomie D/G/totale",
            "Adjuvant : Stade III CAPOX/FOLFOX ; Stade II MSI/dMMR",
            "Métastatique : RAS, BRAF, MMR (Anti-EGFR/VEGF/IT)"
          ]
        },
        {
          title: "5. Rectum",
          items: [
            "Haut (10–15 cm), Moyen (5–10 cm), Bas (0–5 cm)",
            "IRM pelvienne (CRM), écho-endoscopie (T1 vs T2)",
            "Néoadjuvant (25 / 45–50 Gy), TME, AAP vs Watch&Wait"
          ]
        },
        {
          title: "6. Canal Anal",
          items: [
            "<4%, carcinomes épidermoïdes (80%), HPV 16/18",
            "Anuscopie + biopsie, IRM, TEP-FDG, TDM TAP",
            "Radiochimiothérapie (MMC + 5-FU + IMRT) ; AAP si échec"
          ]
        }
      ]
    }
  ];

  const GASTRO_CAT_BATCH = [
    {
      id: "gastro-cat-01-ccr",
      module: "Gastro",
      title: "CAT N° 01 — Tumeurs du côlon, rectum et anus (Cancer colorectal)",
      context: "Priorité 1 — Chapitre 1 (pp. 1–3)",
      redFlags: "Syndrome occlusif aigu, défense/contracture (perforation diastatique du cæcum), choc hémorragique ou anémie sévère mal tolérée.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Motif : rectorragies, méléna, troubles récents du transit, syndrome rectal (ténesme, épreintes, faux besoins), douleurs abdominales, amaigrissement ou anémie.",
            "Histoire : début progressif, coliques/syndrome de König, AEG, masse abdominale.",
            "ATCD & mode de vie : MICI, acromégalie, DT2, polypectomie/colectomie, CCR/Lynch/PAF (1er degré), anticoagulants/antiagrégants, tabac, alcool, alimentation riche en viandes rouges/charcuteries."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Général : poids, IMC, OMS, PA, FC, T°, SpO2, pâleur.",
            "Abdomen & marge anale : distension asymétrique, masse FID/FIG, hépatomégalie dure marronnée, ganglion de Troisier, tympanisme/matité déclive, BHA.",
            "TR systématique : distance à la marge anale, mobilité, aspect bourgeonnant/ulcéré, tonus, sang au doigtier."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS-plaquettes, bilan martial, ionogramme, créatinine, bilan hépatique, TP/TCA, ACE.",
            "Imagerie : TDM TAP injecté ; IRM pelvienne + écho-endoscopie rectale si rectum.",
            "Fonctionnel & spécialisé : albuminémie/préalbuminémie, ECG/EFR ; coloscopie totale avec biopsies multiples (MSI/MMR, RAS/BRAF) ou coloscanner à l'eau."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Diagnostic : adénocarcinome lieberkühnien (95%) ; TNM ; complications (occlusion gauche, perforation, hémorragie, fistule).",
            "RCP + immunonutrition préopératoire (Oral Impact 7 j) + correction de l'anémie.",
            "Côlon : colectomie carcinologique (marges ≥ 5 cm, ≥ 12 ganglions) + FOLFOX/XELOX si stade III ou II haut risque. Rectum : RCT néoadjuvante + TME. Canal anal : RCT exclusive."
          ]
        }
      ],
      rawText: "CAT 01 Cancer colorectal — Coloscopie, TDM TAP, IRM pelvienne, RCP, Colectomie/TME/RCT."
    },
    {
      id: "gastro-cat-02-polypes",
      module: "Gastro",
      title: "CAT N° 02 — Polypes et polypose rectocolique",
      context: "Priorité 1 — Chapitre 2 (pp. 3–5)",
      redFlags: "Dégénérescence maligne (induration au TR), hypokaliémie sévère et déshydratation (tumeur villeuse), invagination intestinale aiguë.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Motif : souvent asymptomatique (FIT positif), rectorragies minimes, glaires sanglantes, diarrhée sécrétoire (polype villeux).",
            "Histoire : filiation adénome-cancer (5-10 ans), saignements rouges vifs enrobant les selles.",
            "ATCD & mode de vie : antécédents personnels/familiaux sur 3 générations (PAF, MUTYH, Peutz-Jeghers, Gardner), tabac, alcool."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Général : EG conservé, pâleur ; signes extra-digestifs (lentiginose péri-orificielle, ostéomes, kystes sébacés).",
            "Abdomen souple ; TR systématique (polype bas situé, induration si dégénérescence)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, ferritinémie, ionogramme sanguin.",
            "Imagerie & dépistage : FIT (50-74 ans), coloscopie virtuelle si incomplète, TDM TAP si dégénéré.",
            "Spécialisé : coloscopie totale + chromoendoscopie + résection/anapath ; FOGD + oncogénétique si polypose."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Adénome avancé : ≥ 10 mm, contingent villeux ≥ 25%, dysplasie de haut grade ; PAF : > 100 polypes (APC).",
            "Résection endoscopique (anse froide, mucosectomie, ESD) ; surveillance à 3 ans (avancé/≥ 3) ou 5-10 ans.",
            "PAF : dépistage dès 10-12 ans, chirurgie prophylactique vers 20 ans + FOGD duodénale à vie."
          ]
        }
      ],
      rawText: "CAT 02 Polypes et polypose rectocolique — FIT, Coloscopie, Polypectomie, PAF/APC."
    },
    {
      id: "gastro-cat-03-lithiase-biliaire",
      module: "Gastro",
      title: "CAT N° 03 — Lithiase biliaire et ses complications",
      context: "Priorité 1 — Chapitre 3 (pp. 5–7)",
      redFlags: "Pentade de Reynolds (angiocholite grave), contracture généralisée (péritonite biliaire par perforation vésiculaire).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Motif : colique hépatique, fièvre + frissons, ictère.",
            "Histoire : début brutal postprandial/nocturne, HCD/épigastre vers épaule/omoplate droite ; < 6 h (simple) vs > 6 h (cholécystite) ; urines foncées/selles décolorées.",
            "Terrain : femme, multipare, > 40 ans, obésité, Crohn, hémolyse, œstrogènes, fibrates, amaigrissement rapide."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Fièvre 38,5-39°C (cholécystite) ou oscillante 40°C (angiocholite), ictère, grattage.",
            "Murphy positif, défense HCD, loi de Courvoisier-Terrier ; triade de Charcot (angiocholite)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, CRP, bilan hépatique complet, lipasémie, hémocultures, ionogramme, créatinine, TP.",
            "Imagerie : échographie abdominale (1re intention), Bili-IRM/écho-endoscopie, TDM si doute.",
            "Spécialisé : CPRE thérapeutique (sphinctérotomie + extraction calcul VBP)."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Cholestéroliques (80%) / pigmentaires (20%) ; complications : cholécystite, angiocholite, pancréatite, iléus biliaire.",
            "Colique simple : antispasmodiques + antalgiques + cholécystectomie à froid.",
            "Cholécystite : ATB (C3G + métronidazole ou amox-clav) + cholécystectomie < 72 h. Angiocholite : remplissage + ATB IV + CPRE urgente."
          ]
        }
      ],
      rawText: "CAT 03 Lithiase biliaire — Charcot/Reynolds, Échographie, CPRE, Cholécystectomie."
    },
    {
      id: "gastro-cat-04-pancreatite-aigue",
      module: "Gastro",
      title: "CAT N° 04 — Pancréatite aiguë",
      context: "Priorité 1 — Chapitre 4 (pp. 7–9)",
      redFlags: "Défaillance d'organe persistante (> 48 h), choc, SDRA, IRA, syndrome du compartiment abdominal, signes de Cullen/Grey-Turner.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Douleur épigastrique brutale transfixiante, vomissements, position en chien de fusil, arrêt réflexe du transit.",
            "Causes : lithiase biliaire, alcool, hypertriglycéridémie, hypercalcémie, médicaments, post-CPRE."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "PA, FC, FR, SpO2, T°, diurèse horaire, conscience.",
            "Météorisme, Cullen/Grey-Turner, sensibilité/défense épigastrique, silence auscultatoire, épanchement pleural gauche."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : lipase (> 3N), NFS, CRP à H48 (> 150 mg/L), ionogramme, urée, créatinine, glycémie, Ca2+, TG, bilan hépatique, GDS, lactates.",
            "Imagerie : échographie à l'admission ; TDM injectée à H72-96 (CTSI Balthazar) ; Bili-IRM à distance.",
            "Spécialisé : écho-endoscopie à distance, ponction de coulée sous TDM si infection suspectée."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Atlanta (≥ 2/3 critères) ; lithiase (40%) et alcool (40%) ; complications : nécrose, pseudokyste (> 4 sem), thrombose porte.",
            "Remplissage contrôlé (Ringer Lactate), antalgiques IV, nutrition précoce (orale ou entérale), HBPM.",
            "Pas d'ATB systématique ; CPRE si angiocholite/obstacle ; cholécystectomie même hospit (bénigne) ou à distance."
          ]
        }
      ],
      rawText: "CAT 04 Pancréatite aiguë — Atlanta, Lipase > 3N, TDM H72, Ringer Lactate."
    },
    {
      id: "gastro-cat-05-cirrhose",
      module: "Gastro",
      title: "CAT N° 05 — Cirrhose",
      context: "Priorité 1 — Chapitre 5 (pp. 9–12)",
      redFlags: "Choc hémorragique (rupture VO), coma hépatique, ISLA (PNN ≥ 250/mm³), syndrome hépatorénal.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Découverte fortuite ou décompensation (ascite, ictère, HDH, encéphalopathie).",
            "Étiologies & déclencheurs : alcool, MASH/NASH, VHB/VHC, hémochromatose, Wilson, AINS, sédatifs, diurétiques."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "IHC : ictère, angiomes stellaires, érythrose palmaire, leuconychie, hippocratisme, gynécomastie.",
            "HTP : CVC, ascite, hernie ombilicale, OMI, SPM, foie ferme tranchant/atrophique ; encéphalopathie (astérixis, foetor)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : TP, facteur V, albumine, bilirubine, ASAT/ALAT/GGT/PAL, NFS, ionogramme, créatinine, AFP, bilan étiologique.",
            "Imagerie : écho-Doppler porte / 6 mois ; TDM/IRM si nodule ≥ 1 cm.",
            "Fonctionnel & spécialisé : FibroScan ; FOGD (VO), ponction d'ascite (protides, cytologie, culture), PBH si doute."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Scores : Child-Pugh, MELD ; dépistage CHC / 6 mois ; CI absolue AINS, paracétamol ≤ 3 g/j.",
            "VO : BBNS/ligature ; aigu : somatostatine/terlipressine + ceftriaxone + ligature.",
            "Ascite : sel 4-6 g/j, diurétiques, ponction + albumine ; ISLA : C3G + albumine ; EH : lactulose/rifaximine ; greffe si MELD ≥ 15."
          ]
        }
      ],
      rawText: "CAT 05 Cirrhose — Child-Pugh/MELD, FibroScan, Ascite/ISLA, VO, CHC."
    },
    {
      id: "gastro-cat-06-peritonites",
      module: "Gastro",
      title: "CAT N° 06 — Péritonites aiguës",
      context: "Priorité 1 — Chapitre 6 (pp. 12–14)",
      redFlags: "Choc septique (lactates > 2 mmol/L), SDMV, contracture généralisée ('ventre de bois').",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Douleur brutale 'en coup de poignard' ou rapidement diffuse, fièvre, arrêt du transit, hoquet.",
            "ATCD : MUGD, diverticulose, MICI, cirrhose, chirurgie récente, AINS/corticoïdes/tabac."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Faciès péritonéal, fièvre, tachycardie, marbrures.",
            "Abdomen immobile, contracture/défense généralisée, Blumberg, disparition matité pré-hépatique, silence auscultatoire, cri du Douglas."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, CRP, PCT, ionogramme, urée, créatinine, lactates, bilan hépatique, lipase, TP/TCA, ABO-Rh-RAI, hémocultures.",
            "Imagerie & fonctionnel : TDM abdomino-pelvienne injectée (sans retarder le bloc), ECG, GDS.",
            "Spécialisé : prélèvements bactériologiques peropératoires."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Hambourg : primaire, secondaire (90% : ulcère, appendice, sigmoïde), tertiaire ; Mannheim, qSOFA/SOFA.",
            "Réanimation immédiate : 2 VVP, cristalloïdes (+/- noradrénaline), jeûne, SNG, sonde urinaire, antalgiques, IPP IV si ulcère.",
            "ATB IV (C3G + métronidazole ou pip-tazo) + chirurgie urgente (toilette, drainage, traitement de la cause)."
          ]
        }
      ],
      rawText: "CAT 06 Péritonites aiguës — Contracture, Pneumopéritoine, Réanimation + Chirurgie urgente."
    },
    {
      id: "gastro-cat-07-appendicite",
      module: "Gastro",
      title: "CAT N° 07 — Appendicite aiguë",
      context: "Priorité 1 — Chapitre 7 (pp. 14–16)",
      redFlags: "Plastron, abcès, péritonite généralisée ; éliminer systématiquement GEU/salpingite/torsion chez la femme.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Douleur FID (migration épigastrique/péri-ombilicale → FID), fébricule, anorexie, nausées/vomissements, psoïtis.",
            "ATCD : DDR, retard de règles, contraception, leucorrhées."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "T° 37,8-38,5°C, langue saburrale, flexion cuisse droite.",
            "Mac Burney, défense FID, Rovsing, TR douloureux à droite, examen gynéco/orifices herniaires/bourses."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, CRP, ionogramme, créatinine, TP/TCA, groupe-Rh, β-hCG plasmatiques, BU.",
            "Imagerie : échographie (enfant, enceinte, mince) ; TDM injectée (adulte, obèse, doute).",
            "Fonctionnel & spécialisé : ECG (> 50 ans) ; anapath systématique de la pièce."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Score d'Alvarado + imagerie ; formes : simple, abcès, plastron, péritonite.",
            "Simple : antibioprophylaxie + appendicectomie cœlioscopique.",
            "Abcès : ATB + drainage (+/- appendicectomie à froid). Plastron : ATB 7-10 j + à froid. Péritonite : chirurgie urgente."
          ]
        }
      ],
      rawText: "CAT 07 Appendicite aiguë — Alvarado, Écho/TDM, Appendicectomie cœlioscopique."
    },
    {
      id: "gastro-cat-08-mugd",
      module: "Gastro",
      title: "CAT N° 08 — Maladie ulcéreuse gastroduodénale (MUGD)",
      context: "Priorité 1 — Chapitre 8 (pp. 16–19)",
      redFlags: "Choc hémorragique, contracture 'ventre de bois' (perforation), sténose pyloro-duodénale ; FOGD CI si perforation suspectée.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Syndrome ulcéreux (douleur épigastrique 1-3 h après repas, réveil nocturne, calmée par aliments/antiacides) ou complication (HDH, perforation).",
            "Causes : H. pylori, AINS/aspirine, Zollinger-Ellison, tabac."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Pâleur, tachycardie/hypotension orthostatique si HDH.",
            "Sensibilité épigastrique isolée, clapotage à jeun (sténose), TR (méléna)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, ferritine, groupe-Rh-RAI, TP/TCA, gastrinémie si récidive.",
            "Imagerie & fonctionnel : TDM si perforation ; test respiratoire 13C / antigènes fécaux à 4 sem (arrêt IPP ≥ 2 sem, ATB ≥ 4 sem).",
            "Spécialisé : FOGD + biopsies (H. pylori + berges ulcère gastrique ; contrôle à 6-8 sem)."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Forrest (Ia-III) ; cancérisation uniquement si ulcère gastrique.",
            "H. pylori : quadrithérapie concomitante (14 j) ou bismuthée (10 j). AINS : arrêt + IPP 4-8 sem.",
            "HDH : réanimation + IPP IV + érythromycine + hémostase endoscopique. Perforation : chirurgie urgente."
          ]
        }
      ],
      rawText: "CAT 08 MUGD — FOGD, Forrest, Éradication H. pylori, IPP."
    },
    {
      id: "gastro-cat-09-cancer-estomac",
      module: "Gastro",
      title: "CAT N° 09 — Cancer de l'estomac",
      context: "Priorité 2 — Chapitre 9 (pp. 19–21)",
      redFlags: "Dénutrition sévère, sténose pylorique, HDM, perforation tumorale, carcinose péritonéale.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Épigastralgies atypiques, AEG, dysphagie (cardia), vomissements (antre), HDH, dégoût des viandes, satiété précoce, Trousseau.",
            "ATCD : H. pylori, Biermer, gastrectomie > 15 ans, CDH1/Lynch, sel/fumés, tabac."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Cachexie, masse épigastrique, hépatomégalie, Troisier, Sœur Mary-Joseph, clapotage à jeun.",
            "TR (blindage/Douglas), examen gynéco (Krukenberg)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, ferritine, ionogramme, créatinine, bilan hépatique, albumine/préalbumine, TP/TCA, ACE, CA 19-9.",
            "Imagerie & fonctionnel : TDM TAP, écho-endoscopie, TEP-FDG ; bilan nutritionnel et cardio (ECG/écho).",
            "Spécialisé : FOGD + 8-12 biopsies (HER2, MSI/MMR, PD-L1) ; cœlioscopie exploratrice si T3/T4."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Adénocarcinome (90%) ; TNM, Lauren (intestinal/diffus/linite).",
            "RCP + immunonutrition (Oral Impact 7 j) + H. pylori.",
            "Superficiel : résection endoscopique. Résécable (≥ T1b/N+) : FLOT + gastrectomie (totale ou 4/5) + curage D2. Métastatique : FOLFOX/XELOX + trastuzumab/immunothérapie."
          ]
        }
      ],
      rawText: "CAT 09 Cancer de l'estomac — FOGD, TDM TAP, FLOT, Gastrectomie D2."
    },
    {
      id: "gastro-cat-10-occlusion",
      module: "Gastro",
      title: "CAT N° 10 — Syndrome occlusif",
      context: "Priorité 2 — Chapitre 10 (pp. 21–23)",
      redFlags: "Strangulation/nécrose intestinale, défense/contracture, acidose/hyperlactatémie, perforation diastatique du cæcum (> 10-12 cm).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Douleurs, vomissements (précoces grêle, tardifs côlon), arrêt matières/gaz, météorisme.",
            "ATCD : chirurgie abdominale (brides), CCR, diverticulite, Crohn, ralentisseurs du transit, alitement."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Déshydratation, FC, PA, T°, diurèse.",
            "Météorisme, cicatrices, orifices herniaires, tympanisme, BHA métalliques puis silence, TR (vide, fécalome, tumeur)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, CRP, ionogramme, urée, créatinine, réserve alcaline, protidémie, lactates, TP/TCA, ABO-Rh-RAI.",
            "Imagerie & fonctionnel : TDM abdomino-pelvienne injectée (zone jonctionnelle, ischémie) ; ECG, GDS.",
            "Spécialisé : rectosigmoïdoscopie d'exsufflation (volvulus sigmoïde sans nécrose)."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Strangulation (urgence), obstruction (CCR), fonctionnel (iléus).",
            "Mise en condition : jeûne, SNG, VVP, rééquilibration IV, antalgiques.",
            "Chirurgie si strangulation/gravité ; grêle sur bride simple : SNG + réhydratation 24-48 h ; sigmoïde : détorsion ; côlon gauche : décharge/prothèse."
          ]
        }
      ],
      rawText: "CAT 10 Syndrome occlusif — TDM injectée, SNG, Chirurgie si strangulation."
    },
    {
      id: "gastro-cat-11-hernie-parietale",
      module: "Gastro",
      title: "CAT N° 11 — Hernie de la paroi abdominale",
      context: "Priorité 2 — Chapitre 11 (pp. 24–26)",
      redFlags: "Étranglement herniaire (urgence < 6 h), érythème cutané (phlegmon pyostercoral), occlusion/sepsis ; taxis CI.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Tuméfaction inguinale/crurale/ombilicale impulsive à l'effort, réductible en décubitus ; douleur aiguë irréductible si étranglement.",
            "Facteurs : BPCO, constipation, HBP, ascite, charges lourdes, tabac."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Examen bilatéral debout/couché (Valsalva) : inguinale (> Malgaigne), crurale (< Malgaigne, femme).",
            "Réductible/indolore vs étranglée/tendue/non impulsive ; testicules, TR."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : aucune si simple ; NFS, CRP, ionogramme, créatinine, lactates, TP/TCA, ABO-Rh-RAI si étranglement.",
            "Imagerie & fonctionnel : clinique (échographie si doute, TDM si occlusion) ; ECG si > 50 ans."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Inguinale indirecte/directe, crurale ; engouement vs étranglement.",
            "Simple : prothèse (Lichtenstein/TEP/TAPP) ; surveillance possible si inguinale homme asymptomatique ; crurale : chirurgie systématique.",
            "Étranglée : urgence < 6 h, PAS de taxis, résection si nécrose, raphie (Shouldice/Mac Vay)."
          ]
        }
      ],
      rawText: "CAT 11 Hernie pariétale — Malgaigne, Lichtenstein, Étranglement sans taxis."
    },
    {
      id: "gastro-cat-12-pathologie-anale",
      module: "Gastro",
      title: "CAT N° 12 — Pathologie anale non tumorale",
      context: "Priorité 2 — Chapitre 12 (pp. 26–28)",
      redFlags: "Gangrène de Fournier (urgence vitale), anémie ferriprive chronique (coloscopie impérative).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Rectorragies, douleur, tuméfaction, suintement, prurit.",
            "Hémorroïdes (indolores, thrombose), fissure (douleur en 3 temps), abcès/fistule (pulsatile, fièvre, pus)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Thrombose bleutée, fissure commissurale postérieure (90%), abcès/orifice fistuleux.",
            "TR (différé si hyperalgique), anuscopie systématique (Goligher I-IV)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, ferritine, CRP si abcès.",
            "Imagerie & fonctionnel : IRM pelvienne/écho-endo (fistule complexe) ; manométrie si doute incontinence.",
            "Spécialisé : anuscopie ; coloscopie totale si > 45-50 ans, ATCD familial CCR, anémie."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Fibres, hydratation 1,5-2 L/j, laxatifs osmotiques.",
            "Hémorroïdes : antalgiques/AINS/topiques/excision thrombose ; ligature (I-III), Milligan-Morgan/Longo (IV).",
            "Fissure : laxatifs + topiques/myorelaxants (fissurectomie si chronique). Abcès : drainage urgent + séton."
          ]
        }
      ],
      rawText: "CAT 12 Pathologie anale — Anuscopie, Goligher, Fissure, Drainage abcès."
    },
    {
      id: "gastro-cat-13-diarrhees-coeliaque",
      module: "Gastro",
      title: "CAT N° 13 — Diarrhées chroniques et maladie cœliaque",
      context: "Priorité 2 — Chapitre 13 (pp. 29–31)",
      redFlags: "Dénutrition sévère, déshydratation/IRA, hypokaliémie sévère, avitaminose K.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Selles > 3/j ou > 300 g/j pendant > 4 semaines.",
            "Mécanismes : malabsorption (stéatorrhée), motrice, osmotique, sécrétoire, lésionnelle ; médicaments (metformine, IPP, AINS, olmesartan)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Poids, IMC, cassure staturo-pondérale, déshydratation.",
            "Carences (pâleur, glossite, OMI, ecchymoses, tétanie), dermatite herpétiforme, thyroïde, TR."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, CRP, ionogramme, créatinine, bilan hépatique, albumine, ferritine, B12/B9, Ca2+, vit D, TP, TSH, VIH, IgA anti-tTG + IgA totales, calprotectine, EPS.",
            "Imagerie & fonctionnel : entéro-IRM/TDM ; fécalogramme 3 j, test lactose.",
            "Spécialisé : FOGD + biopsies duodénales (4-6) ; iléo-coloscopie + biopsies étagées."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Cœliaque : IgA anti-tTG + atrophie villositaire sous gluten ; lymphome EATL si non traité.",
            "RSG strict et à vie + supplémentation carences + DEXA + suivi IgA anti-tTG (6, 12 mois, annuel)."
          ]
        }
      ],
      rawText: "CAT 13 Diarrhées chroniques et maladie cœliaque — IgA anti-tTG, Biopsies, RSG."
    },
    {
      id: "gastro-cat-14-oesophagite",
      module: "Gastro",
      title: "CAT N° 14 — Œsophagite caustique et peptique",
      context: "Priorité 2 — Chapitre 14 (pp. 31–33)",
      redFlags: "Détresse respiratoire, choc, emphysème sous-cutané, contracture ; caustique : NE PAS faire vomir, PAS de SNG à l'aveugle, PAS de neutralisation.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Caustique : heure, produit, quantité, vomissements provoqués, hypersialorrhée, dysphonie/dyspnée.",
            "Peptique : pyrosis, régurgitations, signe du lacet, médicaments œsophagotoxiques."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Constantes, SpO2, conscience, cavité buccale (absence de lésion n'élimine pas une atteinte grave), emphysème cervical, abdomen, nasofibroscopie ORL."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, ionogramme, créatinine, GDS, lactates, bilan hépatique, hémostase, ABO-Rh-RAI, toxiques.",
            "Imagerie & fonctionnel : TDM TAP injectée en urgence (caustique) ; pH-métrie 24 h (peptique atypique).",
            "Spécialisé : FOGD (Los Angeles A-D ; caustique H6-H24 Zargar I-IIIb)."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Caustique : bases (liquéfaction), acides (coagulation) ; nécrose transmurale → chirurgie d'exérèse ; IIb-IIIa sans nécrose → jéjunostomie.",
            "Peptique : mesures hygiéno-diététiques + IPP pleine dose 4-8 sem + contrôle si C/D (EBO)."
          ]
        }
      ],
      rawText: "CAT 14 Œsophagite caustique et peptique — TDM/Zargar, Los Angeles, IPP."
    },
    {
      id: "gastro-cat-15-cancer-oesophage",
      module: "Gastro",
      title: "CAT N° 15 — Cancer de l'œsophage",
      context: "Priorité 2 — Chapitre 15 (pp. 34–36)",
      redFlags: "Aphagie totale, dénutrition sévère (> 15%), dysphonie, fistule œso-trachéale/aortique, inhalation.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Dysphagie mécanique progressive (solides → liquides), amaigrissement > 10%, régurgitations, toux à la déglutition, dysphonie.",
            "Facteurs : alcool-tabac (épidermoïde), obésité/RGO/EBO (adénocarcinome)."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Poids, IMC, OMS, fonte musculaire, ORL, Troisier, hépatomégalie, auscultation pulmonaire, panendoscopie ORL."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, ionogramme, créatinine, bilan hépatique, albumine/préalbumine, CRP, TP/TCA.",
            "Imagerie & fonctionnel : TDM TAP, TEP-FDG, écho-endoscopie ; EFR, GDS, ECG, échocardiographie.",
            "Spécialisé : FOGD + biopsies (HER2, PD-L1), fibroscopie bronchique (1/3 sup/moyen), examen ORL."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Renutrition entérale prioritaire (éviter gastrostomie), sevrage, kiné respiratoire.",
            "Superficiel : résection endoscopique. Résécable : CROSS + Lewis-Santy (épidermoïde) ou FLOT + œsophagectomie (adénocarcinome).",
            "Palliative : chimio + immuno/trastuzumab + prothèse métallique."
          ]
        }
      ],
      rawText: "CAT 15 Cancer de l'œsophage — FOGD, TEP-FDG, CROSS/Lewis-Santy, FLOT."
    },
    {
      id: "gastro-cat-16-hepatites-virales",
      module: "Gastro",
      title: "CAT N° 16 — Hépatites virales (aiguës et chroniques)",
      context: "Priorité 3 — Chapitre 16 (pp. 36–39)",
      redFlags: "Hépatite aiguë grave/fulminante (encéphalopathie + TP < 50% et facteur V < 50%) = urgence de transplantation.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Aiguë : ictère, asthénie, syndrome pseudo-grippal, urines foncées. Chronique : souvent asymptomatique.",
            "Transmission : féco-orale (VHA, VHE), parentérale/sexuelle (VHB, VHC, VHD), médicaments hépatotoxiques."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Ictère, grattage, signes de cirrhose, hépatomégalie sensible, examen neuro (astérixis, confusion)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : ASAT/ALAT, bilirubine, GGT/PAL, TP, facteur V, glycémie, NFS, créatinine, sérologies VHA/VHB/VHC/VHD/VHE/VIH.",
            "Imagerie & fonctionnel : écho-Doppler hépatique ; FibroScan/FIB-4.",
            "Spécialisé : charges virales quantitatives, PBH si discordance."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Chronicité > 6 mois ; VHA/VHB aiguë à déclaration obligatoire.",
            "Aiguë simple : repos, arrêt alcool/hépatotoxiques, suivi TP/V. Fulminante : réanimation/greffe (+/- ténofovir/entécavir).",
            "VHC chronique : AAD (8-12 sem). VHB chronique : ténofovir/entécavir selon critères. Prévention : vaccination VHB + sérovaccination."
          ]
        }
      ],
      rawText: "CAT 16 Hépatites virales — Sérologies, TP/Facteur V, AAD, Ténofovir/Entécavir."
    },
    {
      id: "gastro-cat-17-traumatisme-abdominal",
      module: "Gastro",
      title: "CAT N° 17 — Traumatisme abdominal fermé",
      context: "Priorité 3 — Chapitre 17 (pp. 39–41)",
      redFlags: "Instabilité hémodynamique (PAS < 90 mmHg), triade létale (hypothermie, acidose, coagulopathie), sang au méat urétral (CI sondage avant imagerie).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Cinétique (AVP, chute, choc), signe de Kehr (rate), hématurie, anticoagulants/antiagrégants, BB, alcool."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "ABCDE, indice de choc, Glasgow, marbrures.",
            "Signe de la ceinture de sécurité, sensibilité/défense/contracture, bassin, fosses lombaires, TR."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : ABO-Rh-RAI, NFS, TP/TCA, fibrinogène, ionogramme, créatinine, bilan hépatique, lipase, GDS, lactates, BU.",
            "Imagerie & fonctionnel : FAST-écho (instable) ; Body-scanner injecté (stable) ; monitoring continu.",
            "Spécialisé : artériographie + embolisation sélective si blush."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Rate (45%), foie (35%), reins, organes creux ; AAST.",
            "Hypotension permissive (PAS 80-90), exacyl < 3 h, ratio 1:1:1.",
            "Instable + FAST+ : laparotomie urgente. Stable + organe plein : traitement conservateur (+/- embolisation). Creux : chirurgie."
          ]
        }
      ],
      rawText: "CAT 17 Traumatisme abdominal fermé — FAST-écho, Body-scanner, Damage control."
    },
    {
      id: "gastro-cat-18-rgo-hernie-hiatale",
      module: "Gastro",
      title: "CAT N° 18 — RGO et hernie hiatale",
      context: "Priorité 3 — Chapitre 18 (pp. 41–44)",
      redFlags: "Signes d'alarme (dysphagie, amaigrissement, anémie, HDH, > 50 ans), étranglement d'une hernie par roulement.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Pyrosis, régurgitations (signe du lacet), manifestations atypiques (toux, asthme, laryngite).",
            "Facteurs : obésité, tabac, alcool, médicaments abaissant le SIO, sleeve."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "IMC, abdomen normal, examens cardio et pleuro-pulmonaire si douleurs thoraciques."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie & imagerie : aucun si RGO typique ; NFS/ferritine si alarme ; TDM si volumineuse hernie/étranglement.",
            "Fonctionnel & spécialisé : pH-métrie 24 h, manométrie avant chirurgie ; FOGD (≥ 50 ans, alarme, résistance)."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Hernie hiatale : glissement (90%), roulement, mixte ; EBO.",
            "RHD + antiacides (< 1/sem) ou IPP (4-8 sem) ; fundoplicature (Nissen/Toupet) si indiqué ; surveillance EBO."
          ]
        }
      ],
      rawText: "CAT 18 RGO et hernie hiatale — Pyrosis, IPP, FOGD, Manométrie."
    },
    {
      id: "gastro-cat-19-gastrites",
      module: "Gastro",
      title: "CAT N° 19 — Gastrites",
      context: "Priorité 3 — Chapitre 19 (pp. 44–46)",
      redFlags: "Hémorragie digestive haute aiguë, anémie sévère, sclérose combinée de la moelle (Biermer).",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Asymptomatique ou dyspepsie, paresthésies/troubles de la marche (Biermer).",
            "ATCD : auto-immunes, réanimation, HTP, gastrectomie, AINS/aspirine, alcool."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Pâleur, subictère, glossite de Hunter, vitiligo, examen neuro (cordonal postérieur + pyramidal)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, réticulocytes, ferritine, B12/B9, LDH, haptoglobine, bilirubine libre ; AC anti-FI/pariétaux, gastrinémie si Biermer.",
            "Fonctionnel & spécialisé : test 13C ; FOGD + biopsies Sydney (OLGA/OLGIM, H. pylori)."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Aiguë : arrêt toxique + IPP 2-4 sem. H. pylori : éradication + contrôle. Biermer : B12 IM à vie + surveillance FOGD / 3 ans."
          ]
        }
      ],
      rawText: "CAT 19 Gastrites — Sydney, H. pylori, Biermer/B12."
    },
    {
      id: "gastro-cat-20-sii",
      module: "Gastro",
      title: "CAT N° 20 — Colopathie fonctionnelle (SII)",
      context: "Priorité 3 — Chapitre 20 (pp. 46–48)",
      redFlags: "Tout signe d'alarme (amaigrissement, rectorragies, fièvre, réveil nocturne, ATCD familial CCR/MICI) remet en cause le diagnostic.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Douleurs abdominales chroniques (> 6 mois) liées à la défécation, jamais nocturnes, SII-C/D/M (Bristol), ballonnements.",
            "Stress, FODMAPs, post-infectieux."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "EG conservé, poids stable, abdomen souple, TR normal."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, CRP ; si SII-D : IgA anti-tTG, TSH, calprotectine.",
            "Imagerie & fonctionnel : pas d'imagerie ; manométrie/transit si constipation réfractaire ; coloscopie si ≥ 50 ans ou alarme."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Critères de Rome IV.",
            "Réassurance, fibres solubles/FODMAPs (4-6 sem), antispasmodiques, laxatifs (SII-C), lopéramide (SII-D), neuromodulateurs/TCC/hypnose."
          ]
        }
      ],
      rawText: "CAT 20 SII — Rome IV, Réassurance, FODMAPs, Antispasmodiques."
    },
    {
      id: "gastro-cat-21-rcuh",
      module: "Gastro",
      title: "CAT N° 21 — RCUH (Rectocolite ulcéro-hémorragique)",
      context: "Priorité 3 — Chapitre 21 (pp. 48–51)",
      redFlags: "Colite aiguë grave (Truelove et Witts), colectasie (> 6 cm), perforation, HDM, MTEV.",
      steps: [
        {
          label: "1. Interrogatoire",
          points: [
            "Diarrhée glairo-sanglante, syndrome rectal, réveils nocturnes, manifestations extra-digestives (CSP, arthrites, érythème noueux).",
            "Appendicectomie protectrice ; non-fumeur/ex-fumeur."
          ]
        },
        {
          label: "2. Examen clinique",
          points: [
            "Truelove et Witts (T° > 37,8°C, FC > 90, Hb < 10,5, CRP > 30).",
            "Sensibilité cadre gauche, absence de lésions anales complexes, TR (sang/ glaires)."
          ]
        },
        {
          label: "3. Examens complémentaires",
          points: [
            "Biologie : NFS, CRP, ionogramme, créatinine, albumine, ferritine, GGT/PAL, TP/TCA, coproculture, C. difficile, bilan pré-biothérapie.",
            "Imagerie & fonctionnel : TDM injectée si CAG (colectasie) ; calprotectine fécale.",
            "Spécialisé : iléo-coloscopie + biopsies (rectosigmoïdoscopie courte si CAG, CMV)."
          ]
        },
        {
          label: "4. Diagnostic & PEC",
          points: [
            "Atteinte continue rectale, abcès cryptiques sans granulome ; Montréal (E1-E3) ; dépistage CCR dès 8 ans (annuel si CSP).",
            "E1 : 5-ASA rectal ; E2/E3 : 5-ASA PO + rectal ; entretien : 5-ASA/immunosuppresseurs/biothérapies.",
            "CAG : corticoïdes IV + HBPM préventive ; si échec J3-J5 : infliximab/ciclosporine ou colectomie subtotale."
          ]
        }
      ],
      rawText: "CAT 21 RCUH — Truelove et Witts, 5-ASA, CAG/Corticoïdes IV, Surveillance CCR."
    }
  ];

  function appendUniqueById(targetArray, batch) {
    const seen = new Set(targetArray.map((item) => item && item.id).filter(Boolean));
    for (const item of batch) {
      if (item && item.id && !seen.has(item.id)) {
        targetArray.push(item);
        seen.add(item.id);
      }
    }
  }

  try {
    appendUniqueById(window.MOON_Q_DATA.mindMaps, GASTRO_MINDMAPS_BATCH);

    if (typeof window.registerMoonQBatch === "function") {
      window.registerMoonQBatch("cat", GASTRO_CAT_BATCH);
    } else {
      appendUniqueById(window.MOON_Q_DATA.cat, GASTRO_CAT_BATCH);
    }

    if (typeof window.renderDashboard === "function") {
      window.renderDashboard();
    }
    if (window.state && window.state.currentView === "lessons") {
      if (window.state.section === "mindmaps" && typeof window.renderMindMapsView === "function") {
        window.renderMindMapsView();
      } else if (window.state.section === "qcm" && typeof window.renderQcmView === "function") {
        window.renderQcmView();
      } else if (typeof window.renderLessonsView === "function") {
        window.renderLessonsView();
      }
    }
  } catch (err) {
    console.error("data-gastro.js error:", err);
  }
})();
