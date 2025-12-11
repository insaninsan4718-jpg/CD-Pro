const CRACK_DATABASE = [
    {
        id: "1",
        crackType: "Flexural Cracks (Bending)",
        symptoms: "Vertical cracks on tension face, widest at bottom/top of beam, in maximum moment region",
        classification: "Major",
        effectPercentage: 22,
        procedure: "1. Calculate factored bending moments at critical sections using BS 8110‑1 ULS load combinations and analysis provisions (Part 1, Section 2). 2. Choose section (b, d, fcu) and design tension steel from the ultimate flexural design rules and rectangular stress block (around Cl. 3.4.4). 3. Check minimum tension reinforcement for beams/slabs using minimum steel clauses in Section 3.12 (serviceability and cracking). 4. Check maximum bar spacing, bar diameter and cover against detailing and crack‑control clauses (reinforcement spacing and bar size limits in Section 3.12 and BS 8110‑2 crack‑width rules). 5. If computed or deemed crack width exceeds limits (e.g. about 0.3 mm for normal exposure), refine steel layout (more/smaller bars, reduced spacing, adequate cover) until BS 8110‑2 serviceability crack‑width criteria are met.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 5.0 }
    },
    {
        id: "2",
        crackType: "Shear Cracks",
        symptoms: "Diagonal cracks at 30-45° near supports, maximum width at neutral axis",
        classification: "Major",
        effectPercentage: 28,
        procedure: "1. Determine design shear force at a distance about d from the face of support from structural analysis using ULS combinations (Part 1, Section 2). 2. Calculate design shear stress v and concrete shear capacity vc from the shear design expressions and tables in the shear clauses (around Cl. 3.4.5). 3. If v ≤ vc, provide at least minimum links as specified in the minimum shear reinforcement clause. 4. If v > vc, design shear links so that shear from concrete plus reinforcement ≥ design shear, using link design equations and limits in Cl. 3.4.5. 5. Detail links with spacing ≤ about 0.75d and within maximum allowed spacing from Section 3.12, ensuring sufficient cover and anchorage to control diagonal shear cracking.",
        depthRange: "30-200mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "3",
        crackType: "Torsional Cracks",
        symptoms: "Spiral/helical cracks around beam perimeter, uniform width",
        classification: "Major",
        effectPercentage: 20,
        procedure: "1. Classify torsion as primary (equilibrium) or secondary (compatibility); if primary, apply full torsion design using BS 8110‑2 torsion section (Section 2.4). 2. Obtain design torsional moment and associated shear from analysis using ULS combinations. 3. Compute torsional shear stress and combined shear/torsion effects with formulas in BS 8110‑2 Section 2.4 and compare with limiting stresses in the code tables. 4. Design closed stirrups and longitudinal torsion bars to meet minimum torsion reinforcement ratios and maximum spacing limits in torsion reinforcement clauses. 5. Detail reinforcement with adequate cover, anchorage and continuity as per Section 3.12 of BS 8110‑1 to prevent longitudinal torsional cracking.",
        depthRange: "25-180mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.2, maxWidth: 4.0 }
    },
    {
        id: "4",
        crackType: "Compression Failure Cracks",
        symptoms: "Crushing at top of beam/column, spalling of cover concrete",
        classification: "Major",
        effectPercentage: 32,
        procedure: "1. From ULS analysis, determine ultimate compressive force and neutral axis depth using flexural design rules (Cl. 3.4.4). 2. Check that concrete strain and stress in the compression zone remain within design limits implied by the rectangular stress block in BS 8110‑1 (no exceeding design compressive strain/stress). 3. Verify that compression reinforcement ratio and maximum reinforcement limits are satisfied so concrete does not crush before steel yields. 4. If compression capacity is insufficient, increase section size, concrete grade, or modify reinforcement (add compression bars if allowed, but within limits) to keep design stress below allowable strength. 5. Re‑check serviceability (stresses, deflections) for the revised section to avoid long‑term compression damage.",
        depthRange: "50-300mm",
        detectionCriteria: { pattern: "complex", minWidth: 1.0, maxWidth: 10.0 }
    },
    {
        id: "5",
        crackType: "Punching Shear Cracks",
        symptoms: "Radial/circular cracks around column-slab junction",
        classification: "Major",
        effectPercentage: 38,
        procedure: "1. For column‑slab connections, define the critical punching shear perimeter (typically at 1.5d from column face) as per punching shear clauses (around Cl. 3.7.7). 2. Calculate design punching shear force and resulting shear stress v on the critical perimeter using ULS load combinations. 3. Determine concrete punching shear capacity vc and maximum permissible shear vmax from the code tables in the same clause group. 4. If v ≤ vc, no special punching reinforcement is necessary beyond minimum, but maintain proper flexural reinforcement and cover. 5. If vc < v ≤ vmax, design shear studs or links so that concrete plus reinforcement shear capacity ≥ v following the punching reinforcement sub‑clause. 6. If v > vmax, increase slab thickness, use drop panels or column capitals, or enlarge column size, then re‑check punching shear to satisfy Cl. 3.7.7.",
        depthRange: "40-250mm",
        detectionCriteria: { pattern: "random", minWidth: 0.5, maxWidth: 6.0 }
    },
    {
        id: "6",
        crackType: "Overload Flexural Cracks",
        symptoms: "Wide vertical cracks exceeding design limits, irregular pattern",
        classification: "Major",
        effectPercentage: 28,
        procedure: "1. Confirm that design uses correct ULS load combinations from BS 8110‑1 Section 2.4 (dead, imposed, wind, etc.). 2. Compare actual applied loads and moments with design values; if service loads exceed design, reassess bending moments and capacities. 3. Verify ultimate flexural capacity using Cl. 3.4.4; if capacity is inadequate, redesign member (increase section, add reinforcement or external strengthening). 4. Check serviceability limit state stresses and crack widths using BS 8110‑2 cracking provisions; if excessive, introduce strengthening or reduce load. 5. Where overloading is unavoidable, consider externally bonded plates, FRP or similar strengthening methods designed to BS 8110 principles and associated guidance.",
        depthRange: "50-300mm",
        detectionCriteria: { pattern: "linear", minWidth: 1.0, maxWidth: 8.0 }
    },
    {
        id: "7",
        crackType: "Bond Cracks (Longitudinal)",
        symptoms: "Cracks parallel to reinforcement bars, along bar length",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. Check bar development length and anchorage in tension/compression using BS 8110‑1 bond and anchorage clauses (around Cl. 3.12.8). 2. Ensure minimum concrete cover and bar spacing are in accordance with durability and detailing tables (cover and spacing provisions in Section 3.3 and 3.12). 3. Verify bar diameters and bends/hooks satisfy anchorage requirements to prevent slip and longitudinal splitting. 4. Improve concrete quality (workability, compaction) to achieve good bond, following construction and workmanship clauses in Part 1, Section 6. 5. If necessary, redesign anchorage regions with additional confinement (closely spaced links) to enhance bond performance.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "8",
        crackType: "Tension Cracks",
        symptoms: "Vertical cracks through full depth, perpendicular to tension force",
        classification: "Major",
        effectPercentage: 22,
        procedure: "1. Identify sections subjected to direct tension (e.g. tie members, wall panels) and compute design axial tension using ULS combinations. 2. Design longitudinal reinforcement so that steel area satisfies tension design and minimum reinforcement requirements for crack control (Section 3.12). 3. Check reinforcement distribution and spacing so that crack widths under service load remain within BS 8110‑2 limits (typically 0.2–0.3 mm depending on exposure). 4. Provide adequate cover and bar diameter consistent with crack‑width control recommendations and durability tables. 5. Where crack width is still high, use more smaller‑diameter bars at closer spacing along the tension zone.",
        depthRange: "30-200mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 4.0 }
    },
    {
        id: "9",
        crackType: "Diagonal Tension Cracks",
        symptoms: "Inclined cracks combining flexure and shear effects",
        classification: "Major",
        effectPercentage: 25,
        procedure: "1. Evaluate combined flexure and shear at critical regions of beams where diagonal tension cracks form; compute simultaneous bending moment and shear force using ULS combinations. 2. Check flexural design and shear design, ensuring both Mu and Vu are within capacity. 3. Provide adequate flexural tension reinforcement and shear links designed per Cl. 3.4.4 and 3.4.5 so that combined demand is within design envelopes. 4. Ensure links are properly anchored around longitudinal bars and spaced closely in high‑shear zones to control inclined cracking. 5. Re‑check crack widths at serviceability using BS 8110‑2 if diagonal cracking is serviceability‑critical.",
        depthRange: "35-220mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 4.5 }
    },
    {
        id: "10",
        crackType: "Support Settlement Cracks",
        symptoms: "Vertical cracks at beam supports, widest at top",
        classification: "Major",
        effectPercentage: 20,
        procedure: "1. Assess potential differential support settlement from geotechnical data and structural analysis (foundation and frame analysis guidance in Part 1, Section 2). 2. Detail beams and slabs with movement/expansion joints at appropriate locations as permitted by BS 8110 deformation and movement clauses (e.g. joint recommendations and robustness clauses). 3. Ensure supports and foundations are designed with adequate stiffness and bearing capacity to limit settlement within acceptable limits. 4. Provide additional top/bottom reinforcement at supports (negative and positive moment regions) to accommodate redistribution and cracking due to small settlements. 5. For large predicted movements, use bearing devices or sliding supports to relieve restraint and avoid severe cracking, consistent with movement and robustness provisions.",
        depthRange: "25-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.4, maxWidth: 5.0 }
    },
    {
        id: "11",
        crackType: "Plastic Shrinkage Cracks",
        symptoms: "Random parallel cracks, 1-2mm wide on fresh concrete surface",
        classification: "Minor",
        effectPercentage: 3,
        procedure: "1. Identify conditions likely to cause rapid evaporation (high temperature, wind, low humidity) and apply curing provisions in BS 8110‑1, Section 6 (curing and protection). 2. Use proper early‑age curing methods (water spray, wet coverings, curing compounds) as soon as finishing is completed, for at least the minimum 7‑day period recommended. 3. Provide windbreaks, sunshades or fog sprays to limit surface evaporation during placing and finishing. 4. Adjust mix (e.g. reduce w/c ratio within code limits) and placement procedures to reduce bleeding and plastic settlement per workmanship clauses. 5. Limit large unreinforced areas by providing distributed reinforcement or control joints in slabs where appropriate.",
        depthRange: "20-50mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "12",
        crackType: "Drying Shrinkage Cracks",
        symptoms: "Random pattern, perpendicular to restraint direction",
        classification: "Minor",
        effectPercentage: 5,
        procedure: "1. Use BS 8110 mix design guidance to limit w/c ratio and excessive paste content that increase drying shrinkage. 2. Provide adequate curing to reduce early moisture loss (Section 6 curing provisions). 3. Introduce properly detailed control/contraction joints at calculated spacings in slabs and walls to accommodate long‑term shrinkage movement. 4. Provide minimum and distributed reinforcement for crack control as required in Section 3.12 for slabs, walls and other restrained members. 5. Avoid strong restraints (rigid connections) without joints where large volume change is expected, following movement and restraint guidance in robustness clauses.",
        depthRange: "10-100mm",
        detectionCriteria: { pattern: "random", minWidth: 0.05, maxWidth: 1.5 }
    },
    {
        id: "13",
        crackType: "Early Thermal Contraction Cracks",
        symptoms: "Map pattern cracks in mass concrete sections",
        classification: "Minor",
        effectPercentage: 8,
        procedure: "1. For mass concrete or thick sections, estimate temperature rise and gradients using guidance in BS 8110‑2 on thermal effects and Part 1 Section 3.11. 2. Use low‑heat cement or blend, staged placing and insulation to limit peak temperature and temperature differential (commonly targeted < about 20°C). 3. Provide suitable reinforcement to control cracking due to restraint of cooling, as indicated in thermal cracking recommendations (minimum steel and spacing). 4. Apply appropriate curing and gradual cooling (e.g. formwork insulation, delayed stripping) to avoid rapid temperature drops. 5. If necessary, introduce construction joints to reduce member dimensions and internal restraints.",
        depthRange: "15-80mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "14",
        crackType: "Long-term Drying Shrinkage Cracks",
        symptoms: "Fine surface cracks appearing months after casting",
        classification: "Minor",
        effectPercentage: 4,
        procedure: "1. Limit w/c ratio and cement content within BS 8110 mix design recommendations to reduce long‑term shrinkage. 2. Provide extended curing (at least 7 days or as appropriate) to reduce early‑age drying and improve microstructure. 3. Detail sufficient distributed reinforcement in slabs and walls according to Section 3.12 to control crack widths over time. 4. Provide joints or flexible connections where different parts of the structure will experience differential shrinkage. 5. Check serviceability crack widths at long‑term load using BS 8110‑2 guidance on creep and shrinkage.",
        depthRange: "5-60mm",
        detectionCriteria: { pattern: "random", minWidth: 0.05, maxWidth: 1.0 }
    },
    {
        id: "15",
        crackType: "Autogenous Shrinkage Cracks",
        symptoms: "Internal cracks in high-strength concrete, minimal surface signs",
        classification: "Minor",
        effectPercentage: 5,
        procedure: "1. Recognise high‑strength, low w/c concrete as susceptible and apply BS 8110 material and mix design recommendations for such mixes. 2. Use shrinkage‑reducing admixtures or internal curing (e.g. lightweight aggregates) consistent with BS 8110 durability and materials guidance. 3. Provide sufficient distributed reinforcement to limit crack width in high‑strength members (Section 3.12). 4. Maintain good curing practice even though shrinkage is largely internal, as recommended in Section 6. 5. Where necessary, adjust member thickness or joint layout to reduce restraint to volume change.",
        depthRange: "10-50mm",
        detectionCriteria: { pattern: "random", minWidth: 0.01, maxWidth: 1.0 }
    },
    {
        id: "16",
        crackType: "Thermal Expansion Cracks",
        symptoms: "Wide cracks at restraints, horizontal or vertical",
        classification: "Minor",
        effectPercentage: 10,
        procedure: "1. Estimate temperature‑induced movements over the structural length using BS 8110 thermal movement coefficients and consider them in global analysis. 2. Provide expansion joints at code‑recommended spacings or as dictated by analysis so that thermal expansion does not cause excessive restraint. 3. Detail reinforcement at joints and ends to maintain integrity while allowing movement (dowels, joint reinforcement). 4. Use surface treatments or insulation where large temperature swings are expected. 5. Check that crack widths due to residual restraint are within BS 8110‑2 serviceability limits.",
        depthRange: "20-120mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.5, maxWidth: 5.0 }
    },
    {
        id: "17",
        crackType: "Hot Weather Cracks",
        symptoms: "Rapid shallow cracks during high temperature placement",
        classification: "Minor",
        effectPercentage: 5,
        procedure: "1. Follow hot‑weather concreting guidance in Section 6 (placing and curing) to limit concrete temperature at placement (e.g. < about 32°C). 2. Cool mixing water and/or aggregates, and avoid placing during peak heat where possible. 3. Use windbreaks, sunshades and rapid post‑finishing curing to reduce evaporation and plastic cracking. 4. Adjust mix (set‑controlling admixtures) within BS 8110 materials rules to avoid very rapid setting and shrinkage. 5. Limit large, thin unreinforced surfaces by providing minimum distributed reinforcement per Section 3.12.",
        depthRange: "10-40mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "18",
        crackType: "Cold Weather Cracks",
        symptoms: "Surface cracks from freezing before adequate strength gain",
        classification: "Minor",
        effectPercentage: 7,
        procedure: "1. Apply cold‑weather concreting provisions in Section 6 to ensure concrete temperature is maintained above the minimum (often > about 5°C) until sufficient strength is gained. 2. Use insulated formwork, heating, or blankets to prevent early‑age freezing. 3. Adjust mix (e.g. accelerators, lower slump) within BS 8110 materials limits to obtain adequate early strength. 4. Avoid rapid temperature cycling during early ages to prevent thermal cracking. 5. Maintain curing regime until the specified curing time or strength is achieved.",
        depthRange: "15-70mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "19",
        crackType: "Differential Temperature Cracks",
        symptoms: "Cracks between core and surface of mass concrete",
        classification: "Major",
        effectPercentage: 15,
        procedure: "1. For thick/mass concrete, calculate internal vs surface temperature history using BS 8110 thermal guidance (Part 1 Cl. 3.11 and Part 2 thermal sections). 2. Limit temperature gradient (e.g. to about 20°C) by using low‑heat cement, pre‑cooling materials, pipe cooling or staged pours. 3. Insulate formwork and control stripping time so cooling is gradual. 4. Provide distributed reinforcement sized and spaced in accordance with crack‑control provisions to resist tensile stresses from restrained temperature gradients. 5. Introduce construction joints or divide large pours into smaller blocks when necessary to reduce restraint.",
        depthRange: "30-200mm",
        detectionCriteria: { pattern: "random", minWidth: 0.3, maxWidth: 4.0 }
    },
    {
        id: "20",
        crackType: "Freeze-Thaw Cracks",
        symptoms: "Surface scaling and map cracking from ice formation",
        classification: "Minor",
        effectPercentage: 13,
        procedure: "1. Identify exposure conditions (freeze–thaw cycles, de‑icing salts) and select durability class and cover from BS 8110 durability tables. 2. Use air‑entrained concrete with the recommended air content (e.g. about 4–6%) for freeze–thaw resistance, in line with BS 8110 material guidance. 3. Provide adequate concrete quality (low w/c ratio, proper compaction and curing) as required in Section 6. 4. Ensure correct cover and detailing so reinforcement is protected from moisture ingress and freeze‑thaw damage. 5. Provide good surface drainage so water does not pond and freeze on the concrete surface.",
        depthRange: "5-50mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.1, maxWidth: 3.0 }
    },
    {
        id: "21",
        crackType: "Corrosion-Induced Longitudinal Cracks",
        symptoms: "Cracks parallel to rebars with rust staining",
        classification: "Major",
        effectPercentage: 25,
        procedure: "1. Classify exposure (e.g. mild, moderate, severe, marine) and select durability class and nominal cover from BS 8110 durability tables (Part 1, Section 3.3). 2. Ensure minimum cover to reinforcement satisfies the table for the exposure class and member type, considering bar size and fire requirements. 3. Specify adequate concrete quality (minimum strength class, low w/c ratio) according to the same durability provisions. 4. Detail reinforcement to avoid congestion that prevents proper compaction and can lead to poor cover and corrosion. 5. Apply good construction practice (compaction, curing, crack control) under Section 6 so that permeability is low and steel remains protected.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.5, maxWidth: 5.0 }
    },
    {
        id: "22",
        crackType: "Corrosion Spalling Cracks",
        symptoms: "Delamination with exposed corroded steel, rust visible",
        classification: "Major",
        effectPercentage: 30,
        procedure: "1. Identify zones with corrosion‑induced damage; remove all loose, delaminated and contaminated concrete to sound material following good repair practice aligned with BS 8110 durability philosophy. 2. Clean reinforcement to remove rust and assess residual bar cross‑section; replace or supplement bars if area loss is significant relative to design. 3. Re‑establish required cover and durability by using repair mortars/concretes compatible with original design strength and exposure class. 4. Where appropriate, use corrosion‑inhibiting systems or coatings compatible with BS 8110 durability assumptions. 5. Improve detailing and surface protection (coatings, membranes) so future ingress of chlorides and moisture is limited.",
        depthRange: "30-200mm",
        detectionCriteria: { pattern: "complex", minWidth: 2.0, maxWidth: 20.0 }
    },
    {
        id: "23",
        crackType: "Chloride-Induced Corrosion Cracks",
        symptoms: "Network of cracks in marine/de-icing salt exposure",
        classification: "Major",
        effectPercentage: 28,
        procedure: "1. Determine chloride exposure level (e.g. marine spray, de‑icing salts) and assign appropriate exposure/durability class as per BS 8110 tables. 2. Specify low w/c ratio (e.g. ≤ about 0.50 or lower for severe exposure) and increased strength class to reduce permeability, in line with durability guidance. 3. Increase nominal cover to reinforcement as required for chloride‑prone environments (marine, coastal) from the cover tables. 4. Detail crack‑control reinforcement and joints so crack widths are limited to BS 8110‑2 serviceability limits, reducing direct chloride ingress. 5. Consider surface sealers, waterproofing membranes, or cathodic protection where exposure is extreme, consistent with BS 8110 durability philosophy.",
        depthRange: "25-180mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.5, maxWidth: 6.0 }
    },
    {
        id: "24",
        crackType: "Carbonation-Induced Cracks",
        symptoms: "Fine cracks with loss of alkalinity, no rust initially",
        classification: "Major",
        effectPercentage: 20,
        procedure: "1. Identify exposure class where carbonation is significant (e.g. external sheltered concrete) and select appropriate cover and strength class from durability tables. 2. Use dense, low w/c concrete and good curing practices (Section 6) to reduce permeability and slow carbonation depth. 3. Provide adequate cover to reinforcement according to BS 8110 (nominal cover not less than tabulated values for the given environment). 4. Control crack widths by complying with reinforcement minima and spacing rules in Section 3.12 and BS 8110‑2 crack‑width checks. 5. Apply protective coatings or finishes where necessary to limit CO₂ ingress in highly aggressive urban/industrial environments.",
        depthRange: "15-120mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "25",
        crackType: "Stray Current Corrosion Cracks",
        symptoms: "Irregular pattern near electrical installations",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. Identify structures near DC rail systems, cathodic protection installations or other sources of stray currents. 2. As far as practical, electrically isolate reinforcement from sources of stray current using insulating details at interfaces and supports. 3. Provide adequate cover and high‑quality concrete as per BS 8110 durability tables to limit ionic conductivity and moisture paths. 4. Where necessary, integrate controlled cathodic protection systems designed so they do not accelerate corrosion in unintended areas. 5. Maintain joints and coatings in good condition so electrolyte continuity around reinforcement is minimized.",
        depthRange: "20-140mm",
        detectionCriteria: { pattern: "random", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "26",
        crackType: "Formwork Movement Cracks",
        symptoms: "Irregular pattern, no specific direction, near edges",
        classification: "Minor",
        effectPercentage: 10,
        procedure: "1. Design and detail formwork to be sufficiently stiff and strong to limit deflection and movement under fresh concrete pressures, in accordance with BS 8110 construction guidance (Section 6). 2. Plan the location and sequence of pours to minimize differential movement of shutters and supports. 3. Provide adequate propping, bracing and tying of formwork, checking against expected load and vibration from compaction. 4. Ensure proper compaction without over‑vibration that could increase form pressure or cause segregation. 5. Inspect during concreting; correct any formwork movement promptly and repair local surface defects if they occur.",
        depthRange: "10-80mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 3.0 }
    },
    {
        id: "27",
        crackType: "Early Formwork Removal Cracks",
        symptoms: "Sagging cracks in slabs/beams from premature stripping",
        classification: "Major",
        effectPercentage: 22,
        procedure: "1. Refer to BS 8110 recommendations for minimum striking times and strength at demoulding/reshoring for different spans and conditions (Section 6 – striking and removal of formwork). 2. Confirm in‑situ concrete has reached the specified proportion of characteristic strength before removing formwork or props. 3. Where early removal is unavoidable, provide additional temporary propping to support self‑weight and construction loads until the structure can carry them safely. 4. Limit early applied loads (storage of materials, construction plant) according to the stage‑by‑stage capacity. 5. For damaged members, assess residual capacity and design strengthening/repair if required, following BS 8110 design principles.",
        depthRange: "30-200mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.5, maxWidth: 5.0 }
    },
    {
        id: "28",
        crackType: "Plastic Settlement Cracks",
        symptoms: "Cracks over reinforcement bars, parallel to top steel",
        classification: "Minor",
        effectPercentage: 7,
        procedure: "1. Ensure adequate cover over bars and avoid excessive depth of fresh concrete above congested reinforcement to reduce settlement differentials (detailing per Section 3.12). 2. Use proper compaction to remove entrapped air without excessive vibration that may cause segregation. 3. Consider re‑vibration at appropriate time to close settlement cracks above reinforcement where code and project specifications permit. 4. Optimize mix design (bleeding, cohesion) within BS 8110 materials guidance to reduce plastic settlement tendency. 5. Maintain early curing (spray, coverings) to prevent rapid surface stiffening while deeper concrete is still settling.",
        depthRange: "10-50mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 2.5 }
    },
    {
        id: "29",
        crackType: "Segregation Cracks",
        symptoms: "Irregular voids and weak zones with visible aggregate separation",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. Follow BS 8110 recommendations for mix proportioning so that segregation is minimized (suitable aggregate grading, limited slump, adequate cohesion). 2. Avoid dropping concrete from excessive heights or discharging at a single point that causes coarse aggregate roll‑down. 3. Use appropriate vibration (neither too little nor too much) to ensure uniform compaction without segregation as per Section 6. 4. Plan placing sequence (layers, travelling chutes, pumps) to keep mix uniform throughout the member length and depth. 5. Remove and replace severely segregated concrete zones if detected, restoring full cross‑section and cover.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.5, maxWidth: 10.0 }
    },
    {
        id: "30",
        crackType: "Construction Joint Cracks",
        symptoms: "Cracks at cold joints between pours",
        classification: "Minor",
        effectPercentage: 8,
        procedure: "1. Limit the number of construction joints and decide their locations during design/temporary works planning as recommended in BS 8110‑1 Section 6.2 (construction joints). 2. Form joints at positions of low shear or flexure where possible and at right angles to the main direction of stress. 3. Prepare the joint surface by roughening and cleaning to achieve good aggregate interlock and bond, following the methods described (retarded surface, brushing, sand‑blasting). 4. Use suitable bonding grout or slurry at the joint immediately prior to placing the next lift to enhance bond. 5. Ensure thorough compaction of new concrete against the old surface to prevent voids or planes of weakness that lead to cracking or slip.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.1, maxWidth: 4.0 }
    },
    {
        id: "31",
        crackType: "Honeycombing Surface Cracks",
        symptoms: "Voids exposing coarse aggregate, porous appearance",
        classification: "Minor",
        effectPercentage: 14,
        procedure: "1. Review mix design to ensure adequate workability and passing ability for the member geometry and reinforcement congestion, in line with BS 8110 material guidance. 2. Improve placing procedures to avoid blocked areas (use smaller aggregate or reposition bars if compliant with detailing rules). 3. Apply systematic vibration (internal or external) consistent with Section 6, ensuring all parts of the formwork are adequately compacted. 4. Seal small honeycombed areas with suitable repair mortars; for deeper honeycombing, remove loose material and re‑cast to restore integrity and cover. 5. Enhance quality control (slump checks, supervision) so honeycombing is prevented in future pours.",
        depthRange: "10-80mm",
        detectionCriteria: { pattern: "complex", minWidth: 1.0, maxWidth: 15.0 }
    },
    {
        id: "32",
        crackType: "Over-Finishing Cracks (Crazing)",
        symptoms: "Fine network cracks resembling spider web, <3mm deep",
        classification: "Minor",
        effectPercentage: 2,
        procedure: "1. Avoid prolonged steel‑trowel finishing that brings excessive paste to the surface, following BS 8110 guidance on finishing practice. 2. Do not start final trowelling while bleed water is still on the surface; wait until it has evaporated or been absorbed. 3. Use appropriate curing immediately after finishing (water, curing compounds, coverings) to limit rapid drying of the thin surface layer. 4. Consider moderate surface textures or broom finishes in non‑architectural areas instead of mirror‑smooth finishes that are more prone to crazing. 5. Keep w/c ratio and cement content within BS 8110 limits to reduce surface shrinkage.",
        depthRange: "1-5mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.01, maxWidth: 0.5 }
    },
    {
        id: "33",
        crackType: "Delayed Finishing Cracks",
        symptoms: "Random surface cracks from late troweling operations",
        classification: "Minor",
        effectPercentage: 4,
        procedure: "1. Time finishing operations so they are carried out after bleed water has disappeared but before concrete has stiffened excessively, as indicated in BS 8110 Section 6. 2. Avoid reworking the surface after initial set, which can tear the surface layer and create weak planes. 3. Use appropriate tools and sequences (bull‑floating, then trowelling) consistent with the setting characteristics of the mix. 4. Immediately cure the surface after the final finishing pass, following the curing durations stipulated in the code. 5. Adjust mix or construction schedule if setting is too fast or too slow for proper finishing windows.",
        depthRange: "5-30mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 1.0 }
    },
    {
        id: "34",
        crackType: "Inadequate Curing Cracks",
        symptoms: "Surface crazing and shrinkage from moisture loss",
        classification: "Minor",
        effectPercentage: 7,
        procedure: "1. Apply curing methods recommended by BS 8110‑1 Section 6.2 (water curing, coverings, curing compounds) as soon as practical after finishing. 2. Maintain curing for at least the minimum period given (often at least 7 days for normal concrete) or as required for the specific mix and exposure. 3. Protect concrete surfaces from sun, wind and rapid temperature changes during early age. 4. For slabs and exposed surfaces, avoid early removal of curing membranes or coverings. 5. Improve site quality control and method statements so curing is consistently implemented on all pours.",
        depthRange: "5-50mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 1.5 }
    },
    {
        id: "35",
        crackType: "Rapid Drying Cracks",
        symptoms: "Fine parallel cracks from wind/sun exposure",
        classification: "Minor",
        effectPercentage: 5,
        procedure: "1. Identify conditions that cause high evaporation rates (wind, low humidity, high temperature) and counter them using windbreaks, shading and adjusted pouring time. 2. Use curing compounds, water spray, or wet coverings immediately after finishing in line with Section 6 curing guidance. 3. Adjust mix design (within BS 8110 limits) to reduce excessive bleeding and surface water that can delay effective curing. 4. Limit large unreinforced areas by providing minimum distributed reinforcement required for crack control. 5. Where possible, plan construction sequence to avoid casting thin surfaces during peak drying periods.",
        depthRange: "5-40mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.1, maxWidth: 1.0 }
    },
    {
        id: "36",
        crackType: "Alkali-Silica Reaction (ASR) Cracks",
        symptoms: "Map cracking pattern, gel exudation visible",
        classification: "Major",
        effectPercentage: 25,
        procedure: "1. Test aggregates for alkali–silica reactivity following BS and project specifications before selection. 2. Limit total alkali content of the concrete (e.g. using low‑alkali cement or supplementary cementitious materials) in accordance with guidance used with BS 8110. 3. Avoid using highly reactive aggregates in structural concrete designed to BS 8110, or restrict their use to conditions where ASR is not critical. 4. Ensure good detailing, drainage and waterproofing so that structures are not continuously saturated, which promotes ASR. 5. For existing structures, monitor expansion and consider remedial measures (surface sealing, load reduction, strengthening) if ASR is diagnosed.",
        depthRange: "20-180mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.5, maxWidth: 5.0 }
    },
    {
        id: "37",
        crackType: "Alkali-Carbonate Reaction Cracks",
        symptoms: "Expansion cracks with carbonate aggregate",
        classification: "Major",
        effectPercentage: 29,
        procedure: "1. Identify carbonate aggregates with potential reactivity by testing before use in structural concrete. 2. Avoid using reactive carbonate aggregates in BS 8110‑designed concrete where ACR risk is identified. 3. If use cannot be avoided, control mix alkalis and exposure conditions (moisture) as far as practical, consistent with general durability principles. 4. Provide good surface protection and drainage to limit continuous wetting. 5. Inspect and monitor structures with known reactive aggregates and plan strengthening or replacement if expansion becomes critical.",
        depthRange: "25-200mm",
        detectionCriteria: { pattern: "random", minWidth: 0.5, maxWidth: 6.0 }
    },
    {
        id: "38",
        crackType: "Sulfate Attack Internal Cracks",
        symptoms: "Ettringite expansion, white deposits visible",
        classification: "Major",
        effectPercentage: 21,
        procedure: "1. Determine sulfate exposure class from soil and groundwater tests and classify aggressiveness according to durability guidance aligned with BS 8110. 2. Use sulfate‑resisting cement or appropriate blended cement where required by exposure class, ensuring compatibility with BS 8110 design assumptions. 3. Limit total sulfate content in mix constituents per referenced material standards in BS 8110 (cement and aggregate specifications). 4. Provide appropriate concrete quality (strength, low w/c, adequate cover) for the exposure class. 5. Use proper curing and joint detailing to minimize permeability and ingress of aggressive solutions.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.3, maxWidth: 4.0 }
    },
    {
        id: "39",
        crackType: "Sulfate Attack External Cracks",
        symptoms: "Surface deterioration in sulfate-rich soil/water",
        classification: "Major",
        effectPercentage: 25,
        procedure: "1. As for internal attack, assess external sulfate exposure (soil, groundwater) and assign durability/ exposure class. 2. Select concrete type (sulfate‑resisting cement, blended cements) and strength class appropriate to the exposure. 3. Provide adequate cover and high‑quality, well‑compacted concrete to limit penetration of sulfate‑bearing water. 4. Apply protective membranes or coatings on surfaces in contact with aggressive soils or waters where feasible. 5. Ensure good drainage around foundations and below slabs to reduce standing sulfate solutions at the concrete surface.",
        depthRange: "15-140mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.5, maxWidth: 8.0 }
    },
    {
        id: "40",
        crackType: "Delayed Ettringite Formation Cracks",
        symptoms: "Late expansion cracks in heat-cured concrete",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. Recognise that very high curing temperatures in early age can lead to delayed ettringite formation; consider this in heat‑cured or massive elements. 2. Limit peak curing temperature (often cited < about 70°C) and temperature differentials (about 20°C) by selecting appropriate cement type, limiting cement content and controlling curing regime. 3. For precast or heat‑treated elements, specify controlled curing cycles within these temperature limits. 4. Use proper detailing, cover and quality control to minimize cracking pathways for moisture ingress. 5. In existing structures suspected of DEF, monitor cracking and, if necessary, carry out structural assessment and strengthening or replacement.",
        depthRange: "20-160mm",
        detectionCriteria: { pattern: "random", minWidth: 0.2, maxWidth: 4.0 }
    },
    {
        id: "41",
        crackType: "Acid Attack Cracks",
        symptoms: "Surface erosion and cracking from acidic exposure",
        classification: "Major",
        effectPercentage: 20,
        procedure: "1. Identify exposure to acidic environments (industrial effluents, acidic soils) and classify durability requirements using BS 8110 exposure guidance. 2. Select dense, low‑permeability concrete (low w/c, suitable cement type) within BS 8110 materials limits to reduce acid penetration. 3. Provide adequate cover as per durability tables (Part 1, Section 3.3) and ensure full compaction and curing to minimize porosity. 4. Apply protective linings or coatings (e.g. resin, tiles) to surfaces directly exposed to acidic media, consistent with BS 8110 durability philosophy. 5. Manage drainage and chemical containment so aggressive liquids do not remain in permanent contact with structural concrete.",
        depthRange: "10-100mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.5, maxWidth: 5.0 }
    },
    {
        id: "42",
        crackType: "Chloride Attack Cracks",
        symptoms: "Deterioration in marine/de-icing environments",
        classification: "Major",
        effectPercentage: 24,
        procedure: "1. Evaluate chloride exposure (e.g. marine sub‑ and splash‑zones, de‑icing salts) and select exposure class from BS 8110 durability tables. 2. Limit chloride content in concrete (from cement, admixtures, water) according to maximum percentages by cement weight referred to with BS 8110. 3. Specify low w/c ratio and increased concrete strength to reduce permeability in chloride environments. 4. Increase cover and control crack widths using reinforcement detailing and BS 8110‑2 crack‑width checks so reinforcement remains protected. 5. Use surface sealers, membranes or corrosion‑resistant reinforcement (e.g. coated bars) where exposure is severe.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "43",
        crackType: "Crazing Network Cracks",
        symptoms: "Hexagonal pattern, surface only, <3mm deep",
        classification: "Minor",
        effectPercentage: 2,
        procedure: "1. Avoid over‑trowelling and excessive paste at the surface as cautioned in BS 8110 Section 6 on finishing. 2. Do not finish while bleed water is present; wait for proper surface stiffening before final trowelling. 3. Keep w/c ratio and cement content within BS 8110 recommended limits to reduce surface shrinkage. 4. Apply adequate curing immediately after finishing (curing compounds, wet coverings) to prevent rapid surface drying. 5. Use appropriate surface texture rather than mirror‑smooth finishes where crazing would be critical.",
        depthRange: "1-3mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.01, maxWidth: 0.3 }
    },
    {
        id: "44",
        crackType: "Crusting Cracks",
        symptoms: "Deeper than crazing, 5-10mm, from surface drying",
        classification: "Minor",
        effectPercentage: 5,
        procedure: "1. Limit evaporation during placing and finishing by using windbreaks, sunshades, and scheduling pours outside peak drying periods. 2. Avoid starting finishing operations when only the top has stiffened and deeper concrete remains plastic; follow timing guidance in Section 6. 3. Apply fog spray or light misting during finishing in hot/dry conditions where allowed, to keep surface workable without adding excess water. 4. Commence curing (water, coverings, compounds) immediately after final finishing. 5. Adjust mix design (cohesion, bleeding) within BS 8110 materials guidance to avoid severe crust formation.",
        depthRange: "5-15mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 1.0 }
    },
    {
        id: "45",
        crackType: "Blistering Surface Cracks",
        symptoms: "Raised areas that crack and delaminate",
        classification: "Minor",
        effectPercentage: 7,
        procedure: "1. Avoid sealing the surface by early, aggressive power‑trowelling while bleed water or air is still below the surface. 2. Ensure adequate, but not excessive, vibration so air can escape and does not become trapped beneath the surface layer. 3. Level and compact the surface with initial floating, then allow sufficient time before final power finishing. 4. Use proper curing without trapping free water under impermeable coverings in the first hours. 5. For repair, remove blisters and weak surface patches and reinstate with bonded repair materials.",
        depthRange: "3-20mm",
        detectionCriteria: { pattern: "random", minWidth: 1.0, maxWidth: 5.0 }
    },
    {
        id: "46",
        crackType: "Scaling Surface Cracks",
        symptoms: "Flaking of surface layer, <10mm deep",
        classification: "Minor",
        effectPercentage: 8,
        procedure: "1. For freeze–thaw and de‑icing exposure, adopt appropriate durability class and air‑entrained concrete with recommended air content. 2. Limit w/c ratio and ensure good compaction and curing to produce dense, durable surface concrete. 3. Avoid early application of de‑icing salts to young concrete; follow curing and protection practices in Section 6. 4. Provide adequate surface slope and drainage to prevent ponding water that can freeze. 5. For damaged surfaces, remove loose scaled layers and apply overlays or surface repairs with compatible durable materials.",
        depthRange: "2-10mm",
        detectionCriteria: { pattern: "complex", minWidth: 2.0, maxWidth: 20.0 }
    },
    {
        id: "47",
        crackType: "Spalling Cracks",
        symptoms: "Breaking away of concrete chunks, exposing aggregate",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. Check cover requirements per exposure class and member type to ensure reinforcement is not too close to the surface. 2. Use dense, well‑cured concrete so moisture and chlorides do not easily reach reinforcement. 3. Provide proper crack‑control reinforcement and detailing (Section 3.12) so wide cracks do not develop and promote corrosion. 4. In aggressive exposure, consider surface coatings or water‑repellent treatments to further limit ingress. 5. For existing spalling, remove loose concrete, treat reinforcement and restore cover using repair mortars designed to BS 8110 durability principles.",
        depthRange: "15-120mm",
        detectionCriteria: { pattern: "complex", minWidth: 5.0, maxWidth: 50.0 }
    },
    {
        id: "48",
        crackType: "Delamination Cracks",
        symptoms: "Horizontal separation parallel to surface",
        classification: "Major",
        effectPercentage: 21,
        procedure: "1. Avoid finishing over bleed water or entrapped air by following the finishing timing recommendations of BS 8110 Section 6. 2. Ensure adequate vibration so fresh concrete fully bonds to underlying layers and reinforcing steel. 3. For toppings or overlays, clean and roughen the substrate and apply bonding grout as required by construction joint guidance. 4. Maintain proper curing to ensure uniform strength development through the depth. 5. Remove delaminated regions and re‑bond with suitable repair systems where delamination has occurred.",
        depthRange: "10-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 1.0, maxWidth: 10.0 }
    },
    {
        id: "49",
        crackType: "Pop-Out Cracks",
        symptoms: "Conical depressions from aggregate expansion",
        classification: "Minor",
        effectPercentage: 4,
        procedure: "1. Test aggregates for soundness and freeze–thaw resistance before use, as recommended for durable concrete with BS 8110. 2. Avoid unsound or highly absorptive coarse particles in exposed concrete surfaces. 3. Use air‑entrained, low w/c concrete and good curing in freeze–thaw environments. 4. Provide adequate cover and avoid exposing large aggregate particles at the surface during finishing. 5. Repair individual pop‑outs by removing loose material and patching with compatible repair mortar if required.",
        depthRange: "5-40mm",
        detectionCriteria: { pattern: "random", minWidth: 2.0, maxWidth: 15.0 }
    },
    {
        id: "50",
        crackType: "Dusting Surface Cracks",
        symptoms: "Weak friable surface with fine cracks",
        classification: "Minor",
        effectPercentage: 5,
        procedure: "1. Ensure adequate cement content and strength class in accordance with BS 8110 materials tables; avoid under‑cemented mixes. 2. Prevent re‑tempering or adding water to the surface during finishing, which weakens the top layer. 3. Apply proper curing to promote good surface strength (no early drying). 4. Avoid placing concrete on dusty, absorbent or frozen bases without proper preparation. 5. For dusting surfaces, apply surface hardeners or thin overlays compatible with structural design and durability.",
        depthRange: "1-10mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.01, maxWidth: 0.5 }
    },
    {
        id: "51",
        crackType: "Re-Entrant Corner Cracks",
        symptoms: "Diagonal cracks from corners/openings radiating outward",
        classification: "Minor",
        effectPercentage: 10,
        procedure: "1. Identify internal corners, openings and re‑entrant details in slabs/walls where stress concentrations occur. 2. Place diagonal corner reinforcement at about 45° across corners as recommended in detailing practice consistent with BS 8110 rules. 3. Provide contraction or movement joints where significant restraint is expected at openings. 4. Ensure adequate distributed reinforcement around penetrations, maintaining minimum steel ratios and spacing from Section 3.12. 5. Where large movements are anticipated, use suitable waterstops and joint details to allow opening without uncontrolled cracking.",
        depthRange: "10-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "52",
        crackType: "Edge Cracks (Slab)",
        symptoms: "Parallel to slab edges, within 0.5m of perimeter",
        classification: "Minor",
        effectPercentage: 8,
        procedure: "1. Thicken slab edges or provide edge beams where design analysis indicates high bending or shear near the perimeter. 2. Provide additional edge reinforcement (top and bottom) as required by slab design and detailing rules. 3. Control shrinkage and thermal movements by providing perimeter joints or saw‑cut contraction joints at recommended spacing. 4. Ensure adequate bearing and sub‑base support along slab edges to limit differential settlement. 5. Use adequate cover and durability measures for exposed slab edges.",
        depthRange: "15-80mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "53",
        crackType: "Corner Pop Cracks",
        symptoms: "Wedge-shaped cracks at slab corners",
        classification: "Minor",
        effectPercentage: 6,
        procedure: "1. For isolated slab corners, provide diagonal reinforcement at each corner in accordance with detailing practice for corners and re‑entrant regions. 2. Introduce contraction joints so that slab corners can move independently under temperature/shrinkage without tearing away. 3. Avoid restraint of corners by fixed supports or rigid adjoining constructions. 4. Check sub‑base and support conditions at corners to avoid differential settlement. 5. Ensure durable concrete and cover at exposed corners to reduce deterioration.",
        depthRange: "10-60mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 4.0 }
    },
    {
        id: "54",
        crackType: "Joint Reflection Cracks",
        symptoms: "Cracks above underlying joints in overlays",
        classification: "Minor",
        effectPercentage: 10,
        procedure: "1. Identify existing joints or cracks in the underlying slab or base before casting overlays. 2. Either align new joints in the overlay directly above underlying joints, or provide crack isolation/relief layers in accordance with accepted practice. 3. Prepare substrate (cleaning, roughening) and use suitable bonding systems consistent with BS 8110 construction joint guidance, while considering movement. 4. Provide adequate overlay thickness and reinforcement to control new cracking. 5. Maintain drainage to prevent water accumulation at joints that can exacerbate movements.",
        depthRange: "5-50mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "55",
        crackType: "Map Cracking Pattern",
        symptoms: "Interconnected random cracks forming map-like pattern",
        classification: "Minor",
        effectPercentage: 8,
        procedure: "1. Limit shrinkage and thermal gradients through mix design (w/c ratio, cement type) and curing practices laid out in BS 8110 Section 6. 2. Provide adequate distributed reinforcement for crack control in slabs/walls as per minimum steel and spacing requirements in Section 3.12. 3. Use control joints at suitable spacing to relieve restraint to volume change. 4. Ensure appropriate cover and durability measures for the exposure class. 5. Where map cracking is caused by chemical reactions (e.g. ASR), address material causes as in items 36–37.",
        depthRange: "5-60mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "56",
        crackType: "Random Cracking",
        symptoms: "No specific pattern, distributed throughout element",
        classification: "Minor",
        effectPercentage: 12,
        procedure: "1. Review structural analysis to confirm member sizes and reinforcement are adequate for all load cases and restraint conditions. 2. Check that minimum reinforcement and spacing rules for crack control in Section 3.12 have been followed throughout. 3. Improve concrete quality and curing (Section 6) to reduce shrinkage and early‑age cracking. 4. Provide joints or details to accommodate differential movements where the structure is highly restrained. 5. Investigate environmental or chemical causes (temperature, moisture, aggressive agents) and address them as needed.",
        depthRange: "10-80mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 3.0 }
    },
    {
        id: "57",
        crackType: "Pattern Cracking (Regular Grid)",
        symptoms: "Uniform spacing cracks in grid pattern",
        classification: "Minor",
        effectPercentage: 9,
        procedure: "1. Evaluate reinforcement distribution; regular grid cracking often indicates insufficient or poorly distributed reinforcement relative to restraint. 2. Increase or redistribute steel to meet minimum reinforcement and spacing rules for slabs and walls in Section 3.12. 3. Provide control joints at calculated spacing to relieve shrinkage or thermal strain. 4. Maintain proper curing to limit early differential drying across the surface. 5. Check that restraint conditions match assumptions in design (e.g. fixity at supports, continuity).",
        depthRange: "8-70mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "58",
        crackType: "Radial Cracks",
        symptoms: "Cracks radiating from point load or column",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. For slabs and foundations, compute punching shear and radial stresses around concentrated loads or columns according to punching shear clauses (around Cl. 3.7.7). 2. Increase slab thickness or provide drop panels to reduce punching shear stress below limits if required. 3. Add shear reinforcement (studs/links) within the critical zone when v > vc but < vmax. 4. Ensure sufficient flexural reinforcement in orthogonal directions to distribute concentrated loads. 5. Provide adequate support conditions and avoid large unplanned point loads that exceed design assumptions.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "59",
        crackType: "Fatigue Cracks",
        symptoms: "Progressive cracks from repeated loading cycles",
        classification: "Major",
        effectPercentage: 20,
        procedure: "1. Identify members subject to many load cycles (bridges, industrial floors) and design them using BS 8110 fatigue provisions (Part 2, fatigue sections). 2. Limit stress range in concrete and reinforcement under service load cycles as required by fatigue limit state checks. 3. Detail reinforcement to avoid stress concentrations (sharp bends, anchorage deficiencies) that can accelerate fatigue. 4. Provide adequate cover and crack control so corrosion does not reduce fatigue resistance. 5. Monitor heavily cycled structures and plan maintenance or strengthening before fatigue damage becomes critical.",
        depthRange: "15-140mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "60",
        crackType: "Impact Damage Cracks",
        symptoms: "Star-shaped radiating cracks from point impact",
        classification: "Major",
        effectPercentage: 14,
        procedure: "1. Identify impact loads in design (e.g. vehicle collision, dropped loads) and consider them as accidental or dynamic actions in accordance with BS 8110 loading and robustness provisions. 2. Provide additional local reinforcement, thicker sections or protective barriers/sacrificial elements where impact is likely. 3. Check shear and flexural capacity under combined static and impact factors, using conservative dynamic amplification where needed. 4. For existing impact damage, remove loose concrete, assess residual capacity, and design repairs/strengthening to restore integrity. 5. Consider protective systems (guardrails, fenders) to prevent direct impact on primary structural elements.",
        depthRange: "20-180mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.5, maxWidth: 10.0 }
    },
    {
        id: "61",
        crackType: "Abrasion Cracks",
        symptoms: "Surface network from wear and grinding action",
        classification: "Minor",
        effectPercentage: 7,
        procedure: "1. Identify zones subject to abrasion (traffic lanes, industrial floors, chutes) and treat them as special exposure in durability design. 2. Specify hard, wear‑resistant aggregates and adequate strength class within BS 8110 material recommendations. 3. Use low w/c ratio, good compaction and curing to produce a dense surface layer (Section 6). 4. Consider surface hardeners, dry‑shake toppings or high‑strength toppings as compatible with BS 8110 structural assumptions. 5. Provide proper joint detailing and maintenance so joints do not spall under repeated abrasion.",
        depthRange: "2-20mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "62",
        crackType: "Erosion Cracks",
        symptoms: "Surface deterioration from water flow action",
        classification: "Minor",
        effectPercentage: 8,
        procedure: "1. Identify regions exposed to flowing water, suspended solids or cavitation risk (spillways, channels). 2. Choose dense, durable concrete (low w/c, suitable aggregate) and sufficient cover as per BS 8110 durability tables. 3. Design profiles to minimize turbulence and flow separation that cause local erosion. 4. Apply protective linings (tiles, steel plates, coatings) in high‑velocity or sediment‑laden flow zones. 5. Plan regular inspection and timely patch repairs where erosion initiates.",
        depthRange: "5-50mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.2, maxWidth: 5.0 }
    },
    {
        id: "63",
        crackType: "Cavitation Cracks",
        symptoms: "Pitted surface from hydraulic pressure variations",
        classification: "Major",
        effectPercentage: 16,
        procedure: "1. For hydraulic structures, analyse flow regime to identify potential cavitation regions (high velocity, low pressure). 2. Provide smooth surfaces and streamlined transitions in design to avoid local pressure drops. 3. Use high‑strength, dense concrete in these zones, within BS 8110 design limits. 4. Apply steel linings or hard wearing coatings at critical locations where cavitation cannot be eliminated by geometry. 5. Inspect periodically and repair pitted zones promptly with suitable repair materials.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "complex", minWidth: 1.0, maxWidth: 10.0 }
    },
    {
        id: "64",
        crackType: "Fire Damage Cracks",
        symptoms: "Spalling and cracking from high temperatures >300°C",
        classification: "Major",
        effectPercentage: 32,
        procedure: "1. Design members for required fire resistance period using BS 8110 fire provisions (cover, dimensions) so spalling risk is limited. 2. Provide adequate cover and member size per fire tables to keep steel temperatures within allowable limits. 3. After a fire, carry out structural assessment: test concrete strength, check reinforcement condition, and compare residual capacity with BS 8110 design requirements. 4. Remove loose, spalled concrete and replace or strengthen members as required by re‑design to BS 8110. 5. Consider fire‑protective finishes or linings where risk is high.",
        depthRange: "30-250mm",
        detectionCriteria: { pattern: "complex", minWidth: 1.0, maxWidth: 25.0 }
    },
    {
        id: "65",
        crackType: "Earthquake Cracks",
        symptoms: "Diagonal shear cracks from seismic forces",
        classification: "Major",
        effectPercentage: 25,
        procedure: "1. For seismic regions, adopt ductile detailing and capacity design concepts compatible with BS 8110 and national seismic supplements. 2. Provide adequate transverse reinforcement (stirrups, ties) for confinement in plastic hinge regions of beams, columns and walls. 3. Ensure strong‑column/weak‑beam hierarchy and continuous load paths to prevent brittle shear failures. 4. Control axial load ratios and detailing of laps/anchors so plastic hinges form in desired locations. 5. For existing damage, assess performance and retrofit using jacketing, FRP, or added elements designed back to BS 8110 strength and ductility requirements.",
        depthRange: "25-200mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.5, maxWidth: 15.0 }
    },
    {
        id: "66",
        crackType: "Blast Loading Cracks",
        symptoms: "Radial pattern from explosion pressure",
        classification: "Major",
        effectPercentage: 38,
        procedure: "1. Treat blast as an accidental extreme action; use robust design and alternate load path concepts as required in BS 8110 robustness clauses. 2. Provide continuity and redundancy (ties, diaphragms, integrity reinforcement) to prevent progressive collapse. 3. Consider increased local thickness, higher strength concrete or sacrificial cladding in zones exposed to blast. 4. Protect critical elements (columns, shear walls) with barriers or standoff distance where possible. 5. After blast damage, perform structural assessment and design repairs/strengthening in accordance with BS 8110 for the restored structure.",
        depthRange: "40-300mm",
        detectionCriteria: { pattern: "random", minWidth: 1.0, maxWidth: 30.0 }
    },
    {
        id: "67",
        crackType: "Prestress Transfer Cracks",
        symptoms: "End cracks in prestressed members at anchorage",
        classification: "Major",
        effectPercentage: 13,
        procedure: "1. In prestressed members, design transfer zones using BS 8110 prestress clauses (Part 1, Section 4) so bursting and spalling stresses are controlled. 2. Provide sufficient end‑zone reinforcement (stirrups, links, spirals) as specified for anchorage and transfer regions. 3. Control concrete strength at transfer (minimum fcu at time of prestress) to meet code requirements. 4. Use gradual or staged stress transfer (for pre‑tensioning, controlled release) to reduce peak stresses. 5. Inspect ends after transfer and, if necessary, repair local cracking and verify residual capacity.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 4.0 }
    },
    {
        id: "68",
        crackType: "Tendon Duct Cracks",
        symptoms: "Longitudinal cracks along post-tensioning ducts",
        classification: "Major",
        effectPercentage: 16,
        procedure: "1. Ensure adequate duct cover and positioning in design as per BS 8110 prestressing detailing rules. 2. Provide proper grouting procedures: mix, injection pressure, vents, and sequence in line with recognized practice to avoid voids. 3. Check grout filling by records and, if needed, non‑destructive tests so ducts are fully filled and protected. 4. Provide sufficient shear and transverse reinforcement around ducts to control splitting and longitudinal cracking. 5. For identified poor grouting, consider re‑grouting or local strengthening of affected regions.",
        depthRange: "20-120mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "69",
        crackType: "Anchorage Zone Cracks",
        symptoms: "Bursting cracks near prestress anchorages",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. In post‑tensioned members, design anchorage zones (bearing, bursting, spalling) according to BS 8110 anchorage design clauses. 2. Provide adequate local reinforcement (spiral, stirrup cages) calculated for bursting and spalling forces. 3. Detail anchorage plates and blockouts to distribute load smoothly into the concrete. 4. Ensure adequate concrete strength at the time of stressing. 5. Inspect anchorage zones after stressing and repair minor cracks or strengthen if distress is significant.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.3, maxWidth: 6.0 }
    },
    {
        id: "70",
        crackType: "Shrinkage-Compensating Crack Control",
        symptoms: "Minimal cracking with expansive cement use",
        classification: "Minor",
        effectPercentage: 2,
        procedure: "1. Where shrinkage‑compensating cement (e.g. expansive Type K) is permitted, design members as restrained elements and follow manufacturer/standard guidance consistent with BS 8110 structural principles. 2. Provide adequate restraint reinforcement so expansion is converted into compressive pre‑stress, compensating anticipated shrinkage. 3. Detail reinforcement distribution per Section 3.12 to ensure uniform restraint. 4. Apply correct curing so expansive reactions and subsequent shrinkage occur as intended. 5. Confirm long‑term crack widths remain within BS 8110‑2 limits by serviceability checks.",
        depthRange: "2-15mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.01, maxWidth: 0.5 }
    },
    {
        id: "71",
        crackType: "D-Cracking (Freeze-Thaw Aggregate)",
        symptoms: "Progressive cracking near joints from aggregate degradation",
        classification: "Major",
        effectPercentage: 21,
        procedure: "1. Test coarse aggregates for freeze–thaw durability before acceptance, as recommended for durable concrete. 2. Reject or limit aggregates prone to D‑cracking in pavements and exposed slabs. 3. Use air‑entrained, low w/c concrete and adequate cover per BS 8110 durability tables in freezing environments. 4. Ensure proper drainage and joint sealing to prevent water saturation at slab edges and joints. 5. For affected structures, plan replacement of severely damaged slabs or overlays using durable materials.",
        depthRange: "15-120mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.5, maxWidth: 5.0 }
    },
    {
        id: "72",
        crackType: "Microcracking (Internal)",
        symptoms: "Microscopic cracks not visible at surface",
        classification: "Minor",
        effectPercentage: 3,
        procedure: "1. Limit maximum aggregate size, cement content and w/c ratio within BS 8110 mix design recommendations to control internal microcracking. 2. Avoid excessive early‑age thermal gradients and restraint (see thermal crack control guidance) in thick sections. 3. Use adequate curing to promote uniform strength gain and reduce microcrack formation. 4. Ensure appropriate vibration and placement to avoid segregation and weak planes. 5. Design members so service stresses remain within recommended limits for long‑term durability.",
        depthRange: "0.1-2mm",
        detectionCriteria: { pattern: "random", minWidth: 0.001, maxWidth: 0.1 }
    },
    {
        id: "73",
        crackType: "Interface Cracks (Composite)",
        symptoms: "Cracks at interface between old and new concrete",
        classification: "Major",
        effectPercentage: 15,
        procedure: "1. For new concrete cast against old, treat the joint as a construction joint and follow BS 8110 Section 6.2 for surface preparation. 2. Roughen and clean the existing surface to expose sound aggregate and remove laitance. 3. Apply bonding grout or epoxy as specified just before placing new concrete. 4. Provide sufficient shear reinforcement (dowels, shear connectors) across the interface to transmit composite shear according to design. 5. Compact new concrete carefully against the old surface to eliminate voids.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "74",
        crackType: "Lift Line Cracks",
        symptoms: "Horizontal cracks at construction lift boundaries",
        classification: "Minor",
        effectPercentage: 8,
        procedure: "1. Plan lift heights and pour sequences so that cold joints are minimized and occur at low‑stress locations. 2. Treat lift interfaces as construction joints: clean, roughen and grout before the next pour. 3. Ensure continuity of reinforcement across lift lines according to detailing rules in Section 3.12. 4. Avoid long delays between lifts that would create weak bonding planes. 5. Inspect lift lines and repair local defects with compatible materials if cracking appears.",
        depthRange: "10-70mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 4.0 }
    },
    {
        id: "75",
        crackType: "Shadow Cracks",
        symptoms: "Cracks following reinforcement pattern",
        classification: "Minor",
        effectPercentage: 5,
        procedure: "1. Provide adequate cover to reinforcement per BS 8110 cover tables to prevent bar pattern reflecting through to the surface. 2. Ensure good compaction and finishing above heavily reinforced areas to avoid differential settlement or voids. 3. Control temperature and shrinkage effects through curing and distributed reinforcement to avoid cracking following bar patterns. 4. Avoid significant bar congestion near the surface; adjust bar sizes and spacing within detailing requirements. 5. Where aesthetics are critical, consider surface finishes or renders that mask minor shadowing.",
        depthRange: "8-50mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 2.0 }
    },
    {
        id: "76",
        crackType: "Aggregate Pop-Out Cracks",
        symptoms: "Small craters from weak aggregate particle expansion",
        classification: "Minor",
        effectPercentage: 4,
        procedure: "1. As with pop‑outs, specify aggregates tested for soundness and suitable for the exposure environment. 2. Avoid weak, reactive or highly absorptive particles in exposed surfaces. 3. Use proper finishing and curing to ensure the surface mortar is strong and well bonded. 4. Ensure sufficient cover so large aggregate particles are not exposed directly at the surface. 5. Repair individual pop‑outs with local patching where needed.",
        depthRange: "5-30mm",
        detectionCriteria: { pattern: "random", minWidth: 2.0, maxWidth: 10.0 }
    },
    {
        id: "77",
        crackType: "Arch Ring Cracks",
        symptoms: "Radial cracks in arch structures from hinge formation",
        classification: "Major",
        effectPercentage: 21,
        procedure: "1. Analyse arch structures for thrust line and bending using appropriate methods, ensuring compressive stresses stay within BS 8110 design limits. 2. Provide adequate ring continuity and fill to keep the thrust line within the middle portion of the section. 3. Strengthen supports or provide tie bars where needed to reduce spreading and hinge formation. 4. Provide reinforcement in intrados/extrados regions where bending is significant, designed per BS 8110 flexural rules. 5. For cracked arches, retrofit with ties, jackets or additional supports designed back to BS 8110 principles.",
        depthRange: "25-160mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.5, maxWidth: 6.0 }
    },
    {
        id: "78",
        crackType: "Shell Structure Cracks",
        symptoms: "Circumferential or meridional cracks in shells",
        classification: "Major",
        effectPercentage: 19,
        procedure: "1. Analyse shells (domes, tanks, roofs) using shell theory or appropriate FE methods, then design reinforcement per BS 8110 shell provisions. 2. Provide adequate membrane reinforcement (meridional, hoop) and additional bending reinforcement where discontinuities occur. 3. Maintain minimum shell thickness and cover as specified for durability and structural action. 4. Detail edge beams or ring beams to restrain or allow movement as required by design. 5. Control crack widths using distribution and spacing rules in Section 3.12 and serviceability checks.",
        depthRange: "20-140mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "79",
        crackType: "Deep Beam Cracks",
        symptoms: "Steep diagonal cracks in beams with span/depth <2",
        classification: "Major",
        effectPercentage: 25,
        procedure: "1. Identify deep beams with span/depth ratio less than about 2 and design them using strut‑and‑tie or deep beam provisions referenced with BS 8110. 2. Provide concentrated web reinforcement (vertical and horizontal) to control diagonal cracking and tension ties. 3. Ensure adequate anchorage of main tension steel into supports as per detailing rules. 4. Check shear and load paths using the adopted strut‑and‑tie model and ensure all nodes/struts are within capacity. 5. Detail bearing zones with sufficient area and local reinforcement to prevent splitting.",
        depthRange: "30-200mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.4, maxWidth: 6.0 }
    },
    {
        id: "80",
        crackType: "Corbel Shear Cracks",
        symptoms: "Diagonal tension cracks in short cantilever brackets",
        classification: "Major",
        effectPercentage: 22,
        procedure: "1. Design corbels as short cantilevers using specific BS 8110 clauses for corbels or deep cantilevers, considering both shear and flexure. 2. Provide horizontal tension reinforcement, vertical stirrups and, where required, hanger reinforcement to carry applied loads. 3. Check strut‑and‑tie action between load and support, ensuring concrete struts and steel ties have adequate capacity. 4. Provide sufficient bearing area and reinforcement directly under the load. 5. Maintain adequate cover and good detailing to prevent premature shear or splitting cracks at the corbel–column interface.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "81",
        crackType: "Wall Panel Cracks",
        symptoms: "Vertical cracks at wall panel joints or mid-height",
        classification: "Minor",
        effectPercentage: 10,
        procedure: "1. Analyse wall panels for combined axial load, bending and in‑plane forces using BS 8110 wall design provisions. 2. Provide vertical and horizontal reinforcement satisfying minimum ratios and spacing rules in Section 3.12 for walls. 3. Detail openings, corners and restraints with additional bars to control cracking. 4. Provide movement joints at suitable spacing to relieve temperature and shrinkage strains. 5. Ensure adequate cover and durability measures according to exposure class.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 4.0 }
    },
    {
        id: "82",
        crackType: "Stair Slab Cracks",
        symptoms: "Diagonal cracks in stair landings and waist slabs",
        classification: "Major",
        effectPercentage: 16,
        procedure: "1. Analyse stair waist slabs and landings for bending and torsion as per BS 8110 stair design recommendations. 2. Provide main reinforcement along the span (waist or slab direction) with sufficient distribution bars across the width. 3. Detail reinforcement properly at supports, landings and changes in direction to avoid stress concentrations. 4. Check cover, bar spacing and crack‑width control per Section 3.12 and BS 8110‑2. 5. Ensure adequate support and continuity at connections with beams or walls.",
        depthRange: "20-130mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "83",
        crackType: "Canopy/Overhang Cracks",
        symptoms: "Flexural cracks on top surface of cantilever slabs",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. Treat canopies and overhangs as cantilever slabs and analyse for negative bending at the fixed support. 2. Provide sufficient top reinforcement at the fixed end per cantilever design rules, with adequate anchorage into the supporting member. 3. Check deflection and crack width under service loads using BS 8110‑2; increase depth or reinforcement if limits are exceeded. 4. Ensure proper cover and durability for exposed surfaces. 5. Provide movement joints where differential movement from the main structure is expected.",
        depthRange: "25-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "84",
        crackType: "Foundation Bearing Cracks",
        symptoms: "Vertical cracks from concentrated column loads",
        classification: "Major",
        effectPercentage: 26,
        procedure: "1. Determine bearing pressures from structural loads and soil properties using foundation design provisions. 2. Design foundation depth and plan dimensions so concrete and soil stresses remain within allowable limits. 3. Provide reinforcement in footings to resist bending and shear (punching and one‑way) per BS 8110 clauses. 4. Ensure adequate cover and durability provisions for ground contact exposure. 5. Provide proper detailing at column–footing interface to avoid high local stresses.",
        depthRange: "30-200mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.5, maxWidth: 8.0 }
    },
    {
        id: "85",
        crackType: "Pile Cap Cracks",
        symptoms: "Diagonal cracks from pile reactions",
        classification: "Major",
        effectPercentage: 23,
        procedure: "1. Analyse pile caps using strut‑and‑tie models or conventional methods as referenced with BS 8110 for pile caps. 2. Provide sufficient top and bottom reinforcement and transverse reinforcement to carry strut‑and‑tie forces from piles to column. 3. Check shear (punching and beam shear) and design additional shear reinforcement if necessary. 4. Detail binder bars or links around piles to confine concrete and control cracking. 5. Ensure proper pile head preparation and full bearing contact.",
        depthRange: "25-180mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.4, maxWidth: 7.0 }
    },
    {
        id: "86",
        crackType: "Marine Exp. Network of Cracks",
        symptoms: "Network of cracks in coastal structures from salt attack",
        classification: "Major",
        effectPercentage: 22,
        procedure: "1. Classify marine exposure zone (submerged, tidal, splash, spray) and assign durability class per BS 8110. 2. Specify low w/c ratio, higher strength concrete and increased cover for marine environments from durability tables. 3. Control crack widths tightly using BS 8110‑2 checks and reinforcement distribution rules to protect reinforcement. 4. Use suitable cement type or additions for chloride resistance. 5. Provide robust detailing for joints and drainage to minimize standing seawater.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "87",
        crackType: "Industrial Floor Cracks",
        symptoms: "Grid pattern from heavy point loads and traffic",
        classification: "Minor",
        effectPercentage: 13,
        procedure: "1. Design slabs on grade or elevated industrial floors for heavy wheel loads, rack loads and impact based on BS 8110 slab design plus project guides. 2. Consider fibre reinforcement or high‑strength toppings where heavy traffic is expected. 3. Provide saw‑cut joints and load‑transfer devices (dowels) at designed spacing to control crack locations. 4. Ensure good sub‑base support to reduce differential settlement cracking. 5. Apply adequate curing and abrasion‑resistant surface finishes.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.3, maxWidth: 4.0 }
    },
    {
        id: "88",
        crackType: "Water-Retaining Structure Cracks",
        symptoms: "Through-thickness cracks causing leakage",
        classification: "Major",
        effectPercentage: 20,
        procedure: "1. Use BS 8007 (referenced with BS 8110) for liquid‑retaining structures regarding crack‑width limits (often ≤ about 0.2 mm). 2. Design wall and slab sections for combined hydrostatic and structural loads, ensuring reinforcement satisfies both strength and tight crack‑control requirements. 3. Provide continuous waterstops and well‑detailed joints to manage movements and prevent leakage. 4. Use dense concrete, low w/w ratio and good curing to limit permeability. 5. Perform serviceability checks per BS 8110‑2 for stresses and crack widths under working loads.",
        depthRange: "20-full depth",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 5.0 }
    },
    {
        id: "89",
        crackType: "Swimming Pool Cracks",
        symptoms: "Cracks from water pressure and chemical exposure",
        classification: "Major",
        effectPercentage: 17,
        procedure: "1. Treat pools as water‑retaining structures; adopt crack‑width and durability guidelines from BS 8007 and BS 8110. 2. Design shell walls and base slabs for water pressure and soil loads; provide adequate reinforcement in both faces. 3. Use low w/c, high‑quality concrete and waterproofing admixtures compatible with BS 8110 durability assumptions. 4. Provide waterstops and flexible joint details around corners, inlets and penetrations. 5. Ensure good curing and protective finishes resistant to pool chemicals.",
        depthRange: "15-120mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "90",
        crackType: "Parking Structure Cracks",
        symptoms: "Combined cracks from loading, de-icing salts, drainage",
        classification: "Major",
        effectPercentage: 23,
        procedure: "1. Design slabs, beams and ramps for repeated vehicle loads, braking forces and possible impact in line with BS 8110. 2. Consider exposure to de‑icing salts, exhaust fumes and moisture; select appropriate durability class and cover. 3. Provide waterproofing membranes and drainage falls to prevent ponding on decks. 4. Control crack widths via reinforcement distribution and BS 8110‑2 serviceability checks. 5. Detail joints at ramps and deck edges to accommodate movements without random cracking.",
        depthRange: "20-160mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.4, maxWidth: 6.0 }
    },
    {
        id: "91",
        crackType: "Pavement Edge Cracks",
        symptoms: "Edge cracking near joints in concrete roads",
        classification: "Major",
        effectPercentage: 20,
        procedure: "1. For concrete pavements, specify aggregates proven to be resistant to D‑cracking (freeze–thaw soundness). 2. Use air‑entrained, low w/c concrete and sufficient slab thickness for the traffic category. 3. Provide joints with proper spacing and load transfer devices to control crack patterns. 4. Ensure good drainage at slab edges to avoid saturation. 5. Replace or overlay severely affected pavement sections with durable materials.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.5, maxWidth: 5.0 }
    },
    {
        id: "92",
        crackType: "Tunnel Lining Cracks",
        symptoms: "Circumferential cracks from ground pressure",
        classification: "Major",
        effectPercentage: 22,
        procedure: "1. Analyse tunnel linings for ground and water pressures using appropriate structural models compatible with BS 8110 design for underground structures. 2. Provide adequate thickness and ring reinforcement (longitudinal and circumferential) for bending and axial forces. 3. Detail joints (segmental or cast‑in‑place) to manage movements and control crack locations. 4. Apply water‑proofing membranes and drainage behind linings to relieve hydrostatic pressure. 5. Control crack widths via reinforcement and BS 8110‑2 checks, particularly where water tightness is needed.",
        depthRange: "25-200mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.4, maxWidth: 6.0 }
    },
    {
        id: "93",
        crackType: "Progressive Cascade Cracks",
        symptoms: "Cascading failure pattern from loss of support",
        classification: "Major",
        effectPercentage: 45,
        procedure: "1. Apply BS 8110 robustness requirements (e.g. tying, alternate load path) so loss of one element does not cause disproportionate collapse. 2. Provide horizontal and vertical ties as specified (perimeter, internal, column ties). 3. Detail continuity of reinforcement and connections to redistribute loads after local failure. 4. Consider notional removal of key elements and check remaining structure for adequate capacity. 5. Strengthen or redesign vulnerable areas where checks show insufficient robustness.",
        depthRange: "Full depth",
        detectionCriteria: { pattern: "complex", minWidth: 2.0, maxWidth: 50.0 }
    },
    {
        id: "94",
        crackType: "Vibration-Induced Cracks",
        symptoms: "Fine cracks from machinery or traffic vibration",
        classification: "Minor",
        effectPercentage: 10,
        procedure: "1. Identify sources of sustained vibration (machinery, traffic) and assess their effects on the structure and foundations. 2. Provide isolation joints or vibration‑damping systems between vibrating machinery and structural elements. 3. Design members for dynamic effects where relevant using serviceability/vibration considerations compatible with BS 8110. 4. Ensure adequate reinforcement and detailing in areas where vibration could exacerbate cracking. 5. Improve balancing, mounting or maintenance of machines to reduce transmitted vibrations.",
        depthRange: "10-80mm",
        detectionCriteria: { pattern: "random", minWidth: 0.1, maxWidth: 2.0 }
    },
    {
        id: "95",
        crackType: "Creep-Related Cracks",
        symptoms: "Long-term deformation cracks in highly stressed members",
        classification: "Major",
        effectPercentage: 14,
        procedure: "1. In highly stressed, long‑span or slender members, evaluate long‑term deflection and creep using BS 8110‑2 creep coefficients. 2. Limit sustained stress in concrete and reinforcement by choosing appropriate section sizes and reinforcement ratios. 3. Check long‑term deflection and crack width under quasi‑permanent load combinations; adjust member depth or reinforcement if limits are exceeded. 4. Avoid excessive early loading of members before concrete strength and stiffness are adequate. 5. Provide redistribution or additional supports where long‑term deformation could induce secondary cracking.",
        depthRange: "15-120mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "96",
        crackType: "Composite Action Loss Cracks",
        symptoms: "Horizontal shear cracks at slab-beam interface",
        classification: "Major",
        effectPercentage: 18,
        procedure: "1. For composite slab–beam or concrete–steel systems, design shear connectors so composite shear is safely transmitted (in accordance with composite design principles linked to BS 8110). 2. Provide sufficient number, spacing and anchorage of connectors along the interface. 3. Ensure proper surface preparation (roughening, cleaning) before casting concrete on steel or existing concrete. 4. Perform construction sequence and propping as assumed in design so composite action develops correctly. 5. For existing slips/cracking, retrofit with additional connectors or external strengthening designed back to BS 8110.",
        depthRange: "20-150mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "97",
        crackType: "Sliding Shear Cracks",
        symptoms: "Horizontal cracks at construction joints from shear slip",
        classification: "Major",
        effectPercentage: 16,
        procedure: "1. At horizontal construction joints or interfaces, ensure joint surfaces are roughened as specified in BS 8110 to develop shear friction. 2. Provide dowel bars or shear keys where horizontal shear is significant, designed to carry calculated interface shear. 3. Ensure continuity and anchorage of reinforcement across the joint per detailing clauses. 4. Avoid placing joints at zones of maximum shear where possible. 5. For existing sliding cracks, verify capacity and add dowels or external strengthening as needed.",
        depthRange: "15-100mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.3, maxWidth: 5.0 }
    },
    {
        id: "98",
        crackType: "Dowel Action Cracks",
        symptoms: "Localized cracks around bar anchorages and splices",
        classification: "Minor",
        effectPercentage: 10,
        procedure: "1. Ensure development lengths and splice details for reinforcement meet BS 8110 anchorage and lap requirements. 2. Avoid excessive bar diameters with insufficient cover or spacing that concentrate stresses. 3. Provide transverse reinforcement around anchorages and splices to confine splitting forces. 4. Check bar forces at supports, joints and changes in section to ensure dowel forces are within detailing assumptions. 5. If cracks concentrate at anchorages, redesign details with longer laps, hooks, or additional confinement.",
        depthRange: "10-70mm",
        detectionCriteria: { pattern: "complex", minWidth: 0.2, maxWidth: 3.0 }
    },
    {
        id: "99",
        crackType: "Restraint to Volume Change Cracks",
        symptoms: "Cracks from differential movement between elements",
        classification: "Minor",
        effectPercentage: 12,
        procedure: "1. Identify restraint sources (foundations, adjacent elements, fixity at supports) that oppose shrinkage or thermal movements. 2. Provide movement or sliding joints at interfaces where large differential movements are expected, consistent with robustness requirements. 3. Use distributed reinforcement per Section 3.12 to control crack width where restraint cannot be avoided. 4. Control temperature and shrinkage using appropriate mix design and curing (Sections 3.11 and 6). 5. Sequence construction to reduce locked‑in restraints (e.g. casting from fixed to free ends with joints).",
        depthRange: "12-90mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 3.5 }
    },
    {
        id: "100",
        crackType: "Post-Tensioning Duct Grouting Cracks",
        symptoms: "Cracks from incomplete duct filling or bleed channels",
        classification: "Major",
        effectPercentage: 14,
        procedure: "1. Design and detail ducts and grouting vents following BS 8110 prestress provisions so complete grouting is achievable. 2. Implement a controlled grouting procedure (pressure, sequence, mix) to avoid voids and bleeding within ducts. 3. Verify grout filling (records, inspection, testing) and re‑grout if necessary to ensure full protection of tendons. 4. Provide adequate cover and confinement reinforcement around ducts to resist local splitting stresses. 5. For structures with defective grouting and cracking, consider remedial grouting and/or strengthening designed to restore capacity to BS 8110 levels.",
        depthRange: "15-120mm",
        detectionCriteria: { pattern: "linear", minWidth: 0.2, maxWidth: 4.0 }
    }
];

