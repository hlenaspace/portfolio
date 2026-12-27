/* ────────────────────────────────────────────────
   PROYECTOS · una ficha por proyecto
   La primera ficha es la primera imagen de la galería.

   PARA AÑADIR UNO
   1. Crea imagenes/nombre-del-proyecto/ con portada.jpg, 01.jpg, 02.jpg…
      (sin tildes, espacios ni mayúsculas)
   2. Copia la PLANTILLA, pégala debajo de estas líneas y rellénala.

   PLANTILLA
   proyecto({
     carpeta: "nombre-del-proyecto",
     titulo: "",
     subtitulo: "",
     subtitulo_en: "",
     año: "2027",
     tipo: "proyectos",
     imagenes: 5,
     texto: ``,
     texto_en: ``
   })

   carpeta     igual que el nombre de la carpeta de imágenes
   tipo        el filtro de arriba: "proyectos", "ejercicios", "publicaciones"…
               si escribes uno nuevo, el filtro se crea solo
   imagenes    cuántas hay, sin contar la portada (5 = de 01.jpg a 05.jpg)
   titulo      siempre en español, en todos los idiomas
               (si alguno sí quieres traducirlo, añade titulo_en, titulo_fr…)
   ..._en      versión en inglés; si la dejas vacía sale la española
   otros       mismo campo con _fr (francés), _it (italiano), _de (alemán)
   idiomas     o _sk (eslovaco): subtitulo_fr: "…",  Si falta alguno sale el
               inglés, así que puedes escribir solo español e inglés

   OPCIONALES (añádelos si los necesitas)
     datos: "Profesor: … | Curso: …",     líneas pequeñas, separadas por |
     serie: "Exploración compositiva",    enlaza entre sí los de la misma serie
     pies: ["Planta", "Sección"],         texto bajo cada imagen, en orden
     instagram: "https://…",              enlace al post
     enlace: "https://…",                 enlace a la revista o al artículo
     partes: [                            textos que cambian al bajar por las
       {desde: 1, titulo: "", texto: ``},   imágenes. "desde" es el número de la
       {desde: 4, titulo: "", texto: ``}    imagen en la que empieza cada texto.
     ],                                   Admiten titulo_en, texto_en, etc.
   No olvides la coma al final de cada línea.
   ──────────────────────────────────────────────── */


proyecto({
  carpeta: "rocodromo",
  titulo: "rocódromo aethel",
  subtitulo: "arquitectura para un territorio en búsqueda de comunidad",
  subtitulo_en: "architecture for a territory in search of community",
  subtitulo_fr: "une architecture pour un territoire en quête de communauté",
  subtitulo_it: "architettura per un territorio in cerca di comunità",
  subtitulo_de: "Architektur für ein Gebiet auf der Suche nach Gemeinschaft",
  subtitulo_sk: "architektúra pre územie, ktoré hľadá komunitu",
  año: "2026",
  tipo: "proyectos",
  datos: "Proyectos 6 y Construcción 3 | Ud. Contextos materiales | Prof. Alexander Díaz Chyla | Otoño 2026",
  datos_en: "Design Studio 6 and Construction 3 | Unit: Material contexts | Prof. Alexander Díaz Chyla | Autumn 2026",
  datos_fr: "Projet 6 et Construction 3 | Unité : Contextes matériels | Prof. Alexander Díaz Chyla | Automne 2026",
  datos_it: "Progettazione 6 e Costruzione 3 | Unità: Contesti materiali | Prof. Alexander Díaz Chyla | Autunno 2026",
  datos_de: "Entwurf 6 und Konstruktion 3 | Einheit: Materielle Kontexte | Prof. Alexander Díaz Chyla | Herbst 2026",
  datos_sk: "Ateliér 6 a Konštrukcie 3 | Jednotka: Materiálové kontexty | Prof. Alexander Díaz Chyla | Jeseň 2026",
  imagenes: 16,
  pies: ["Planos material, físico y programático", "Planimetría", "Axonometría de contexto", "Sección transversal", "Imágenes", "Axonometría constructiva", "Planimetría I", "Planimetría II", "Planimetría III", "Fachada sur", "Fachada norte", "Cubierta", "Memoria del rocódromo I, cara norte", "Memoria del rocódromo II, cara norte", "Memoria del rocódromo III, cara sur", "Memoria de carpintería"],
  pies_en: ["Material, physical and programme maps", "Plans and sections", "Context axonometric", "Cross section", "Images", "Construction axonometric", "Construction drawings I", "Construction drawings II", "Construction drawings III", "South façade", "North façade", "Roof", "Climbing wall schedule I, north side", "Climbing wall schedule II, north side", "Climbing wall schedule III, south side", "Window and door schedule"],
  pies_fr: ["Plans matériel, physique et programmatique", "Plans et coupes", "Axonométrie de contexte", "Coupe transversale", "Images", "Axonométrie constructive", "Plans d'exécution I", "Plans d'exécution II", "Plans d'exécution III", "Façade sud", "Façade nord", "Toiture", "Nomenclature des murs d'escalade I, face nord", "Nomenclature des murs d'escalade II, face nord", "Nomenclature des murs d'escalade III, face sud", "Nomenclature des menuiseries"],
  pies_it: ["Mappe materiale, fisica e programmatica", "Piante e sezioni", "Assonometria di contesto", "Sezione trasversale", "Immagini", "Assonometria costruttiva", "Disegni esecutivi I", "Disegni esecutivi II", "Disegni esecutivi III", "Prospetto sud", "Prospetto nord", "Copertura", "Abaco delle pareti di arrampicata I, lato nord", "Abaco delle pareti di arrampicata II, lato nord", "Abaco delle pareti di arrampicata III, lato sud", "Abaco degli infissi"],
  pies_de: ["Material-, Lage- und Programmplan", "Grundrisse und Schnitte", "Axonometrie des Kontexts", "Querschnitt", "Bilder", "Konstruktive Axonometrie", "Ausführungspläne I", "Ausführungspläne II", "Ausführungspläne III", "Südfassade", "Nordfassade", "Dach", "Kletterwandliste I, Nordseite", "Kletterwandliste II, Nordseite", "Kletterwandliste III, Südseite", "Fenster- und Türliste"],
  pies_sk: ["Materiálová, fyzická a programová mapa", "Pôdorysy a rezy", "Axonometria kontextu", "Priečny rez", "Obrázky", "Konštrukčná axonometria", "Vykonávacie výkresy I", "Vykonávacie výkresy II", "Vykonávacie výkresy III", "Južná fasáda", "Severná fasáda", "Strecha", "Výpis lezeckých stien I, severná strana", "Výpis lezeckých stien II, severná strana", "Výpis lezeckých stien III, južná strana", "Výpis okien a dverí"],
  texto: `Un rocódromo público junto a la A-5, que ayuda a solventar la desconexión física y emocional entre los dos lados de la carretera. En la vida urbana a veces se necesita una pequeña excusa para juntarse y crear comunidad.

El edificio se inserta literalmente dentro de la tierra. Al norte, la pared de vías; al sur, la de boulder. Sobre ella, una plataforma pública de estudio. Al oeste, una topografía de rampas conecta el paseo con el barrio de Batán.

La tierra extraída del soterramiento de la A-5 se comprime entre láminas de madera de CLT, pretensadas en taller, y forma los pilares. Al no llevar conglomerantes ni químicos, puede retirarse y reutilizarse cuando el edificio deje de ser útil.`,
  texto_en: `A public climbing gym beside the A-5 motorway, helping to mend the physical and emotional gap between the two sides of the road. In urban life, people sometimes need a small excuse to get together and build community.

The building is set literally into the earth. To the north, the lead climbing wall; to the south, the bouldering wall. Above it, a public platform for study. To the west, a landscape of ramps links the promenade with the Batán neighbourhood.

Earth excavated from the A-5 tunnel is compressed between CLT sheets, prestressed in the workshop, to form the pillars. With no binders or chemicals, it can be removed and reused once the building is no longer needed.`,
  texto_fr: `Une salle d'escalade publique au bord de l'A-5, qui aide à réparer la coupure physique et émotionnelle entre les deux côtés de la route. Dans la vie urbaine, il faut parfois un petit prétexte pour se retrouver et créer une communauté.

Le bâtiment s'insère littéralement dans la terre. Au nord, le mur de voies ; au sud, celui de bloc. Au-dessus, une plateforme publique pour étudier. À l'ouest, une topographie de rampes relie la promenade au quartier de Batán.

La terre extraite lors de l'enfouissement de l'A-5 est comprimée entre des panneaux de bois CLT, précontraints en atelier, et forme les piliers. Sans liants ni produits chimiques, elle peut être retirée et réutilisée lorsque le bâtiment ne servira plus.`,
  texto_it: `Una palestra di arrampicata pubblica accanto all'A-5, che aiuta a ricucire la distanza fisica ed emotiva tra i due lati della strada. Nella vita urbana a volte serve una piccola scusa per ritrovarsi e creare comunità.

L'edificio si inserisce letteralmente nella terra. A nord, la parete delle vie; a sud, quella di boulder. Sopra, una piattaforma pubblica per lo studio. A ovest, una topografia di rampe collega la passeggiata con il quartiere di Batán.

La terra estratta dall'interramento dell'A-5 viene compressa tra pannelli in legno CLT, precompressi in officina, e forma i pilastri. Senza leganti né sostanze chimiche, può essere rimossa e riutilizzata quando l'edificio non servirà più.`,
  texto_de: `Eine öffentliche Kletterhalle an der A-5, die hilft, die räumliche und emotionale Trennung zwischen den beiden Straßenseiten zu überwinden. Im städtischen Leben braucht es manchmal einen kleinen Vorwand, um zusammenzukommen und Gemeinschaft zu schaffen.

Das Gebäude fügt sich buchstäblich in die Erde ein. Im Norden liegt die Routenwand, im Süden die Boulderwand. Darüber befindet sich eine öffentliche Plattform zum Lernen. Im Westen verbindet eine Topografie aus Rampen die Promenade mit dem Viertel Batán.

Der Aushub aus der Tieferlegung der A-5 wird zwischen in der Werkstatt vorgespannten CLT-Holzplatten verdichtet und bildet die Stützen. Da er weder Bindemittel noch Chemikalien enthält, kann er entnommen und wiederverwendet werden, wenn das Gebäude nicht mehr gebraucht wird.`,
  texto_sk: `Verejná lezecká stena pri ceste A-5, ktorá pomáha prekonať fyzické aj emocionálne odlúčenie oboch strán cesty. V mestskom živote niekedy stačí malá zámienka, aby sa ľudia stretli a vytvorili komunitu.

Budova je doslova vložená do zeme. Na severe je stena na lezenie s lanom, na juhu stena na bouldering. Nad ňou je verejná plošina na štúdium. Na západe spája topografia rámp promenádu so štvrťou Batán.

Zemina vyťažená pri zahĺbení A-5 sa zhutňuje medzi drevené panely CLT, predpäté v dielni, a tvorí piliere. Keďže neobsahuje spojivá ani chemikálie, možno ju odobrať a znovu použiť, keď budova doslúži.`
})


