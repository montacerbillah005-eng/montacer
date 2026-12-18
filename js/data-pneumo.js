/* ==========================================================================
   Moon Q — Pneumologie Dataset (Asthme, Abcès pulmonaire, BPCO)
   File: js/data-pneumo.js
   ========================================================================== */

window.MOON_Q_DATA = window.MOON_Q_DATA || { lessons: [], exams: [] };
window.MOON_Q_DATA.lessons = Array.isArray(window.MOON_Q_DATA.lessons)
  ? window.MOON_Q_DATA.lessons
  : [];
window.MOON_Q_DATA.exams = Array.isArray(window.MOON_Q_DATA.exams)
  ? window.MOON_Q_DATA.exams
  : [];

const PNEUMO_LESSONS_BATCH = [
  {
    id: "pneumo-lesson-asthme",
    module: "Pneumo",
    title: "Asthme bronchique — Repères essentiels",
    summary: "Inflammation chronique, HRB, GINA, prise en charge de la crise et traitement de fond.",
    content: "<p>Maladie respiratoire hétérogène caractérisée par une inflammation chronique, une HRB et une obstruction variable. Confirmation par spirométrie avec test de réversibilité.</p>"
  },
  {
    id: "pneumo-lesson-abces",
    module: "Pneumo",
    title: "Abcès pulmonaire — Repères essentiels",
    summary: "Vomique, niveau hydroaérique horizontal, germes anaérobies/S. aureus/Klebsiella.",
    content: "<p>Suppuration collectée excavée. À la radiographie : niveau hydroaérique horizontal. Rechercher foyers bucco-dentaires, troubles de conscience et obstacles bronchiques.</p>"
  },
  {
    id: "pneumo-lesson-bpco",
    module: "Pneumo",
    title: "BPCO — Repères essentiels",
    summary: "VEMS/CVF < 0,70 post-BD, GOLD 1-4, classification A-B-E, comorbidités.",
    content: "<p>Trouble ventilatoire obstructif persistant (VEMS/CVF &lt; 0,70 après bronchodilatateur). Évaluation clinique GOLD A-B-E et spirométrique GOLD 1-4.</p>"
  }
];

