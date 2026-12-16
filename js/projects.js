// All portfolio content lives here. To add a job, copy an entry and edit it.
//
// Image kinds decide where each image shows:
//   "photo"   finished-job photo        -> profile page (index.html)
//   "render"  3D render / iso view      -> profile page, for jobs without site photos
//   "drawing" shop-drawing sheet (title block blurred) -> drawings page (drawings.html)
//   "model"   3D CAD model screenshot   -> drawings page
// Every job on the profile page gets a "See detailed drawings" button that jumps to
// drawings.html#<id>, so give each job at least one drawing or model.
// category: "Architectural Millwork" | "Retail Fixtures" | "Experiential" | "Trade Show Booths" | "Stages & Scenic"
window.PROJECTS = [
  {
    id: "demo-arches",
    photosOnDrawings: true, // show the finished booth photos above the full drawing set
    title: "Tech Conference Booth & Demo Arches",
    category: "Trade Show Booths",
    year: 2026,
    role: "Production design & shop drawings",
    scope: "40 x 40 island booth: curved feature wall, edge-lit arched TV walls and demo stations, post-and-beam lounge",
    software: ["SolidWorks"],
    summary:
      "An island booth for a major tech conference: a curved stone-finish feature wall with a back-lit " +
      "logo and large display, edge-lit arched demo stations built from flat ply panels and a bent-wood " +
      "arch, a neon-framed lounge and a round planter seat, all detailed for fast show-floor install.",
    images: [
      { src: "img/booth-lounge.jpg", alt: "Curved stone-finish feature wall with back-lit logo, display and lounge seating", kind: "photo" },
      { src: "img/booth-arch-wall.jpg", alt: "Edge-lit arched demo station with screen, beside a neon-framed lounge", kind: "photo" },
      { src: "img/dwg-booth-01.jpg", alt: "Booth overview: four isometric views with structure, millwork and lighting callouts", kind: "drawing" },
      { src: "img/dwg-booth-02.jpg", alt: "Booth elevations: front, back and side views", kind: "drawing" },
      { src: "img/dwg-booth-03.jpg", alt: "40 x 40 booth floor plan with dimensions", kind: "drawing" },
      { src: "img/dwg-booth-08.jpg", alt: "Arched wall elevations and counter plan", kind: "drawing" },
      { src: "img/dwg-booth-12.jpg", alt: "Arched TV wall assembly: plan, front, side and exploded views with edge lighting", kind: "drawing" },
      { src: "img/dwg-booth-14.jpg", alt: "TV wall B construction: bender-board curve and exploded ribs", kind: "drawing" },
      { src: "img/dwg-booth-15.jpg", alt: "Arch wall with floating shelves and halo-lit logo", kind: "drawing" },
      { src: "img/dwg-booth-19.jpg", alt: "Curved panel wall with frame posts and connections", kind: "drawing" },
      { src: "img/dwg-booth-22.jpg", alt: "Post-and-beam frame with typical edge lighting detail", kind: "drawing" },
      { src: "img/dwg-booth-23.jpg", alt: "Demo station construction: top, iso, front and side views", kind: "drawing" },
      { src: "img/dwg-booth-25.jpg", alt: "Demo-B arch: exploded ply and bent-wood parts", kind: "drawing" },
    ],
  },
  {
    id: "energy-booth",
    photosOnDrawings: true,
    title: "Energy Expo Island Booth",
    category: "Trade Show Booths",
    year: 2026,
    role: "Production design & shop drawings",
    scope: "Framed island booth with LED-edged posts, open grid canopy, graphic walls and a 3D hanging logo",
    software: ["SolidWorks"],
    summary:
      "An island booth for a renewable-energy expo: modular aluminium-frame walls with LED-edged " +
      "posts, an open grid canopy, large-format graphic panels, a storage room with door, a lit " +
      "reception counter and a curved 3D hanging logo built from a steel frame and formed skins.",
    images: [
      { src: "img/energy-booth.jpg", alt: "White island booth with LED-edged posts, canopy, lit counter and curved hanging logo", kind: "photo" },
      { src: "img/energy-booth-side.jpg", alt: "Booth side with grid canopy, LED-edged frame and large graphic wall", kind: "photo" },
      { src: "img/dwg-energy-01.jpg", alt: "Booth overview: four isometric views with structure and finish callouts", kind: "drawing" },
      { src: "img/dwg-energy-02.jpg", alt: "Booth elevations: front, back and sides", kind: "drawing" },
      { src: "img/dwg-energy-03.jpg", alt: "Floor plan section view with meeting rooms, storage room and counter", kind: "drawing" },
      { src: "img/dwg-energy-09.jpg", alt: "Dimensioned floor plan", kind: "drawing" },
      { src: "img/dwg-energy-10.jpg", alt: "Wall elevations with panel layouts", kind: "drawing" },
      { src: "img/dwg-energy-12.jpg", alt: "Exploded frame-wall panel plan", kind: "drawing" },
      { src: "img/dwg-energy-14.jpg", alt: "Grid canopy frame with connection details", kind: "drawing" },
      { src: "img/dwg-energy-16.jpg", alt: "LED-edged post construction", kind: "drawing" },
      { src: "img/dwg-energy-18.jpg", alt: "Hanging logo: 3D views", kind: "drawing" },
      { src: "img/dwg-energy-20.jpg", alt: "Hanging logo: internal frame and rigging detail", kind: "drawing" },
      { src: "img/dwg-energy-21.jpg", alt: "Hanging logo: exploded assembly with parts list", kind: "drawing" },
    ],
  },
  {
    id: "experience-centre",
    photosOnDrawings: true,
    title: "Branch Experience Centre",
    category: "Retail Fixtures",
    year: 2022,
    role: "Detailing & CNC programming",
    scope: "Lattice ceiling, curved immersive pod, screen units and framed display walls",
    software: ["SolidWorks", "SWOOD", "AutoCAD"],
    summary:
      "A woven wood lattice ceiling that flows down the walls, a curved immersive projection " +
      "pod, a long oak counter and framed moss-wall surrounds for large LED displays.",
    images: [
      { src: "img/experience-pod-2.jpg", alt: "Curved oak immersive pod glowing with projected stars under a lattice ceiling", kind: "photo" },
      { src: "img/experience-lattice.jpg", alt: "Woven wood lattice ceiling over a curved pod and oak counter", kind: "photo" },
      { src: "img/experience-mars-wall.jpg", alt: "Framed moss wall surrounding a wide LED screen with a VR station", kind: "photo" },
      { src: "img/dwg-experience-01.jpg", alt: "Screen unit cabinets with transparent OLED screens and finish schedule", kind: "drawing" },
      { src: "img/dwg-experience-02.jpg", alt: "Screen unit placement plan", kind: "drawing" },
      { src: "img/dwg-experience-03.jpg", alt: "Screen unit details: blocking, cabinet doors and sections", kind: "drawing" },
      { src: "img/dwg-experience-04.jpg", alt: "Sliding wall hanger and floor track connection details", kind: "drawing" },
    ],
  },
  {
    id: "collectibles-store",
    photosOnDrawings: true,
    title: "Collectibles Retail Store Fit-out",
    category: "Retail Fixtures",
    year: 2026,
    role: "Production design & shop drawings",
    scope: "Full store: wall shelving, gondolas, round displays, pedestals, cash desk, AV wall and hanging signs",
    software: ["SolidWorks"],
    summary:
      "A complete fit-out for a long-format collectibles and hobby store: modular wall shelving in " +
      "themed configurations, gondolas with acrylic display tops, tiered round displays, statue " +
      "pedestals, a POS cash desk, an AV feature wall and illuminated hanging signs, all detailed " +
      "as one coordinated package.",
    images: [
      { src: "img/store-front.jpg", alt: "Store entrance with mascots, character statues and lit shelving walls inside", kind: "photo" },
      { src: "img/store-shelving-wall.jpg", alt: "Long run of white wall shelving with lit header graphics and display cases", kind: "photo" },
      { src: "img/store-hobby-wall.jpg", alt: "Hobby wall shelving with lit header, glass display shelves and lockable drawers", kind: "photo" },
      { src: "img/store-gondola-desk.jpg", alt: "Cash desk, slatwall gondola with acrylic top and bold striped feature wall", kind: "photo" },
      { src: "img/dwg-store-01.jpg", alt: "Overall store isometric with fixture callouts", kind: "drawing" },
      { src: "img/dwg-store-02.jpg", alt: "Store isometric from the entrance", kind: "drawing" },
      { src: "img/dwg-store-03.jpg", alt: "Store floor plan with fixture schedule", kind: "drawing" },
      { src: "img/dwg-store-04.jpg", alt: "Storefront elevation", kind: "drawing" },
      { src: "img/dwg-store-05.jpg", alt: "Wall shelving unit with header and kick", kind: "drawing" },
      { src: "img/dwg-store-06.jpg", alt: "Left and right wall shelving configurations", kind: "drawing" },
      { src: "img/dwg-store-07.jpg", alt: "Round tiered display with sign", kind: "drawing" },
      { src: "img/dwg-store-08.jpg", alt: "Gondola with acrylic display top", kind: "drawing" },
      { src: "img/dwg-store-09.jpg", alt: "Statue pedestal", kind: "drawing" },
      { src: "img/dwg-store-10.jpg", alt: "Cash desk with POS stations", kind: "drawing" },
      { src: "img/dwg-store-11.jpg", alt: "AV wall with screen and graphics", kind: "drawing" },
      { src: "img/dwg-store-12.jpg", alt: "Illuminated hanging sign", kind: "drawing" },
    ],
  },
  {
    id: "f1-brand-activation",
    photosOnDrawings: true,
    title: "F1 Airport Brand Activation",
    category: "Experiential",
    year: 2023,
    role: "Detailing, shop drawings & CNC programming",
    scope: "Round airport kiosk with a wave lattice wall, reaction-game wall, lit bottle sign and curved shelving",
    software: ["SolidWorks", "SWOOD"],
    summary:
      "A circular brand activation for a major airport during race week: a sculpted wave " +
      "lattice wall, a bent-tube reaction-time game for visitors, a back-lit bottle sign, " +
      "curved product shelving and a CNC-cut logo, all built to install overnight in a live terminal.",
    images: [
      { src: "img/activation-booth.jpg", alt: "Round white kiosk with a checkered wall, gold logo and reaction-game wall", kind: "photo" },
      { src: "img/activation-lattice.jpg", alt: "Wave lattice wall behind a lit bottle-shaped sign", kind: "photo" },
      { src: "img/activation-kiosk.jpg", alt: "Kiosk front with display screen, gold trim and curved lattice", kind: "photo" },
      { src: "img/dwg-activation-01.jpg", alt: "Floor plan of the round kiosk with ramps and entrances", kind: "drawing" },
      { src: "img/dwg-activation-02.jpg", alt: "Curved wall plans and elevations", kind: "drawing" },
      { src: "img/dwg-activation-03.jpg", alt: "3D views of the bottle sign and curved game wall", kind: "drawing" },
      { src: "img/dwg-activation-04.jpg", alt: "Front elevation of the reaction-game wall with target layout", kind: "drawing" },
      { src: "img/dwg-activation-05.jpg", alt: "Bottle sign detail with LED edge lighting", kind: "drawing" },
      { src: "img/dwg-activation-07.jpg", alt: "Curved wall frame details, elevations and sections", kind: "drawing" },
      { src: "img/dwg-activation-10.jpg", alt: "Curved shelving parts with top and iso views", kind: "drawing" },
      { src: "img/dwg-activation-12.jpg", alt: "Layered CNC-cut logo assembly with exploded view", kind: "drawing" },
    ],
  },
  {
    id: "holiday-arcade",
    photosOnDrawings: true,
    title: "Holiday Photo Experience",
    category: "Experiential",
    year: 2023,
    role: "Detailing & CNC programming",
    scope: "Nested arch arcade, check-in structure, illuminated star and podiums",
    software: ["SolidWorks", "SWOOD"],
    summary:
      "A tunnel of nested printed arches leading to a photo set, crowned with a lit star and " +
      "designed to install overnight in a busy public concourse.",
    images: [
      { src: "img/holiday-arcade.jpg", alt: "Tunnel of decorative arches on a red carpet under an illuminated star", kind: "photo" },
      { src: "img/holiday-arches-side.jpg", alt: "Row of lit arches with garland and string lights along a mall concourse", kind: "photo" },
      { src: "img/dwg-holiday-01.jpg", alt: "Overall isometric of the arcade, podiums and check-in", kind: "drawing" },
      { src: "img/dwg-holiday-02.jpg", alt: "Overall plan and elevation", kind: "drawing" },
      { src: "img/dwg-holiday-03.jpg", alt: "Round podium plan and section", kind: "drawing" },
      { src: "img/dwg-holiday-04.jpg", alt: "Arch booth plan and elevations", kind: "drawing" },
      { src: "img/dwg-holiday-05.jpg", alt: "Arcade arch elevations", kind: "drawing" },
      { src: "img/dwg-holiday-07.jpg", alt: "Check-in structure with star toppers", kind: "drawing" },
      { src: "img/dwg-holiday-17.jpg", alt: "Arch booth: exploded structure", kind: "drawing" },
      { src: "img/dwg-holiday-25.jpg", alt: "Check-in: exploded structure", kind: "drawing" },
      { src: "img/dwg-holiday-26.jpg", alt: "Check-in: elevations with star toppers", kind: "drawing" },
      { src: "img/dwg-holiday-37.jpg", alt: "Podium: exploded assembly", kind: "drawing" },
    ],
  },
  {
    id: "luxury-popup",
    photosOnDrawings: true,
    title: "Luxury Pop-up Booth",
    category: "Trade Show Booths",
    year: 2023,
    role: "Detailing & CNC programming",
    scope: "Pop-up program: round pop-up, square shelving pop-up and a store-in-store with round display columns",
    software: ["SolidWorks", "Microvellum"],
    summary:
      "A freestanding stone-finish portal with back-lit oak shelving, steel display frames and " +
      "a solid oak desk, built in sections to go up overnight on a live retail floor.",
    images: [
      { src: "img/luxury-popup.jpg", alt: "Stone-finish pop-up booth with lit oak shelves and an oak desk", kind: "photo" },
      { src: "img/dwg-popup-01.jpg", alt: "Round pop-up isometric with finish schedule", kind: "drawing" },
      { src: "img/dwg-popup-03.jpg", alt: "Round pop-up base plan", kind: "drawing" },
      { src: "img/dwg-popup-05.jpg", alt: "Round pop-up plan, iso and elevations", kind: "drawing" },
      { src: "img/dwg-popup-06.jpg", alt: "Shelving elevation, steel supports and LED wiring", kind: "drawing" },
      { src: "img/dwg-popup-08.jpg", alt: "3D logo sign detail", kind: "drawing" },
      { src: "img/dwg-popup-09.jpg", alt: "Square pop-up: overall isometric", kind: "drawing" },
      { src: "img/dwg-popup-10.jpg", alt: "Square pop-up: plan and elevations", kind: "drawing" },
      { src: "img/dwg-popup-11.jpg", alt: "Square pop-up: exploded shelving walls", kind: "drawing" },
      { src: "img/dwg-popup-21.jpg", alt: "Store-in-store: overall isometric with finish schedule", kind: "drawing" },
      { src: "img/dwg-popup-22.jpg", alt: "Store-in-store: floor plan", kind: "drawing" },
      { src: "img/dwg-popup-23.jpg", alt: "Store-in-store: front elevation", kind: "drawing" },
      { src: "img/dwg-popup-28.jpg", alt: "Store-in-store: round display columns", kind: "drawing" },
    ],
  },
  {
    id: "tech-campus",
    title: "Tech Campus Collaboration Booths",
    category: "Architectural Millwork",
    year: 2024,
    role: "Project design & detailing",
    scope: "Eight curved, multi-level collaboration booths across six office floors",
    software: ["SolidWorks", "Microvellum", "SWOOD"],
    summary:
      "Sweeping U-shaped booths with built-in cubbies, terrazzo table tops and fluted wood " +
      "cladding, split into curved modules that travel through a working office tower and " +
      "lock together on site.",
    images: [
      { src: "img/campus-booth.jpg", alt: "Two-tier oval collaboration booth with vertical wood slat cladding", kind: "photo" },
      { src: "img/dwg-collab-1.jpg", alt: "Title sheet: isometric view of the collaboration booth", kind: "drawing" },
      { src: "img/dwg-collab-2.jpg", alt: "Plan view with module breaks and section markers", kind: "drawing" },
      { src: "img/dwg-collab-3.jpg", alt: "Sections through seating, steps and table supports", kind: "drawing" },
    ],
  },
  {
    id: "feature-cube-wall",
    title: "Illuminated Cube Feature Wall",
    category: "Architectural Millwork",
    year: 2022,
    role: "Detailing & CNC programming",
    scope: "Two-storey staggered cube wall with concealed LED lighting and planters",
    software: ["SolidWorks", "Microvellum", "AutoCAD"],
    summary:
      "A floor-to-ceiling wall of offset back-lit cubes with planter pockets and a flush " +
      "storage base, built as modular boxes so it could be lifted into place and aligned fast.",
    images: [
      { src: "img/feature-cube-wall.jpg", alt: "Wall of staggered white back-lit cubes with trailing plants", kind: "photo" },
      { src: "img/dwg-cubewall-1.jpg", alt: "Overview isometrics of the sales-centre room with cube walls and ceiling joists", kind: "drawing" },
      { src: "img/dwg-cubewall-2.jpg", alt: "3D view of the full room with wall panels, banquette and structure", kind: "drawing" },
      { src: "img/dwg-cubewall-3.jpg", alt: "Left wall elevation showing the staggered cube layout", kind: "drawing" },
    ],
  },
  {
    id: "window-display",
    title: "Concentric Ring Window Display",
    category: "Retail Fixtures",
    year: 2023,
    role: "Detailing & CNC programming",
    scope: "Layered ring portal with an illuminated globe for a flagship store window",
    software: ["SolidWorks", "SWOOD"],
    summary:
      "Nested CNC-cut rings stepping back into a lit globe, with planted vines spiralling " +
      "through the layers to pull people toward the window.",
    images: [
      { src: "img/window-display.jpg", alt: "Store window with concentric green rings framing an illuminated globe", kind: "photo" },
      { src: "img/dwg-window-1.jpg", alt: "Window graphic layout and ring section with dimensions", kind: "drawing" },
    ],
  },
  {
    id: "luxury-hotel",
    title: "Luxury Hotel Interiors",
    category: "Architectural Millwork",
    year: 2023,
    role: "3D modelling & detailing",
    scope: "Lobby feature walls, trellis ceilings and fitness-floor panelling",
    software: ["SolidWorks", "Microvellum", "AutoCAD"],
    summary:
      "Full 3D models of two hotel lobbies and an upper-floor fitness and wellness area, " +
      "modelled panel by panel so every part could be cut and installed in sequence.",
    images: [
      { src: "img/hotel-lobby-model.jpg", alt: "Exploded 3D model of a hotel lobby with feature walls and trellis ceiling", kind: "render" },
      { src: "img/hotel-ceiling-trellis.jpg", alt: "Plan view of a slatted wood trellis ceiling around a square opening", kind: "model" },
      { src: "img/hotel-ceiling-panels.jpg", alt: "3D model of perforated acoustic ceiling panels over a fitness room", kind: "model" },
      { src: "img/dwg-hotel-1.jpg", alt: "Steel bracket and angle assemblies for the ceiling grid", kind: "drawing" },
    ],
  },
  {
    id: "medical-booth-ramp",
    title: "Accessible Ramp & Monitor Towers",
    category: "Trade Show Booths",
    year: 2026,
    role: "Production design & shop drawings",
    scope: "Circular platform with ramp and handrail, plus large-format monitor towers",
    software: ["SolidWorks"],
    summary:
      "An accessible circular demo platform with a millwork ramp, metal handrail and anti-slip " +
      "details, alongside freestanding towers housing 98-inch screens with concealed ventilation.",
    images: [
      { src: "img/render-ramp.jpg", alt: "Isometric of a circular platform with ramp and handrail", kind: "render" },
      { src: "img/dwg-ramp-1.jpg", alt: "Handrail ramp isometric views with notes", kind: "drawing" },
      { src: "img/dwg-ramp-2.jpg", alt: "Framing plan of the circular platform and ramp substructure", kind: "drawing" },
      { src: "img/dwg-ramp-3.jpg", alt: "Single and double-sided monitor towers", kind: "drawing" },
    ],
  },
  {
    id: "event-main-stage",
    title: "Event Main Stage & Hero Wall",
    category: "Stages & Scenic",
    year: 2026,
    role: "Production design & shop drawings",
    scope: "2,560 sq ft stage deck with thrust, stairs and a 30 ft framed hero wall",
    software: ["SolidWorks"],
    summary:
      "Main stage for a large live event: a modular deck with a thrust and stairs, and a " +
      "framed fabric hero wall secured to truss, exploded down to every frame and connector.",
    images: [
      { src: "img/render-stage.jpg", alt: "Isometric of a large stage deck with a hero wall", kind: "render" },
      { src: "img/dwg-stage-1.jpg", alt: "Main stage isometric with deck and hero wall notes", kind: "drawing" },
      { src: "img/dwg-stage-2.jpg", alt: "Exploded hero wall frame panels with parts list", kind: "drawing" },
    ],
  },
];