proyecto({
  carpeta: "oasis",
  titulo: "oasis",
  subtitulo: "vivienda social en Lisboa para 300 habitantes",
  subtitulo_en: "social housing in Lisbon for 300 residents",
  subtitulo_fr: "logement social à Lisbonne pour 300 habitants",
  subtitulo_it: "edilizia sociale a Lisbona per 300 abitanti",
  subtitulo_de: "sozialer Wohnungsbau in Lissabon für 300 Menschen",
  subtitulo_sk: "sociálne bývanie v Lisabone pre 300 obyvateľov",
  año: "2026",
  tipo: "proyectos",
  datos: "Proyectos 5 | Ud. Laboratorio de Vivienda | Prof. Sergio Martín Blas | ETSAM, 2026",
  datos_en: "Studio 5 | Unit: Housing Laboratory | Prof. Sergio Martín Blas | ETSAM, 2026",
  datos_fr: "Projet 5 | Unité : Laboratoire du logement | Prof. Sergio Martín Blas | ETSAM, 2026",
  datos_it: "Progettazione 5 | Unità: Laboratorio dell'abitare | Prof. Sergio Martín Blas | ETSAM, 2026",
  datos_de: "Entwurf 5 | Einheit: Wohnlabor | Prof. Sergio Martín Blas | ETSAM, 2026",
  datos_sk: "Ateliér 5 | Jednotka: Laboratórium bývania | Prof. Sergio Martín Blas | ETSAM, 2026",
  imagenes: 9,
  pies: ["El sonido de Lisboa, de noche y de día", "Del análisis sonoro al sistema", "Situación y concepto", "Sección y plantas", "Axonometría seccionada y explotada", "El corredor, la vivienda, las terrazas y la plaza", "Catálogo de viviendas", "Sección de detalle", "Panel de concepto, fase previa"],
  pies_en: ["The sound of Lisbon, by night and by day", "From sound analysis to system", "Site plan and concept", "Section and plans", "Sectioned and exploded axonometric", "The corridor, the home, the terraces and the square", "Catalogue of dwellings", "Detailed section", "Concept panel, earlier phase"],
  pies_fr: ["Le son de Lisbonne, de nuit et de jour", "De l'analyse sonore au système", "Situation et concept", "Coupe et plans", "Axonométrie en coupe et éclatée", "Le couloir, le logement, les terrasses et la place", "Catalogue de logements", "Coupe de détail", "Panneau de concept, phase antérieure"],
  pies_it: ["Il suono di Lisbona, di notte e di giorno", "Dall'analisi sonora al sistema", "Planimetria e concetto", "Sezione e piante", "Assonometria sezionata ed esplosa", "Il corridoio, la casa, le terrazze e la piazza", "Catalogo delle abitazioni", "Sezione di dettaglio", "Tavola di concetto, fase precedente"],
  pies_de: ["Der Klang von Lissabon, nachts und tagsüber", "Von der Klanganalyse zum System", "Lageplan und Konzept", "Schnitt und Grundrisse", "Geschnittene Explosionsaxonometrie", "Der Korridor, die Wohnung, die Terrassen und der Platz", "Katalog der Wohnungen", "Detailschnitt", "Konzepttafel, frühere Phase"],
  pies_sk: ["Zvuk Lisabonu v noci a cez deň", "Od zvukovej analýzy k systému", "Situácia a koncept", "Rez a pôdorysy", "Rozložená axonometria v reze", "Chodba, byt, terasy a námestie", "Katalóg bytov", "Detailný rez", "Koncepčný panel, skoršia fáza"],
  texto: `Vivienda social para una comunidad de 300 habitantes en Lisboa, y una exploración de la vivienda mínima. El proyecto empieza escuchando: se estudian los sonidos de la ciudad y de la parcela, y los bloques se curvan para generar islas urbanas en planta baja.

La lógica es sencilla: una serie de módulos que se suman, se densifican y ganan porosidad. El camino por la ciudad deja de ser lineal y aparecen pequeños oasis, un paseo agradable donde descansar de la aridez de la parcela.

En el interior, unos planos verticales separados cada 3,5 m se alargan y se acortan para formar las viviendas y un corredor que va cambiando de lado. De la planta baja, comercial y pública, se sube hacia lo más privado: residencia de estudiantes y viviendas de cuatro tipos.`,
  texto_en: `Social housing for a community of 300 residents in Lisbon, and an exploration of the minimum dwelling. The project begins by listening: the sounds of the city and the plot are studied, and the blocks curve to form urban islands at ground level.

The logic is simple: a series of modules that are added together, densified and made porous. The route through the city is no longer linear and small oases appear, a pleasant walk where you can rest from the aridity of the plot.

Inside, vertical planes set 3.5 m apart lengthen and shorten to form the dwellings and a corridor that keeps changing sides. From the commercial, public ground floor, the building rises towards the most private: student housing and four types of dwelling.`,
  texto_fr: `Du logement social pour une communauté de 300 habitants à Lisbonne, et une exploration du logement minimum. Le projet commence par l'écoute : les sons de la ville et de la parcelle sont étudiés, et les blocs se courbent pour former des îlots urbains en rez-de-chaussée.

La logique est simple : une série de modules qui s'additionnent, se densifient et gagnent en porosité. Le parcours dans la ville n'est plus linéaire et de petites oasis apparaissent, une promenade agréable où se reposer de l'aridité de la parcelle.

À l'intérieur, des plans verticaux espacés de 3,5 m s'allongent et se raccourcissent pour former les logements et un couloir qui change de côté. Du rez-de-chaussée, commercial et public, on monte vers le plus privé : résidence étudiante et quatre types de logements.`,
  texto_it: `Edilizia sociale per una comunità di 300 abitanti a Lisbona, e un'esplorazione dell'abitazione minima. Il progetto comincia dall'ascolto: si studiano i suoni della città e del lotto, e i blocchi si curvano per generare isole urbane al piano terra.

La logica è semplice: una serie di moduli che si sommano, si densificano e acquistano porosità. Il percorso attraverso la città non è più lineare e compaiono piccole oasi, una passeggiata piacevole dove riposare dall'aridità del lotto.

All'interno, piani verticali distanziati di 3,5 m si allungano e si accorciano per formare le abitazioni e un corridoio che cambia lato. Dal piano terra, commerciale e pubblico, si sale verso il più privato: residenza per studenti e quattro tipi di abitazione.`,
  texto_de: `Sozialer Wohnungsbau für eine Gemeinschaft von 300 Menschen in Lissabon und eine Untersuchung der Minimalwohnung. Das Projekt beginnt mit dem Zuhören: Die Klänge der Stadt und des Grundstücks werden untersucht, und die Baukörper krümmen sich, um im Erdgeschoss urbane Inseln zu bilden.

Die Logik ist einfach: eine Reihe von Modulen, die addiert, verdichtet und porös gemacht werden. Der Weg durch die Stadt ist nicht mehr linear, und es entstehen kleine Oasen, ein angenehmer Spaziergang, auf dem man sich von der Kargheit des Grundstücks erholt.

Im Inneren werden vertikale Scheiben im Abstand von 3,5 m länger und kürzer und bilden so die Wohnungen und einen Korridor, der die Seite wechselt. Vom öffentlichen Erdgeschoss mit Läden geht es hinauf zum Privatesten: Studierendenwohnheim und vier Wohnungstypen.`,
  texto_sk: `Sociálne bývanie pre komunitu 300 obyvateľov v Lisabone a skúmanie minimálneho bytu. Projekt sa začína počúvaním: skúmajú sa zvuky mesta a pozemku a bloky sa zakrivujú, aby na prízemí vytvorili mestské ostrovy.

Logika je jednoduchá: séria modulov, ktoré sa spájajú, zahusťujú a získavajú pórovitosť. Cesta mestom už nie je priama a objavujú sa malé oázy, príjemná prechádzka, na ktorej si možno oddýchnuť od vyprahnutosti pozemku.

Vo vnútri sa zvislé steny vzdialené 3,5 m predlžujú a skracujú a vytvárajú byty a chodbu, ktorá mení stranu. Z obchodného a verejného prízemia sa stúpa k najsúkromnejšiemu: študentské bývanie a štyri typy bytov.`
})