// Helper function to find best match
function findCrackMatch(width, length, pattern = 'linear') {
    // 1. Filter by Width range (broad filter)
    let candidates = CRACK_DATABASE.filter(c => {
        if (!c.detectionCriteria) return false;
        // Allow a 20% margin on width
        const min = c.detectionCriteria.minWidth * 0.8;
        const max = c.detectionCriteria.maxWidth * 1.2;
        return width >= min && width <= max;
    });

    if (candidates.length === 0) {
        // Fallback: Just return generic based on width
        // If very thin -> Microcracking or Crazing
        if (width < 0.1) return CRACK_DATABASE.find(c => c.id === "72") || CRACK_DATABASE[0];
        // If very wide -> Structural
        if (width > 5.0) return CRACK_DATABASE.find(c => c.id === "1") || CRACK_DATABASE[0];
        // Default closest by width center
        return CRACK_DATABASE.sort((a, b) =>
            Math.abs(width - (a.detectionCriteria.maxWidth + a.detectionCriteria.minWidth) / 2) -
            Math.abs(width - (b.detectionCriteria.maxWidth + b.detectionCriteria.minWidth) / 2)
        )[0];
    }

    // 2. Filter by Pattern matches if available
    let patternExact = candidates.filter(c => c.detectionCriteria.pattern === pattern);

    // If we have exact pattern matches, use them. 
    // If not, stick to the candidates (width-matched).
    let finalPool = patternExact.length > 0 ? patternExact : candidates;

    // 3. Selection Strategy: Randomize slightly to give variety if multiple fit,
    // OR select based on ID similarity (not possible)
    // Let's pick randomly from the feasible pool to show variety if the user scans multiple times
    // This solves the "Repetitive" issue by allowing valid alternatives for same logic
    return finalPool[Math.floor(Math.random() * finalPool.length)];
}
