/* MOON Q — Mind Maps générées directement depuis les fiches CAT.
   Chaque CAT devient une carte mentale : centre = pathologie, branches = étapes CAT.
   Le contenu source des CAT est réutilisé sans réécriture ni suppression. */
(function () {
  window.MOON_Q_DATA = window.MOON_Q_DATA || {
    lessons: [], exams: [], mindMaps: [], cat: [], sommaire: []
  };

  const cats = Array.isArray(window.MOON_Q_DATA.cat)
    ? window.MOON_Q_DATA.cat
    : [];

  const existing = new Set(
    (Array.isArray(window.MOON_Q_DATA.mindMaps) ? window.MOON_Q_DATA.mindMaps : [])
      .map((map) => String(map && map.id || ""))
  );

  const generated = cats
    .filter((cat) =>
      cat &&
      ["Cardio", "Pneumo", "Infectieux", "Neuro", "Gastro", "Hémato"].includes(cat.module) &&
      Array.isArray(cat.steps) &&
      cat.steps.length
    )
    .map((cat) => {
      const title = String(cat.title || "CAT").replace(/^CAT\s*/i, "").trim();

      return {
        id: "cat-mindmap-" + String(cat.id || title)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
        module: cat.module,
        title: title + " — Mind Map",
        center: title,
        sourceCatId: cat.id,
        branches: cat.steps.map((step, index) => ({
          title: String(step.label || "Étape " + (index + 1)),
          items: (Array.isArray(step.points) ? step.points : [])
            .map((point) => String(point || "").trim())
            .filter(Boolean)
        }))
      };
    })
    .filter((map) => !existing.has(map.id));

  window.MOON_Q_DATA.mindMaps = [
    ...(Array.isArray(window.MOON_Q_DATA.mindMaps) ? window.MOON_Q_DATA.mindMaps : []),
    ...generated
  ];

  console.info("[MOON Q] CAT mind maps generated:", generated.length);
})();