proyecto({
  carpeta: "guadalix",
  titulo: "ágora",
  subtitulo: "un eje verde para volver a hacer vida en Guadalix de la Sierra",
  subtitulo_en: "a green axis to bring life back to Guadalix de la Sierra",
  subtitulo_fr: "un axe vert pour ramener la vie à Guadalix de la Sierra",
  subtitulo_it: "un asse verde per riportare la vita a Guadalix de la Sierra",
  subtitulo_de: "eine grüne Achse, die Guadalix de la Sierra wieder belebt",
  subtitulo_sk: "zelená os, ktorá vráti život do Guadalix de la Sierra",
  año: "2026",
  tipo: "proyectos",
  datos: "La ciudad y el medio | Talleres 1 y 2 | Seleccionado entre los 10 mejores trabajos de la ETSAM por el Ayuntamiento de Guadalix de la Sierra | Coautores: Amanda Pino, Adrián Caballero y Cristina Alcobendas | ETSAM, 2026",
  datos_en: "The City and the Environment | Workshops 1 and 2 | Selected by Guadalix de la Sierra Town Council as one of the 10 best ETSAM projects | Co-authors: Amanda Pino, Adrián Caballero and Cristina Alcobendas | ETSAM, 2026",
  datos_fr: "La ville et le milieu | Ateliers 1 et 2 | Sélectionné par la mairie de Guadalix de la Sierra parmi les 10 meilleurs travaux de l'ETSAM | Coauteurs : Amanda Pino, Adrián Caballero et Cristina Alcobendas | ETSAM, 2026",
  datos_it: "La città e l'ambiente | Laboratori 1 e 2 | Selezionato dal Comune di Guadalix de la Sierra tra i 10 migliori lavori dell'ETSAM | Coautori: Amanda Pino, Adrián Caballero e Cristina Alcobendas | ETSAM, 2026",
  datos_de: "Stadt und Umwelt | Workshops 1 und 2 | Von der Gemeinde Guadalix de la Sierra unter die 10 besten Arbeiten der ETSAM gewählt | Mitautoren: Amanda Pino, Adrián Caballero und Cristina Alcobendas | ETSAM, 2026",
  datos_sk: "Mesto a prostredie | Dielne 1 a 2 | Obec Guadalix de la Sierra ho vybrala medzi 10 najlepších prác ETSAM | Spoluautori: Amanda Pino, Adrián Caballero a Cristina Alcobendas | ETSAM, 2026",
  imagenes: 9,
  pies: ["Análisis del término municipal", "Evaluación multicriterio", "Mapa de síntesis", "Plano de la propuesta", "Las calles, antes y después", "Módulos del ágora", "El ágora", "Un programa para cada parcela", "Cartel del programa cultural"],
  pies_en: ["Analysis of the municipality", "Multi-criteria evaluation", "Synthesis map", "Plan of the proposal", "The streets, before and after", "Agora modules", "The agora", "A programme for each plot", "Poster for the cultural programme"],
  pies_fr: ["Analyse du territoire communal", "Évaluation multicritère", "Carte de synthèse", "Plan de la proposition", "Les rues, avant et après", "Modules de l'agora", "L'agora", "Un programme pour chaque parcelle", "Affiche du programme culturel"],
  pies_it: ["Analisi del territorio comunale", "Valutazione multicriterio", "Mappa di sintesi", "Planimetria della proposta", "Le strade, prima e dopo", "Moduli dell'agorà", "L'agorà", "Un programma per ogni lotto", "Locandina del programma culturale"],
  pies_de: ["Analyse des Gemeindegebiets", "Multikriterielle Bewertung", "Synthesekarte", "Plan des Entwurfs", "Die Straßen, vorher und nachher", "Module der Agora", "Die Agora", "Ein Programm für jede Parzelle", "Plakat des Kulturprogramms"],
  pies_sk: ["Analýza územia obce", "Multikriteriálne hodnotenie", "Syntetická mapa", "Plán návrhu", "Ulice pred a po", "Moduly agory", "Agora", "Program pre každú parcelu", "Plagát kultúrneho programu"],
  texto: `El trabajo tiene dos fases: primero se lee el territorio, después se interviene en el pueblo.`,
  texto_en: `The work has two phases: first the territory is read, then the village is transformed.`,
  texto_fr: `Le travail compte deux phases : on lit d'abord le territoire, puis on intervient dans le village.`,
  texto_it: `Il lavoro ha due fasi: prima si legge il territorio, poi si interviene nel paese.`,
  texto_de: `Die Arbeit hat zwei Phasen: Zuerst wird das Territorium gelesen, dann wird im Dorf eingegriffen.`,
  texto_sk: `Práca má dve fázy: najprv sa číta územie, potom sa zasahuje do obce.`,
  partes: [
    {
      desde: 1,
      titulo: "Fase 1. El territorio",
      titulo_en: "Phase 1. The territory",
      titulo_fr: "Phase 1. Le territoire",
      titulo_it: "Fase 1. Il territorio",
      titulo_de: "Phase 1. Das Territorium",
      titulo_sk: "Fáza 1. Územie",
      texto: `Guadalix se asienta en un valle rodeado de laderas que superan el 24 % de pendiente. Nueve mapas estudian su relieve, su agua, su suelo, su vegetación y su paisaje.

Después se cruzan la erosión, la presión edificatoria y los procesos de cambio. El resultado no pide grandes transformaciones, sino intervenciones puntuales que conecten y reparen.`,
      texto_en: `Guadalix sits in a valley surrounded by slopes steeper than 24%. Nine maps study its relief, water, soil, vegetation and landscape.

Erosion, building pressure and processes of change are then overlaid. The result does not call for major transformations, but for precise interventions that connect and repair.`,
      texto_fr: `Guadalix est installé dans une vallée entourée de versants dont la pente dépasse 24 %. Neuf cartes étudient son relief, son eau, son sol, sa végétation et son paysage.

On croise ensuite l'érosion, la pression du bâti et les processus de changement. Le résultat n'appelle pas de grandes transformations, mais des interventions ponctuelles qui relient et réparent.`,
      texto_it: `Guadalix si trova in una valle circondata da versanti con pendenze superiori al 24%. Nove mappe ne studiano il rilievo, l'acqua, il suolo, la vegetazione e il paesaggio.

Poi si incrociano l'erosione, la pressione edilizia e i processi di cambiamento. Il risultato non chiede grandi trasformazioni, ma interventi puntuali che colleghino e riparino.`,
      texto_de: `Guadalix liegt in einem Tal, umgeben von Hängen mit mehr als 24 % Neigung. Neun Karten untersuchen Relief, Wasser, Boden, Vegetation und Landschaft.

Danach werden Erosion, Siedlungsdruck und Veränderungsprozesse überlagert. Das Ergebnis verlangt keine großen Umbauten, sondern gezielte Eingriffe, die verbinden und reparieren.`,
      texto_sk: `Guadalix leží v údolí obklopenom svahmi so sklonom viac ako 24 %. Deväť máp skúma jeho reliéf, vodu, pôdu, vegetáciu a krajinu.

Potom sa prekrývajú erózia, tlak zástavby a procesy zmien. Výsledok si nežiada veľké premeny, ale presné zásahy, ktoré spájajú a opravujú.`
    },
    {
      desde: 4,
      titulo: "Fase 2. El pueblo",
      titulo_en: "Phase 2. The village",
      titulo_fr: "Phase 2. Le village",
      titulo_it: "Fase 2. Il paese",
      titulo_de: "Phase 2. Das Dorf",
      titulo_sk: "Fáza 2. Obec",
      texto: `Las aceras son estrechas, faltan árboles y los jóvenes no tienen dónde estar. Para hacer algo distinto hay que irse a otro pueblo o a Madrid.

La propuesta es un eje que cruza el centro por el Camino de Chozas, la calle Laguna y la calle Egido. Calzada y acera quedan a la misma cota, con prioridad para el peatón, y un canal con árboles autóctonos recoge la lluvia y da sombra. El eje une cinco parcelas, entre plazas y solares vacíos.`,
      texto_en: `The pavements are narrow, trees are missing and young people have nowhere to be. Doing something different means leaving for another village or for Madrid.

The proposal is an axis that crosses the centre along Camino de Chozas, Calle Laguna and Calle Egido. Road and pavement share one level, with priority for pedestrians, and a channel planted with native trees collects rainwater and gives shade. The axis links five plots, some of them squares and others empty land.`,
      texto_fr: `Les trottoirs sont étroits, les arbres manquent et les jeunes n'ont pas d'endroit où se retrouver. Pour faire autre chose, il faut partir dans un autre village ou à Madrid.

La proposition est un axe qui traverse le centre par le Camino de Chozas, la rue Laguna et la rue Egido. Chaussée et trottoir sont au même niveau, avec priorité aux piétons, et un canal planté d'arbres indigènes recueille la pluie et donne de l'ombre. L'axe relie cinq parcelles, entre places et terrains vides.`,
      texto_it: `I marciapiedi sono stretti, mancano gli alberi e i giovani non hanno un posto dove stare. Per fare qualcosa di diverso bisogna andare in un altro paese o a Madrid.

La proposta è un asse che attraversa il centro lungo il Camino de Chozas, la calle Laguna e la calle Egido. Strada e marciapiede sono alla stessa quota, con priorità ai pedoni, e un canale con alberi autoctoni raccoglie la pioggia e dà ombra. L'asse unisce cinque lotti, tra piazze e terreni vuoti.`,
      texto_de: `Die Gehwege sind schmal, es fehlen Bäume, und junge Leute haben keinen Ort für sich. Wer etwas anderes unternehmen will, muss in ein anderes Dorf oder nach Madrid.

Der Entwurf ist eine Achse, die das Zentrum über den Camino de Chozas, die Calle Laguna und die Calle Egido durchquert. Fahrbahn und Gehweg liegen auf einer Höhe, Fußgänger haben Vorrang, und ein Graben mit heimischen Bäumen sammelt den Regen und spendet Schatten. Die Achse verbindet fünf Parzellen, teils Plätze, teils Brachen.`,
      texto_sk: `Chodníky sú úzke, chýbajú stromy a mladí ľudia nemajú kde byť. Kto chce robiť niečo iné, musí odísť do inej obce alebo do Madridu.

Návrhom je os, ktorá prechádza centrom cez Camino de Chozas, Calle Laguna a Calle Egido. Vozovka a chodník sú v jednej úrovni s prednosťou pre chodcov a kanál s pôvodnými stromami zachytáva dážď a dáva tieň. Os spája päť parciel, námestia aj prázdne pozemky.`
    },
    {
      desde: 6,
      titulo: "Fase 2. El ágora",
      titulo_en: "Phase 2. The agora",
      titulo_fr: "Phase 2. L'agora",
      titulo_it: "Fase 2. L'agorà",
      titulo_de: "Phase 2. Die Agora",
      titulo_sk: "Fáza 2. Agora",
      texto: `En esas parcelas se coloca el ágora, una estructura modular de madera abierta al paisaje. Los listones filtran el sol y el aire, y las piezas se mueven y se reorganizan según el uso.

Un programa semanal y gratuito la mantiene viva: cianotipia y trueque por la mañana, deporte y lectura por la tarde, cine y micro abierto por la noche.`,
      texto_en: `These plots hold the agora, a modular timber structure open to the landscape. The slats filter sun and air, and the pieces can be moved and rearranged for each use.

A free weekly programme keeps it alive: cyanotype and a swap market in the morning, sport and reading in the afternoon, cinema and open mic at night.`,
      texto_fr: `Sur ces parcelles s'installe l'agora, une structure modulaire en bois ouverte sur le paysage. Les lattes filtrent le soleil et l'air, et les pièces se déplacent et se réorganisent selon l'usage.

Un programme hebdomadaire et gratuit la fait vivre : cyanotype et troc le matin, sport et lecture l'après-midi, cinéma et scène ouverte le soir.`,
      texto_it: `In questi lotti si colloca l'agorà, una struttura modulare di legno aperta al paesaggio. I listelli filtrano il sole e l'aria, e i pezzi si spostano e si riorganizzano secondo l'uso.

Un programma settimanale e gratuito la tiene viva: cianotipia e baratto al mattino, sport e lettura nel pomeriggio, cinema e microfono aperto la sera.`,
      texto_de: `Auf diesen Parzellen steht die Agora, eine modulare Holzstruktur, offen zur Landschaft. Die Latten filtern Sonne und Luft, und die Teile lassen sich je nach Nutzung verschieben und neu anordnen.

Ein kostenloses Wochenprogramm hält sie lebendig: Cyanotypie und Tauschmarkt am Vormittag, Sport und Lesen am Nachmittag, Kino und offene Bühne am Abend.`,
      texto_sk: `Na týchto parcelách stojí agora, modulárna drevená konštrukcia otvorená do krajiny. Lamely filtrujú slnko a vzduch a jednotlivé časti sa dajú presúvať a usporiadať podľa potreby.

Život jej dáva bezplatný týždenný program: kyanotypia a výmenný trh doobeda, šport a čítanie popoludní, kino a voľný mikrofón večer.`
    }
  ]
})