const PNEUMO_EXAMS_BATCH = [
  {
    id: "pneumo-asthme-2027",
    title: "Pneumologie — Asthme bronchique (2027)",
    module: "Pneumo",
    year: 2027,
    questions: [
      {
        id: "asthme-2027-1",
        text: "L'asthme est une maladie respiratoire hétérogène caractérisée :",
        options: [
          { id: "A", text: "A. Une inflammatoire chronique" },
          { id: "B", text: "B. Une hyperréactivité bronchique (HRB)" },
          { id: "C", text: "C. Une obstruction bronchique" },
          { id: "D", text: "D. Affecte des individus de tous âges" }
        ],
        correct: ["A", "B", "C", "D"],
        explanation: "Définition classique de l'asthme : inflammation chronique, HRB, obstruction bronchique variable et survenue à tout âge."
      },
      {
        id: "asthme-2027-2",
        text: "L'asthme T2-high médie par l'inflammation type 2 (IL4, 5, 13) et les biomarqueurs de cette inflammation sont :",
        options: [
          { id: "A", text: "A. Dosage de FeNO" },
          { id: "B", text: "B. Dosage des IgE" },
          { id: "C", text: "C. Dosage du taux des éosinophiles" },
          { id: "D", text: "D. Dosage de DLCO" }
        ],
        correct: ["A", "B", "C"],
        explanation: "FeNO, IgE et éosinophiles sont des biomarqueurs T2 ; la DLCO n'en fait pas partie."
      },
      {
        id: "asthme-2027-3",
        text: "Les signes de lutte qui sont associés l'exacerbation de l'asthme sont :",
        options: [
          { id: "A", text: "A. Parle avec des phrases" },
          { id: "B", text: "B. Préfère la position assise qu'allongée" },
          { id: "C", text: "C. FC > 120/min" },
          { id: "D", text: "D. SpO2 < 95 % en AA" }
        ],
        correct: ["A", "B", "D"],
        explanation: "Corrigé fourni : A, B, D (à vérifier avec ton cours car FC > 120/min est un signe de gravité)."
      },
      {
        id: "asthme-2027-4",
        text: "Un asthmatique est non-contrôlé s'il présente :",
        options: [
          { id: "A", text: "A. Symptômes diurne > 2 / sem" },
          { id: "B", text: "B. Limitation des activités" },
          { id: "C", text: "C. Pas de réveil nocturne" },
          { id: "D", text: "D. Nécessité de BCA > 2 / sem" }
        ],
        correct: ["A", "B", "D"],
        explanation: "Critères GINA : symptômes diurnes > 2/sem, limitation d'activité, réveils nocturnes et recours aux β2-CA > 2/sem."
      }
    ]
  },
  {
    id: "pneumo-asthme-2026-s1",
    title: "Pneumologie — Asthme bronchique (2026 — Série 1)",
    module: "Pneumo",
    year: 2026,
    questions: [
      {
        id: "asthme-2026-1-1",
        text: "La prise en charge immédiate d'une crise d'asthme sévère doit comprendre :",
        options: [
          { id: "A", text: "A. β2-mimétique inhalé à forte dose" },
          { id: "B", text: "B. Oxygénothérapie" },
          { id: "C", text: "C. Corticothérapie systémique précoce" },
          { id: "D", text: "D. Antibiothérapie probabiliste" }
        ],
        correct: ["A", "B", "C"],
        explanation: "β2-CA répétés, O2 si hypoxémie et corticoïdes systémiques précoces."
      },
      {
        id: "asthme-2026-1-2",
        text: "Quels médicaments doit-on éviter de prescrire chez un patient asthmatique :",
        options: [
          { id: "A", text: "A. Les bronchodilatateurs" },
          { id: "B", text: "B. Les corticoïdes" },
          { id: "C", text: "C. Les anti-inflammatoires non stéroïdiens (AINS)" },
          { id: "D", text: "D. Les antileucotriènes" }
        ],
        correct: ["C"],
        explanation: "Les AINS peuvent déclencher un bronchospasme chez l'asthmatique sensible."
      },
      {
        id: "asthme-2026-1-3",
        text: "Quels sont parmi les critères suivants ceux qui permettent d'évaluer le contrôle d'un asthme, selon les critères GINA ?",
        options: [
          { id: "A", text: "A. Fréquence des symptômes diurnes" },
          { id: "B", text: "B. Fréquence des symptômes nocturnes" },
          { id: "C", text: "C. Valeur du VEMS" },
          { id: "D", text: "D. Limitation d'une activité physique" }
        ],
        correct: ["A", "B", "D"],
        explanation: "Critères cliniques GINA du contrôle : diurne, nocturne, activité et prise de secours."
      },
      {
        id: "asthme-2026-1-4",
        text: "Parmi les molécules suivantes, laquelle appartient à la classe des β2 mimétiques courte durée d'action ?",
        options: [
          { id: "A", text: "A. Salmétérol" },
          { id: "B", text: "B. Salbutamol" },
          { id: "C", text: "C. Formotérol" },
          { id: "D", text: "D. Tiotropium" }
        ],
        correct: ["B"],
        explanation: "Salbutamol = SABA ; Salmétérol/Formotérol = LABA ; Tiotropium = LAMA."
      },
      {
        id: "asthme-2026-1-5",
        text: "Homme de 22 ans, sans ATCD notables, consulte pour dyspnée sifflante, toux nocturne et oppression thoracique récidivantes depuis 1 an. Les symptômes surviennent surtout à l'effort et la nuit. L'auscultation est normale hors crise. Les éléments en faveur du diagnostic d'asthme sont :",
        options: [
          { id: "A", text: "A. Le caractère nocturne des symptômes" },
          { id: "B", text: "B. La normalité de l'auscultation hors crise" },
          { id: "C", text: "C. La dyspnée sifflante" },
          { id: "D", text: "D. La présence de fièvre" }
        ],
        correct: ["A", "B", "C"],
        explanation: "Caractère nocturne/effort, sifflements et auscultation normale hors crise."
      },
      {
        id: "asthme-2026-1-6",
        text: "Quel examen est le plus approprié pour confirmer le diagnostic ?",
        options: [
          { id: "A", text: "A. Scanner thoracique" },
          { id: "B", text: "B. Spirométrie avec test de réversibilité" },
          { id: "C", text: "C. Gaz du sang artériel au repos" },
          { id: "D", text: "D. Épreuve d'effort cardiaque" }
        ],
        correct: ["B"],
        explanation: "La spirométrie avec test de réversibilité confirme l'obstruction bronchique variable."
      },
      {
        id: "asthme-2026-1-7",
        text: "Femme de 35 ans, asthmatique connue, consulte aux urgences pour dyspnée aiguë, sifflements intenses, FR 32/min, SpO2 88% à l'air ambiant, pouls 125/min. Quels sont les signes de gravité chez cette patiente ?",
        options: [
          { id: "A", text: "A. Tachycardie" },
          { id: "B", text: "B. Tachypnée" },
          { id: "C", text: "C. SpO2 à 88%" },
          { id: "D", text: "D. Présence de sibilants intenses" }
        ],
        correct: ["A", "B", "C", "D"],
        explanation: "FR ≥ 30, FC ≥ 120 et SpO2 ≤ 90% indiquent une crise grave (selon le corrigé fourni, D est incluse)."
      }
    ]
  },
  {
    id: "pneumo-asthme-2026-s2",
    title: "Pneumologie — Asthme bronchique (2026 — Série 2)",
    module: "Pneumo",
    year: 2026,
    questions: [
      {
        id: "asthme-2026-2-1",
        text: "Le traitement de fond de l'asthme repose sur (cochez la ou les réponses justes) :",
        options: [
          { id: "A", text: "A. Les bronchodilatateurs" },
          { id: "B", text: "B. Les corticoïdes par voie inhalée" },
          { id: "C", text: "C. Les muco-modificateurs" },
          { id: "D", text: "D. Les anti-leucotriènes" },
          { id: "E", text: "E. Les anti-tussifs" }
        ],
        correct: ["A", "B", "D"],
        explanation: "CSI en base, associés si besoin aux bronchodilatateurs de fond ou antileucotriènes."
      },
      {
        id: "asthme-2026-2-2",
        text: "Quel traitement doit-on éviter chez un patient atteint d'asthme :",
        options: [
          { id: "A", text: "A. Antibiothérapie orale au long cours" },
          { id: "B", text: "B. Antibiotiques inhalés" },
          { id: "C", text: "C. Mucolytiques" },
          { id: "D", text: "D. Bronchodilatateurs" },
          { id: "E", text: "E. Les corticostéroïdes inhalés" }
        ],
        correct: ["A", "B", "C"],
        explanation: "Pas d'antibiotiques systématiques ni de mucolytiques dans l'asthme."
      },
      {
        id: "asthme-2026-2-3",
        text: "Le débitmètre de pointe permet :",
        options: [
          { id: "A", text: "A. La mesure du volume expiratoire maximal au cours de la première seconde" },
          { id: "B", text: "B. La surveillance des patients asthmatiques hospitalisés" },
          { id: "C", text: "C. La mesure du débit inspiratoire de pointe" },
          { id: "D", text: "D. La surveillance des patients asthmatiques à leur domicile" },
          { id: "E", text: "E. La mesure de la capacité vitale" }
        ],
        correct: ["B", "D"],
        explanation: "Le peak-flow mesure le DEP, utile pour la surveillance hospitalière et à domicile."
      },
      {
        id: "asthme-2026-2-4",
        text: "Ipratropium bromure (Atrovent@) :",
        options: [
          { id: "A", text: "A. Est indiqué dans la crise d'asthme" },
          { id: "B", text: "B. Est un atropinique" },
          { id: "C", text: "C. Peut être administré par voie orale" },
          { id: "D", text: "D. Inhibe la dégranulation des mastocytes" },
          { id: "E", text: "E. Peut être responsable de tachycardie" }
        ],
        correct: ["A", "B", "E"],
        explanation: "Anticholinergique (SAMA) utilisé dans les crises sévères ; effets anticholinergiques possibles."
      },
      {
        id: "asthme-2026-2-5",
        text: "Concernant la pathologie asthmatique, quelles sont les propositions exactes ?",
        options: [
          { id: "A", text: "A. L'asthme est une maladie inflammatoire bronchique" },
          { id: "B", text: "B. Il existe une hypersécrétion bronchique associée" },
          { id: "C", text: "C. Les bronches de l'asthmatique sont dites hyper-réactives" },
          { id: "D", text: "D. La constriction des fibres musculaires lisses bronchiques est le seul élément qui intervient pour rétrécir le diamètre bronchique chez l'asthmatique" },
          { id: "E", text: "E. L'asthme est une maladie chronique" }
        ],
        correct: ["A", "C", "E"],
        explanation: "Maladie chronique inflammatoire avec HRB."
      },
      {
        id: "asthme-2026-2-6",
        text: "Parmi les propositions suivantes concernant le traitement de l'asthme, lesquelles sont correctes ?",
        options: [
          { id: "A", text: "A. La corticothérapie inhalée est le traitement de fond de référence" },
          { id: "B", text: "B. La posologie de corticoïdes inhalés doit toujours être maximale pour assurer le contrôle de l'asthme" },
          { id: "C", text: "C. Le traitement de fond peut faire appel à des bêta-2 mimétiques de courte durée d'action" },
          { id: "D", text: "D. Le traitement de fond peut faire appel à des bêta-2 mimétiques de longue durée d'action" },
          { id: "E", text: "E. Le sevrage tabagique est indispensable à une prise en charge optimale de l'asthmatique" }
        ],
        correct: ["A", "B", "D"],
        explanation: "Corrigé fourni : A, B, D."
      },
      {
        id: "asthme-2026-2-7",
        text: "Quel est le meilleur test initial en cas d'exacerbation aiguë de l'asthme ?",
        options: [
          { id: "A", text: "A. Débit expiratoire de pointe" },
          { id: "B", text: "B. Test de la fonction pulmonaire" },
          { id: "C", text: "C. Radiographie thoracique" },
          { id: "D", text: "D. Oxymétrie de pouls" },
          { id: "E", text: "E. Spirométrie" }
        ],
        correct: ["A"],
        explanation: "Le DEP (peak-flow) est l'évaluation initiale rapide de l'obstruction."
      },
      {
        id: "asthme-2026-2-8",
        text: "Parmi les dispositifs d'inhalation suivants, ceux pouvant être utilisés dans le traitement de l'asthme chez l'adulte ?",
        options: [
          { id: "A", text: "A. Diskus" },
          { id: "B", text: "B. Turbuhaler" },
          { id: "C", text: "C. Aérosol-doseur" },
          { id: "D", text: "D. Spray" },
          { id: "E", text: "E. Nébuliseur" }
        ],
        correct: ["A", "B", "C", "D"],
        explanation: "Dispositifs d'inhalation courants (Diskus, Turbuhaler, aérosol-doseur, spray)."
      },
      {
        id: "asthme-2026-2-9",
        text: "Quel est le meilleur test initial en cas d'exacerbation de l'asthme ?",
        options: [
          { id: "A", text: "A. Débit expiratoire de pointe" },
          { id: "B", text: "B. Test de la fonction pulmonaire" },
          { id: "C", text: "C. Radiographie thoracique" },
          { id: "D", text: "D. Oxymétrie de pouls" },
          { id: "E", text: "E. Test à la métacholine" }
        ],
        correct: ["A"],
        explanation: "Le DEP est l'outil initial de référence."
      },
      {
        id: "asthme-2026-2-10",
        text: "Le salbutamol (Ventoline@) :",
        options: [
          { id: "A", text: "A. Est indiqué dans la crise d'asthme" },
          { id: "B", text: "B. Est un antagoniste des récepteurs muscariniques" },
          { id: "C", text: "C. Stimule les récepteurs bêta2 bronchiques" },
          { id: "D", text: "D. Peut être responsable de tachycardie" },
          { id: "E", text: "E. A une longue durée d'action" }
        ],
        correct: ["A", "C", "D"],
        explanation: "β2-CA de courte durée d'action indiqué dans la crise."
      },
      {
        id: "asthme-2026-2-11",
        text: "L'asthme :",
        options: [
          { id: "A", text: "A. Est une maladie chronique inflammatoire des bronches" },
          { id: "B", text: "B. Se caractérise par une obstruction bronchique peu réversible spontanément" },
          { id: "C", text: "C. Peut se manifester par des épisodes récidivants de toux sèche nocturne" },
          { id: "D", text: "D. Se caractérise par des voies aériennes peu réactives" },
          { id: "E", text: "E. Se caractérise par une contraction des muscles lisses bronchiques lorsque les bronches sont stimulées" }
        ],
        correct: ["A", "C", "E"],
        explanation: "Maladie inflammatoire chronique avec HRB et bronchoconstriction réversible."
      },
      {
        id: "asthme-2026-2-12",
        text: "Vous examinez un patient en crise d'asthme aux urgences. Quels signes cliniques de gravité devez-vous rechercher ?",
        options: [
          { id: "A", text: "A. Sueurs profuses" },
          { id: "B", text: "B. Fréquence respiratoire > 30/min" },
          { id: "C", text: "C. Orthopnée" },
          { id: "D", text: "D. Pouls paradoxal > 20 mmHg" },
          { id: "E", text: "E. Difficultés à parler" }
        ],
        correct: ["A", "B", "C", "E"],
        explanation: "Sueurs, FR > 30/min, orthopnée et difficultés à parler."
      },
      {
        id: "asthme-2026-2-13",
        text: "Les corticoïdes administrés par voie intraveineuse ont un effet sur l'obstruction bronchique net après :",
        options: [
          { id: "A", text: "A. 3 à 5 minutes" },
          { id: "B", text: "B. 15 à 20 minutes" },
          { id: "C", text: "C. 30 à 40 minutes" },
          { id: "D", text: "D. 60 à 90 minutes" },
          { id: "E", text: "E. 4 à 6 heures" }
        ],
        correct: ["E"],
        explanation: "Action génomique retardée : environ 4 à 6 heures."
      }
    ]
  },
  {
    id: "pneumo-abces-2027",
    title: "Pneumologie — Abcès pulmonaire (2027)",
    module: "Pneumo",
    year: 2027,
    questions: [
      {
        id: "abces-2027-1",
        text: "À l'imagerie thoracique l'abcès pulmonaire apparait comme :",
        options: [
          { id: "A", text: "A. Hyperclarté avasculaire." },
          { id: "B", text: "B. Image hydroaérique avec niveau horizontal." },
          { id: "C", text: "C. Opacité dense homogène qui occupe tout l'hémithorax." },
          { id: "D", text: "D. Infiltrat micronodulaire bilatéral." }
        ],
        correct: ["B"],
        explanation: "Niveau hydroaérique horizontal caractéristique après évacuation partielle."
      }
    ]
  },
  {
    id: "pneumo-abces-2026-s1",
    title: "Pneumologie — Abcès pulmonaire (2026 — Série 1)",
    module: "Pneumo",
    year: 2026,
    questions: [
      {
        id: "abces-2026-1-1",
        text: "L'abcès pulmonaire :",
        options: [
          { id: "A", text: "A. Est une suppuration survenant sur lésion cavitaire préexistante" },
          { id: "B", text: "B. Pathologie beaucoup plus fréquente chez la femme que chez l'homme" },
          { id: "C", text: "C. Les germes responsables sont les anaérobies, bacilles gram négatifs, les cocci gram positifs" },
          { id: "D", text: "D. Sa formation est souvent secondaire à une propagation locorégionale de l'infection" }
        ],
        correct: ["C"],
        explanation: "Flore polymicrobienne dominée par les anaérobies, BGN et cocci Gram+."
      },
      {
        id: "abces-2026-1-2",
        text: "Lors d'un abcès du poumon :",
        options: [
          { id: "A", text: "A. Le tableau clinique est généralement celui d'une pneumopathie aiguë fébrile" },
          { id: "B", text: "B. À la phase de vomique, la fièvre est toujours élevée" },
          { id: "C", text: "C. L'expectoration hémoptoïque est quasi toujours présente dans l'abcès à Staphylococcus aureus" },
          { id: "D", text: "D. L'expectoration fétide se voit dans l'abcès secondaire aux anaérobies" }
        ],
        correct: ["A", "D"],
        explanation: "Début de pneumopathie aiguë fébrile ; fétidité évocatrice d'anaérobies."
      },
      {
        id: "abces-2026-1-3",
        text: "Concernant les abcès du poumon à germe anaérobies, quelles sont les propositions justes :",
        options: [
          { id: "A", text: "A. Le foyer infectieux initial est le plus souvent ORL" },
          { id: "B", text: "B. Donnant une opacité systématisée à la Radio de thorax" },
          { id: "C", text: "C. Pouvant se compliquer à une pleurésie purulente" },
          { id: "D", text: "D. Donnant une opacité excavée à la radio du thorax" }
        ],
        correct: ["A", "C", "D"],
        explanation: "Foyer bucco-dentaire/ORL fréquent, excavation radiologique et risque d'empyème pleural."
      },
      {
        id: "abces-2026-1-4",
        text: "La vomique ?",
        options: [
          { id: "A", text: "A. Est l'évacuation dans les bronches d'une collection purulente" },
          { id: "B", text: "B. Est le plus souvent fractionnée et fétide" },
          { id: "C", text: "C. Se voit dans les dilatations des bronches non compliquées" },
          { id: "D", text: "D. Est un signe fonctionnel majeur de l'abcès pulmonaire" }
        ],
        correct: ["A", "B", "D"],
        explanation: "Évacuation bronchique du pus, souvent fractionnée et fétide."
      }
    ]
  },
  {
    id: "pneumo-abces-2026-s2",
    title: "Pneumologie — Abcès pulmonaire (2026 — Série 2)",
    module: "Pneumo",
    year: 2026,
    questions: [
      {
        id: "abces-2026-2-1",
        text: "L'abcès pulmonaire est encore une pathologie fréquente malgré la nette diminution de sa prévalence depuis l'introduction des antibiotiques, il est classé selon :",
        options: [
          { id: "A", text: "A. La gravité de l'infection" },
          { id: "B", text: "B. La durée de l'évolution" },
          { id: "C", text: "C. La présence des complications" },
          { id: "D", text: "D. L'existence d'une pathologie sous-jacente" },
          { id: "E", text: "E. Le terrain sous-jacent" }
        ],
        correct: ["B", "D", "E"],
        explanation: "Durée d'évolution, pathologie sous-jacente et terrain."
      },
      {
        id: "abces-2026-2-2",
        text: "Le traitement de choix de l'abcès du poumon repose sur une antibiothérapie, quelles sont les règles de prescription de cette antibiothérapie ?",
        options: [
          { id: "A", text: "A. Monothérapie" },
          { id: "B", text: "B. Souvent une bithérapie" },
          { id: "C", text: "C. La voie privilégiée est parentérale" },
          { id: "D", text: "D. La durée de traitement est de trois semaines" },
          { id: "E", text: "E. Antibiothérapie probabiliste" }
        ],
        correct: ["B", "C", "E"],
        explanation: "Probabiliste initialement, souvent parentérale puis relais per os, durée prolongée."
      }
    ]
  },
  {
    id: "pneumo-abces-2026-s3",
    title: "Pneumologie — Abcès pulmonaire (2026 — Série 3)",
    module: "Pneumo",
    year: 2026,
    questions: [
      {
        id: "abces-2026-3-1",
        text: "La vomique ?",
        options: [
          { id: "A", text: "A. Est l'évacuation dans les bronches d'une collection purulente" },
          { id: "B", text: "B. Est le plus souvent fractionnée et fétide" },
          { id: "C", text: "C. Se voit dans les dilatations de bronches non compliquées" },
          { id: "D", text: "D. Est un signe fonctionnel majeur de l'abcès pulmonaire" },
          { id: "E", text: "E. Peut correspondre à une évacuation d'une collection purulente sous phrénique" }
        ],
        correct: ["A", "B", "D"],
        explanation: "Définition classique de la vomique."
      },
      {
        id: "abces-2026-3-2",
        text: "Parmis les états pathologiques suivants, le(s) quel(s) parai(ssent) directement responsable(s) d'un abcès du poumon et à toujours rechercher ?",
        options: [
          { id: "A", text: "A. Infections bucco-dentaires chroniques" },
          { id: "B", text: "B. Perte de connaissance prolongée récente" },
          { id: "C", text: "C. Malformations vasculaires bronchiques" },
          { id: "D", text: "D. Cancer bronchique" },
          { id: "E", text: "E. Corps étranger" }
        ],
        correct: ["A", "B", "D", "E"],
        explanation: "Foyers bucco-dentaires, inhalation/troubles de conscience, obstacle bronchique (cancer, corps étranger)."
      },
      {
        id: "abces-2026-3-3",
        text: "Quel est le signe le plus caractéristique de l'abcès pulmonaire ?",
        options: [
          { id: "A", text: "A. Expectoration purulente" },
          { id: "B", text: "B. Niveau hydro aérique avec ligne horizontale à la Rx" },
          { id: "C", text: "C. Image radiologique en grelot" },
          { id: "D", text: "D. Hyperleucocytose" },
          { id: "E", text: "E. Hémoculture positive" }
        ],
        correct: ["B"],
        explanation: "Niveau hydroaérique horizontal à la radiographie thoracique."
      },
      {
        id: "abces-2026-3-4",
        text: "Quel est le signe le plus caractéristique de l'abcès pulmonaire ?",
        options: [
          { id: "A", text: "A. Expectoration purulente" },
          { id: "B", text: "B. Niveau hydro aérique horizontal à la radio thorax" },
          { id: "C", text: "C. Fièvre oscillante" },
          { id: "D", text: "D. Hyperleucocytose avec polynucléose" },
          { id: "E", text: "E. Hémoculture positive" }
        ],
        correct: ["B"],
        explanation: "Niveau hydroaérique horizontal à la radio de thorax."
      },
      {
        id: "abces-2026-3-5",
        text: "Quels sont les germes qui peuvent causer un abcès pulmonaire ?",
        options: [
          { id: "A", text: "A. Myxovirus parainfluenza" },
          { id: "B", text: "B. Staphylocoque aureus" },
          { id: "C", text: "C. Les anaérobies" },
          { id: "D", text: "D. Mycoplasma" },
          { id: "E", text: "E. Klebsiella" }
        ],
        correct: ["B", "C", "E"],
        explanation: "Anaérobies, Staphylococcus aureus, Klebsiella pneumoniae."
      },
      {
        id: "abces-2026-3-6",
        text: "Un abcès pulmonaire peut être provoqué par ?",
        options: [
          { id: "A", text: "A. Le staphylocoque aureus" },
          { id: "B", text: "B. Les anaérobies" },
          { id: "C", text: "C. Mycoplasma pneumoniae" },
          { id: "D", text: "D. Myxovirus parainfluenzae" },
          { id: "E", text: "E. Klebsiella pneumoniae" }
        ],
        correct: ["A", "B", "E"],
        explanation: "Bactéries pyogènes/anaérobies responsables d'abcès."
      },
      {
        id: "abces-2026-3-7",
        text: "Vomique :",
        options: [
          { id: "A", text: "A. Evacuation dans les bronches d'une collection purulente" },
          { id: "B", text: "B. Est le plus souvent fractionnée et fétide" },
          { id: "C", text: "C. Se voit dans les dilatations de bronches non compliquées" },
          { id: "D", text: "D. Est un signe fonctionnel majeur de l'abcès pulmonaire" },
          { id: "E", text: "E. Peut correspondre à une évacuation d'une collection purulente sous phrénique" }
        ],
        correct: ["A", "B", "D"],
        explanation: "Évacuation bronchique du pus."
      }
    ]
  },
  {
    id: "pneumo-bpco-2027",
    title: "Pneumologie — BPCO (2027)",
    module: "Pneumo",
    year: 2027,
    questions: [
      {
        id: "bpco-2027-1",
        text: "Quel est le principal facteur de risque de la BPCO ?",
        options: [
          { id: "A", text: "A. Le tabagisme actif" },
          { id: "B", text: "B. Le tabagisme passif" },
          { id: "C", text: "C. Le déficit en alpha-1 antitrypsine" },
          { id: "D", text: "D. Les infections respiratoires de l'enfance" }
        ],
        correct: ["A"],
        explanation: "Le tabagisme actif reste le facteur étiologique principal."
      },
      {
        id: "bpco-2027-2",
        text: "Quel critère spirométrique confirme le diagnostic de BPCO ?",
        options: [
          { id: "A", text: "A. VEMS/CVF < 0,70 après bronchodilatateur" },
          { id: "B", text: "B. CVF < 80 % de la valeur théorique" },
          { id: "C", text: "C. VEMS/CVF > 0,70 après bronchodilatateur" },
          { id: "D", text: "D. Augmentation du VEMS > 12 % et 200 mL après bronchodilatateur" }
        ],
        correct: ["A"],
        explanation: "Trouble ventilatoire obstructif persistant : VEMS/CVF < 0,70 post-bronchodilatateur."
      },
      {
        id: "bpco-2027-3",
        text: "Quel est le symptôme le plus évocateur de la BPCO évoluée ?",
        options: [
          { id: "A", text: "A. Des douleurs thoraciques à l'inspiration" },
          { id: "B", text: "B. Une fièvre prolongée" },
          { id: "C", text: "C. Une toux productive chronique" },
          { id: "D", text: "D. Une dyspnée d'effort progressive" }
        ],
        correct: ["D"],
        explanation: "La dyspnée d'effort progressive domine le tableau évolué."
      }
    ]
  },
  {
    id: "pneumo-bpco-2026",
    title: "Pneumologie — BPCO (2026)",
    module: "Pneumo",
    year: 2026,
    questions: [
      {
        id: "bpco-2026-1",
        text: "Parmi les caractéristiques concernant le syndrome ventilatoire obstructif, quelle est la réponse inexacte ?",
        options: [
          { id: "A", text: "A. Maladie des petites voies aériennes" },
          { id: "B", text: "B. Destruction parenchymateuse" },
          { id: "C", text: "C. Rapport VEMS/CV < 70%" },
          { id: "D", text: "D. Toujours dû au tabagisme" }
        ],
        correct: ["D"],
        explanation: "Il existe d'autres causes (biomasse, polluants professionnels, déficit en α1-AT)."
      },
      {
        id: "bpco-2026-2",
        text: "Quelles sont les manifestations extra-thoraciques de la BPCO ?",
        options: [
          { id: "A", text: "A. Ostéoporose" },
          { id: "B", text: "B. Pathologies cardiovasculaires" },
          { id: "C", text: "C. Anomalies musculaires" },
          { id: "D", text: "D. Anémie" }
        ],
        correct: ["A", "B", "C", "D"],
        explanation: "Comorbidités fréquentes : ostéoporose, maladies CV, sarcopénie/dysfonction musculaire, anémie."
      },
      {
        id: "bpco-2026-3",
        text: "La classification GOLD « A-B-E » de la BPCO porte sur la sévérité clinique jugée sur l'importance de la dyspnée d'effort (échelle mMRC) et la fréquence des exacerbations. Le stade « E » correspond à :",
        options: [
          { id: "A", text: "A. ≥ 2 exacerbations / an ou ≥ 1 hospitalisation / an" },
          { id: "B", text: "B. 0 ou 1 exacerbation / an sans hospitalisation" },
          { id: "C", text: "C. mMRC < 2" },
          { id: "D", text: "D. mMRC ≥ 2" }
        ],
        correct: ["A", "C", "D"],
        explanation: "Stade E : ≥ 2 exacerbations modérées ou ≥ 1 hospitalisation/an (selon le corrigé fourni)."
      },
      {
        id: "bpco-2026-4",
        text: "Parmi les molécules suivantes, la (les) quelle(s) appartient (appartiennent) à la classe des β2-mimétiques de longue durée d'action ?",
        options: [
          { id: "A", text: "A. Salmétérol" },
          { id: "B", text: "B. Salbutamol" },
          { id: "C", text: "C. Formotérol" },
          { id: "D", text: "D. Tiotropium" }
        ],
        correct: ["A", "C"],
        explanation: "Salmétérol et formotérol = LABA."
      },
      {
        id: "bpco-2026-5",
        text: "La BPCO est une pathologie très fréquente dans le monde. En Algérie l'étude « Breath » a estimé sa prévalence à :",
        options: [
          { id: "A", text: "A. 0,7% dans la population âgée de 40 ans et plus" },
          { id: "B", text: "B. 10% dans la population âgée de 40 ans et plus" },
          { id: "C", text: "C. 3,7% dans la population âgée de 40 ans et plus" },
          { id: "D", text: "D. 15% dans la population âgée de 50 ans et plus" }
        ],
        correct: ["C"],
        explanation: "Prévalence rapportée dans l'étude BREATH en Algérie : 3,7% (≥ 40 ans)."
      },
      {
        id: "bpco-2026-6",
        text: "La sévérité fonctionnelle respiratoire de la BPCO est jugée sur le VEMS après bronchodilatateurs, une obstruction bronchique très sévère (GOLD 4) est en faveur de :",
        options: [
          { id: "A", text: "A. VEMS/CVF < 70% et VEMS > 80%" },
          { id: "B", text: "B. VEMS/CVF < 70% et 50% < VEMS < 80%" },
          { id: "C", text: "C. VEMS/CVF > 70% et VEMS < 30%" },
          { id: "D", text: "D. VEMS/CVF < 70% et VEMS < 30%" }
        ],
        correct: ["D"],
        explanation: "GOLD 4 : VEMS/CVF < 0,70 et VEMS < 30% de la valeur prédite."
      },
      {
        id: "bpco-2026-7",
        text: "Une hospitalisation est indiquée au cours d'une exacerbation aiguë de BPCO en cas de :",
        options: [
          { id: "A", text: "A. Présence de comorbidités" },
          { id: "B", text: "B. Aggravation rapide des symptômes" },
          { id: "C", text: "C. Absence de réponse au traitement médical initial" },
          { id: "D", text: "D. Antécédent de séjour en réanimation pour exacerbation" }
        ],
        correct: ["A", "B", "C", "D"],
        explanation: "Critères d'hospitalisation d'une exacerbation aiguë de BPCO."
      },
      {
        id: "bpco-2026-8",
        text: "La BPCO de type B « blue bloater BB » correspond aux patients :",
        options: [
          { id: "A", text: "A. Obèses" },
          { id: "B", text: "B. Cyanosé" },
          { id: "C", text: "C. Présentant un emphysème centro-lobulaire" },
          { id: "D", text: "D. Présentant un emphysème pan-lobulaire" }
        ],
        correct: ["A", "B", "C"],
        explanation: "Profil bronchitique chronique / blue bloater : cyanose, emphysème centro-lobulaire."
      },
      {
        id: "bpco-2026-9",
        text: "La spirométrie dans la BPCO permet le :",
        options: [
          { id: "A", text: "A. Diagnostic positif" },
          { id: "B", text: "B. Diagnostic différentiel avec un asthme" },
          { id: "C", text: "C. L'évaluation de la sévérité" },
          { id: "D", text: "D. L'appréciation du pronostic" }
        ],
        correct: ["A", "B", "C", "D"],
        explanation: "Diagnostic positif, orientation différentielle, classification GOLD et valeur pronostique."
      }
    ]
  },
  {
    id: "pneumo-bpco-2025",
    title: "Pneumologie — BPCO (2025)",
    module: "Pneumo",
    year: 2025,
    questions: [
      {
        id: "bpco-2025-1",
        text: "La classification GOLD « A-B-E » porte sur la sévérité clinique, le E correspond à :",
        options: [
          { id: "A", text: "A. ≥ 2/an ou ≥ 1/an avec hospitalisation" },
          { id: "B", text: "B. 0 ou 1/an sans hospitalisation" },
          { id: "C", text: "C. mMRC < 2" },
          { id: "D", text: "D. mMRC ≥ 2" },
          { id: "E", text: "E. A et D" }
        ],
        correct: ["A", "E"],
        explanation: "Critère d'exacerbations fréquentes/hospitalisation du groupe E."
      },
      {
        id: "bpco-2025-2",
        text: "Quels sont les arguments cliniques en faveur du diagnostic d'une BPCO :",
        options: [
          { id: "A", text: "A. Tabagisme prolongé et important" },
          { id: "B", text: "B. Dyspnée" },
          { id: "C", text: "C. Tachycardie" },
          { id: "D", text: "D. Fièvre" },
          { id: "E", text: "E. L'âge" }
        ],
        correct: ["A", "B", "E"],
        explanation: "Exposition tabagique marquée, dyspnée chronique et âge adulte/avancé."
      }
    ]
  }
];

const existingLessonIds = new Set(window.MOON_Q_DATA.lessons.map((l) => l && l.id));
for (const lesson of PNEUMO_LESSONS_BATCH) {
  if (!existingLessonIds.has(lesson.id)) {
    window.MOON_Q_DATA.lessons.push(lesson);
    existingLessonIds.add(lesson.id);
  }
}

const existingExamIds = new Set(window.MOON_Q_DATA.exams.map((ex) => ex && ex.id));
for (const exam of PNEUMO_EXAMS_BATCH) {
  if (!existingExamIds.has(exam.id)) {
    window.MOON_Q_DATA.exams.push(exam);
    existingExamIds.add(exam.id);
  }
}

if (typeof window.renderDashboard === "function") {
  window.renderDashboard();
}
if (window.state && window.state.currentView === "lessons") {
  if (window.state.section === "qcm" && typeof window.renderQcmView === "function") {
    window.renderQcmView();
  } else if (typeof window.renderLessonsView === "function") {
    window.renderLessonsView();
  }
}
