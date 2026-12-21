/* ==========================================================================
   Moon Q — Sommaire (Suivi de cours) : Gastro-Hépato-Entérologie
   File: js/data-gastro-sommaire.js
   ========================================================================== */

(function () {
  const SOMMAIRE_GASTRO = {
    id: "sommaire-gastro-rotation-c",
    module: "Gastro",
    title: "Suivi de cours — Gastro-Hépato-Entérologie (Rotation C)",
    groups: [
      {
        id: "cours",
        label: "Les cours",
        columns: ["Couche 1", "QCM 1", "Couche 2", "QCM 2", "CAT"],
        items: [
          { id: "gastro-c1", week: "1ère semaine", title: "1. Lithiase biliaire et ses complications" },
          { id: "gastro-c2", week: "1ère semaine", title: "2. Cancer du pancréas" },
          { id: "gastro-c3", week: "1ère semaine", title: "3. La maladie ulcéreuse gastroduodénale" },
          { id: "gastro-c4", week: "1ère semaine", title: "4. Les gastrites" },
          { id: "gastro-c5", week: "1ère semaine", title: "5. Colopathie fonctionnelle" },
          { id: "gastro-c6", week: "1ère semaine", title: "6. Les syndromes occlusifs" },

          { id: "gastro-c7", week: "2ème semaine", title: "7. RGO et hernie hiatale" },
          { id: "gastro-c8", week: "2ème semaine", title: "8. Les hépatites aiguës et chroniques" },
          { id: "gastro-c9", week: "2ème semaine", title: "9. Les cirrhoses" },
          { id: "gastro-c10", week: "2ème semaine", title: "10. Tumeurs du colon, du rectum et de l'anus" },

          { id: "gastro-c11", week: "3ème semaine", title: "11. Diarrhées chroniques et maladie cœliaque" },
          { id: "gastro-c12", week: "3ème semaine", title: "12. Pancréatites aiguës" },
          { id: "gastro-c13", week: "3ème semaine", title: "13. Hernie de la paroi abdominale" },
          { id: "gastro-c14", week: "3ème semaine", title: "14. Pathologie anale non tumorale" },
          { id: "gastro-c15", week: "3ème semaine", title: "15. Maladie de Crohn" },

          { id: "gastro-c16", week: "4ème semaine", title: "16. RCUH" },
          { id: "gastro-c17", week: "4ème semaine", title: "17. Appendicite aiguë" },
          { id: "gastro-c18", week: "4ème semaine", title: "18. Cancer du foie primitif et secondaires" },
          { id: "gastro-c19", week: "4ème semaine", title: "19. Cancers des voies biliaires extra-hépatiques" },
          { id: "gastro-c20", week: "4ème semaine", title: "20. Ischémie intestinale" },

          { id: "gastro-c21", week: "5ème semaine", title: "21. Traumatisme fermé de l'abdomen" },
          { id: "gastro-c22", week: "5ème semaine", title: "22. Polypes et polyposes recto-coliques" },
          { id: "gastro-c23", week: "5ème semaine", title: "23. Les péritonites aiguës" },
          { id: "gastro-c24", week: "5ème semaine", title: "24. Cancer de l'estomac" },
          { id: "gastro-c25", week: "5ème semaine", title: "25. Tumeurs bénignes du foie" },

          { id: "gastro-c26", week: "6ème semaine", title: "26. Œsophagite caustique et peptique" },
          { id: "gastro-c27", week: "6ème semaine", title: "27. Hernie diaphragmatique" },
          { id: "gastro-c28", week: "6ème semaine", title: "28. Foie et médicament" },
          { id: "gastro-c29", week: "6ème semaine", title: "29. Dyspepsie fonctionnelle" },
          { id: "gastro-c30", week: "6ème semaine", title: "30. Tuberculose intestinale" },

          { id: "gastro-c31", week: "7ème semaine", title: "31. Hypertension portale" },
          { id: "gastro-c32", week: "7ème semaine", title: "32. Cancer de l'œsophage" },
          { id: "gastro-c33", week: "7ème semaine", title: "33. Kyste hydatique du foie" }
        ]
      },
      {
        id: "td",
        label: "Travaux dirigés (TD)",
        columns: ["Couche 1", "QCM 1", "Couche 2", "QCM 2", "CAT"],
        items: [
          { id: "gastro-td1", week: "TD", title: "1. CAT devant un abdomen aigu" },
          { id: "gastro-td2", week: "TD", title: "2. CAT devant une ascite" },
          { id: "gastro-td3", week: "TD", title: "3. CAT devant une hémorragie digestive" },
          { id: "gastro-td4", week: "TD", title: "4. CAT devant des vomissements" },
          { id: "gastro-td5", week: "TD", title: "5. CAT devant un ictère" },
          { id: "gastro-td6", week: "TD", title: "6. CAT devant un trouble du transit" },
          { id: "gastro-td7", week: "TD", title: "7. Exploration fonctionnelle et implications pathologiques" },
          { id: "gastro-td8", week: "TD", title: "8. CAT devant une diarrhée" }
        ]
      }
    ]
  };

  if (typeof window.registerMoonQBatch === "function") {
    window.registerMoonQBatch("sommaire", [SOMMAIRE_GASTRO]);
  } else {
    window.MOON_Q_DATA = window.MOON_Q_DATA || {};
    window.MOON_Q_DATA.sommaire = window.MOON_Q_DATA.sommaire || [];
    window.MOON_Q_DATA.sommaire.push(SOMMAIRE_GASTRO);
  }
})();