proyecto({
  carpeta: "kubieke-huiz",
  titulo: "kubieke huiz",
  subtitulo: "cartas sobre el cielo: vivienda social junto al agua",
  subtitulo_en: "letters about the sky: social housing by the water",
  subtitulo_fr: "lettres sur le ciel : logement social au bord de l'eau",
  subtitulo_it: "lettere sul cielo: edilizia sociale vicino all'acqua",
  subtitulo_de: "Briefe über den Himmel: sozialer Wohnungsbau am Wasser",
  subtitulo_sk: "listy o oblohe: sociálne bývanie pri vode",
  año: "2025",
  tipo: "proyectos",
  datos: "Proyectos 4 | Ud. Burgos | ETSAM, otoño 2025",
  datos_en: "Design Studio 4 | Unit: Burgos | ETSAM, autumn 2025",
  datos_fr: "Projet 4 | Unité : Burgos | ETSAM, automne 2025",
  datos_it: "Progettazione 4 | Unità: Burgos | ETSAM, autunno 2025",
  datos_de: "Entwurf 4 | Einheit: Burgos | ETSAM, Herbst 2025",
  datos_sk: "Ateliér 4 | Jednotka: Burgos | ETSAM, jeseň 2025",
  imagenes: 9,
  pies: ["Axonometría general y formación del volumen", "Planta tipo y planta de acceso", "Alzado y plano de situación", "Alzados y maqueta de concepto", "Sección en perspectiva", "Distribución de viviendas tipo", "Vivienda mínima, sección y planta", "Vivienda mínima, axonometría", "Maqueta"],
  pies_en: ["General axonometric and shaping of the volume", "Typical floor and access floor", "Elevation and site plan", "Elevations and concept model", "Perspective section", "Layout of the dwelling types", "Minimum dwelling, section and plan", "Minimum dwelling, axonometric", "Model"],
  pies_fr: ["Axonométrie générale et formation du volume", "Étage courant et niveau d'accès", "Élévation et plan de situation", "Élévations et maquette de concept", "Coupe perspective", "Distribution des logements types", "Logement minimum, coupe et plan", "Logement minimum, axonométrie", "Maquette"],
  pies_it: ["Assonometria generale e formazione del volume", "Piano tipo e piano di accesso", "Prospetto e planimetria", "Prospetti e plastico di concetto", "Sezione prospettica", "Distribuzione degli alloggi tipo", "Alloggio minimo, sezione e pianta", "Alloggio minimo, assonometria", "Plastico"],
  pies_de: ["Gesamtaxonometrie und Entstehung des Volumens", "Regelgeschoss und Eingangsgeschoss", "Ansicht und Lageplan", "Ansichten und Konzeptmodell", "Perspektivschnitt", "Aufteilung der Wohnungstypen", "Kleinstwohnung, Schnitt und Grundriss", "Kleinstwohnung, Axonometrie", "Modell"],
  pies_sk: ["Celková axonometria a vznik objemu", "Typické a vstupné podlažie", "Pohľad a situácia", "Pohľady a koncepčný model", "Perspektívny rez", "Dispozícia typových bytov", "Minimálny byt, rez a pôdorys", "Minimálny byt, axonometria", "Model"],
  texto: `Un bloque de viviendas junto al agua que empieza siendo un volumen entero y se va vaciando. Primero se le quitan un patio interior y una plaza para la ciudad. Después, el sol recorta las cubiertas y aparecen las terrazas escalonadas.

En planta baja el edificio se abre: comercio a un lado del patio y espacio público al otro. En los extremos se concentran los usos comunes.

Las viviendas son de 50, 100 y 150 m². Se entra desde una pasarela, unos peldaños por encima, para ganar privacidad. Baño y cocina forman un núcleo húmedo y, a su alrededor, los paneles móviles cambian la zona de día y la de noche. Un jardín de invierno cierra la fachada.`,
  texto_en: `A housing block by the water that starts as a solid volume and is gradually hollowed out. First an inner courtyard and a square for the city are taken away. Then the sun cuts the roofs and the stepped terraces appear.

On the ground floor the building opens up: shops on one side of the courtyard and public space on the other. The shared uses are gathered at both ends.

The dwellings measure 50, 100 and 150 m². They are entered from a walkway, a few steps up, to gain privacy. Bathroom and kitchen form a wet core and, around it, movable panels change the day and night areas. A winter garden closes the façade.`,
  texto_fr: `Un immeuble de logements au bord de l'eau qui commence comme un volume plein et se vide peu à peu. On lui retire d'abord une cour intérieure et une place pour la ville. Ensuite, le soleil découpe les toitures et les terrasses en gradins apparaissent.

Au rez-de-chaussée, le bâtiment s'ouvre : commerces d'un côté de la cour, espace public de l'autre. Les usages communs se concentrent aux deux extrémités.

Les logements font 50, 100 et 150 m². On y entre depuis une coursive, quelques marches plus haut, pour gagner en intimité. Salle de bains et cuisine forment un noyau humide et, autour, des panneaux mobiles modifient les zones de jour et de nuit. Un jardin d'hiver ferme la façade.`,
  texto_it: `Un blocco di abitazioni vicino all'acqua che comincia come un volume pieno e poco a poco si svuota. Prima gli si tolgono una corte interna e una piazza per la città. Poi il sole ritaglia le coperture e appaiono le terrazze a gradoni.

Al piano terra l'edificio si apre: negozi da un lato della corte e spazio pubblico dall'altro. Alle estremità si concentrano gli usi comuni.

Gli alloggi sono di 50, 100 e 150 m². Si entra da un ballatoio, qualche gradino più in alto, per guadagnare intimità. Bagno e cucina formano un nucleo umido e, intorno, i pannelli mobili cambiano la zona giorno e la zona notte. Un giardino d'inverno chiude la facciata.`,
  texto_de: `Ein Wohnblock am Wasser, der als volles Volumen beginnt und nach und nach ausgehöhlt wird. Zuerst werden ein Innenhof und ein Platz für die Stadt herausgenommen. Dann schneidet die Sonne die Dächer zu, und es entstehen gestufte Terrassen.

Im Erdgeschoss öffnet sich das Gebäude: Läden auf der einen Seite des Hofs, öffentlicher Raum auf der anderen. An den Enden liegen die gemeinschaftlichen Nutzungen.

Die Wohnungen haben 50, 100 und 150 m². Man betritt sie über einen Laubengang, einige Stufen höher, was mehr Privatsphäre schafft. Bad und Küche bilden einen Nasskern, um den herum bewegliche Paneele Tag- und Nachtbereich verändern. Ein Wintergarten schließt die Fassade ab.`,
  texto_sk: `Bytový dom pri vode, ktorý začína ako plný objem a postupne sa vyprázdňuje. Najprv sa z neho odoberie vnútorný dvor a námestie pre mesto. Potom slnko vyreže strechy a vzniknú stupňovité terasy.

Na prízemí sa budova otvára: obchody na jednej strane dvora a verejný priestor na druhej. Na koncoch sa sústreďujú spoločné funkcie.

Byty majú 50, 100 a 150 m². Vstupuje sa do nich z pavlače, o pár schodov vyššie, čo dáva viac súkromia. Kúpeľňa a kuchyňa tvoria mokré jadro a okolo neho posuvné panely menia dennú a nočnú zónu. Fasádu uzatvára zimná záhrada.`
})

proyecto({
  carpeta: "muro-ocupado",
  titulo: "muro ocupado",
  subtitulo: "solidez dispuesta en el Albaicín, Granada",
  subtitulo_en: "arranged solidity in the Albaicín, Granada",
  subtitulo_fr: "une solidité agencée dans l'Albaicín, Grenade",
  subtitulo_it: "solidità disposta nell'Albaicín, Granada",
  subtitulo_de: "gefügte Festigkeit im Albaicín, Granada",
  subtitulo_sk: "usporiadaná pevnosť v štvrti Albaicín, Granada",
  año: "2025",
  tipo: "proyectos",
  datos: "Proyectos 3 | Ud. Lapuerta | Primavera 2025",
  datos_en: "Design Studio 3 | Unit: Lapuerta | Spring 2025",
  datos_fr: "Projet 3 | Unité : Lapuerta | Printemps 2025",
  datos_it: "Progettazione 3 | Unità: Lapuerta | Primavera 2025",
  datos_de: "Entwurf 3 | Einheit: Lapuerta | Frühjahr 2025",
  datos_sk: "Ateliér 3 | Jednotka: Lapuerta | Jar 2025",
  imagenes: 8,
  pies: ["Plano de situación", "Plantas", "Secciones", "Secciones de detalle", "Alzado desarrollado", "Axonometría de sistemas", "La rampa", "La calle y la plataforma"],
  pies_en: ["Site plan", "Plans", "Sections", "Detail sections", "Unfolded elevation", "Systems axonometric", "The ramp", "The street and the platform"],
  pies_fr: ["Plan de situation", "Plans", "Coupes", "Coupes de détail", "Élévation développée", "Axonométrie des systèmes", "La rampe", "La rue et la plateforme"],
  pies_it: ["Planimetria generale", "Piante", "Sezioni", "Sezioni di dettaglio", "Prospetto sviluppato", "Assonometria dei sistemi", "La rampa", "La strada e la piattaforma"],
  pies_de: ["Lageplan", "Grundrisse", "Schnitte", "Detailschnitte", "Abgewickelte Ansicht", "Axonometrie der Systeme", "Die Rampe", "Die Straße und die Plattform"],
  pies_sk: ["Situácia", "Pôdorysy", "Rezy", "Detailné rezy", "Rozvinutý pohľad", "Axonometria systémov", "Rampa", "Ulica a platforma"],
  texto: `El proyecto parte de una declaración brutal y deliberada: el muro es arquitectura. Cierra, encierra y protege. Es masa, umbral, topografía. La tradición granadina de los muros que ocultan jardines interiores se destila en un elemento autónomo. Su espesor lo convierte en edificio.

Surge de no querer molestar. Separa el carmen de la calle sin ocuparla en ningún momento, y modifica lo mínimo posible el territorio ajardinado. El muro se inserta.

Dentro del muro: escaleras, rampas, núcleos húmedos, estructura. Sobre el muro: cajas de vidrio que flotan, con los aularios y las terrazas, abiertas a la Alhambra al sur y al carmen al norte.`,
  texto_en: `The project starts from a blunt, deliberate statement: the wall is architecture. It closes, encloses and protects. It is mass, threshold, topography. Granada's tradition of walls that hide inner gardens is distilled into an autonomous element. Its thickness turns it into a building.

It comes from not wanting to disturb. It separates the carmen, a traditional walled garden, from the street without ever occupying the street, and alters the garden as little as possible. The wall is inserted.

Inside the wall: stairs, ramps, wet cores, structure. On top of the wall: floating glass boxes holding the classrooms and terraces, open to the Alhambra to the south and the carmen to the north.`,
  texto_fr: `Le projet part d'une déclaration brutale et délibérée : le mur est architecture. Il ferme, enferme et protège. Il est masse, seuil, topographie. La tradition grenadine des murs qui cachent des jardins intérieurs se condense en un élément autonome. Son épaisseur en fait un bâtiment.

Il naît du désir de ne pas déranger. Il sépare le carmen, maison traditionnelle avec jardin clos, de la rue sans jamais occuper celle-ci, et modifie le moins possible le terrain planté. Le mur s'insère.

Dans le mur : escaliers, rampes, noyaux humides, structure. Sur le mur : des boîtes de verre qui flottent, avec les salles de cours et les terrasses, ouvertes sur l'Alhambra au sud et sur le carmen au nord.`,
  texto_it: `Il progetto parte da una dichiarazione brutale e deliberata: il muro è architettura. Chiude, racchiude e protegge. È massa, soglia, topografia. La tradizione granadina dei muri che nascondono giardini interni si distilla in un elemento autonomo. Il suo spessore lo trasforma in edificio.

Nasce dal desiderio di non disturbare. Separa il carmen, casa tradizionale con giardino recintato, dalla strada senza mai occuparla, e modifica il meno possibile il terreno a giardino. Il muro si inserisce.

Dentro il muro: scale, rampe, nuclei umidi, struttura. Sopra il muro: scatole di vetro che fluttuano, con le aule e le terrazze, aperte sull'Alhambra a sud e sul carmen a nord.`,
  texto_de: `Das Projekt geht von einer schonungslosen und bewussten Aussage aus: Die Mauer ist Architektur. Sie schließt, umschließt und schützt. Sie ist Masse, Schwelle, Topografie. Die granadinische Tradition der Mauern, die innere Gärten verbergen, verdichtet sich zu einem eigenständigen Element. Ihre Dicke macht sie zum Gebäude.

Sie entsteht aus dem Wunsch, nicht zu stören. Sie trennt den Carmen, ein traditionelles Haus mit ummauertem Garten, von der Straße, ohne diese je zu besetzen, und verändert das Gartengelände so wenig wie möglich. Die Mauer fügt sich ein.

In der Mauer: Treppen, Rampen, Nasskerne, Tragwerk. Auf der Mauer: schwebende Glaskästen mit den Unterrichtsräumen und Terrassen, die sich im Süden zur Alhambra und im Norden zum Carmen öffnen.`,
  texto_sk: `Projekt vychádza z tvrdého a zámerného vyhlásenia: múr je architektúra. Uzatvára, obklopuje a chráni. Je hmotou, prahom, topografiou. Granadská tradícia múrov, ktoré skrývajú vnútorné záhrady, sa tu zhusťuje do samostatného prvku. Hrúbka z neho robí budovu.

Vzniká zo snahy nerušiť. Oddeľuje carmen, tradičný dom s ohradenou záhradou, od ulice bez toho, aby ju kdekoľvek zaberal, a záhradu mení čo najmenej. Múr sa vkladá.

V múre: schodiská, rampy, hygienické jadrá, konštrukcia. Na múre: vznášajúce sa sklenené boxy s učebňami a terasami, otvorené na juh k Alhambre a na sever ku carmenu.`
})


proyecto({
  carpeta: "build-and-play",
  titulo: "Build & Play",
  subtitulo: "El diseño de videojuegos aplicado a la enseñanza de la arquitectura",
  subtitulo_en: "Video game design applied to architectural education",
  subtitulo_fr: "La conception de jeux vidéo appliquée à l'enseignement de l'architecture",
  subtitulo_it: "Il design di videogiochi applicato all'insegnamento dell'architettura",
  subtitulo_de: "Videospieldesign in der Architekturlehre",
  subtitulo_sk: "Dizajn videohier vo výučbe architektúry",
  año: "2025",
  tipo: "publicaciones",
  datos: "Primer Premio de Innovación Educativa UPM 2026 | Autores: Ángel Cobo Alonso, Javier Fco. Raposo Grau, Ricardo Santonja y Helena Lara | Diseño de la edición: Helena Lara | 14,8 × 21 cm, 301 páginas | ISBN 979-13-990700-2-6",
  datos_en: "First Prize for Educational Innovation, UPM 2026 | Authors: Ángel Cobo Alonso, Javier Fco. Raposo Grau, Ricardo Santonja and Helena Lara | Editorial design: Helena Lara | 14.8 × 21 cm, 301 pages | ISBN 979-13-990700-2-6",
  datos_fr: "Premier Prix d'innovation pédagogique UPM 2026 | Auteurs : Ángel Cobo Alonso, Javier Fco. Raposo Grau, Ricardo Santonja et Helena Lara | Conception éditoriale : Helena Lara | 14,8 × 21 cm, 301 pages | ISBN 979-13-990700-2-6",
  datos_it: "Primo Premio per l'innovazione didattica UPM 2026 | Autori: Ángel Cobo Alonso, Javier Fco. Raposo Grau, Ricardo Santonja e Helena Lara | Progetto editoriale: Helena Lara | 14,8 × 21 cm, 301 pagine | ISBN 979-13-990700-2-6",
  datos_de: "Erster Preis für Innovation in der Lehre, UPM 2026 | Autoren: Ángel Cobo Alonso, Javier Fco. Raposo Grau, Ricardo Santonja und Helena Lara | Buchgestaltung: Helena Lara | 14,8 × 21 cm, 301 Seiten | ISBN 979-13-990700-2-6",
  datos_sk: "Prvá cena za inovácie vo vzdelávaní, UPM 2026 | Autori: Ángel Cobo Alonso, Javier Fco. Raposo Grau, Ricardo Santonja a Helena Lara | Grafická úprava knihy: Helena Lara | 14,8 × 21 cm, 301 strán | ISBN 979-13-990700-2-6",
  imagenes: 5,
  pies: ["", "", "", "", ""],
  texto: `Build & Play fue un proyecto de innovación educativa desarrollado en la ETSAM-UPM que exploró cómo el diseño de videojuegos podía aplicarse a la enseñanza de la arquitectura.

A través de maquetas, modelado 3D, herramientas de visualización y creación de entornos inmersivos, los estudiantes trabajaron en equipo para desarrollar nuevas formas de representar, narrar y proyectar arquitectura.

El libro recoge el proceso completo y los trabajos realizados por los estudiantes de DAI 2 en el curso 2024/2025.`,
  texto_en: `Build & Play was an educational innovation project developed at ETSAM-UPM that explored how video game design could be applied to architectural education.

Through physical models, 3D modelling, visualisation tools and immersive environments, students worked in teams to develop new ways of representing, narrating and designing architecture.

The book gathers the full process and the work of the DAI 2 students from the 2024/2025 academic year.`,
  texto_fr: `Build & Play est un projet d'innovation pédagogique mené à l'ETSAM-UPM, qui a exploré comment la conception de jeux vidéo pouvait s'appliquer à l'enseignement de l'architecture.

À travers des maquettes, la modélisation 3D, des outils de visualisation et la création d'environnements immersifs, les étudiants ont travaillé en équipe pour développer de nouvelles façons de représenter, de raconter et de projeter l'architecture.

Le livre rassemble l'ensemble du processus et les travaux des étudiants de DAI 2 de l'année 2024/2025.`,
  texto_it: `Build & Play è stato un progetto di innovazione didattica sviluppato all'ETSAM-UPM, che ha esplorato come il design di videogiochi potesse essere applicato all'insegnamento dell'architettura.

Attraverso modelli fisici, modellazione 3D, strumenti di visualizzazione e la creazione di ambienti immersivi, gli studenti hanno lavorato in gruppo per sviluppare nuovi modi di rappresentare, narrare e progettare l'architettura.

Il libro raccoglie l'intero processo e i lavori degli studenti di DAI 2 dell'anno accademico 2024/2025.`,
  texto_de: `Build & Play war ein Projekt zur Innovation in der Lehre an der ETSAM-UPM. Es untersuchte, wie sich Videospieldesign in der Architekturlehre einsetzen lässt.

Mit physischen Modellen, 3D-Modellierung, Visualisierungswerkzeugen und immersiven Umgebungen arbeiteten die Studierenden im Team, um neue Wege zu entwickeln, Architektur darzustellen, zu erzählen und zu entwerfen.

Das Buch dokumentiert den gesamten Prozess und die Arbeiten der Studierenden von DAI 2 aus dem Studienjahr 2024/2025.`,
  texto_sk: `Build & Play bol projekt vzdelávacej inovácie na ETSAM-UPM, ktorý skúmal, ako možno dizajn videohier využiť vo výučbe architektúry.

Pomocou fyzických modelov, 3D modelovania, vizualizačných nástrojov a imerzívnych prostredí pracovali študenti v tímoch na nových spôsoboch, ako architektúru zobrazovať, rozprávať a navrhovať.

Kniha zachytáva celý proces a práce študentov predmetu DAI 2 z akademického roka 2024/2025.`
})


proyecto({
  carpeta: "la-via-naranja",
  titulo: "La Vía Naranja",
  subtitulo: "una senda ciclable para unir Puerta del Ángel, Madrid",
  subtitulo_en: "a cycle path to bring Puerta del Ángel together, Madrid",
  subtitulo_fr: "une piste cyclable pour relier Puerta del Ángel, Madrid",
  subtitulo_it: "una pista ciclabile per unire Puerta del Ángel, Madrid",
  subtitulo_de: "ein Radweg, der Puerta del Ángel verbindet, Madrid",
  subtitulo_sk: "cyklotrasa, ktorá spája štvrť Puerta del Ángel, Madrid",
  año: "2024",
  tipo: "publicaciones",
  datos: "Artículo en el libro Puerta del Ángel. Análisis y propuestas para la regeneración del barrio, pp. 84–85 | ETSAM-UPM, diciembre 2025 | Coautores: Mateo Mihalache, Jesús Mazorra y Adrián Caballero | Edición: Ángela Matesanz, Alejandro Tamayo y Nerea Morán | DOI 10.20868/UPM.book.92153",
  datos_en: "Article in the book Puerta del Ángel. Análisis y propuestas para la regeneración del barrio, pp. 84–85 | ETSAM-UPM, December 2025 | Co-authors: Mateo Mihalache, Jesús Mazorra and Adrián Caballero | Editors: Ángela Matesanz, Alejandro Tamayo and Nerea Morán | DOI 10.20868/UPM.book.92153",
  datos_fr: "Article dans le livre Puerta del Ángel. Análisis y propuestas para la regeneración del barrio, pp. 84–85 | ETSAM-UPM, décembre 2025 | Coauteurs : Mateo Mihalache, Jesús Mazorra et Adrián Caballero | Direction d'ouvrage : Ángela Matesanz, Alejandro Tamayo et Nerea Morán | DOI 10.20868/UPM.book.92153",
  datos_it: "Articolo nel libro Puerta del Ángel. Análisis y propuestas para la regeneración del barrio, pp. 84–85 | ETSAM-UPM, dicembre 2025 | Coautori: Mateo Mihalache, Jesús Mazorra e Adrián Caballero | A cura di: Ángela Matesanz, Alejandro Tamayo e Nerea Morán | DOI 10.20868/UPM.book.92153",
  datos_de: "Beitrag im Buch Puerta del Ángel. Análisis y propuestas para la regeneración del barrio, S. 84–85 | ETSAM-UPM, Dezember 2025 | Mitautoren: Mateo Mihalache, Jesús Mazorra und Adrián Caballero | Herausgeber: Ángela Matesanz, Alejandro Tamayo und Nerea Morán | DOI 10.20868/UPM.book.92153",
  datos_sk: "Článok v knihe Puerta del Ángel. Análisis y propuestas para la regeneración del barrio, s. 84–85 | ETSAM-UPM, december 2025 | Spoluautori: Mateo Mihalache, Jesús Mazorra a Adrián Caballero | Editori: Ángela Matesanz, Alejandro Tamayo a Nerea Morán | DOI 10.20868/UPM.book.92153",
  enlace: "https://oa.upm.es/92153/",
  imagenes: 5,
  pies: ["Collage de la propuesta", "Recorrido de la vía por el barrio", "Sendero de la propuesta, calle a calle", "Toldos, arbolado y carril bici", "Calle Domingo de Silva"],
  pies_en: ["Collage of the proposal", "Route of the path through the neighbourhood", "The path, street by street", "Awnings, trees and cycle lane", "Calle Domingo de Silva"],
  pies_fr: ["Collage de la proposition", "Parcours de la voie dans le quartier", "Le parcours, rue par rue", "Toiles d'ombrage, arbres et piste cyclable", "Calle Domingo de Silva"],
  pies_it: ["Collage della proposta", "Percorso della via nel quartiere", "Il percorso, strada per strada", "Tende, alberi e pista ciclabile", "Calle Domingo de Silva"],
  pies_de: ["Collage des Entwurfs", "Verlauf des Weges durch das Viertel", "Der Weg, Straße für Straße", "Sonnensegel, Bäume und Radweg", "Calle Domingo de Silva"],
  pies_sk: ["Koláž návrhu", "Trasa cesty štvrťou", "Trasa, ulica po ulici", "Tieniace plachty, stromy a cyklopruh", "Calle Domingo de Silva"],
  texto: `La propuesta nace de una lectura crítica de los problemas del barrio: gentrificación, falta de aparcamiento, precios altos y escasa movilidad sostenible. Responde con una solución sencilla pero transformadora: una senda ciclable transversal que estructura el barrio de este a oeste y conecta zonas verdes, equipamientos y espacios clave.

A lo largo del recorrido se reorganizan calles como Domingo de Silva, Magín Calvo y Fidias, con carril bici, arbolado autóctono, zonas peatonales amplias y elementos de sombra.

Al final, una parcela en desuso se activa como equipamiento deportivo y cultural de 9.600 m², con pistas, gradas, skatepark y escenario, y un aparcamiento abierto de 4.000 m². La Vía Naranja convierte un problema en una oportunidad: unir el barrio y darle un nuevo eje de identidad comunitaria.`,
  texto_en: `The proposal starts from a critical reading of the neighbourhood's problems: gentrification, lack of parking, high prices and little sustainable mobility. It answers with a simple but transformative solution: a cross-town cycle path that structures the neighbourhood from east to west and connects green areas, public facilities and key spaces.

Along the route, streets such as Domingo de Silva, Magín Calvo and Fidias are reorganised with cycle lanes, native trees, wide pedestrian areas and shade structures.

At the end, a disused plot becomes a 9,600 m² sports and cultural facility, with courts, stands, a skatepark and a stage, plus 4,000 m² of open-air parking. La Vía Naranja, the Orange Way, turns a problem into an opportunity: joining up the neighbourhood and giving it a new axis of community identity.`,
  texto_fr: `La proposition naît d'une lecture critique des problèmes du quartier : gentrification, manque de stationnement, prix élevés et faible mobilité durable. Elle y répond par une solution simple mais transformatrice : une piste cyclable transversale qui structure le quartier d'est en ouest et relie espaces verts, équipements et lieux clés.

Le long du parcours, des rues comme Domingo de Silva, Magín Calvo et Fidias sont réorganisées avec des pistes cyclables, des arbres indigènes, de larges zones piétonnes et des éléments d'ombrage.

Au bout, une parcelle à l'abandon devient un équipement sportif et culturel de 9 600 m², avec terrains, gradins, skatepark et scène, et un parking ouvert de 4 000 m². La Vía Naranja, la voie orange, fait d'un problème une occasion : unir le quartier et lui donner un nouvel axe d'identité commune.`,
  texto_it: `La proposta nasce da una lettura critica dei problemi del quartiere: gentrificazione, mancanza di parcheggi, prezzi alti e scarsa mobilità sostenibile. Risponde con una soluzione semplice ma trasformativa: una pista ciclabile trasversale che struttura il quartiere da est a ovest e collega aree verdi, servizi e spazi chiave.

Lungo il percorso si riorganizzano strade come Domingo de Silva, Magín Calvo e Fidias, con piste ciclabili, alberi autoctoni, ampie zone pedonali ed elementi d'ombra.

Alla fine, un lotto in disuso diventa un centro sportivo e culturale di 9.600 m², con campi, gradinate, skatepark e palco, e un parcheggio aperto di 4.000 m². La Vía Naranja, la via arancione, trasforma un problema in un'opportunità: unire il quartiere e dargli un nuovo asse di identità comunitaria.`,
  texto_de: `Der Entwurf geht von einer kritischen Lektüre der Probleme des Viertels aus: Gentrifizierung, fehlende Parkplätze, hohe Preise und wenig nachhaltige Mobilität. Er antwortet mit einer einfachen, aber wirkungsvollen Lösung: einem Radweg, der das Viertel von Ost nach West gliedert und Grünflächen, öffentliche Einrichtungen und wichtige Orte verbindet.

Entlang der Strecke werden Straßen wie Domingo de Silva, Magín Calvo und Fidias neu geordnet, mit Radwegen, heimischen Bäumen, breiten Fußgängerbereichen und Schattenelementen.

Am Ende wird ein ungenutztes Grundstück zu einer Sport- und Kultureinrichtung von 9.600 m² mit Spielfeldern, Tribünen, Skatepark und Bühne sowie einem offenen Parkplatz von 4.000 m². La Vía Naranja, der orange Weg, macht aus einem Problem eine Chance: das Viertel zu verbinden und ihm eine neue Achse gemeinschaftlicher Identität zu geben.`,
  texto_sk: `Návrh vychádza z kritického čítania problémov štvrte: gentrifikácia, nedostatok parkovania, vysoké ceny a málo udržateľnej mobility. Odpovedá jednoduchým, no premieňajúcim riešením: priečnou cyklotrasou, ktorá člení štvrť od východu na západ a spája zeleň, občiansku vybavenosť a kľúčové miesta.

Pozdĺž trasy sa nanovo usporadúvajú ulice ako Domingo de Silva, Magín Calvo a Fidias, s cyklopruhmi, pôvodnými druhmi stromov, širokými pešími zónami a tieniacimi prvkami.

Na konci sa nevyužívaný pozemok mení na športové a kultúrne zariadenie s rozlohou 9 600 m², s ihriskami, tribúnami, skateparkom a pódiom, a na otvorené parkovisko s rozlohou 4 000 m². La Vía Naranja, oranžová cesta, mení problém na príležitosť: spojiť štvrť a dať jej novú os spoločnej identity.`
})


proyecto({
  carpeta: "madrid-historico-2",
  titulo: "Madrid histórico II",
  subtitulo: "Madrid y Dólares",
  año: "2025",
  tipo: "publicaciones",
  serie: "Madrid histórico",
  datos: "TC2 | ETSAM-UPM, otoño 2025 | Coautores: Amanda Pino, Adrián Caballero, Mateo Mihalache y Cristina Alcobendas | 14,8 × 21 cm, 111 páginas | Impresión a color",
  datos_en: "TC2 | ETSAM-UPM, autumn 2025 | Co-authors: Amanda Pino, Adrián Caballero, Mateo Mihalache and Cristina Alcobendas | 14.8 × 21 cm, 111 pages | Printed in colour",
  datos_fr: "TC2 | ETSAM-UPM, automne 2025 | Coauteurs : Amanda Pino, Adrián Caballero, Mateo Mihalache et Cristina Alcobendas | 14,8 × 21 cm, 111 pages | Impression en couleur",
  datos_it: "TC2 | ETSAM-UPM, autunno 2025 | Coautori: Amanda Pino, Adrián Caballero, Mateo Mihalache e Cristina Alcobendas | 14,8 × 21 cm, 111 pagine | Stampa a colori",
  datos_de: "TC2 | ETSAM-UPM, Herbst 2025 | Mitautorinnen und Mitautoren: Amanda Pino, Adrián Caballero, Mateo Mihalache und Cristina Alcobendas | 14,8 × 21 cm, 111 Seiten | Farbdruck",
  datos_sk: "TC2 | ETSAM-UPM, jeseň 2025 | Spoluautori: Amanda Pino, Adrián Caballero, Mateo Mihalache a Cristina Alcobendas | 14,8 × 21 cm, 111 strán | Farebná tlač",
  imagenes: 7,
  pies: ["", "Portada", "", "", "Portadillas de los ocho edificios", "Madrid en 1945 y hoy (planos: Ayuntamiento de Madrid y Google Maps)", "Cines Doré"],
  pies_en: ["", "Cover", "", "", "Openers for the eight buildings", "Madrid in 1945 and today (maps: Madrid City Council and Google Maps)", "Cines Doré"],
  pies_fr: ["", "Couverture", "", "", "Pages d'ouverture des huit bâtiments", "Madrid en 1945 et aujourd'hui (plans : Mairie de Madrid et Google Maps)", "Cines Doré"],
  pies_it: ["", "Copertina", "", "", "Pagine di apertura degli otto edifici", "Madrid nel 1945 e oggi (mappe: Comune di Madrid e Google Maps)", "Cines Doré"],
  pies_de: ["", "Umschlag", "", "", "Auftaktseiten der acht Gebäude", "Madrid 1945 und heute (Pläne: Stadtverwaltung Madrid und Google Maps)", "Cines Doré"],
  pies_sk: ["", "Obálka", "", "", "Úvodné strany ôsmich budov", "Madrid v roku 1945 a dnes (mapy: Mesto Madrid a Google Maps)", "Cines Doré"],
  texto: `Segunda publicación de la serie: un recorrido por el Madrid del siglo XX a través de ocho edificios ligados a la cultura, el ocio y el poder.

Va de los Cines Doré a las Torres Kio, por el Paseo del Prado y la Castellana, y pasa por el Círculo de Bellas Artes, Telefónica, el ABC, Nuevos Ministerios, la Torre del Banco de Bilbao y el Palacio de Congresos.

Cada edificio tiene su ficha, con análisis, fotografías, croquis y planos. El libro termina con el recorrido puesto a prueba, a pie y en bici.`,
  texto_en: `Second publication in the series: a route through twentieth-century Madrid told by eight buildings linked to culture, leisure and power.

It runs from Cines Doré to the Kio Towers, along the Paseo del Prado and the Castellana, by way of the Círculo de Bellas Artes, Telefónica, ABC, Nuevos Ministerios, the Banco de Bilbao Tower and the Palacio de Congresos.

Each building has its own entry, with analysis, photographs, sketches and maps. The book ends with the route put to the test, on foot and by bike.`,
  texto_fr: `Deuxième publication de la série : un parcours dans le Madrid du XXe siècle à travers huit bâtiments liés à la culture, aux loisirs et au pouvoir.

Il va des Cines Doré aux tours Kio, par le Paseo del Prado et la Castellana, en passant par le Círculo de Bellas Artes, Telefónica, l'ABC, les Nuevos Ministerios, la tour du Banco de Bilbao et le Palacio de Congresos.

Chaque bâtiment a sa fiche, avec analyse, photographies, croquis et plans. Le livre se termine par la mise à l'épreuve du parcours, à pied et à vélo.`,
  texto_it: `Seconda pubblicazione della serie: un percorso nella Madrid del XX secolo attraverso otto edifici legati alla cultura, al tempo libero e al potere.

Va dai Cines Doré alle torri Kio, lungo il Paseo del Prado e la Castellana, passando per il Círculo de Bellas Artes, Telefónica, l'ABC, i Nuevos Ministerios, la torre del Banco de Bilbao e il Palacio de Congresos.

Ogni edificio ha la sua scheda, con analisi, fotografie, schizzi e mappe. Il libro si chiude con il percorso messo alla prova, a piedi e in bici.`,
  texto_de: `Zweite Publikation der Reihe: ein Rundgang durch das Madrid des 20. Jahrhunderts anhand von acht Gebäuden, die mit Kultur, Freizeit und Macht verbunden sind.

Er führt von den Cines Doré zu den Kio-Türmen, über den Paseo del Prado und die Castellana, vorbei am Círculo de Bellas Artes, an Telefónica, ABC, den Nuevos Ministerios, dem Turm des Banco de Bilbao und dem Palacio de Congresos.

Jedes Gebäude hat ein eigenes Kapitel mit Analyse, Fotografien, Skizzen und Plänen. Am Ende des Buches wird die Route erprobt, zu Fuß und mit dem Fahrrad.`,
  texto_sk: `Druhá publikácia série: trasa Madridom 20. storočia cez osem budov spojených s kultúrou, voľným časom a mocou.

Vedie od Cines Doré k vežiam Kio, po Paseo del Prado a Castellane, okolo Círculo de Bellas Artes, Telefónicy, ABC, Nuevos Ministerios, veže Banco de Bilbao a Palacio de Congresos.

Každá budova má vlastnú kapitolu s analýzou, fotografiami, skicami a mapami. Kniha sa končí vyskúšaním trasy pešo aj na bicykli.`
})


proyecto({
  carpeta: "madrid-historico-1",
  titulo: "Madrid histórico",
  subtitulo: "Del Alcázar al Prado",
  año: "2025",
  tipo: "publicaciones",
  serie: "Madrid histórico",
  datos: "TC1 | ETSAM-UPM, otoño 2025 | Coautores: Amanda Pino, Adrián Caballero, Mateo Mihalache y Cristina Alcobendas | 14,8 × 21 cm, 95 páginas | Impresión a color",
  datos_en: "TC1 | ETSAM-UPM, autumn 2025 | Co-authors: Amanda Pino, Adrián Caballero, Mateo Mihalache and Cristina Alcobendas | 14.8 × 21 cm, 95 pages | Printed in colour",
  datos_fr: "TC1 | ETSAM-UPM, automne 2025 | Coauteurs : Amanda Pino, Adrián Caballero, Mateo Mihalache et Cristina Alcobendas | 14,8 × 21 cm, 95 pages | Impression en couleur",
  datos_it: "TC1 | ETSAM-UPM, autunno 2025 | Coautori: Amanda Pino, Adrián Caballero, Mateo Mihalache e Cristina Alcobendas | 14,8 × 21 cm, 95 pagine | Stampa a colori",
  datos_de: "TC1 | ETSAM-UPM, Herbst 2025 | Mitautorinnen und Mitautoren: Amanda Pino, Adrián Caballero, Mateo Mihalache und Cristina Alcobendas | 14,8 × 21 cm, 95 Seiten | Farbdruck",
  datos_sk: "TC1 | ETSAM-UPM, jeseň 2025 | Spoluautori: Amanda Pino, Adrián Caballero, Mateo Mihalache a Cristina Alcobendas | 14,8 × 21 cm, 95 strán | Farebná tlač",
  imagenes: 7,
  pies: ["", "Portada", "Los dos libros de la serie", "Portadillas de los seis edificios", "Madrid entre los siglos XVII y XXI", "Iglesia de San Andrés Apóstol", "Monasterio de las Descalzas Reales"],
  pies_en: ["", "Cover", "The two books in the series", "Openers for the six buildings", "Madrid from the 17th to the 21st century", "Church of San Andrés Apóstol", "Monastery of the Descalzas Reales"],
  pies_fr: ["", "Couverture", "Les deux livres de la série", "Pages d'ouverture des six bâtiments", "Madrid du XVIIe au XXIe siècle", "Église San Andrés Apóstol", "Monastère des Descalzas Reales"],
  pies_it: ["", "Copertina", "I due libri della serie", "Pagine di apertura dei sei edifici", "Madrid dal XVII al XXI secolo", "Chiesa di San Andrés Apóstol", "Monastero delle Descalzas Reales"],
  pies_de: ["", "Umschlag", "Die beiden Bücher der Reihe", "Auftaktseiten der sechs Gebäude", "Madrid vom 17. bis zum 21. Jahrhundert", "Kirche San Andrés Apóstol", "Kloster Descalzas Reales"],
  pies_sk: ["", "Obálka", "Obe knihy série", "Úvodné strany šiestich budov", "Madrid od 17. do 21. storočia", "Kostol San Andrés Apóstol", "Kláštor Descalzas Reales"],
  texto: `Primera publicación de la serie: un recorrido por la arquitectura de Madrid entre los siglos XVI y XVIII, casi toda eclesiástica, con dos edificios de cada periodo: Renacimiento, Barroco y Neoclasicismo.

Pasa por San Andrés Apóstol, las Descalzas Reales, San Antonio de los Alemanes, San Plácido, el Palacio de Altamira y el convento de las Madres Reparadoras.

Cada edificio tiene su ficha, con análisis, fotografías, croquis y planos históricos. El libro termina con el recorrido puesto a prueba: 12 km, mejor en bici.`,
  texto_en: `First publication in the series: a route through Madrid's architecture between the sixteenth and eighteenth centuries, almost all of it religious, with two buildings from each period: Renaissance, Baroque and Neoclassical.

It passes by San Andrés Apóstol, the Descalzas Reales, San Antonio de los Alemanes, San Plácido, the Palacio de Altamira and the convent of the Madres Reparadoras.

Each building has its own entry, with analysis, photographs, sketches and historical maps. The book ends with the route put to the test: 12 km, best done by bike.`,
  texto_fr: `Première publication de la série : un parcours dans l'architecture de Madrid entre le XVIe et le XVIIIe siècle, presque entièrement religieuse, avec deux bâtiments de chaque période : Renaissance, baroque et néoclassicisme.

Il passe par San Andrés Apóstol, les Descalzas Reales, San Antonio de los Alemanes, San Plácido, le Palacio de Altamira et le couvent des Madres Reparadoras.

Chaque bâtiment a sa fiche, avec analyse, photographies, croquis et plans historiques. Le livre se termine par la mise à l'épreuve du parcours : 12 km, de préférence à vélo.`,
  texto_it: `Prima pubblicazione della serie: un percorso nell'architettura di Madrid tra il XVI e il XVIII secolo, quasi tutta religiosa, con due edifici per ogni periodo: Rinascimento, Barocco e Neoclassicismo.

Passa per San Andrés Apóstol, le Descalzas Reales, San Antonio de los Alemanes, San Plácido, il Palacio de Altamira e il convento delle Madres Reparadoras.

Ogni edificio ha la sua scheda, con analisi, fotografie, schizzi e mappe storiche. Il libro si chiude con il percorso messo alla prova: 12 km, meglio in bici.`,
  texto_de: `Erste Publikation der Reihe: ein Rundgang durch die Madrider Architektur vom 16. bis zum 18. Jahrhundert, fast ausschließlich Sakralbauten, mit je zwei Gebäuden aus Renaissance, Barock und Klassizismus.

Er führt an San Andrés Apóstol, den Descalzas Reales, San Antonio de los Alemanes, San Plácido, dem Palacio de Altamira und dem Kloster der Madres Reparadoras vorbei.

Jedes Gebäude hat ein eigenes Kapitel mit Analyse, Fotografien, Skizzen und historischen Plänen. Am Ende des Buches wird die Route erprobt: 12 km, am besten mit dem Fahrrad.`,
  texto_sk: `Prvá publikácia série: trasa madridskou architektúrou od 16. do 18. storočia, takmer výlučne sakrálnou, s dvoma budovami z každého obdobia: renesancie, baroka a klasicizmu.

Vedie okolo San Andrés Apóstol, Descalzas Reales, San Antonio de los Alemanes, San Plácido, Palacio de Altamira a kláštora Madres Reparadoras.

Každá budova má vlastnú kapitolu s analýzou, fotografiami, skicami a historickými mapami. Kniha sa končí vyskúšaním trasy: 12 km, najlepšie na bicykli.`
})


proyecto({
  carpeta: "composicion-04",
  titulo: "Composición #4",
  titulo_en: "Composition #4",
  titulo_fr: "Composition #4",
  titulo_it: "Composizione #4",
  titulo_de: "Komposition #4",
  titulo_sk: "Kompozícia #4",
  subtitulo: "Vivienda a partir de una fachada de referencia",
  subtitulo_en: "Housing from a reference façade",
  subtitulo_fr: "Logements à partir d'une façade de référence",
  subtitulo_it: "Abitazioni a partire da una facciata di riferimento",
  subtitulo_de: "Wohnungsbau nach einer Referenzfassade",
  subtitulo_sk: "Bývanie podľa referenčnej fasády",
  año: "2026",
  tipo: "ejercicios",
  serie: "Exploración compositiva",
  serie_en: "Compositional exploration",
  serie_fr: "Exploration compositionnelle",
  serie_it: "Esplorazione compositiva",
  serie_de: "Kompositorische Erkundung",
  serie_sk: "Kompozičné skúmanie",
  datos: "Composición arquitectónica | ETSAM",
  datos_en: "Architectural composition | ETSAM",
  datos_fr: "Composition architecturale | ETSAM",
  datos_it: "Composizione architettonica | ETSAM",
  datos_de: "Architektonische Komposition | ETSAM",
  datos_sk: "Architektonická kompozícia | ETSAM",
  imagenes: 4,
  pies: ["Axonometría", "Alzado", "Planta tipo", "Esquemas: referencia y propuesta"],
  pies_en: ["Axonometric", "Elevation", "Typical floor plan", "Diagrams: reference and proposal"],
  pies_fr: ["Axonométrie", "Élévation", "Plan d'étage courant", "Schémas : référence et proposition"],
  pies_it: ["Assonometria", "Prospetto", "Pianta tipo", "Schemi: riferimento e proposta"],
  pies_de: ["Axonometrie", "Ansicht", "Regelgeschoss", "Schemata: Referenz und Vorschlag"],
  pies_sk: ["Axonometria", "Pohľad", "Typické podlažie", "Schémy: referencia a návrh"],
  texto: `Práctica 4 de una serie de exploración compositiva.`,
  texto_en: `Exercise 4 in a series of compositional explorations.`,
  texto_fr: `Exercice 4 d'une série d'explorations compositionnelles.`,
  texto_it: `Esercizio 4 di una serie di esplorazioni compositive.`,
  texto_de: `Übung 4 aus einer Reihe kompositorischer Untersuchungen.`,
  texto_sk: `Cvičenie 4 zo série kompozičných skúmaní.`
})


proyecto({
  carpeta: "composicion-03",
  titulo: "Composición #3",
  titulo_en: "Composition #3",
  titulo_fr: "Composition #3",
  titulo_it: "Composizione #3",
  titulo_de: "Komposition #3",
  titulo_sk: "Kompozícia #3",
  subtitulo: "Taller-oficina y sala de exposiciones",
  subtitulo_en: "Workshop-office and exhibition hall",
  subtitulo_fr: "Atelier-bureau et salle d'exposition",
  subtitulo_it: "Laboratorio-ufficio e sala espositiva",
  subtitulo_de: "Werkstattbüro und Ausstellungsraum",
  subtitulo_sk: "Dielňa s kanceláriou a výstavná sála",
  año: "2026",
  tipo: "ejercicios",
  serie: "Exploración compositiva",
  serie_en: "Compositional exploration",
  serie_fr: "Exploration compositionnelle",
  serie_it: "Esplorazione compositiva",
  serie_de: "Kompositorische Erkundung",
  serie_sk: "Kompozičné skúmanie",
  datos: "Composición arquitectónica | ETSAM",
  datos_en: "Architectural composition | ETSAM",
  datos_fr: "Composition architecturale | ETSAM",
  datos_it: "Composizione architettonica | ETSAM",
  datos_de: "Architektonische Komposition | ETSAM",
  datos_sk: "Architektonická kompozícia | ETSAM",
  imagenes: 4,
  pies: ["Volumetría", "Alzados", "Plantas", "Esquemas"],
  pies_en: ["Massing", "Elevations", "Plans", "Diagrams"],
  pies_fr: ["Volumétrie", "Élévations", "Plans", "Schémas"],
  pies_it: ["Volumetria", "Prospetti", "Piante", "Schemi"],
  pies_de: ["Baukörper", "Ansichten", "Grundrisse", "Schemata"],
  pies_sk: ["Hmotové riešenie", "Pohľady", "Pôdorysy", "Schémy"],
  texto: `Práctica 3 de una serie de exploración compositiva.`,
  texto_en: `Exercise 3 in a series of compositional explorations.`,
  texto_fr: `Exercice 3 d'une série d'explorations compositionnelles.`,
  texto_it: `Esercizio 3 di una serie di esplorazioni compositive.`,
  texto_de: `Übung 3 aus einer Reihe kompositorischer Untersuchungen.`,
  texto_sk: `Cvičenie 3 zo série kompozičných skúmaní.`
})


proyecto({
  carpeta: "composicion-02",
  titulo: "Composición #2",
  titulo_en: "Composition #2",
  titulo_fr: "Composition #2",
  titulo_it: "Composizione #2",
  titulo_de: "Komposition #2",
  titulo_sk: "Kompozícia #2",
  subtitulo: "Plantas sobre trama triangular",
  subtitulo_en: "Plans on a triangular grid",
  subtitulo_fr: "Plans sur trame triangulaire",
  subtitulo_it: "Piante su griglia triangolare",
  subtitulo_de: "Grundrisse auf dreieckigem Raster",
  subtitulo_sk: "Pôdorysy na trojuholníkovom rastri",
  año: "2026",
  tipo: "ejercicios",
  serie: "Exploración compositiva",
  serie_en: "Compositional exploration",
  serie_fr: "Exploration compositionnelle",
  serie_it: "Esplorazione compositiva",
  serie_de: "Kompositorische Erkundung",
  serie_sk: "Kompozičné skúmanie",
  datos: "Composición arquitectónica | ETSAM",
  datos_en: "Architectural composition | ETSAM",
  datos_fr: "Composition architecturale | ETSAM",
  datos_it: "Composizione architettonica | ETSAM",
  datos_de: "Architektonische Komposition | ETSAM",
  datos_sk: "Architektonická kompozícia | ETSAM",
  imagenes: 4,
  pies: ["Axonometría seccionada egipcia", "Alzado", "Planta primera", "Planta segunda"],
  pies_en: ["Cutaway plan oblique", "Elevation", "First floor", "Second floor"],
  pies_fr: ["Axonométrie planométrique en coupe", "Élévation", "Premier étage", "Deuxième étage"],
  pies_it: ["Assonometria planometrica sezionata", "Prospetto", "Primo piano", "Secondo piano"],
  pies_de: ["Geschnittene Grundrissaxonometrie", "Ansicht", "1. Obergeschoss", "2. Obergeschoss"],
  pies_sk: ["Pôdorysná axonometria v reze", "Pohľad", "1. poschodie", "2. poschodie"],
  texto: `Práctica 2 de una serie de exploración compositiva.`,
  texto_en: `Exercise 2 in a series of compositional explorations.`,
  texto_fr: `Exercice 2 d'une série d'explorations compositionnelles.`,
  texto_it: `Esercizio 2 di una serie di esplorazioni compositive.`,
  texto_de: `Übung 2 aus einer Reihe kompositorischer Untersuchungen.`,
  texto_sk: `Cvičenie 2 zo série kompozičných skúmaní.`
})


proyecto({
  carpeta: "composicion-01",
  titulo: "Composición #1",
  titulo_en: "Composition #1",
  titulo_fr: "Composition #1",
  titulo_it: "Composizione #1",
  titulo_de: "Komposition #1",
  titulo_sk: "Kompozícia #1",
  subtitulo: "Dos volúmenes desplazados",
  subtitulo_en: "Two shifted volumes",
  subtitulo_fr: "Deux volumes décalés",
  subtitulo_it: "Due volumi sfalsati",
  subtitulo_de: "Zwei versetzte Baukörper",
  subtitulo_sk: "Dva posunuté objemy",
  año: "2026",
  tipo: "ejercicios",
  serie: "Exploración compositiva",
  serie_en: "Compositional exploration",
  serie_fr: "Exploration compositionnelle",
  serie_it: "Esplorazione compositiva",
  serie_de: "Kompositorische Erkundung",
  serie_sk: "Kompozičné skúmanie",
  datos: "Composición arquitectónica | ETSAM",
  datos_en: "Architectural composition | ETSAM",
  datos_fr: "Composition architecturale | ETSAM",
  datos_it: "Composizione architettonica | ETSAM",
  datos_de: "Architektonische Komposition | ETSAM",
  datos_sk: "Architektonická kompozícia | ETSAM",
  imagenes: 4,
  pies: ["Dibujo de composición", "Alzados y secciones", "Plantas", "Esquemas"],
  pies_en: ["Composition drawing", "Elevations and sections", "Plans", "Diagrams"],
  pies_fr: ["Dessin de composition", "Élévations et coupes", "Plans", "Schémas"],
  pies_it: ["Disegno di composizione", "Prospetti e sezioni", "Piante", "Schemi"],
  pies_de: ["Kompositionszeichnung", "Ansichten und Schnitte", "Grundrisse", "Schemata"],
  pies_sk: ["Kompozičná kresba", "Pohľady a rezy", "Pôdorysy", "Schémy"],
  texto: `Práctica 1 de una serie de exploración compositiva.`,
  texto_en: `Exercise 1 in a series of compositional explorations.`,
  texto_fr: `Exercice 1 d'une série d'explorations compositionnelles.`,
  texto_it: `Esercizio 1 di una serie di esplorazioni compositive.`,
  texto_de: `Übung 1 aus einer Reihe kompositorischer Untersuchungen.`,
  texto_sk: `Cvičenie 1 zo série kompozičných skúmaní.`
})
