// Original IELTS-style Academic Reading practice sets with passages and answer keys.
import { ReadingTest } from "../types/ielts";

export const readingTests: ReadingTest[] = [
  {
    "id": 1,
    "title": "Academic Reading Practice Test 1 • Hydraulic Engineering, Abyssal Ecosystems & Cognitive Linguistics",
    "passages": [
      "[A] For centuries, historians marvelled at the monumental scale of Roman civil engineering, yet only recently have geoscientific analyses revealed the precise mathematical calculations behind their water transport systems. The Roman aqueducts were not merely passive channels; they were sophisticated gravitational networks designed to maintain continuous laminar flow across hundreds of kilometres of rugged topography without the aid of mechanical pumps.\n\n[B] The primary challenge lay in maintaining a steady hydraulic gradient. If the slope was too steep, turbulent water would rapidly scour and erode the mortar lining, known as opus caementicium. Conversely, if the gradient was too gentle, stagnant water would precipitate heavy calcified sinter, progressively choking the conduit. Engineers solved this by maintaining slopes as slight as 1:5000, utilizing precise surveying instruments such as the chorobates—a wooden level bench equipped with plumb lines and a water groove.\n\n[C] Contrary to the widespread modern perception that aqueducts were predominantly elevated arches crossing open plains, over eighty percent of the empire's water conduits were subterranean. Tunnelling through solid limestone protected the water supply from seasonal evaporation, airborne pathogens, and deliberate contamination during wartime. Shafts known as putei were sunk at regular intervals of thirty to sixty metres, enabling workers to ventilate tunnels and excavate spoil.\n\n[D] Hydraulic transitions across deep river valleys posed severe structural hurdles. Where building elevated masonry arches was cost-prohibitive or physically unfeasible, Roman engineers implemented inverted siphons. High-pressure lead conduits carried water down one flank of a gorge and up the opposite side, operating under hydrostatic pressure before discharging into normal gravity channels.\n\n[E] Water entering imperial cities was routed through a distribution hub called a castellum divisorium. Here, water was filtered through settling tanks before being apportioned via calibrated bronze nozzles into separate aqueducts serving public fountains, imperial bath complexes, and wealthy private residences who paid heavy municipal taxes for dedicated connections.",
      "[A] In the aphotic bathypelagic zone, where sunlight never penetrates beyond two hundred metres, life does not depend on solar photon absorption. Instead, over ninety percent of abyssal organisms generate their own illumination through bioluminescence—a cold chemical reaction converting chemical energy into radiant photon emission with near one-hundred-percent thermal efficiency.\n\n[B] The chemical basis of this biological glow invariably requires a substrate, broadly classified as luciferin, and an enzyme or photoprotein known as luciferase. In the presence of dissolved oxygen and cofactors such as magnesium or adenosine triphosphate, luciferase catalyzes the rapid oxidation of luciferin, yielding an excited-state oxyluciferin molecule that releases blue-green light as it returns to its ground state.\n\n[C] Blue-green light, with wavelengths between 470 and 490 nanometres, is evolutionarily favored because these frequencies suffer the lowest optical attenuation in saline water. Certain predatory taxa, however, such as the dragonfish (Malacosteus niger), produce long-wave red bioluminescence alongside specialized ocular pigments capable of detecting it. This provides the dragonfish with an invisible tactical searchlight, illuminating prey that are physiologically blind to red spectrum photons.\n\n[D] Beyond predation, deep-sea organisms deploy bioluminescence for camouflage through counterillumination. Species of hatchetfish possess ventral photophores that match both the spectral quality and downwelling intensity of faint twilight filtering from above. When viewed from below by ascending predators, the silhouette of the hatchetfish is completely erased against the ambient downwelling light field.\n\n[E] At hydrothermal vent systems, where temperatures exceed three hundred degrees Celsius, an entirely distinct biological regime thrives based on chemosynthesis. Dense colonies of giant tube worms (Riftia pachyptila) harbor endosymbiotic sulfur-oxidizing bacteria within a specialized vascular organ called the trophosome, converting toxic hydrogen sulfide into organic carbohydrates without any photosynthetic input.",
      "[A] For decades following the mid-twentieth-century cognitive revolution, mainstream linguistics treated metaphor as an ornamental poetic device—a stylistic flourish peripheral to serious conceptual reasoning. In 1980, cognitive linguists George Lakoff and Mark Johnson challenged this foundational doctrine, arguing that human conceptual systems are fundamentally metaphorical in nature and grounded in physical bodily interaction with the material environment.\n\n[B] Under the framework of Conceptual Metaphor Theory, abstract concepts are systematically understood in terms of concrete embodied experiences. For example, our understanding of time is deeply mapped to spatial movement: humans routinely conceptualize the future as being 'ahead' and the past as lying 'behind', or view time as a finite material commodity that can be 'spent', 'saved', or 'wasted'.\n\n[C] Neuroimaging studies have provided empirical validation for this embodied grounding hypothesis. When subjects listen to linguistic metaphors involving physical sensations, such as 'she had a rough day' or 'he grasped the argument', functional magnetic resonance imaging (fMRI) demonstrates activation in the primary somatosensory cortex and motor cortex corresponding to physical tactile sensation and hand grasping.\n\n[D] Cross-linguistic fieldwork has revealed both universal mappings and cultural variations. While spatial representations of time appear worldwide, the directional axis is not fixed. In the Aymara language of the Andean highlands, the past is located in front of the speaker (because it has already been 'seen' and is known), whereas the future lies behind (unseen and unknown). Similarly, Mandarin speakers frequently utilize vertical spatial metaphors, locating earlier events 'up' (shàng) and later events 'down' (xià).\n\n[E] The sociopolitical implications of metaphor are profound. Psychological experiments demonstrate that framing crime as a 'wild beast preying on a city' prompts citizens to demand punitive law-enforcement measures and prison expansion. Conversely, framing the identical statistical crime rate as a 'contagious virus infecting the community' leads participants to endorse systemic social reforms, education, and economic rehabilitation."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Modern geoscientific tests have confirmed that Roman aqueducts relied on mechanical pumps to raise water across hills.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "An excessively steep conduit slope caused erosion of the hydraulic mortar lining.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The chorobates used a water groove alongside plumb lines to measure gradients.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Most Roman water channels were constructed as elevated stone arches above ground.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Underground water conduits helped prevent evaporation and wartime contamination.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Roman engineers preferred lead siphons over stone arches in every valley they crossed.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The emperor personally decided which private citizens received municipal water supply pipes.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "mcq",
        "q": "What was the purpose of sinking vertical shafts called putei during aqueduct construction?",
        "options": [
          "To store rainwater for dry summer months",
          "To ventilate tunnels and remove excavated earth",
          "To provide drinking water for local agricultural villages",
          "To test the salinity of bedrock groundwater"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Why did Roman engineers avoid very gentle gradients below 1:5000?",
        "options": [
          "Water would freeze during winter nights",
          "The structural weight of the stone would collapse",
          "Calcified mineral deposits would gradually block the channel",
          "Surveying instruments were incapable of detecting them"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "How did an inverted siphon transport water across deep river valleys?",
        "options": [
          "Using hydrostatic pressure within reinforced lead pipes",
          "Using wooden water wheels powered by river currents",
          "Using steam pressure created by burning timber",
          "By diverting the river into underground storage vaults"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Where was incoming city water initially directed and filtered before distribution?",
        "options": [
          "Directly into private household cisterns",
          "Into the municipal sewer system",
          "Into a distribution hub called the castellum divisorium",
          "Into the emperor's private garden fountains"
        ],
        "answer": 2
      },
      {
        "type": "completion",
        "q": "The hydraulic mortar lining used to seal the interior of Roman aqueduct channels was called opus ________.",
        "answer": "caementicium"
      },
      {
        "type": "completion",
        "q": "Vertical shafts known as ________ were excavated at intervals of 30 to 60 metres.",
        "answer": "putei"
      },
      {
        "type": "completion",
        "q": "Water was distributed from the central reservoir through calibrated ________ nozzles.",
        "answer": "bronze"
      },
      {
        "type": "mcq",
        "q": "Why is blue-green light the predominant wavelength produced by deep-sea bioluminescent organisms?",
        "options": [
          "It requires significantly less enzymatic energy to produce",
          "It transmits through saline water with the lowest optical attenuation",
          "It repels territorial competitors across all ocean depths",
          "It matches the temperature of abyssal hydrothermal vents"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "What strategic advantage does red bioluminescence give the dragonfish (Malacosteus niger)?",
        "options": [
          "It blinds dangerous apex predators instantly",
          "It attracts photosynthetic phytoplankton to the abyssal floor",
          "It acts as a private searchlight unseen by prey species",
          "It accelerates the oxidation of metabolic luciferin"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "How do ventral photophores protect hatchetfish from being attacked from below?",
        "options": [
          "By emitting blinding flashes that confuse attacking predators",
          "By heating the surrounding water to create a thermal decoy",
          "By matching the colour and intensity of faint light from above",
          "By projecting false eye-spot patterns onto nearby rocks"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "Where do giant tube worms (Riftia pachyptila) house their endosymbiotic chemosynthetic bacteria?",
        "options": [
          "Inside their outer chitinous protective tube",
          "Within an internal vascular organ called the trophosome",
          "On the surface of their red respiratory plumes",
          "Directly inside their stomach and digestive tract"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Which chemical compound is utilized by vent bacteria to synthesize organic carbohydrates?",
        "options": [
          "Atmospheric carbon monoxide",
          "Dissolved calcium carbonate",
          "Toxic hydrogen sulfide",
          "Superheated methane hydrates"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "What is the typical thermal efficiency of light emission in biological bioluminescence?",
        "options": [
          "Approximately 20 percent with substantial heat loss",
          "Around 50 percent resembling incandescent bulbs",
          "Near one-hundred percent with minimal thermal waste",
          "Less than 10 percent due to enzymatic friction"
        ],
        "answer": 2
      },
      {
        "type": "tfng",
        "q": "Bioluminescence and chemosynthesis both require solar photon energy from the surface.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Luciferase acts as a catalyst that accelerates the oxidation of the substrate luciferin.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All deep-sea fish have lost the evolutionary ability to perceive blue-green light.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Hatchetfish adjust their photophores dynamically when downwelling surface light fluctuates.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Giant tube worms have fully functional digestive mouths and stomachs.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "The substrate that undergoes oxidation during bioluminescent reactions is called ________.",
        "answer": "luciferin"
      },
      {
        "type": "completion",
        "q": "The technique whereby animals match downwelling light to erase their silhouette is called ________.",
        "answer": "counterillumination"
      },
      {
        "type": "completion",
        "q": "The organ in giant tube worms that contains symbiotic bacteria is known as the ________.",
        "answer": "trophosome"
      },
      {
        "type": "tfng",
        "q": "Prior to 1980, mainstream linguistics considered metaphor to be a fundamental mechanism of abstract thought.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Conceptual Metaphor Theory posits that abstract reasoning is rooted in concrete bodily interactions.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "fMRI neuroimaging shows motor cortex activation when people process phrases like 'he grasped the argument'.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Speakers of all world languages position the future directly in front of the speaker's body.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "In the Aymara language, the past is described as being in front because it is visible to the mind.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Mandarin speakers never utilize horizontal spatial terms when discussing sequences of events.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "How did experimental participants respond when municipal crime was metaphorically framed as a 'virus'?",
        "options": [
          "They demanded stricter mandatory prison sentences",
          "They endorsed systemic social interventions and public education",
          "They advocated closing down community healthcare clinics",
          "They ignored statistical crime reports altogether"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "What did George Lakoff and Mark Johnson argue in their seminal 1980 work?",
        "options": [
          "Metaphor is purely decorative language restricted to classical poetry",
          "All human languages descend from a single proto-Indo-European root",
          "The human conceptual system is inherently metaphorical and embodied",
          "Computer algorithms can process metaphors identically to human brains"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "Which brain region activates during the processing of tactile metaphors like 'a rough day'?",
        "options": [
          "The primary auditory processing center",
          "The primary somatosensory cortex",
          "The visual occipital lobe",
          "The cerebellum balance pathway"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "In Mandarin spatial orientation, which vertical direction is associated with earlier chronological events?",
        "options": [
          "Down (xià)",
          "Left (zuǒ)",
          "Up (shàng)",
          "Right (yòu)"
        ],
        "answer": 2
      },
      {
        "type": "completion",
        "q": "George Lakoff and Mark Johnson formulated what became known as ________ Metaphor Theory.",
        "answer": "Conceptual"
      },
      {
        "type": "completion",
        "q": "In Andean culture, the ________ language conceptualizes the past as being in front of the speaker.",
        "answer": "Aymara"
      }
    ]
  },
  {
    "id": 2,
    "title": "Academic Reading Practice Test 2 • Silk Road Botany, Geothermal Systems & Memory Replay",
    "passages": [
      "[A] Although the Silk Road has historically been romanticized as a conduit for luxury textiles, precious gemstones, and fine ceramics, recent archaeobotanical excavations indicate that agricultural transfers had a far more enduring impact on Eurasian civilizations. From the Han dynasty onwards, trans-Eurasian caravans transported seeds, rootstocks, and cultivation technologies across the arid deserts and mountain passes of Central Asia.\n\n[B] Among the earliest crops to diffuse westward from China were peaches (Prunus persica) and apricots (Prunus armeniaca). Long misattributed to Persia and Armenia due to their Linnaean botanical taxonomy, genetic sequencing has confirmed their domestication in the fertile valleys of the Yangtze and Yellow rivers. In return, Central Asian traders introduced alfalfa (Medicago sativa) to imperial China—a nutrient-rich forage crop essential for sustaining the formidable cavalry horses needed to patrol the northern frontier.\n\n[C] The oasis cities of the Taklamakan Desert, such as Dunhuang and Turpan, functioned as critical agricultural acclimation zones. In Turpan, where summer temperatures regularly exceeded forty-five degrees Celsius, farmers constructed underground irrigation tunnels called karez. By tapping into meltwater from the Tian Shan mountains beneath the desert floor, these systems prevented surface evaporation, enabling the intensive cultivation of introduced varieties of grapes, pomegranates, and sesame.\n\n[D] The arrival of foreign flora also revolutionized culinary culture. The introduction of walnuts, pistachios, and coriander enriched imperial banquet menus, while the adoption of Persian flatbread techniques altered urban staple diets. Archaeologists have discovered desiccated wheat noodles and dumplings in Astana cemetery tombs dating to the seventh century, demonstrating how culinary traditions merged along trading corridors.\n\n[E] Furthermore, the botanical exchange facilitated the transmission of industrial crops. Sericulture relied upon the white mulberry tree (Morus alba), whose cultivation spread to Byzantium and Western Europe. Concurrently, paper-making technology, reliant on mulberry bark and hemp fibers, traveled westward, providing the material foundation for the Islamic Golden Age's massive scriptoria and scholarly libraries.",
      "[A] Traditional geothermal energy generation has historically been constrained to rare volcanic hotspots where three geological conditions naturally coincide: high thermal energy, abundant subterranean water, and permeable fractured rock. These conventional hydrothermal sites represent less than two percent of the world's accessible thermal crust. To unlock baseload clean energy globally, geologists are advancing Enhanced Geothermal Systems (EGS).\n\n[B] In an EGS installation, deep wells are drilled three to six kilometres into hot crystalline basement rock where natural permeability is virtually zero. Engineers inject cold water at controlled high pressure into the borehole—a process termed hydraulic stimulation. Rather than fracturing pristine rock, the hydraulic pressure causes preexisting micro-fissures to shear and self-propagate, establishing an interconnected artificial heat-exchange reservoir.\n\n[C] Once the fracture network is established, production wells are drilled to intersect the circulating fluid. Cold surface water is continuously pumped down injection wells, heated to over two hundred degrees Celsius as it percolates through the subterranean rock matrix, and extracted via production wells to vaporize a low-boiling-point working fluid in a binary cycle turbine.\n\n[D] An even more formidable energy frontier involves tapping into supercritical geothermal fluids. At depths exceeding four kilometres near magmatic intrusions, subterranean water encounters pressures above 22 megapascals and temperatures surpassing 374 degrees Celsius. In this supercritical state, water ceases to exist as either distinct liquid or vapor, possessing the density of a liquid and the transport diffusivity of a gas.\n\n[E] Harvesting supercritical fluids could dramatically multiply energy yields. Because supercritical water possesses immense thermodynamic enthalpy, a single supercritical borehole could generate up to fifty megawatts of continuous electrical power—roughly ten times the energy output of a standard hydrothermal well. However, overcoming the extreme chemical corrosiveness of acidic supercritical brines remains an active metallurgical frontier.",
      "[A] How the mammalian brain converts transient daily experiences into durable long-term memories has long been one of cognitive neuroscience's central enigmas. The prevailing model, known as Two-Stage Memory Consolidation, posits that the hippocampus acts as a temporary buffer that rapidly encodes episodic memories, which are subsequently reorganized and integrated into the neocortex during sleep.\n\n[B] The crucial physiological mechanism driving this transfer is hippocampal sharp-wave ripples (SWRs)—high-frequency electrical oscillations occurring predominantly during slow-wave sleep. During SWR events, ensembles of hippocampal place cells fire in the precise sequential order that was activated during daytime maze exploration, but compressed up to twenty times faster.\n\n[C] This phenomenon, termed 'neural replay', does not occur in isolation. High-frequency hippocampal ripples synchronize with slow cortical oscillations originating in the prefrontal cortex and thalamocortical sleep spindles. This cross-structure dialogue allows the hippocampus to repeatedly 'teach' neocortical circuits, strengthening synaptic connections through long-term potentiation.\n\n[D] Intriguingly, replay is not strictly forward-facing. Researchers tracking rodent neuronal firing have documented reverse replay, where sequences are re-enacted from goal location backward to start point. Reverse replay occurs frequently during awake resting states following rewarding experiences, suggesting that the brain uses backward simulation to compute reward prediction errors and update navigational decision models.\n\n[E] Experimental disruption of sharp-wave ripples demonstrates their causal indispensability. In controlled rodent studies, delivering targeted micro-stimulation to cancel SWRs immediately upon detection severely impaired maze learning and spatial memory retention. Understanding these replay dynamics is currently inspiring artificial intelligence researchers to build neural networks that resist catastrophic forgetting."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Recent archaeobotanical studies show agricultural crops were traded more continuously than luxury silk.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Genetic research proved that peaches were originally domesticated in ancient Persia.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Alfalfa was adopted in China primarily to improve pasture for military cavalry horses.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The karez irrigation systems transported water through uncovered surface canals.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Turpan's underground tunnels drew water from melting mountain glaciers.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Foreign spices like coriander completely replaced traditional Chinese seasoning plants.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "tfng",
        "q": "Mulberry bark was a key fiber source utilized in early paper production.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why were peaches and apricots mistakenly thought to have originated in Persia and Armenia?",
        "options": [
          "Early traders created fraudulent trade receipts",
          "Their botanical Latin species names reflected trade intermediaries",
          "Ancient Chinese emperors banned their export documentation",
          "They only bore edible fruit when grown in Mediterranean soil"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "What was the primary environmental benefit of the karez system in the Turpan oasis?",
        "options": [
          "It eliminated mineral salts from surrounding sand dunes",
          "It prevented water evaporation in extreme desert heat",
          "It generated hydroelectric power for flour mills",
          "It trapped fish swimming from mountain lakes"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "What culinary artifacts were found preserved in Astana cemetery tombs?",
        "options": [
          "Ceramic jars of fermented grape vinegar",
          "Desiccated noodles and filled dumplings",
          "Cast-iron baking ovens for flatbread",
          "Imported Greek amphorae containing olive oil"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Which tree species was indispensable for both sericulture and early paper manufacturing?",
        "options": [
          "The European sweet chestnut",
          "The Mediterranean olive tree",
          "The white mulberry tree",
          "The Himalayan cedar"
        ],
        "answer": 2
      },
      {
        "type": "completion",
        "q": "Underground irrigation channels constructed in oasis cities were known as ________.",
        "answer": "karez"
      },
      {
        "type": "completion",
        "q": "China imported the nutrient-rich forage crop ________ to sustain frontier cavalry horses.",
        "answer": "alfalfa"
      },
      {
        "type": "completion",
        "q": "The Latin scientific name for the peach is Prunus ________.",
        "answer": "persica"
      },
      {
        "type": "mcq",
        "q": "What limitation has historically restricted traditional hydrothermal energy generation?",
        "options": [
          "Excessive atmospheric carbon emissions during extraction",
          "Dependency on rare locations with heat, water, and permeable rock together",
          "Incompatibility with standard national electric distribution grids",
          "High operational fuel costs compared to fossil fuels"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "How does hydraulic stimulation create an underground reservoir in an EGS project?",
        "options": [
          "By melting underground granite through laser heat",
          "By dissolving basalt rock using concentrated hydrochloric acid",
          "By shearing and reopening preexisting micro-fissures with pressurized water",
          "By detonating chemical explosives at the base of the borehole"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "What thermodynamic phase characterizes water in a supercritical state?",
        "options": [
          "It forms an ultra-dense solid ice crystal under heat",
          "It exists simultaneously with liquid density and gas diffusivity",
          "It splits spontaneously into oxygen and hydrogen gas",
          "It condenses into a frozen gel that resists flow"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Why could a single supercritical geothermal well generate ten times more power than a standard well?",
        "options": [
          "It draws electrical charges directly from the Earth's magnetic core",
          "The working fluid contains dissolved radioactive minerals",
          "Supercritical fluid carries extraordinarily high thermodynamic enthalpy",
          "It requires no surface turbine generator to convert energy"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "What engineering challenge currently hinders widespread supercritical fluid extraction?",
        "options": [
          "Extremely low temperatures at magmatic depths",
          "Excessive chemical corrosiveness of hot acidic brines on drill pipes",
          "Total lack of water in deep geological formations",
          "Rapid radioactive decay of surface turbines"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "How does a binary cycle turbine generate power in an EGS plant?",
        "options": [
          "Hot extracted fluid directly turns open-air windmill blades",
          "Thermal energy vaporizes a secondary working fluid with a lower boiling point",
          "Water is split into hydrogen fuel through electrolysis",
          "Heavy steam is stored in pressurized ground chambers"
        ],
        "answer": 1
      },
      {
        "type": "tfng",
        "q": "Conventional hydrothermal hotspots make up over fifty percent of Earth's land surface.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "EGS reservoirs can be created in hot rock that naturally lacks water permeability.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Water reaches a supercritical state at temperatures above 374 degrees Celsius and 22 megapascals.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All existing EGS installations have completely solved borehole metal corrosion.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Binary power plants release zero water vapor into the atmosphere.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "completion",
        "q": "The process of injecting pressurized fluid to open subterranean rock fissures is called hydraulic ________.",
        "answer": "stimulation"
      },
      {
        "type": "completion",
        "q": "In a supercritical state, water has the density of a liquid and the diffusivity of a ________.",
        "answer": "gas"
      },
      {
        "type": "completion",
        "q": "A single supercritical geothermal well could generate up to ________ megawatts of electricity.",
        "answer": "50|fifty"
      },
      {
        "type": "tfng",
        "q": "The Two-Stage Memory Consolidation model states that memories reside permanently in the hippocampus.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Hippocampal sharp-wave ripples occur most frequently during slow-wave sleep.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "During neural replay, sequential neuron firing happens at the exact same speed as daytime exploration.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Reverse replay has been observed during awake resting states following rewards.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Disrupting sharp-wave ripples in rodents produced no detectable effect on spatial memory.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "AI researchers are applying neural replay concepts to prevent catastrophic forgetting in machine learning.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What is the primary role of the hippocampus in the Two-Stage Memory model?",
        "options": [
          "Permanent storage vault for all motor reflexes",
          "Temporary buffer that rapidly encodes episodic experiences",
          "Filter that discards emotional memories immediately",
          "Primary producer of conscious sensory awareness"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "By how much is neuronal firing compressed during sharp-wave ripple replay events?",
        "options": [
          "Up to twice as fast",
          "Roughly five times faster",
          "Up to twenty times faster",
          "Over one hundred times faster"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "What function does reverse replay appear to serve in navigational learning?",
        "options": [
          "Erasing unpleasant maze memories completely",
          "Calculating reward prediction errors and updating navigational models",
          "Conserving electrical glucose in the temporal lobe",
          "Preparing the rodent for immediate deep REM sleep"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Which cortical brain region synchronizes its slow oscillations with hippocampal ripples?",
        "options": [
          "The primary visual cortex",
          "The prefrontal cortex",
          "The olfactory bulb",
          "The spinal motor column"
        ],
        "answer": 1
      },
      {
        "type": "completion",
        "q": "High-frequency electrical oscillations in the hippocampus are called sharp-wave ________.",
        "answer": "ripples"
      },
      {
        "type": "completion",
        "q": "Memory transfer from hippocampus to neocortex strengthens synapses via long-term ________.",
        "answer": "potentiation"
      }
    ]
  },
  {
    "id": 3,
    "title": "Academic Reading Practice Test 3 • Peatland Recovery, Connected Transport & Seed Conservation",
    "passages": [
      "[A] Peatlands are wetlands in which dead vegetation accumulates faster than it decomposes. Waterlogged soil limits the supply of oxygen to microbes, allowing partially decayed plant matter to build up over centuries. The resulting peat may be several metres deep and stores carbon removed from the atmosphere by earlier generations of plants. Although peatlands occupy a relatively small proportion of the Earth's land surface, their carbon stores make them important in climate discussions. Their value extends beyond carbon: they regulate water movement, provide habitat and preserve evidence of past environmental conditions.\n\n[B] Drainage can transform this slow-forming system. Ditches lower the water table, exposing peat to air and accelerating microbial decomposition. The process releases carbon dioxide, while dry surfaces can become more vulnerable to fire. Peat loss can also cause the land surface to subside, damaging roads and other infrastructure. Water flowing from disturbed sites may carry dissolved organic matter into reservoirs, increasing the complexity and cost of treatment. These effects explain why drainage decisions can influence communities well beyond a wetland boundary.\n\n[C] Rewetting is a central restoration method, but it requires careful design. On flat ground, blocking existing channels may raise water levels; on sloping terrain, several low barriers may be needed to slow water movement. Before work begins, teams map peat depth, locate buried pipes and study seasonal flows. A barrier placed without this information can send water towards neighbouring fields or create isolated pools. Restoration plans therefore include monitoring after construction, with adjustments when observations reveal unexpected effects.\n\n[D] Vegetation recovery is not simply a matter of planting the fastest-growing species. Sphagnum mosses are valued because they retain water and contribute to peat formation. Other native plants may provide early cover while moss communities re-establish. Material collected from nearby reference sites can be better adapted to local conditions than imported stock. Yet warmer temperatures may mean that the future plant community will not exactly reproduce the historical one. Ecologists consequently set goals that protect ecological function rather than insisting on an unchanged appearance.\n\n[E] Restoration outcomes emerge at different speeds. Water levels may respond within weeks, and some insects or birds may return over several seasons. A reduction in net greenhouse-gas emissions can take longer, especially where the peat surface has been severely damaged. Researchers distinguish between preventing further carbon loss and rebuilding a functioning carbon sink. The first objective may be achieved before the second. A restored wetland should not be described as immediately cancelling emissions produced elsewhere; its contribution is more accurately understood as avoiding continued damage and improving landscape resilience.\n\n[F] Local cooperation affects whether restoration lasts. Farmers may be concerned about water reaching productive land, while residents may welcome reduced flood peaks or improved wildlife habitat. Agreements that identify maintenance responsibilities and make monitoring results accessible can build trust. Financial incentives may support landholders, but they do not by themselves settle questions about access, boundaries or future land use. Durable projects combine hydrological evidence with consultation and remain willing to revise their approach.\n\n[G] Peatland recovery is a long-term process involving engineering, ecology and public decisions. Reliable programmes set measurable objectives, explain their methods and publish setbacks as well as successes. Such transparency helps other regions learn from comparable sites without assuming that one design can be copied everywhere. Useful evidence identifies why an intervention worked, which local conditions mattered and what should change when results differ from expectations.",
      "[A] Public transport networks were traditionally designed to carry commuters between residential districts and a central business area. This radial model suited cities where employment was concentrated in one centre. Many urban areas now contain several employment zones, universities, hospitals and distribution centres outside the traditional core. A network built around a single destination can make journeys between these newer locations inconvenient, even when each district has a bus route of its own.\n\n[B] Planners increasingly assess connectivity rather than counting routes in isolation. A district may have several services but remain poorly connected if they all terminate at the same interchange. A smaller number of routes can provide better access when they meet at reliable transfer points. The number of changes matters, but so do waiting times, walking distances between platforms and the reliability of connections. Timetables that appear coordinated may fail when a delayed vehicle causes passengers to miss the next service.\n\n[C] Integrated ticketing can reduce the inconvenience of changing between operators. Under a well-designed system, a passenger pays for a journey rather than buying a separate ticket for every leg. However, technical integration does not guarantee a fair fare structure. Daily caps can protect frequent users from unexpectedly high costs, while discounts for low-income passengers may require an application. Authorities must consider whether the people most likely to benefit can actually obtain the concessions.\n\n[D] Mobile-device records and vehicle sensors have expanded the evidence available to planners. Passenger counts can reveal crowded services, while location records can suggest where journeys begin and end. These sources have limitations: people without smartphones may be under-represented, and a device location does not reveal the purpose of a trip. Researchers therefore compare digital records with household surveys, manual counts and interviews. Combining methods takes longer, but can expose patterns automated systems miss.\n\n[E] Accessibility is another measure of network quality. A station may be geographically close yet difficult to reach if its entrance has stairs, the pavement is uneven or the crossing is unsafe. Step-free routes, audible information and clear signs support passengers with different needs, including people carrying luggage or travelling with young children. These features are sometimes treated as optional additions, although they can improve journeys for many users. Retrofitting them after construction can be expensive, so accessibility should be considered during planning.\n\n[F] New routes should be evaluated beyond their first months. Initial passenger numbers may be high because residents are curious, or low because people have not yet changed their routines. Planners track patronage, journey times, operating costs and access to essential services over a longer period. They also examine how benefits are distributed. A route that improves average travel time while leaving a low-income district with fewer services may increase inequality despite looking successful in an overall statistic.\n\n[G] No single model is ideal for every city. Density, street layout, employment patterns and public budgets shape what is practical. A frequent bus corridor may suit one district, while demand-responsive transport may work better in a sparsely populated area. The central task is to make choices transparent, test them against evidence and revise services when results differ from expectations. Network planning is an ongoing public process, not a one-time exercise in drawing a map.",
      "[A] Seed banks preserve genetic variation that may have disappeared from farms or natural habitats. This diversity can become valuable when a crop faces a new disease, rainfall patterns change or breeders seek traits that were previously overlooked. A collection's usefulness depends on accurate records as much as on the physical condition of its seeds. Curators must know where samples came from, how they were handled and whether they remain capable of germination.\n\n[B] Before storage, staff check whether a seed lot is mature, clean and sufficiently dry. Moisture is important because water inside a seed can form ice crystals during freezing and damage living tissues. Many species tolerate drying and low temperatures, but others do not. Seeds that cannot survive conventional storage are often called recalcitrant. They may require alternative methods, such as maintaining living plants, storing tissue at extremely low temperatures or preserving material in field collections. No single protocol is suitable for every species.\n\n[C] Collections require periodic testing. A sample may be germinated under controlled conditions to estimate viability: the proportion capable of producing healthy seedlings. If viability falls below a threshold, staff may arrange regeneration by growing plants and collecting a new batch of seed. This process carries risks. Pollen may arrive from nearby varieties, and a small number of parent plants may fail to represent the genetic range of the original sample. Isolation, adequate population sizes and detailed records help reduce these risks.\n\n[D] The origin of a collection matters ethically as well as scientifically. Some seeds were gathered when local communities had little control over access to their biological resources. Modern agreements increasingly specify how samples may be used, how benefits should be shared and whether communities can obtain material for local cultivation. A database entry that records only a species name and collection date may omit traditional uses, preferred growing conditions or cultural significance. Curators therefore work with local organisations to improve documentation and governance.\n\n[E] Digital databases make collections easier to discover, but they can suggest that all stored material is immediately available. Some samples are restricted by legal agreements, others are too small to distribute, and some have not been tested recently. A catalogue should distinguish between material physically present, material known to be viable and material that can be supplied. Clear status labels prevent researchers from planning experiments around access that cannot be guaranteed.\n\n[F] Seed banks cannot replace conservation in natural habitats. A stored sample represents only part of the variation in a living population and does not preserve ecological relationships among plants, pollinators, soil organisms and other species. In-situ conservation protects those relationships where they developed. Ex-situ collections provide a complementary safeguard, especially when a habitat is threatened or material is needed for research and restoration.\n\n[G] Long-term conservation requires stable funding, skilled staff and cooperation among institutions. Equipment failures, power interruptions and incomplete records can undermine decades of work. Many collections keep duplicate samples at geographically separate facilities, maintain backup records and test emergency procedures. The goal is not simply to accumulate the largest number of accessions, but to maintain collections that remain trustworthy, representative and useful to future generations."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Peat accumulates when waterlogged conditions slow the decomposition of dead vegetation.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Most peatland carbon is stored in branches of mature trees.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Drainage can expose peat to oxygen and accelerate decomposition.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Every restored peatland becomes a net carbon sink within one year.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What can dissolved organic matter from disturbed peat increase?",
        "options": [
          "Increase water-treatment costs",
          "Prevent all algal growth",
          "Make reservoirs deeper"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why may a sloping restoration site need several low barriers?",
        "options": [
          "Increase vehicle access",
          "Slow water movement",
          "Attract grazing animals"
        ],
        "answer": 1
      },
      {
        "type": "completion",
        "q": "Peat contains a large store of ______ accumulated from vegetation.",
        "answer": "carbon"
      },
      {
        "type": "completion",
        "q": "Ditches lower the ______ table and allow air to reach peat.",
        "answer": "water"
      },
      {
        "type": "tfng",
        "q": "A poorly positioned barrier can affect neighbouring farmland.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Which plants are valued for retaining water and contributing to peat formation?",
        "options": [
          "Sphagnum mosses",
          "Oak seedlings",
          "Alpine grasses"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Restoration should introduce any fast-growing species regardless of ecological effects.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Researchers distinguish preventing carbon loss from rebuilding a carbon ______.",
        "answer": "sink"
      },
      {
        "type": "mcq",
        "q": "Which response may occur within weeks after rewetting?",
        "options": [
          "Water levels changing",
          "All species returning immediately",
          "The peat layer being fully replaced"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A restored wetland instantly cancels emissions produced elsewhere.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Traditional radial transport networks mainly served journeys to a central business area.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What can make a district poorly connected despite having several bus routes?",
        "options": [
          "All routes ending at one interchange",
          "Every bus having a low floor",
          "A station offering clear signs"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "A passenger may pay for a journey rather than a separate ______ for each leg.",
        "answer": "ticket"
      },
      {
        "type": "tfng",
        "q": "Integrated ticketing automatically guarantees a fair fare structure.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why do planners combine mobile records with surveys and interviews?",
        "options": [
          "Identify patterns one data source may miss",
          "Avoid passenger counts",
          "Remove public consultation"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A mobile device's location always reveals the purpose of a journey.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "A station route without stairs is described as ______-free.",
        "answer": "step"
      },
      {
        "type": "mcq",
        "q": "When should accessibility features ideally be considered?",
        "options": [
          "Only after a station opens",
          "During the planning stage",
          "When the network closes"
        ],
        "answer": 1
      },
      {
        "type": "tfng",
        "q": "Passenger numbers in the first months may not represent long-term demand.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Planners examine whether transport benefits are distributed across ______.",
        "answer": "neighbourhoods"
      },
      {
        "type": "mcq",
        "q": "Which factor can influence the choice of a transport model?",
        "options": [
          "Street layout",
          "Ticket-machine colour",
          "The city name"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Network services should be revised when evidence contradicts expectations.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Every city should adopt the same transport network design.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Seed banks can preserve genetic variation no longer common in farms or habitats.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why must many seeds be dried before freezing?",
        "options": [
          "Encourage immediate flowering",
          "Reduce damage from ice crystals",
          "Increase seed size"
        ],
        "answer": 1
      },
      {
        "type": "completion",
        "q": "Seeds unable to tolerate conventional drying and freezing are called ______.",
        "answer": "recalcitrant"
      },
      {
        "type": "tfng",
        "q": "The same storage protocol is suitable for every plant species.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What does a germination test help staff estimate?",
        "options": [
          "The market price of a crop",
          "The viability of a seed sample",
          "The height of the storage building"
        ],
        "answer": 1
      },
      {
        "type": "completion",
        "q": "Growing plants to collect a replacement seed batch is called ______.",
        "answer": "regeneration"
      },
      {
        "type": "tfng",
        "q": "Pollen from nearby varieties can affect regenerated samples.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why do modern agreements record how biological samples may be used?",
        "options": [
          "Address access and benefit-sharing",
          "Prevent all research",
          "Remove community involvement"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A database should distinguish stored material, viable material and material available for supply.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Conservation within a species' natural environment is known as ______-situ conservation.",
        "answer": "in"
      },
      {
        "type": "tfng",
        "q": "Seed collections preserve all ecological relationships found in natural habitats.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why do institutions keep duplicate samples at separate facilities?",
        "options": [
          "Reduce the risk of losing collections",
          "Increase catalogue prices",
          "Avoid viability tests"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The goal is to preserve collections that remain trustworthy and ______.",
        "answer": "representative"
      }
    ]
  },
  {
    "id": 4,
    "title": "Academic Reading Practice Test 4 • Urban Heat Adaptation, Endangered Languages & Radio Astronomy",
    "passages": [
      "[A] Cities are often several degrees warmer than their surrounding countryside, a phenomenon commonly called the urban heat-island effect. Buildings and roads absorb solar energy during the day and release it slowly after sunset. Dark surfaces, limited vegetation and waste heat from vehicles and air-conditioning systems can intensify the effect. The consequences are not distributed evenly: residents in densely built districts with little tree cover may face greater exposure than people living near parks or water.\n\n[B] One response is to increase urban shade. Trees cool streets through both shading and evapotranspiration, the process by which water moves from soil through plants and evaporates from leaves. However, planting programmes require careful selection. Species must tolerate local conditions, provide an adequate canopy and avoid damaging underground pipes or overhead cables. Young trees also need watering and protection until their roots are established. A city that counts only the number of trees planted may therefore overestimate the success of its programme.\n\n[C] Reflective roofs offer another intervention. A light-coloured roof absorbs less solar radiation than a dark one, reducing the heat transferred into the building. Some cities provide grants to encourage property owners to install reflective coatings, although the performance of a coating can decline as dust accumulates. Green roofs, by contrast, support vegetation in a layer of engineered growing medium. They can retain rainwater and provide habitat, but their installation may require structural assessment because saturated soil adds weight.\n\n[D] Researchers increasingly argue that no single measure is sufficient. A shaded street may still be uncomfortable if nearby buildings prevent air movement, while a reflective roof does little for pedestrians waiting at an unshaded bus stop. Effective plans combine surface changes, vegetation, building design and public facilities. They also identify vulnerable groups, including older people and outdoor workers, and provide accessible cooling spaces during heat alerts.\n\n[E] Evaluation is essential. Temperature sensors should be placed at different heights and in contrasting neighbourhoods, with measurements taken at comparable times. Satellite images can reveal broad surface-temperature patterns, but they do not directly measure the conditions experienced by a person walking at street level. Combining remote sensing with local observations and residents' reports gives planners a more complete picture. Long-term monitoring can show whether an intervention remains effective as trees mature, materials weather and the climate changes.",
      "[A] Around the world, thousands of languages are used by communities of very different sizes. A language may become endangered when children no longer learn it as their first language, even if older speakers continue to use it regularly. The causes are rarely simple. Migration, schooling in a dominant language, economic pressure and the belief that a local language offers few employment opportunities can all influence family decisions.\n\n[B] Documentation projects often begin by recording conversations with fluent speakers. Researchers may also collect songs, stories, place names and specialist vocabulary relating to local environments. Audio recordings preserve pronunciation and rhythm, while video can capture gestures and the physical context of communication. Yet recording alone does not ensure that a language will remain in everyday use. Archives are valuable resources, but they cannot replace the social relationships through which children acquire language.\n\n[C] Community-led teaching can strengthen those relationships. Some programmes pair older speakers with young learners in informal settings such as kitchens, gardens and workshops. Others develop classes for parents who want to use the language at home. The most effective approach depends on local priorities: a community with many fluent adults may focus on family transmission, whereas a community with very few speakers may first need intensive learning materials and trained teachers.\n\n[D] Digital technology has expanded the range of available tools. Online dictionaries allow users to search for words, listen to pronunciation and contribute examples. Messaging groups can connect speakers who live far apart, and keyboard software makes it easier to write in languages that use unfamiliar characters. Nevertheless, access to reliable internet and suitable devices is uneven. Digital projects also need clear decisions about who controls recordings and whether sensitive cultural material may be shared publicly.\n\n[E] Linguistic revitalisation is therefore not simply a technical exercise. It involves decisions about identity, education, privacy and the distribution of resources. Outside researchers can provide training and equipment, but community members should determine the goals and conditions of a project. Progress may be measured not only by the number of archived words, but by whether young people use the language with relatives, create new songs or choose it for ordinary conversation.",
      "[A] Radio astronomy studies objects in space by detecting radio waves rather than visible light. These waves can pass through clouds of cosmic dust that obscure optical observations, allowing astronomers to investigate regions where stars are forming. Radio observations also reveal emissions from energetic particles moving through magnetic fields and from clouds of cold gas that may be difficult to detect by other means.\n\n[B] A radio telescope does not always resemble the familiar single dish. Some observatories connect many antennas across a wide area and combine their signals using a technique called interferometry. The resulting instrument can achieve the resolving power of a much larger telescope, although its performance depends on accurate timing and the precise measurement of distances between antennas. The method is especially useful when astronomers need to distinguish fine structures in a distant object.\n\n[C] The collected signals are extremely weak. Engineers use sensitive receivers and carefully designed electronics to amplify them without adding excessive noise. Observatories are often placed far from major population centres because mobile networks, radar systems and household devices can produce interference. Even in remote locations, researchers must identify and remove unwanted signals during data processing. This task has become more demanding as wireless communication has expanded.\n\n[D] Radio astronomy also requires substantial computing resources. A modern array may generate more data in a short period than a research team can inspect manually. Software calibrates the measurements, corrects for atmospheric and instrumental effects, and combines observations into images. Algorithms can identify patterns, but astronomers still need to assess whether an apparent signal is genuine or an artefact introduced by processing.\n\n[E] International cooperation is increasingly important. Different observatories can observe the same object at different frequencies, and combining their findings helps scientists build a fuller account of its physical properties. Shared standards make it easier to compare measurements, while open data policies allow independent teams to test published conclusions. The challenge is to balance broad access with the cost of maintaining facilities and processing large datasets."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Urban heat islands can remain warmer than nearby rural areas after sunset.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The urban heat-island effect is caused exclusively by vehicle emissions.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Evapotranspiration involves water evaporating from plant leaves.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All tree species are equally suitable for planting beside city roads.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The success of a tree-planting programme can be judged accurately by counting newly planted trees alone.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Dust may reduce the performance of reflective roof coatings.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Green roofs can add weight to a building when their growing medium is saturated.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why might a city combine satellite images with street-level observations?",
        "options": [
          "Satellite images directly measure personal comfort",
          "The methods provide different kinds of temperature information",
          "Street observations are always more accurate than sensors",
          "Satellite images can identify every vulnerable resident"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Which factor should be considered when selecting trees for a street?",
        "options": [
          "Whether their roots may interfere with infrastructure",
          "Whether they lose all their leaves in summer",
          "Whether they can grow without any maintenance",
          "Whether they prevent all movement of air"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What limitation of reflective roofs is mentioned?",
        "options": [
          "They cannot be installed on existing buildings",
          "Their coatings may become less effective as dust collects",
          "They always increase indoor temperatures",
          "They require large quantities of drinking water"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "According to the passage, effective heat plans should:",
        "options": [
          "Focus only on reducing vehicle use",
          "Replace all parks with reflective surfaces",
          "Combine several measures and consider vulnerable groups",
          "Measure temperatures only from satellites"
        ],
        "answer": 2
      },
      {
        "type": "completion",
        "q": "The urban heat-island effect can be intensified by waste heat from vehicles and ______ systems.",
        "answer": "air-conditioning"
      },
      {
        "type": "completion",
        "q": "Trees cool streets partly through a process known as ______.",
        "answer": "evapotranspiration"
      },
      {
        "type": "completion",
        "q": "Green roofs use an engineered layer of growing ______.",
        "answer": "medium"
      },
      {
        "type": "tfng",
        "q": "A language can be endangered even while older members of a community still speak it.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Economic pressure may influence parents to favour a dominant language.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Audio recordings can preserve pronunciation and rhythm.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage states that video recordings are always more useful than audio recordings.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "tfng",
        "q": "An archive can fully replace the everyday interaction through which children learn a language.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "All endangered-language communities should adopt an identical teaching programme.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Digital dictionaries can include spoken examples of words.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What is one limitation of relying on recordings to preserve a language?",
        "options": [
          "They cannot store pronunciation",
          "They do not by themselves maintain everyday use",
          "They prevent older speakers from teaching",
          "They are unsuitable for collecting stories"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Which approach may suit a community with many fluent adult speakers?",
        "options": [
          "Concentrating only on external archives",
          "Stopping family use until a dictionary is complete",
          "Encouraging transmission between generations at home",
          "Replacing local teaching with automated translation"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "Why might a digital language project be difficult to access?",
        "options": [
          "Internet and device availability is uneven",
          "Online dictionaries cannot store vocabulary",
          "Messaging groups work only in cities",
          "Digital keyboards cannot represent local characters"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Who should decide the goals and conditions of a revitalisation project?",
        "options": [
          "International technology companies",
          "Outside researchers alone",
          "The community members involved",
          "The largest school in the capital"
        ],
        "answer": 2
      },
      {
        "type": "completion",
        "q": "Researchers may collect specialist vocabulary relating to local ______.",
        "answer": "environments"
      },
      {
        "type": "completion",
        "q": "Some programmes pair older speakers with young ______.",
        "answer": "learners"
      },
      {
        "type": "completion",
        "q": "Digital projects need clear decisions about who controls ______.",
        "answer": "recordings"
      },
      {
        "type": "tfng",
        "q": "Radio waves can reveal regions hidden from optical telescopes by cosmic dust.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Interferometry combines signals from multiple antennas.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The resolving power of an antenna array is unrelated to the distances between its antennas.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Radio observatories are often located away from sources of electronic interference.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage claims that all unwanted radio signals can be prevented before they reach a telescope.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Software processing removes the need for astronomers to evaluate possible artefacts.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is one advantage of radio observations described in the passage?",
        "options": [
          "They can pass through clouds of cosmic dust",
          "They require no electronic equipment",
          "They always produce visible-colour images",
          "They are unaffected by magnetic fields"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is required for an antenna array to perform effectively?",
        "options": [
          "Identical weather at every antenna",
          "Accurate timing and distance measurements",
          "A single receiver placed in a city",
          "The absence of all computing systems"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Why are radio observatories often placed in remote locations?",
        "options": [
          "To reduce interference from communication equipment",
          "To make cosmic objects physically closer",
          "To avoid collecting weak signals",
          "To eliminate the need for data processing"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What do algorithms do during radio astronomy data processing?",
        "options": [
          "Replace all observations with simulations",
          "Calibrate and combine measurements into images",
          "Guarantee that every detected signal is genuine",
          "Prevent international teams from sharing results"
        ],
        "answer": 1
      },
      {
        "type": "completion",
        "q": "Radio telescopes detect emissions from energetic particles moving through magnetic ______.",
        "answer": "fields"
      },
      {
        "type": "completion",
        "q": "The technique that combines signals from several antennas is called ______.",
        "answer": "interferometry"
      }
    ]
  },
  {
    "id": 5,
    "title": "Academic Reading Practice Test 5 • Coral Reef Restoration, Public Libraries & Battery Recycling",
    "passages": [
      "[A] Coral reefs are among the most biologically diverse marine environments, yet many have been damaged by rising sea temperatures, pollution and destructive fishing practices. When corals experience prolonged heat stress, they may expel the microscopic algae living in their tissues. This process, known as bleaching, removes an important source of energy and can eventually lead to coral death if stressful conditions continue. Local restoration projects cannot reverse global warming, but they may help damaged reef areas recover and preserve habitats while wider environmental measures are pursued.\n\n[B] One restoration technique involves growing small coral fragments in underwater nurseries. Fragments are attached to frames or suspended structures where currents provide nutrients and water movement. Once they reach a suitable size, divers transfer them to carefully selected sites on the reef. The choice of location matters: strong waves can dislodge newly attached corals, while excessive sediment can cover their surfaces and interfere with feeding. Project teams therefore assess depth, water clarity and the condition of the surrounding reef before transplantation.\n\n[C] Another approach uses naturally broken fragments collected after storms. This can reduce the need to remove healthy colonies, although the supply of suitable material is unpredictable. Some programmes also experiment with growing corals from larvae produced during spawning events. Larvae can settle on prepared surfaces, creating genetically varied groups. However, successful settlement depends on water conditions and the presence of suitable surfaces, and the young corals may be vulnerable to predators.\n\n[D] Restoration teams increasingly monitor more than the survival of transplanted corals. They record growth, reproductive activity, fish abundance and the return of other organisms. A project that produces a high number of surviving fragments may still have limited ecological value if the surrounding habitat remains degraded. Long-term monitoring can reveal whether restored patches become functioning parts of the reef rather than isolated clusters of coral.\n\n[E] Community participation is also important. Local fishers can identify changes in reef conditions and help protect restoration sites from damaging activities. Tourism operators may contribute funding or explain the purpose of temporary access restrictions to visitors. Nevertheless, projects need realistic goals and transparent reporting. Restoration is labour-intensive, and it should complement, rather than replace, measures that reduce pollution, protect coastal ecosystems and limit greenhouse-gas emissions.",
      "[A] Public libraries have changed considerably since their earliest institutional forms. In several ancient societies, collections of written records were maintained by temples, rulers or scholars, but access was often restricted to officials and selected readers. The modern idea of a library serving a broad public developed gradually, influenced by changes in education, printing, civic organisation and beliefs about access to knowledge.\n\n[B] The expansion of printing reduced the cost of producing books and increased the number of texts available to readers. Yet affordability did not automatically create equal access. In industrial cities, long working hours, crowded housing and limited schooling meant that many people had little opportunity to use private collections. Subscription libraries offered access to members who could pay, while charitable and municipal initiatives began to provide reading rooms and lending services to wider groups.\n\n[C] The establishment of public libraries was often linked to local campaigns. Reformers argued that access to books could support literacy, independent learning and informed participation in civic life. Some employers and philanthropists funded libraries, but municipal authorities increasingly accepted responsibility for maintaining them. Public funding created a more stable service, although decisions about location, opening hours and the selection of books continued to reflect political and social priorities.\n\n[D] During the twentieth century, libraries expanded beyond lending printed volumes. They provided reference services, newspapers, children's activities and spaces for public meetings. Trained librarians helped readers locate reliable information and navigate growing collections. Later, computers and internet access became important services, particularly for people who did not have suitable equipment at home. The library's role therefore broadened from storing books to helping people use information in different forms.\n\n[E] Digital collections have created new opportunities but have not made physical libraries unnecessary. Online catalogues can connect users to resources held in distant institutions, while electronic books allow readers to borrow without travelling. However, licensing restrictions may limit how many people can use a digital title at once, and not every user has a reliable connection or the confidence to work independently online. Many libraries now combine digital provision with quiet study areas, practical assistance and community programmes. Their continuing value lies partly in offering a trusted public place where access to information is supported by human guidance.",
      "[A] Rechargeable batteries are central to portable electronics and electric transport, but their environmental impact depends partly on what happens when they reach the end of their useful life. A discarded battery may contain valuable metals as well as materials that require careful handling. Recycling can recover some of these resources, reduce demand for newly mined materials and limit the amount of waste sent to disposal facilities. However, batteries vary in chemistry and design, so a single recycling process is not suitable for every product.\n\n[B] Collection is the first challenge. Batteries may be built into devices that consumers do not know how to open, or they may be discarded with ordinary household rubbish. Damaged units can create fire risks if they are crushed or exposed to unsuitable conditions. Collection systems therefore need clear labelling, convenient drop-off points and safe storage procedures. Retailers, local authorities and manufacturers may all have a role in informing consumers about where used batteries should be taken.\n\n[C] At a recycling facility, workers first identify and sort batteries by chemistry and condition. Some processes use mechanical treatment to separate casings and components, while others rely on chemical solutions to recover particular metals. Hydrometallurgical methods dissolve selected materials in liquid solutions, after which metals can be separated and purified. Pyrometallurgical methods use high temperatures to extract certain metals, but they may require additional treatment to recover substances that remain in slag or gases.\n\n[D] The efficiency of recycling is influenced by product design. Batteries that are difficult to disassemble can increase labour costs and make material recovery more complicated. Manufacturers can help by reducing unnecessary adhesives, providing clear information about chemical composition and designing packs that can be separated safely. Standardised labelling may also improve sorting, although different battery formats and rapid changes in technology continue to complicate the process.\n\n[E] Recycling alone cannot meet every demand for battery materials. Some metals are lost during processing, and the volume of used batteries may remain too small to supply expanding industries for many years. Reuse can delay recycling: a battery that no longer provides enough range for a vehicle may still be suitable for stationary energy storage, provided its condition is assessed carefully. A circular battery system therefore combines longer product life, repair, second-life applications, responsible collection and effective material recovery."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Coral bleaching can occur when corals expel algae living in their tissues.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage claims that local reef restoration can reverse global warming.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Underwater nurseries may use frames to support growing coral fragments.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Strong waves can cause newly attached corals to become dislodged.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The supply of naturally broken coral fragments is predictable throughout the year.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Larval restoration can produce groups with genetic variation.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All restoration programmes use only coral fragments collected after storms.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why do project teams assess water clarity before transplanting coral?",
        "options": [
          "Sediment can interfere with coral feeding",
          "Clear water prevents all predators",
          "It determines the age of the reef",
          "It removes the need for monitoring"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What does the passage suggest about measuring restoration success?",
        "options": [
          "Count only the fragments initially attached",
          "Assess ecological indicators as well as coral survival",
          "Measure the number of visiting tourists",
          "Compare the price of nursery equipment"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "How may local fishers contribute to restoration?",
        "options": [
          "By identifying reef changes and helping protect sites",
          "By replacing all scientific monitoring",
          "By collecting healthy colonies for sale",
          "By deciding global emissions policy"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is the main purpose of the final paragraph?",
        "options": [
          "To argue that tourism should be prohibited",
          "To describe how community involvement can support realistic restoration",
          "To explain the chemistry of coral bleaching",
          "To compare the cost of different diving equipment"
        ],
        "answer": 1
      },
      {
        "type": "completion",
        "q": "Bleaching can remove an important source of energy when corals expel microscopic ______.",
        "answer": "algae"
      },
      {
        "type": "completion",
        "q": "Nursery frames allow water movement and the delivery of ______.",
        "answer": "nutrients"
      },
      {
        "type": "completion",
        "q": "Teams may record fish abundance and coral ______ activity.",
        "answer": "reproductive"
      },
      {
        "type": "tfng",
        "q": "Ancient collections of written records were always open to every member of society.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The spread of printing increased the number of texts available to readers.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Subscription libraries generally required members to pay for access.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage identifies municipal authorities as the only original supporters of public libraries.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Public funding helped make library services more stable.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The responsibilities of libraries remained limited to lending printed books throughout the twentieth century.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Digital collections have removed the need for all physical library buildings.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What restricted many industrial workers from using private book collections?",
        "options": [
          "A lack of interest in reading",
          "Long working hours and limited schooling",
          "A shortage of printing presses",
          "A ban on municipal lending"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Why did reformers support public libraries?",
        "options": [
          "To replace schools with reading rooms",
          "To encourage literacy and informed civic participation",
          "To limit the circulation of newspapers",
          "To make all books privately owned"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "What is one limitation of electronic book lending mentioned in the passage?",
        "options": [
          "Digital books cannot be searched",
          "Licences may restrict simultaneous users",
          "Readers must always visit the library",
          "Online catalogues cannot list distant collections"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "What continuing value do libraries offer?",
        "options": [
          "A trusted place with human guidance and access to information",
          "A guarantee that every digital title is free",
          "A replacement for all forms of education",
          "A service limited to people with home computers"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Subscription libraries offered access to members who could ______.",
        "answer": "pay"
      },
      {
        "type": "completion",
        "q": "Trained librarians helped readers locate reliable ______.",
        "answer": "information"
      },
      {
        "type": "completion",
        "q": "Digital collections may be limited by licensing ______.",
        "answer": "restrictions"
      },
      {
        "type": "tfng",
        "q": "All rechargeable batteries can be processed using the same recycling method.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Damaged batteries can present fire risks during collection and storage.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Hydrometallurgical methods use liquid solutions to recover selected materials.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Pyrometallurgical processes always recover every substance without further treatment.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Product design can affect the cost and complexity of battery recycling.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage states that recycled materials already meet all future battery-industry demand.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why are clear labels and convenient collection points important?",
        "options": [
          "They encourage safe disposal and sorting",
          "They make batteries last indefinitely",
          "They remove the need for chemistry checks",
          "They prevent all battery damage"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is a characteristic of hydrometallurgical recycling?",
        "options": [
          "It uses high temperatures only",
          "It dissolves selected materials in liquid solutions",
          "It avoids separating metals",
          "It stores batteries for later reuse"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "How can manufacturers make recycling easier?",
        "options": [
          "Use more permanent adhesives",
          "Avoid publishing chemical information",
          "Design battery packs for safer disassembly",
          "Make every battery a different shape"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "What does the passage mean by a second-life application?",
        "options": [
          "Using a battery for another purpose after vehicle use",
          "Selling a new battery at a discount",
          "Recycling a battery before it is used",
          "Keeping a damaged battery in storage"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Recycling can reduce demand for newly ______ materials.",
        "answer": "mined"
      },
      {
        "type": "completion",
        "q": "High-temperature recycling may leave some substances in slag or ______.",
        "answer": "gases"
      }
    ]
  },
  {
    "id": 6,
    "title": "Academic Reading Practice Test 6 • Archaeological Mapping, Pollinator Navigation & Desalination",
    "passages": [
      "[A] Archaeologists have traditionally relied on excavation to reveal remains of past settlements. Excavation provides detailed evidence about buildings, tools and everyday activities, but it is destructive: once a layer has been removed, its original position cannot be reconstructed exactly. Researchers increasingly combine limited excavation with non-invasive survey methods that help identify promising locations before digging begins.\n\n[B] Aerial photography can identify features difficult to see from the ground. Differences in crop growth may reveal buried walls or ditches, while shadows can make low earthworks visible at particular times of day. Laser scanning from aircraft enables teams to map ground surfaces beneath some types of vegetation. The technique records reflected laser pulses and produces detailed elevation models, although dense canopy and difficult terrain can still affect data quality.\n\n[C] Geophysical methods provide another source of information. Ground-penetrating radar sends electromagnetic pulses into soil and records reflections from boundaries between materials. Magnetometry measures small variations in the Earth's magnetic field that may be caused by fired structures, pits or ditches. Each technique has strengths and limitations. Radar performance depends on soil conditions, while magnetic surveys may be affected by modern metal objects, fences and buried services.\n\n[D] Survey results are not direct pictures of the past. A strong radar reflection may indicate a buried feature, but it does not automatically reveal whether that feature is a wall, a natural deposit or a modern disturbance. Archaeologists compare different data sources, examine patterns and sometimes excavate a small sample to test an interpretation. Recording uncertainty is important because later researchers may have improved instruments or different analytical methods.\n\n[E] Digital maps also raise questions about long-term preservation. Survey data may be stored in formats that become difficult to open as software changes. Research teams therefore document equipment settings, coordinate systems and processing decisions, and keep copies in more than one secure location. Sharing data supports comparison between sites, but sensitive information about vulnerable archaeological locations may need controlled access to reduce the risk of looting.",
      "[A] Many insects use visual information to navigate between feeding sites and their nests. Foraging bees learn the position of landmarks and can use patterns in the sky to maintain a direction of travel. Their navigation is not simply a matter of following a scent trail: it involves combining several sources of information and updating a route as the environment changes.\n\n[B] The sun provides a useful directional reference, but it moves across the sky during the day. Bees compensate with an internal timekeeping mechanism that helps them interpret its changing position. On overcast days, some species use patterns of polarised light, which remain detectable even when the solar disc is hidden. These cues are processed alongside visual landmarks such as trees, buildings and distinctive landscape shapes.\n\n[C] Experiments show that bees can learn routes through artificial environments. Researchers may move a landmark or alter a visual pattern and observe whether insects adjust their flight paths. Such studies suggest that bees form memories of spatial relationships among features rather than memorising only a sequence of turns. However, how far results from controlled laboratory settings apply to complex natural landscapes remains an active research question.\n\n[D] Navigation changes with experience. Young foragers may make orientation flights near the nest, gradually learning the appearance of the surrounding area. Experienced bees can travel farther and return using familiar routes, but unexpected obstacles or changed landmarks may cause temporary confusion. Some species also communicate food locations through movements indicating direction and distance, allowing nest-mates to search more efficiently.\n\n[E] Understanding insect navigation has practical implications. Habitat corridors and flower-rich patches may be more useful when connected by recognisable features, while uniform landscapes can make orientation harder. Artificial lighting at night may disrupt the behaviour of some insects, although effects vary by species. Conservation planners need to consider not only the amount of habitat available but also how easily insects move between feeding and nesting areas.",
      "[A] Desalination removes dissolved salts from seawater or brackish water to produce water suitable for particular uses. It can provide an additional supply for coastal regions where rainfall is unreliable, but it is not a universal solution to water scarcity. Plants require energy, specialised equipment and regular maintenance, and their environmental effects depend on how intake water and concentrated waste are managed.\n\n[B] Two broad approaches are widely used. Thermal desalination heats saline water so fresh water evaporates and is later condensed, leaving most dissolved salts behind. Reverse osmosis uses pressure to force water through a semi-permeable membrane that restricts the passage of salts. Reverse-osmosis systems have become common because they can use less energy than many traditional thermal processes, although performance depends on membrane condition and incoming water quality.\n\n[C] Before water enters a desalination plant, it usually passes through pre-treatment stages. Screens remove larger debris, while filtration reduces suspended particles that could damage equipment or block membranes. Operators may adjust chemical conditions to control scaling and biological growth. Even with careful preparation, membranes gradually become fouled and require cleaning or replacement, adding to operating costs.\n\n[D] The concentrated brine left after desalination presents a separate challenge. If discharged without suitable controls, it can increase salinity near the release point and affect marine organisms. Some facilities dilute brine or release it through engineered outlets designed to improve mixing. The environmental outcome depends on local currents, water depth, discharge design and the sensitivity of nearby habitats. Monitoring is needed because conditions can change over time.\n\n[E] Researchers are exploring ways to improve desalination efficiency. Renewable electricity can reduce emissions associated with energy use, while energy-recovery devices capture pressure from the concentrated stream in reverse-osmosis systems. Some projects investigate extracting useful minerals from brine, but commercial viability varies and recovery can require additional processing. Demand management, leakage reduction and wastewater reuse remain important because producing more water does not remove the need to use it efficiently."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Excavation can permanently alter the position of archaeological layers.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Non-invasive surveys are used only after every excavation has been completed.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Crop growth differences can sometimes indicate buried archaeological features.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Laser scanning can produce detailed models of ground elevation.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Dense vegetation has no effect on the quality of airborne laser data.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Ground-penetrating radar records reflections from boundaries between materials.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Magnetometry is never affected by modern objects.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why do archaeologists combine several survey methods?",
        "options": [
          "Each method reveals different evidence and has limitations",
          "All methods produce identical results",
          "They eliminate the need to interpret findings",
          "They guarantee every buried object is located"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What may archaeologists do to test an interpretation of survey data?",
        "options": [
          "Remove all vegetation",
          "Excavate a small sample",
          "Discard original measurements",
          "Replace the survey with photographs"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Why might access to some archaeological data be restricted?",
        "options": [
          "To reduce looting risks at vulnerable sites",
          "To prevent comparison between sites",
          "Because digital maps cannot be copied",
          "To avoid recording equipment settings"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is the main point of paragraph D?",
        "options": [
          "Survey results require interpretation and may remain uncertain",
          "Radar always identifies the exact age of a wall",
          "Excavation is no longer used",
          "Magnetic surveys are always more reliable"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Aerial shadows can reveal low ______ at certain times of day.",
        "answer": "earthworks"
      },
      {
        "type": "completion",
        "q": "Magnetometry measures variations in the Earth's magnetic ______.",
        "answer": "field"
      },
      {
        "type": "completion",
        "q": "Survey teams should record equipment settings and coordinate ______.",
        "answer": "systems"
      },
      {
        "type": "tfng",
        "q": "Bees can use information from the sky as well as landmarks to navigate.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The sun's position remains fixed throughout the day.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Some bees can detect polarised light when the sun is obscured by clouds.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage says that scent trails are the only information bees use.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Experiments may involve changing the position of a visual landmark.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Research has conclusively shown that laboratory findings apply to every natural environment.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Young foragers may learn their surroundings during flights near the nest.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "How do bees compensate for the sun's movement?",
        "options": [
          "By using an internal timekeeping mechanism",
          "By remaining inside the nest",
          "By following only other insects",
          "By avoiding all visual landmarks"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What do route-learning experiments suggest about bee memory?",
        "options": [
          "Bees remember relationships among spatial features",
          "Bees cannot recognise artificial objects",
          "Bees use no directional information",
          "Bees memorise only flower colours"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What may make navigation more difficult for insects?",
        "options": [
          "Connected flower-rich habitat",
          "Recognisable landmarks",
          "Uniform landscapes with few distinctive features",
          "A range of feeding sites"
        ],
        "answer": 2
      },
      {
        "type": "mcq",
        "q": "What is one practical implication of navigation research?",
        "options": [
          "Habitat planning should consider movement between feeding and nesting areas",
          "All artificial lights should be placed inside nests",
          "Conservation should focus only on total habitat area",
          "Landmarks should be removed from parks"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Bees use patterns in the sky to maintain a ______ of travel.",
        "answer": "direction"
      },
      {
        "type": "completion",
        "q": "Some species detect patterns of polarised ______.",
        "answer": "light"
      },
      {
        "type": "completion",
        "q": "Experienced bees can return using familiar ______.",
        "answer": "routes"
      },
      {
        "type": "tfng",
        "q": "Desalination can remove dissolved salts from seawater.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage describes desalination as a complete solution to every water shortage.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Thermal desalination involves evaporation followed by condensation.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Reverse osmosis uses a semi-permeable membrane.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Pre-treatment may reduce particles that could block membranes.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why is reverse osmosis widely used?",
        "options": [
          "It can use less energy than many traditional thermal processes",
          "It requires no pressure",
          "It removes the need for pre-treatment",
          "It produces no concentrated waste"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is one possible effect of uncontrolled brine discharge?",
        "options": [
          "Lower salinity in all surrounding water",
          "Increased salinity near the release point",
          "Permanent removal of marine currents",
          "An immediate increase in rainfall"
        ],
        "answer": 1
      },
      {
        "type": "mcq",
        "q": "Which factor affects the environmental impact of brine release?",
        "options": [
          "Local currents and nearby habitat sensitivity",
          "The colour of plant buildings",
          "The number of visitors",
          "The distance to an airport"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What do energy-recovery devices do in some reverse-osmosis systems?",
        "options": [
          "Capture pressure from the concentrated stream",
          "Heat seawater using sunlight only",
          "Remove all minerals from brine",
          "Replace the need for membranes"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Screens remove larger ______ before water enters the plant.",
        "answer": "debris"
      },
      {
        "type": "completion",
        "q": "Membranes may gradually become ______ during operation.",
        "answer": "fouled"
      },
      {
        "type": "completion",
        "q": "Producing more water does not remove the need to use it ______.",
        "answer": "efficiently"
      }
    ]
  },
  {
    "id": 7,
    "title": "Academic Reading Practice Test 7 • Underground Wayfinding, Seed Banks & Artificial Light",
    "passages": [
      "[A] Urban railway stations are not simply points where passengers board trains. Their design shapes how visitors understand a city, move through public space and make decisions under time pressure. Older systems often prioritised structural efficiency, leaving signs and passenger information to be added after platforms and corridors had been constructed. This sometimes created interchanges in which exits were poorly distinguished and connecting routes changed direction without warning.\n\n[B] Contemporary planners study the entire passenger journey, from the pavement outside to the platform and final exit. Clear sightlines allow people to see a staircase, information board or platform entrance before reaching a decision point. Complete openness is rarely possible because columns, ventilation equipment and fire-safety partitions interrupt views. Signs are therefore most useful when placed before a turn or junction, rather than after a passenger has already passed it.\n\n[C] Colour can reinforce written information. A network may assign a distinct colour to each line, while floor bands direct passengers towards particular platforms. The system must remain consistent: if a colour changes meaning between stations, passengers may lose confidence in it. Designers test proposed schemes with regular commuters and occasional visitors, including people who do not speak the local language fluently. Materials and lighting are also selected to make signs legible without creating glare.\n\n[D] Accessibility involves more than installing a ramp or lift. Tactile paving warns passengers with limited vision that they are approaching a platform edge, and audible announcements provide information when displays cannot be read. A lift must connect to a route that passengers can actually use. If it is outside the paid area or requires staff assistance, it may create a practical barrier. Maintenance is equally important: a broken lift can remove the only step-free route through a station.\n\n[E] After a station opens, researchers observe passenger movement. They record hesitation, wrong turns and places where crowds obstruct others. These observations are not conclusive by themselves; a crowd may result from a delayed train rather than a narrow corridor. Planners combine observation with interviews, passenger counts and operational records before recommending changes. A redesign is then assessed to determine whether it has improved movement without creating new difficulties elsewhere.",
      "[A] Seed banks conserve plant diversity by collecting and storing seeds for future research, agriculture and habitat restoration. Their collections may include traditional crop varieties that are no longer widely cultivated and wild relatives of familiar food plants. These relatives can contain traits that become valuable when crops face new pests, diseases or climatic conditions. A seed collection is therefore both a safeguard and a resource for future breeding.\n\n[B] Collection teams gather samples from several populations across a species' range. Plants growing at different elevations, in distinct soils or under contrasting rainfall may have developed different characteristics. Collectors record the location, habitat, date and condition of each sample. They also obtain permission where required and avoid taking so much material that a small wild population is put at risk.\n\n[C] At the bank, seeds are cleaned and inspected. Staff remove debris and identify samples affected by insects, mould or immaturity. Moisture content is measured, and many seeds are dried under controlled conditions before being sealed in labelled containers. Low temperatures slow the chemical processes associated with ageing, but storage does not make seeds permanent. Some species tolerate drying and freezing, while others are damaged by those treatments and need alternative methods.\n\n[D] Stored collections are tested at intervals. A sample is placed in conditions that encourage germination, and the proportion producing healthy seedlings provides an estimate of viability. If viability falls below a set threshold, staff may regenerate the collection by growing plants and gathering a new generation of seeds. Care is needed because selecting only the earliest or strongest plants could unintentionally alter the genetic composition of the stored material.\n\n[E] Seed banks cannot replace conservation in natural habitats. Wild populations continue to adapt to pests, climate and ecological relationships that storage cannot reproduce. Institutions therefore work alongside protected areas, community seed networks and farmers who maintain traditional varieties. Access rules also vary: some institutions distribute material for non-commercial research, while others require agreements about permitted use and the sharing of benefits from commercial products.",
      "[A] Artificial lighting has changed the night-time environment in towns and rural areas. Street lamps, illuminated buildings and advertising displays improve visibility for people, but excessive or poorly directed light can affect wildlife that relies on darkness or natural celestial cues. Ecologists use the term light pollution for unwanted artificial illumination. Its effects depend not only on brightness but also on colour, direction, duration and the surrounding habitat.\n\n[B] Some migrating birds travel at night and use celestial cues to maintain their course. Bright structures may attract or disorient them, especially when fog or low cloud makes the sky difficult to see. Birds can circle illuminated buildings, expend energy or collide with glass. The degree of risk varies between species and locations, so monitoring projects record the conditions in which incidents occur rather than assuming every building has the same effect.\n\n[C] Nocturnal insects can also be drawn away from feeding and breeding areas by lamps. Repeated attraction may expose them to predators and reduce time available for reproduction. Some species respond particularly strongly to short-wavelength light, prompting trials of warmer-coloured lamps. However, colour alone is not a complete solution: the intensity of a lamp and the direction in which it emits light are also important.\n\n[D] Plants use day length as a seasonal signal. Artificial illumination that continues through the night may change the darkness perceived by nearby vegetation, potentially affecting flowering, leaf development or dormancy. Responses differ between species and depend on exposure timing. Temperature, water availability and other environmental signals also influence plant development, so researchers avoid attributing every seasonal change to nearby lighting.\n\n[E] Measures to reduce disruption include directing lamps downwards, fitting shields, using timers and installing motion sensors. In sensitive habitats, planners may create darker corridors that connect areas used by wildlife. Authorities assess these changes over several seasons, considering weather, traffic and land-use changes. A short-term decline in insects near a lamp, for example, might be caused by cold weather rather than the lighting itself."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Older railway stations always planned the complete passenger journey before construction.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Signs placed before a junction can help passengers make decisions in time.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage says structural columns are never used in modern stations.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "A colour system can become confusing if its meaning changes between stations.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "A broken lift may remove the only step-free route through a station.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Passenger crowding always proves that a corridor is too narrow.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What problem occurred in some older interchanges?",
        "options": [
          "Poorly distinguished exits and confusing connecting routes",
          "Too many step-free lifts",
          "Excessive use of tactile paving",
          "A lack of train platforms"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why are sightlines useful?",
        "options": [
          "They let passengers anticipate features before reaching a decision point",
          "They eliminate the need for emergency exits",
          "They reduce the length of railway tracks",
          "They prevent trains from being delayed"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What evidence do planners combine before recommending station changes?",
        "options": [
          "Observations, interviews, passenger counts and operational records",
          "Only the opinions of station architects",
          "Only ticket sales from one day",
          "The age of the station building"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Floor bands may direct passengers towards particular ______.",
        "answer": "platforms"
      },
      {
        "type": "completion",
        "q": "Tactile paving warns passengers about the platform ______.",
        "answer": "edge"
      },
      {
        "type": "completion",
        "q": "A lift that is out of service may remove a step-free ______.",
        "answer": "route"
      },
      {
        "type": "tfng",
        "q": "Seed banks may store traditional crop varieties that are no longer widely cultivated.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Collectors take samples from only one location to ensure genetic uniformity.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Collection records can include habitat and date information.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All seeds tolerate drying and freezing equally well.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Germination tests help estimate the viability of stored seeds.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Seed banks can fully reproduce the ecological relationships found in wild habitats.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Some institutions set conditions on how distributed samples may be used.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why might wild relatives of crops be valuable?",
        "options": [
          "They may contain traits useful against future agricultural challenges",
          "They always produce larger seeds",
          "They do not require any storage",
          "They prevent all crop diseases"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is measured before many seeds are dried?",
        "options": [
          "Moisture content",
          "Leaf length",
          "Soil acidity at the bank",
          "The height of the parent plant"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What can happen if only the strongest plants reproduce during regeneration?",
        "options": [
          "The collection's genetic composition may change unintentionally",
          "All seeds become permanently dormant",
          "The collection no longer needs testing",
          "The original species becomes extinct immediately"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Which approach complements seed storage?",
        "options": [
          "Protecting natural habitats and supporting community seed networks",
          "Replacing all farmers with laboratories",
          "Stopping all plant breeding",
          "Keeping every collection inaccessible"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Collectors record the location, habitat, date and condition of each ______.",
        "answer": "sample"
      },
      {
        "type": "completion",
        "q": "Low temperatures slow chemical processes associated with seed ______.",
        "answer": "ageing"
      },
      {
        "type": "completion",
        "q": "The ability of stored seeds to germinate is described as ______.",
        "answer": "viability"
      },
      {
        "type": "completion",
        "q": "Some agreements require the sharing of commercial ______.",
        "answer": "benefits"
      },
      {
        "type": "tfng",
        "q": "The effects of artificial light depend on more than brightness alone.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Every bird species is affected identically by illuminated buildings.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Some nocturnal insects may be drawn away from feeding areas by lamps.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Artificial light can alter the seasonal darkness perceived by some plants.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage recommends removing all lighting from every settlement.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Monitoring over several seasons can help distinguish lighting effects from weather.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why can bright structures affect migrating birds?",
        "options": [
          "They may interfere with navigation and attract or disorient birds",
          "They prevent birds from sensing temperature",
          "They remove all food from the landscape",
          "They make night-time flight physically impossible"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Which measure is suggested to reduce unnecessary illumination?",
        "options": [
          "Using shields and directing lamps downwards",
          "Increasing brightness throughout the night",
          "Pointing lamps towards nearby wetlands",
          "Removing all street signs"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is the purpose of a darker wildlife corridor?",
        "options": [
          "To connect habitat areas while limiting artificial illumination",
          "To separate wildlife from all vegetation",
          "To provide a route for vehicles",
          "To increase the number of advertising displays"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Some insects are particularly responsive to short-______ light.",
        "answer": "wavelength"
      },
      {
        "type": "completion",
        "q": "Plants use day length as a seasonal ______.",
        "answer": "signal"
      },
      {
        "type": "completion",
        "q": "Motion ______ can help control when lamps operate.",
        "answer": "sensors"
      },
      {
        "type": "completion",
        "q": "A short-term decline in insects might be caused by cold ______.",
        "answer": "weather"
      }
    ]
  },
  {
    "id": 8,
    "title": "Academic Reading Practice Test 8 • Coastal Wetlands, Skill Learning & Community Libraries",
    "passages": [
      "[A] Many coastal communities depend on wetlands, yet these environments are often treated as empty land awaiting development. Salt marshes, mangrove forests and tidal flats support fish, birds and invertebrates while also reducing the force of waves. Their vegetation traps sediment, and their soils can store substantial quantities of carbon. The benefits are not identical across all wetland types, but together they make these habitats important components of coastal resilience.\n\n[B] A wetland's ability to reduce flooding depends on its shape and condition. Dense vegetation slows moving water, while channels distribute tidal flows across the marsh. If a road embankment or poorly designed barrier blocks these channels, water may be concentrated in a smaller area and erosion can increase. Restoration projects therefore begin with surveys of elevation, sediment movement and the routes through which water enters and leaves the site.\n\n[C] Some projects reintroduce native plants, but planting alone rarely solves the problem. If the ground is too low, seedlings may remain submerged for too long; if it is too high, the soil may not receive the tidal nutrients required by the ecosystem. Engineers may reshape small channels or remove barriers to restore natural water movement. The work is often adjusted gradually because a sudden change in tidal flow can damage nearby habitats.\n\n[D] Wetlands also respond to rising sea levels. In some locations, marsh surfaces accumulate sediment quickly enough to maintain their elevation. Elsewhere, hard coastal structures prevent the habitat from moving inland as the sea advances. This phenomenon, sometimes called coastal squeeze, can cause the wetland to become narrower. Planning policies that preserve space behind the existing shoreline may allow habitats to migrate naturally, although competing land uses can make such policies difficult to implement.\n\n[E] Measuring restoration success requires several indicators. Researchers may record plant cover, water quality, sediment depth and the presence of characteristic wildlife. A single increase in bird numbers does not necessarily demonstrate that a marsh is recovering, since birds may gather temporarily where food is unusually abundant. Long-term observations, compared with suitable reference sites, provide a stronger basis for judging whether ecological functions have returned.\n\n[F] Local communities can contribute to monitoring and management. Fishers may notice changes in nursery areas, while residents can report damaged channels or illegal dumping. Such observations complement scientific surveys, but projects need clear methods for recording them. When community knowledge is considered alongside ecological measurements, restoration plans are more likely to reflect both environmental processes and local priorities.",
      "[A] The growth of online education has renewed interest in how people learn practical skills without sharing a physical classroom. A video can demonstrate a sequence of actions, but watching a procedure is not the same as performing it. Learners may believe they understand a technique until they attempt it and discover that timing, pressure or coordination is more difficult than it appeared on screen.\n\n[B] Researchers distinguish between passive exposure and deliberate practice. Passive exposure includes watching demonstrations or reading instructions, whereas deliberate practice requires a learner to perform a defined task, receive information about the result and try again. Short practice cycles can help learners identify errors before they become habits. The task must be sufficiently challenging to encourage improvement, but not so difficult that repeated failure prevents progress.\n\n[C] Feedback is especially important when a skill involves movement. A learner practising a musical passage, for example, may not notice an uneven rhythm while concentrating on the notes. A recording allows the performance to be reviewed from a different perspective. In other activities, sensors or software can provide immediate information about speed, accuracy or sequence. Automated feedback is useful for measurable features, although it may not recognise every aspect of quality or context.\n\n[D] The timing of feedback also matters. Immediate correction can prevent a repeated mistake, but constant interruption may break concentration. Some instructors allow learners to complete a short attempt before discussing what happened. Others use delayed feedback so that learners first evaluate their own performance. The most appropriate approach depends on the task, the learner's experience and the type of error being addressed.\n\n[E] Online practice can be limited by unequal access to equipment, reliable internet and quiet working space. A learner studying photography may need a camera, while someone practising a language conversation needs opportunities to interact with other speakers. Course designers can reduce some barriers by offering low-bandwidth materials, flexible deadlines and alternatives that use commonly available equipment. However, digital access alone cannot guarantee meaningful practice.\n\n[F] Studies of skill development often examine performance over time rather than relying on learners' confidence. Participants may complete the same task before and after instruction, with independent assessors using consistent criteria. Researchers also consider whether improvements transfer to unfamiliar situations. A learner who memorises one demonstration may perform well on the exact exercise but struggle when the environment or materials change.",
      "[A] Public libraries are increasingly experimenting with ways to make their buildings useful beyond the traditional provision of books. Some host repair workshops, language exchanges, digital-skills sessions and local history projects. These activities reflect a broader view of the library as shared civic infrastructure: a place where people can access resources and meet others without being expected to make a purchase.\n\n[B] The shift creates practical challenges. A quiet reading room may not be suitable for a workshop involving tools or conversation, and a building designed decades ago may have limited storage or accessible entrances. Libraries often respond by zoning their spaces, using movable furniture and scheduling noisier activities at particular times. Such arrangements require staff to balance competing needs rather than assuming every activity can happen simultaneously.\n\n[C] Partnerships can expand what a library offers. A local college may provide tutors, a community group may organise oral-history interviews, and a technology charity may lend equipment. Successful partnerships depend on clear responsibilities. Libraries need to know who supervises participants, maintains borrowed equipment and handles personal information collected during activities. Without agreed procedures, a well-intentioned event can create additional work or expose visitors to avoidable risks.\n\n[D] Measuring the value of these programmes is not straightforward. Attendance figures show how many visits an activity attracts, but they reveal little about what participants learn or whether they feel more connected to their community. Feedback forms, follow-up interviews and observations can provide richer evidence. Even then, people who respond to surveys may not represent those who stopped attending or never felt comfortable joining in.\n\n[E] Some library systems have introduced membership cards that provide access to digital services and physical facilities. Digital lending can help people who cannot easily visit a branch, while online booking systems make meeting rooms available to community groups. Yet digital services may exclude residents with limited connectivity or confidence using technology. Staff support and accessible alternatives remain important, particularly when essential services move online.\n\n[F] The future of community libraries is likely to depend on local needs rather than a single national model. A rural branch may prioritise access to public computers and transport information, while a city library may focus on study areas and cultural events. Regular consultation can help institutions decide which services deserve space and funding. It also gives residents a role in shaping a public resource that belongs to the wider community."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "All coastal wetlands provide exactly the same environmental benefits.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Wetland vegetation can slow moving water and help reduce wave energy.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Blocking tidal channels may increase erosion in some areas.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Planting native vegetation is always sufficient to restore a damaged wetland.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Coastal squeeze can occur when a wetland cannot move inland as sea levels rise.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "A temporary increase in bird numbers alone proves that a marsh has recovered.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What should restoration teams examine before changing a wetland?",
        "options": [
          "Elevation, sediment movement and water routes",
          "Only the number of nearby houses",
          "The age of every tree in the region",
          "The distance to the nearest airport"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why might seedlings fail in an area that is too low?",
        "options": [
          "They may remain submerged for excessive periods",
          "They receive too much wind",
          "They cannot be reached by survey teams",
          "They grow above the tidal zone"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Which approach gives stronger evidence of restoration success?",
        "options": [
          "Long-term observations using several indicators and reference sites",
          "A single wildlife count on opening day",
          "The number of visitors attending a launch event",
          "A photograph taken immediately after planting"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Wetland soils can store substantial quantities of ______.",
        "answer": "carbon"
      },
      {
        "type": "completion",
        "q": "Restoration surveys may record sediment ______.",
        "answer": "depth"
      },
      {
        "type": "completion",
        "q": "Fishers may notice changes in nursery ______.",
        "answer": "areas"
      },
      {
        "type": "tfng",
        "q": "Watching a demonstration is always equivalent to performing the skill.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Deliberate practice involves performing a task and receiving information about the result.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "A task that is excessively difficult may discourage continued practice.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Automated feedback can recognise every aspect of quality and context.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Constant interruption may disrupt a learner's concentration.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Online learners always have equal access to equipment and quiet workspaces.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Researchers may test whether a skill transfers to unfamiliar situations.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What distinguishes deliberate practice from passive exposure?",
        "options": [
          "The learner performs a task and uses feedback to improve",
          "The learner watches longer videos",
          "The learner avoids repeating difficult actions",
          "The learner reads several unrelated articles"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why might a recording help someone practising music?",
        "options": [
          "It allows the learner to review rhythm from another perspective",
          "It automatically corrects every note",
          "It removes the need to practise",
          "It guarantees that the performance is accurate"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why might an instructor delay feedback until an attempt is complete?",
        "options": [
          "To avoid interrupting concentration during the task",
          "To prevent learners from evaluating their work",
          "To make the task more difficult",
          "To eliminate the need for instruction"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "How do researchers assess whether learning has transferred?",
        "options": [
          "They examine performance in unfamiliar situations",
          "They ask only whether learners enjoyed the course",
          "They count the number of videos watched",
          "They compare learners' internet speeds"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Short practice cycles can help learners identify ______ early.",
        "answer": "errors"
      },
      {
        "type": "completion",
        "q": "Sensors may provide information about speed, accuracy or ______.",
        "answer": "sequence"
      },
      {
        "type": "completion",
        "q": "Course designers may offer low-______ materials for limited internet access.",
        "answer": "bandwidth"
      },
      {
        "type": "completion",
        "q": "Independent assessors may use consistent ______ to judge performance.",
        "answer": "criteria"
      },
      {
        "type": "tfng",
        "q": "Libraries are increasingly used for activities beyond borrowing books.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Every library building can host noisy workshops without any changes.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Partnerships require clear responsibilities for equipment and participant supervision.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Attendance figures alone reveal everything participants learn from a programme.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Digital services may exclude people with limited connectivity or technical confidence.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage argues that all libraries should provide an identical range of services.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "How do libraries manage activities with different noise levels?",
        "options": [
          "By zoning spaces and scheduling activities",
          "By closing all reading rooms",
          "By requiring every visitor to attend workshops",
          "By removing movable furniture"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is one risk of a poorly defined partnership?",
        "options": [
          "Unclear responsibility for equipment or personal information",
          "A guaranteed increase in library funding",
          "An automatic reduction in staff workload",
          "The removal of all community activities"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why are follow-up interviews useful when evaluating programmes?",
        "options": [
          "They can reveal effects that attendance figures do not show",
          "They guarantee that every resident participates",
          "They replace the need for staff",
          "They measure only building maintenance costs"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Movable furniture can help libraries divide their available ______.",
        "answer": "spaces"
      },
      {
        "type": "completion",
        "q": "A local college may provide ______ for a learning programme.",
        "answer": "tutors"
      },
      {
        "type": "completion",
        "q": "Digital lending can support people who cannot easily visit a ______.",
        "answer": "branch"
      },
      {
        "type": "completion",
        "q": "Regular consultation allows residents to help shape a public ______.",
        "answer": "resource"
      }
    ]
  },
  {
    "id": 9,
    "title": "Academic Reading Practice Test 9 • Complete Streets, Digital Preservation & Groundwater",
    "passages": [
      "[A] Urban streets are increasingly understood as public spaces rather than corridors devoted exclusively to motor vehicles. They connect homes, workplaces, schools and shops, but also provide places for social activity and access to services. The complete-street approach asks planners to consider pedestrians, cyclists, public transport users and drivers when allocating limited road space. It does not prescribe one universal design; decisions should reflect the role of each street and the people who use it.\n\n[B] Reducing vehicle speeds is one common intervention. Raised crossings, narrower lanes and protected cycle tracks can make walking and cycling more comfortable. Such changes may discourage drivers from treating residential roads as shortcuts. Redesign must nevertheless retain access for emergency vehicles and deliveries, and consider people with limited mobility. An improvement that makes an essential journey impossible for some residents cannot be judged successful simply because it benefits others.\n\n[C] Planting can provide shade, absorb some rainfall and make streets more attractive. Benefits depend on appropriate species and ongoing care. Trees need adequate soil volume, and roots can damage paving when planting space is poorly designed. Some species require more water than local conditions can reliably provide. Underground pipes and cables may restrict planting locations, so landscape designers often consult drainage engineers and utility providers before work begins.\n\n[D] The location of improvements raises questions of fairness. Wealthier neighbourhoods may be better able to influence investment, while districts exposed to heavy traffic and limited public amenities can be overlooked. Authorities sometimes use pedestrian injury records, air-quality measurements and access to public transport to identify areas requiring attention. Residents can also explain which crossings feel dangerous and which destinations are difficult to reach.\n\n[E] Some cities test changes before building them permanently. Removable barriers, planters and painted markings can show how a layout affects traffic speeds, pedestrian numbers and nearby businesses. A trial may coincide with roadworks elsewhere, unusual weather or seasonal shopping patterns. Evaluators must consider these wider circumstances instead of assuming every observed change was caused by the trial.\n\n[F] A complete street need not accommodate every activity on every block. A school entrance, commercial centre and quiet residential lane have different requirements. Street design is most effective when coordinated with the transport network and neighbourhood character. This may require departments responsible for roads, public transport, drainage and public space to plan together.\n\nPlanning teams also need to explain proposed changes in language residents can understand. Public meetings, street observations and accessible feedback channels can reveal problems that technical drawings do not show. Consultation is not a substitute for engineering analysis, but it can identify local routines and barriers. The final design should be assessed after construction because travel behaviour may change over time. Maintenance budgets matter too: faded markings, damaged paving and blocked drains can undermine the original investment.\n\nPlanning teams also need to explain proposed changes in language residents can understand. Public meetings, street observations while accessible feedback channels can reveal problems that technical drawings do not show. Consultation is not a substitute for engineering analysis, but it can identify local routines while barriers. these final design should be assessed after construction because travel behaviour may change over time. Maintenance budgets matter too: faded markings, damaged paving while blocked drains can undermine these original investment.\n\nPlanning teams also need to explain proposed changes in language residents can understand. Public meetings, street observations and accessible feedback channels can reveal problems that technical drawings do not show. Consultation is not a substitute for engineering analysis, but it can identify local routines and barriers. The final design should be assessed after construction because travel behaviour may change over time. Maintenance budgets matter too: faded markings, damaged paving and blocked drains can undermine the original investment. Planning teams also need to explain proposed changes in language residents can understand. Public meetings, street observations and accessible feedback channels can reveal problems that technical drawings do not show. Consultation is not a substitute for engineering analysis, but it can identify local routines and barriers. The final design should be assessed after construction because travel behaviour may change over time. Maintenance budgets matter too: faded markings, damaged paving and blocked drains can undermine the original investment.",
      "[A] Museums now collect digital material as well as physical objects. Holdings may include photographs, recorded interviews, websites, interactive artworks and documents created on computers. Such material provides evidence of cultural and social life, yet raises preservation problems unlike those associated with paper or stone. A digital object may become inaccessible even though its storage device remains undamaged.\n\n[B] Technological obsolescence is a major difficulty. A file can depend on a program, operating system or hardware component that is no longer supported. Keeping the original sequence of bits does not guarantee that content can still be interpreted. A video may rely on a codec that current software cannot read. Preservation teams therefore record information about file formats and technical dependencies as well as keeping copies.\n\n[C] Two strategies are commonly discussed: migration and emulation. Migration converts a file into a newer format likely to remain usable, but conversion can change its appearance or remove features. Emulation recreates an earlier computing environment so original software can operate. This may preserve aspects of an interactive work that migration would lose, although it requires specialist knowledge and detailed documentation. Institutions may combine the strategies because neither suits every object.\n\n[D] Reliable storage management is essential. Multiple copies should be held in separate locations so a local disaster or equipment failure does not destroy every version. Checksums help detect accidental changes by comparing a file's current digital fingerprint with a value recorded earlier. Regular checking matters because corruption can develop gradually and remain unnoticed until someone tries to use the file.\n\n[E] Access decisions involve more than technical capability. Copyright, privacy and cultural ownership can restrict sharing. Someone interviewed for a museum archive may have agreed to donate a recording for research without expecting it to be published openly online. Some communities have expectations about who may view particular cultural materials. Museums should document permissions and consult represented people when appropriate. Public access to every file is not automatically the most ethical choice.\n\n[F] The work can exceed the resources of a single institution. Smaller museums may lack specialist staff, while commercial storage services can change their terms or disappear. Partnerships, shared repositories and common standards can reduce costs and improve consistency. Even so, deciding what to preserve, who may access it and for how long remains an institutional and ethical responsibility.\n\nA preservation plan should identify which materials are most at risk and which dependencies must be documented first. Staff may need to prioritise unique recordings over easily replaced copies of widely distributed publications. Descriptive records are useful because a technically preserved file can still be difficult to discover without information about its creator, date and subject. Periodic review is necessary as software, legal conditions and institutional priorities change. Long-term preservation is therefore a continuing process rather than a single act of copying.\n\nA preservation plan should identify which materials are most at risk while which dependencies must be documented first. Staff may need to prioritise unique recordings over easily replaced copies of widely distributed publications. Descriptive records are useful because a technically preserved file can still be difficult to discover without information about its creator, date while subject. Periodic review is necessary as software, legal conditions while institutional priorities change. Long-term preservation is therefore a continuing process rather than a single act of copying.\n\nA preservation plan should identify which materials are most at risk and which dependencies must be documented first. Staff may need to prioritise unique recordings over easily replaced copies of widely distributed publications. Descriptive records are useful because a technically preserved file can still be difficult to discover without information about its creator, date and subject. Periodic review is necessary as software, legal conditions and institutional priorities change. Long-term preservation is therefore a continuing process rather than a single act of copying. A preservation plan should identify which materials are most at risk and which dependencies must be documented first. Staff may need to prioritise unique recordings over easily replaced copies of widely distributed publications. Descriptive records are useful because a technically preserved file can still be difficult to discover without information about its creator, date and subject. Periodic review is necessary as software, legal conditions and institutional priorities change. Long-term preservation is therefore a continuing process rather than a single act of copying.",
      "[A] Groundwater is often treated as a dependable reserve because it is less visible than rivers and reservoirs. Rain and surface water can pass through soil and rock, replenishing underground stores known as aquifers. Recharge rates vary with rainfall, geology, land cover and the extent to which water infiltrates rather than flows away over the surface. Two aquifers in the same climate may therefore respond differently to extraction.\n\n[B] Pumping from a well lowers the water level nearby and creates a depression in the groundwater surface. If extraction is modest and recharge continues, the level may recover after pumping stops. When withdrawals exceed replenishment for long periods, the decline can spread across a wider area. Wells may become more expensive to operate, and shallow wells may cease producing water. Because effects develop gradually, communities may not recognise the problem until shortages occur.\n\n[C] Excessive withdrawal can affect rivers and wetlands as well as wells. In some landscapes, groundwater naturally feeds streams during dry periods. Pumping may reduce this contribution, a process known as capture. A river that appears separate from an aquifer can be connected to it through permeable layers underground. Assessing supplies requires scientists to understand how surface and underground systems interact, not merely count wells.\n\n[D] Coastal aquifers face an additional risk. Fresh groundwater may be in contact with seawater below or beside it. If freshwater pressure falls, saline water can move into areas previously suitable for drinking or irrigation. Once salinity increases, recovery may be slow and difficult. Reducing extraction can help, but the outcome depends on local geology and underground water movement.\n\n[E] Monitoring networks help managers observe these changes. Scientists measure water levels in observation wells and may test samples for salinity, nutrients and other substances. Satellite measurements can reveal broad changes in land elevation or water storage, but do not replace local tests of groundwater quality. Combining evidence gives a more complete picture than relying on a single indicator.\n\n[F] Aquifer management is difficult because underground boundaries rarely match administrative borders. Farmers, towns and industries may draw from the same resource while answering to different authorities. Agreements can set extraction limits, assign monitoring responsibilities and explain how restrictions will operate during drought. Such arrangements are more likely to succeed when users understand the evidence and participate in decisions.\n\nWater managers also need to distinguish short-term fluctuations from persistent decline. A measurement taken after an unusually wet season may give a misleading impression if longer records are ignored. Observation wells should be distributed across the aquifer, since a single location cannot represent every part of a complex underground system. Data sharing between neighbouring authorities can reveal cumulative pressure that would remain hidden if each group examined only its own wells. These practices support decisions about pumping limits, conservation and alternative supplies.\n\nWater managers also need to distinguish short-term fluctuations from persistent decline. A measurement taken after an unusually wet season may give a misleading impression if longer records are ignored. Observation wells should be distributed across these aquifer, since a single location cannot represent every part of a complex underground system. Data sharing between neighbouring authorities can reveal cumulative pressure that would remain hidden if each group examined only its own wells. These practices support decisions about pumping limits, conservation while alternative supplies.\n\nWater managers also need to distinguish short-term fluctuations from persistent decline. A measurement taken after an unusually wet season may give a misleading impression if longer records are ignored. Observation wells should be distributed across the aquifer, since a single location cannot represent every part of a complex underground system. Data sharing between neighbouring authorities can reveal cumulative pressure that would remain hidden if each group examined only its own wells. These practices support decisions about pumping limits, conservation and alternative supplies. Water managers also need to distinguish short-term fluctuations from persistent decline. A measurement taken after an unusually wet season may give a misleading impression if longer records are ignored. Observation wells should be distributed across the aquifer, since a single location cannot represent every part of a complex underground system. Data sharing between neighbouring authorities can reveal cumulative pressure that would remain hidden if each group examined only its own wells. These practices support decisions about pumping limits, conservation and alternative supplies."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Complete-street planning considers uses beyond moving private vehicles.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage presents complete streets as one rigid design formula.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Raised crossings can make walking more comfortable.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Street redesign should ignore emergency access.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Underground utilities may restrict tree planting locations.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All tree species require identical amounts of water.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "mcq",
        "q": "What is the central purpose of the complete-street approach?",
        "options": [
          "To consider different people and activities streets serve",
          "To remove public transport",
          "To increase private parking",
          "To make all streets identical"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why consult utility providers before planting?",
        "options": [
          "Underground services can limit planting locations",
          "They select road-marking colours",
          "Trees remove all drainage needs",
          "Planting always closes shops"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Which evidence may help identify priority neighbourhoods?",
        "options": [
          "Pedestrian injury records and air quality",
          "The age of every building",
          "The number of private gardens",
          "Distance to an airport"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "A complete street may provide space for buses, bicycles and ______.",
        "answer": "pedestrians"
      },
      {
        "type": "completion",
        "q": "Tree roots need sufficient soil ______.",
        "answer": "volume"
      },
      {
        "type": "completion",
        "q": "Temporary trials can use removable barriers and painted ______.",
        "answer": "markings"
      },
      {
        "type": "tfng",
        "q": "Digital objects can become inaccessible while their storage devices remain intact.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Preserving original bits guarantees that a file can still be interpreted.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Technical information about formats can assist preservation.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Migration always preserves every feature of an interactive work.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Emulation recreates an earlier computing environment.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Checksums can help detect accidental changes to files.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage recommends keeping every backup in one building.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "All interviewees expect recordings to be published online.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why might a digital file become unusable?",
        "options": [
          "The software or format needed to read it may no longer be supported",
          "Its file name becomes short",
          "It is converted into paper",
          "The device becomes heavier"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is one possible disadvantage of migration?",
        "options": [
          "Conversion may change appearance or remove features",
          "It requires a computer to stay switched on",
          "It prevents backup copies",
          "It guarantees historical accuracy"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What can emulation help preserve?",
        "options": [
          "Original software operating in a recreated environment",
          "The weight of a computer",
          "A museum building's location",
          "Legal ownership of every photograph"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why store copies in separate locations?",
        "options": [
          "A local disaster should not destroy every copy",
          "Separate locations prevent file comparison",
          "It removes technical checks",
          "It guarantees copyright clearance"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "A video may depend on a particular ______ that modern software cannot read.",
        "answer": "codec"
      },
      {
        "type": "completion",
        "q": "Checksums compare a file's digital ______ with a recorded value.",
        "answer": "fingerprint"
      },
      {
        "type": "tfng",
        "q": "Groundwater recharge is influenced by geology and land cover.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All aquifers in the same climate recharge at the same rate.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Long-term excess withdrawals can lower groundwater levels.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Groundwater depletion is always immediately obvious.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Pumping can reduce groundwater that feeds some streams.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Every coastal aquifer becomes saline whenever any well is used.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Satellite measurements make local groundwater sampling unnecessary.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Aquifer boundaries may not match administrative borders.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What determines how quickly an aquifer is replenished?",
        "options": [
          "Rainfall, geology and infiltration",
          "Nearby road numbers alone",
          "Building foundation depth",
          "Surface soil colour"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What may happen when withdrawals exceed replenishment for years?",
        "options": [
          "Groundwater levels can decline across a wider area",
          "All rivers immediately deepen",
          "Recharge automatically doubles",
          "Water quality must improve"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What does capture describe in the passage?",
        "options": [
          "Pumping that reduces water which would otherwise feed surface systems",
          "Collecting roof rainwater",
          "Cloud movement",
          "Factory seawater filtration"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why can saline intrusion occur in a coastal aquifer?",
        "options": [
          "Reduced freshwater pressure can allow seawater to move inland",
          "Freshwater pressure always pushes salt oceanward",
          "Coastal rocks prevent underground movement",
          "Rainfall converts saltwater to groundwater"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Water can replenish underground stores known as ______.",
        "answer": "aquifers"
      },
      {
        "type": "completion",
        "q": "A depression in the groundwater surface forms around a pumping ______.",
        "answer": "well"
      }
    ]
  },
  {
    "id": 10,
    "title": "Academic Reading Practice Test 10 • Mountain Observatories, Food Fermentation & Urban Tree Canopies",
    "passages": [
      "[A] High mountain regions attract astronomers because their air is often thinner, drier and less turbulent than air at lower elevations. Starlight passing through the atmosphere is distorted by moving pockets of air, making distant objects appear to shimmer. At a suitable mountain site, reduced atmospheric disturbance can produce sharper observations. The advantage is not simply that a telescope is physically closer to space; it is that less atmosphere lies between the instrument and the object being studied.\n\n[B] Dry conditions are particularly valuable for observations at infrared and some radio wavelengths. Water vapour absorbs or interferes with parts of the electromagnetic spectrum, preventing certain signals from reaching instruments clearly. A high, dry site can reduce this problem, although no location is ideal for every wavelength. Radio astronomers may also need to avoid interference from human technology, while optical astronomers require many cloud-free nights. Site selection therefore involves measuring several environmental conditions over extended periods.\n\n[C] The construction of a mountain observatory brings logistical difficulties. Heavy equipment must be transported along roads that may be narrow, steep or exposed to severe weather. Buildings need foundations that remain stable when temperatures change, and instruments require protection from dust, ice and strong winds. Workers may experience reduced oxygen levels and fatigue at high altitude. Some facilities use remote operation so researchers can control instruments from offices at lower elevations, limiting the need for continuous staffing on the summit.\n\n[D] Remote operation does not eliminate the need for maintenance. Sensors, motors and computer systems can fail, and snow or ice may prevent access to equipment. Observatory teams plan service visits around weather forecasts and keep essential replacement components on site. Automated monitoring can identify unusual readings, but technicians still need to interpret the cause. A change in instrument temperature, for example, may reflect a mechanical problem or simply a shift in outside conditions.\n\n[E] Mountain observatories can affect nearby environments and communities. Construction may disturb fragile vegetation, alter drainage or increase traffic on access roads. Some sites are located on land with cultural significance, making consultation with local communities important before expansion. Lighting is another concern: artificial illumination can reduce the quality of night observations and disturb wildlife. Observatory operators may use shielded lamps and restrict outdoor lighting to essential tasks.\n\n[F] Choosing a site is a long-term decision. Researchers compare atmospheric measurements, accessibility, operating costs and environmental responsibilities. A location that performs exceptionally well in one season may be less useful during another. Climate patterns can also change over the decades for which an observatory is expected to operate. Continued monitoring helps institutions decide whether existing facilities remain suitable and how future instruments should be designed. The best site is not necessarily the highest mountain, but the place where scientific performance and practical responsibilities can be balanced. Observatory planners also need to explain proposed changes to nearby residents. Public meetings and accessible feedback channels can reveal concerns that technical surveys do not capture. Consultation cannot replace engineering analysis, but it may identify local routines and environmental sensitivities. The final choice should be reviewed over time because access conditions, operating costs and climate patterns may change.",
      "[A] Fermentation is one of the oldest methods used to transform and preserve food. It occurs when microorganisms such as bacteria, yeasts or moulds convert substances in food into other compounds. In vegetable fermentation, naturally occurring or deliberately added microorganisms use available sugars and produce acids. The resulting increase in acidity can make conditions less favourable for many organisms associated with spoilage. Fermentation is not simply food left to decay; it is a process that depends on particular organisms and controlled conditions.\n\n[B] Salt plays several roles in many vegetable ferments. It draws water from plant tissues, helping to create a liquid in which microorganisms can develop. Salt also influences which organisms are able to grow. The appropriate concentration varies with the recipe, temperature and type of vegetable. Too little salt may allow undesirable organisms to compete, while an excessive amount can slow the activity of useful bacteria. Producers therefore measure ingredients rather than relying entirely on guesswork.\n\n[C] Temperature affects the speed and character of fermentation. Warmer conditions generally accelerate microbial activity, but they can also favour organisms that produce unwanted flavours or textures. Cooler fermentation often proceeds more slowly and may produce a different balance of compounds. The aim is not always to make the process as fast as possible. Producers may choose a temperature range that encourages a predictable result and then allow enough time for the desired acidity and flavour to develop.\n\n[D] Fermentation vessels are designed to manage contact with air. Many vegetable ferments are kept beneath their liquid because some undesirable organisms grow more readily when exposed to oxygen. A weight can hold pieces below the surface, while a lid or airlock allows gases to escape without admitting much outside air. These arrangements reduce certain risks, but they do not make hygiene unnecessary. Containers, utensils and hands must still be cleaned appropriately before preparation.\n\n[E] The microbial community can change during fermentation. Early stages may include a range of organisms, followed by an increase in acid-producing bacteria as conditions become more acidic. Researchers studying these changes use sampling and laboratory analysis to identify microorganisms and measure chemical products. The precise sequence is influenced by raw ingredients, temperature, salt concentration and the organisms initially present. Two batches made from apparently similar vegetables may therefore develop somewhat different characteristics.\n\n[F] Interest in fermented foods has encouraged scientific investigation, but broad health claims require careful interpretation. Some fermented foods contain live microorganisms when consumed, while others are heated or processed in ways that reduce their numbers. The composition of a food does not establish that it will have the same effect on every person. Researchers distinguish between evidence about a particular product, evidence about a microbial strain and general claims about fermentation as a whole. This distinction helps prevent results from small or specialised studies being applied too widely.\n\n[G] Commercial production introduces further requirements. Manufacturers need consistent flavour, texture and safety across batches, so they monitor acidity, temperature and processing conditions. A product that continues fermenting after packaging may develop gas or change in taste during storage. Producers may slow microbial activity through refrigeration or other approved processing methods. Quality control is therefore part of fermentation itself, not merely a final inspection after the food has been made.",
      "[A] Urban tree canopies are often described as a natural form of infrastructure. Trees shade pavements and buildings, intercept rainfall and provide habitat for birds and insects. Their cooling effect is especially noticeable during hot weather, when shaded surfaces absorb less solar energy than exposed ones. Trees also release water vapour through transpiration, which can cool the surrounding air. The size of these benefits depends on species, canopy density, local climate and the amount of available soil moisture.\n\n[B] The distribution of trees within a city is rarely even. Older, wealthier neighbourhoods may have mature avenues, private gardens and larger parks, while districts with dense housing and extensive paved surfaces may have little shade. This pattern can contribute to differences in exposure to heat. City authorities increasingly map canopy cover alongside indicators such as population density, age and access to public green space. Such maps can help identify where planting may offer the greatest public benefit, although they do not explain every local condition.\n\n[C] Planting a tree is only the beginning of a long process. Young trees need water while their root systems become established, and compacted soil can restrict their growth. Pavements, underground cables and pipes limit the space available for roots. A species selected for a wide park may be unsuitable for a narrow street where branches could interfere with buildings or overhead lines. Urban foresters therefore consider mature size, drought tolerance, root behaviour and maintenance needs before choosing what to plant.\n\n[D] Tree survival is also affected by the design of the planting site. Small pits surrounded by impermeable paving may provide too little soil and allow very little rainfall to reach the roots. Larger connected soil areas can give roots more room and improve water infiltration. Some cities install systems that direct runoff from roads into planted areas, reducing pressure on drains while supplying trees with water. These systems need careful design because road runoff may contain pollutants that should not accumulate in sensitive soils.\n\n[E] Measuring the value of an urban canopy requires more than counting newly planted trees. Survival rates, canopy growth and the distribution of shade are important indicators. A programme may report a large number of saplings planted but achieve little lasting cover if many die during their first summers. Researchers may also compare surface temperatures in shaded and exposed locations, while considering differences in building materials and wind. Long-term records reveal whether investment has produced durable benefits.\n\n[F] Residents can help protect trees by reporting damage, watering young plantings during agreed periods and taking part in local planning. However, community participation should complement rather than replace professional maintenance. Unequal access to time, equipment and water can make volunteer schemes unreliable if authorities assume that every neighbourhood can contribute in the same way. Public agencies remain responsible for ensuring that trees in less affluent districts receive adequate care.\n\n[G] Urban forestry must also prepare for changing climate conditions. A species that has performed well under historical temperatures may struggle during more frequent heatwaves or prolonged drought. Planting a diverse range of suitable species can reduce the risk that one pest or disease will damage the entire urban canopy. Diversity does not mean selecting trees without regard to local ecology; it means avoiding excessive dependence on a narrow set of species while matching each choice to the conditions of its site."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Mountain observatories can benefit from reduced atmospheric disturbance.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Mountain telescopes are physically closer to space than all other telescopes.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Water vapour can interfere with observations at some wavelengths.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Every mountain observatory is suitable for all types of astronomy.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Remote operation removes the need for equipment maintenance.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "All mountain sites experience identical cloud patterns.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "mcq",
        "q": "Why can high mountain sites produce sharper optical observations?",
        "options": [
          "Less atmospheric disturbance affects incoming starlight",
          "Telescopes become larger at altitude",
          "Stars are closer to the mountain",
          "Clouds increase stellar brightness"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why may radio astronomers avoid human settlements?",
        "options": [
          "To reduce interference from technology",
          "To obtain warmer temperatures",
          "To increase water vapour",
          "To make road access easier"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What remains necessary despite remote operation?",
        "options": [
          "Maintaining and repairing instruments",
          "Building new roads each season",
          "Keeping every researcher on the summit",
          "Eliminating automated monitoring"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Water vapour interferes with parts of the electromagnetic ______.",
        "answer": "spectrum"
      },
      {
        "type": "completion",
        "q": "A weight can hold fermenting vegetables beneath their ______.",
        "answer": "liquid"
      },
      {
        "type": "completion",
        "q": "The best observatory site balances science with practical ______.",
        "answer": "responsibilities"
      },
      {
        "type": "tfng",
        "q": "Fermentation involves microorganisms converting substances in food.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage describes fermentation as food simply being left to decay.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Salt can influence which microorganisms grow during vegetable fermentation.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Too much salt can slow useful bacterial activity.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Warmer temperatures always produce the best flavour.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Many vegetable ferments are kept beneath liquid to limit oxygen exposure.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Every fermented food contains live microorganisms when eaten.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is one function of salt in vegetable fermentation?",
        "options": [
          "It draws water from plant tissues",
          "It removes all microorganisms",
          "It prevents acidity",
          "It guarantees identical flavour"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why might producers choose cooler fermentation conditions?",
        "options": [
          "To encourage a different and potentially predictable balance of compounds",
          "To ensure no microorganisms remain active",
          "To finish the process instantly",
          "To eliminate cleaning"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why are airlocks used in some fermentation vessels?",
        "options": [
          "They allow gases to escape while limiting outside air",
          "They increase oxygen exposure",
          "They replace salt",
          "They measure vegetable weight"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What can influence the microbial sequence during fermentation?",
        "options": [
          "Ingredients, temperature, salt and initially present organisms",
          "The room colour only",
          "Distance to a supermarket",
          "The manufacturer's logo"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Microorganisms convert food substances into other ______.",
        "answer": "compounds"
      },
      {
        "type": "completion",
        "q": "Manufacturers monitor acidity, temperature and processing ______.",
        "answer": "conditions"
      },
      {
        "type": "completion",
        "q": "Some products may be kept under ______ to slow microbial activity.",
        "answer": "refrigeration"
      },
      {
        "type": "tfng",
        "q": "Urban trees can intercept rainfall and provide habitat for wildlife.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The distribution of trees is always even across a city.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Canopy maps can be considered alongside population and green-space indicators.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "A tree suitable for a large park will always suit a narrow street.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Compacted soil can restrict young trees' growth.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Small planting pits surrounded by impermeable paving may limit water reaching roots.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Volunteers should replace professional tree maintenance.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "How can trees cool urban areas?",
        "options": [
          "By providing shade and releasing water vapour",
          "By increasing solar energy absorbed by pavements",
          "By preventing all rainfall",
          "By reducing nearby building heights"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why do city authorities map canopy cover?",
        "options": [
          "To identify areas where planting may provide greater public benefit",
          "To determine every resident's age",
          "To replace climate measurements",
          "To identify streets with most shops"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What should urban foresters consider when selecting a species?",
        "options": [
          "Mature size, drought tolerance and root behaviour",
          "Only flower colour",
          "Distance to an airport",
          "Greenhouse growth speed"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why are long-term records useful for evaluating planting programmes?",
        "options": [
          "They show whether trees survive and produce lasting canopy benefits",
          "They guarantee every tree stays healthy",
          "They measure only volunteer numbers",
          "They remove the need for site inspections"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Trees release water vapour through a process called ______.",
        "answer": "transpiration"
      },
      {
        "type": "completion",
        "q": "Connected soil areas can improve water ______.",
        "answer": "infiltration"
      },
      {
        "type": "completion",
        "q": "A diverse canopy avoids dependence on a narrow set of ______.",
        "answer": "species"
      }
    ]
  },
  {
    "id": 11,
    "title": "Academic Reading Practice Test 11 • Night Trains, Changing Rivers & Painting Conservation",
    "passages": [
      "THE RETURN OF THE NIGHT TRAIN\n\n[A] For much of the twentieth century, overnight passenger trains were treated as an inconvenient remnant of an earlier transport system. Faster daytime services, inexpensive flights and expanding motorway networks persuaded many governments to reduce sleeper routes. Yet in recent years the night train has reappeared in transport debates. Its supporters describe it as a practical way to connect distant cities while reducing the need for short-haul flights. The revival, however, is not simply a matter of restoring old carriages. It requires new operating models, reliable infrastructure and a clearer understanding of what passengers value.\n\n[B] A sleeper service is unusually demanding to organise. A train may travel through several regions while its locomotive, carriages and crew are subject to different rules. Track access charges can be high, and maintenance windows are often scheduled at night, precisely when sleeper trains need to use the network. Border procedures also matter. Even where formal passport checks have become less common, railway companies must coordinate staff, safety standards and passenger information across national systems. A delay early in the journey can disrupt connections many hours later.\n\n[C] The economics are equally complicated. A conventional daytime train can carry many passengers through repeated short journeys. A sleeper carriage, by contrast, may make only one long trip each night. It also requires beds, linen, cleaning and staff who remain available while passengers sleep. Operators therefore cannot rely on the same revenue assumptions used for ordinary intercity services. Some have experimented with dynamic pricing, selling basic reclining seats alongside private compartments. Others have formed partnerships with hotels or tourism organisations to attract customers who value the journey as part of a holiday.\n\n[D] Passenger expectations have changed since the first generation of sleepers. Travellers increasingly expect dependable wireless access, clear digital updates and accessible facilities. At the same time, they may choose a night train precisely because it offers a break from constant connectivity. Designers are consequently exploring quiet zones, better sound insulation and lighting that changes gradually as morning approaches. Privacy is another concern: shared compartments can be economical, but they may be unsuitable for some families, solo travellers or people with particular accessibility needs.\n\n[E] Environmental comparisons require care. Rail travel generally produces fewer emissions per passenger than aviation, especially when trains are well occupied and electricity comes from low-carbon sources. Nevertheless, a lightly used sleeper service with heavy carriages may perform less favourably than promotional material suggests. The relevant comparison is not an ideal train against an average aircraft, but realistic alternatives for the same journey. Researchers also point out that the construction of new rolling stock has an environmental cost, although vehicles can operate for decades if maintained properly.\n\n[F] The strongest case for night trains may therefore be their role within a wider transport network. They can connect smaller cities to major hubs, allow passengers to avoid a hotel night and make long-distance travel possible without taking an entire day away from work. Their success depends less on nostalgia than on coordination: suitable timetables, cross-border agreements, comfortable equipment and transparent public funding. A route that looks attractive on a map will not endure if it repeatedly arrives too late for onward connections.",
      "WHEN RIVERS CHANGE THEIR COURSE\n\n[A] Rivers are often represented on maps as stable lines, but their channels are dynamic features of the landscape. A river may shift gradually across a floodplain, divide into several branches or abandon an older channel altogether. These changes occur through erosion, sediment deposition and variations in the amount of water flowing through the system. The process is especially visible in low-gradient rivers, where small changes in slope can influence the position of the main channel over long distances.\n\n[B] One common pattern is meander migration. Water moves more rapidly along the outside of a bend, where it can erode the bank, while slower water on the inside allows sand and gravel to accumulate. Over time, the bend becomes more pronounced and may eventually be cut off during a flood. The abandoned loop can remain as an oxbow lake. Such lakes may gradually fill with fine sediment and vegetation, creating wetland habitats that differ from those beside the active river.\n\n[C] Human engineering has altered many river systems. Levees are built to keep floodwater away from settlements, while embankments and concrete channels are intended to protect roads, farmland or industrial sites. These structures can reduce local flood risk, but they may also confine water to a narrower corridor and increase its speed. Sediment that would once have spread across a floodplain is carried downstream instead. As a result, a project that protects one neighbourhood can change erosion or flood conditions elsewhere.\n\n[D] Dams create a different set of effects. Water stored behind a dam allows suspended material to settle, so the river below may carry less sediment than it did previously. This sediment shortage can encourage the channel to erode its bed or banks. Downstream wetlands and deltas may receive less material to replace what waves and currents remove. Some dam operators now release controlled flows intended to imitate parts of a natural flood cycle, although the timing and volume of these releases must be balanced against electricity generation, water supply and safety.\n\n[E] Scientists use several methods to reconstruct channel change. Historical maps and aerial photographs can reveal where a river once flowed, while satellite images make it possible to compare large areas repeatedly. Field teams measure bank positions, sediment size and water levels. In some projects, researchers analyse tree rings from vegetation growing on newly formed bars or abandoned channels. Each method has limitations: old maps may be imprecise, satellite images can be obscured by clouds, and a short field survey may miss changes that occur only during rare floods.\n\n[F] River restoration increasingly recognises that a channel cannot always be returned to one fixed historical shape. Some projects remove obsolete barriers or reconnect a river to parts of its floodplain. Others create room for the river to move within a managed corridor, reducing the pressure to defend every metre of bank. Such approaches can improve habitat and store floodwater, but they require land, long-term monitoring and agreement among communities. The aim is often to restore ecological processes rather than reproduce an exact picture of the past.",
      "THE SCIENCE OF REPAIRING OLD PAINTINGS\n\n[A] The conservation of a painting is not simply a matter of making an old image look new. A work of art is a physical object whose materials have changed through age, handling, light and environmental conditions. Conservators must decide which changes are part of its history and which threaten its survival. Their decisions are guided by evidence, professional ethics and an understanding that future researchers may have access to methods that do not yet exist.\n\n[B] Before treatment begins, specialists examine the surface under different kinds of illumination. Normal visible light reveals colour and texture, while ultraviolet illumination can make some later coatings or retouching appear differently from the original paint. Infrared imaging may reveal underdrawing or changes made by the artist during composition. X-ray images can show the distribution of certain pigments and structural features beneath the surface. No single technique provides a complete account, so findings are compared rather than interpreted in isolation.\n\n[C] Paintings are layered objects. A typical work may include a support, a preparation layer, several paint layers and a protective varnish. Each material responds differently to humidity, temperature and light. Wooden panels can expand and contract as moisture levels change; canvas may loosen or become distorted; varnish can yellow or become cloudy. A treatment suitable for one layer may damage another. Conservators therefore test proposed cleaning materials on tiny areas and observe how the surface responds before proceeding more widely.\n\n[D] Cleaning is among the most visible and controversial forms of treatment. Over time, varnish may darken and obscure the colours beneath it. Removing it can improve visibility, but the process is difficult to reverse and may expose fragile paint. In the past, some restorations removed too much original material or added extensive repainting. Modern practice tends to favour careful testing, limited intervention and detailed documentation. Where losses need to be visually integrated, retouching materials are often selected so that they can be distinguished under close examination.\n\n[E] The environment in which a painting is displayed can be as important as direct treatment. Rapid fluctuations in relative humidity may cause materials to expand and contract, while excessive light can contribute to fading. Museums increasingly use sensors to record environmental conditions and adjust display arrangements. However, perfect stability is not always practical, particularly in historic buildings. Conservation plans must balance preventive measures with the needs of visitors, lenders and the architecture that houses the collection.\n\n[F] Digital imaging has widened access to conservation research. High-resolution photographs allow specialists in different countries to compare details without repeatedly transporting fragile objects. Three-dimensional recording can document surface deformations, and digital models can help explain how a painting may have changed. These records do not replace the original object: colour calibration, surface gloss and material depth remain difficult to reproduce completely. Their value lies in supporting comparison, transparency and future study, especially when every physical intervention is recorded."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Early reductions in sleeper services were partly encouraged by the growth of road and air travel.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All European sleeper routes were closed during the twentieth century.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "tfng",
        "q": "Track maintenance is often scheduled at times that overlap with sleeper operations.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What operational difficulty can arise when a sleeper crosses several regions?",
        "options": [
          "Different systems must coordinate rules and staff",
          "Passengers must change beds at every border",
          "Locomotives are prohibited from travelling at night",
          "All track charges are waived"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "A delay near the beginning of a journey can affect later _____.",
        "answer": "connections"
      },
      {
        "type": "tfng",
        "q": "Sleeper carriages usually complete several short journeys every day.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why can sleeper services have higher operating costs than ordinary daytime trains?",
        "options": [
          "They require beds, cleaning and overnight staff",
          "They use only privately owned tracks",
          "They cannot sell tickets in advance",
          "They must carry fewer than ten passengers"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Every operator has adopted partnerships with hotels.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Some operators use _____ pricing to vary ticket costs.",
        "answer": "dynamic"
      },
      {
        "type": "mcq",
        "q": "Which design feature is being explored to improve the sleeping environment?",
        "options": [
          "Lighting that changes gradually towards morning",
          "Louder announcements in compartments",
          "Brighter screens throughout the night",
          "Removing all sound insulation"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage suggests that shared compartments suit every traveller equally well.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Environmental comparisons should consider realistic _____ for the same journey.",
        "answer": "alternatives"
      },
      {
        "type": "tfng",
        "q": "Meander migration involves erosion on the outside of a bend and deposition on the inside.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Oxbow lakes always remain permanently free of vegetation.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "How can an oxbow lake form?",
        "options": [
          "A bend is cut off from the main channel",
          "A dam releases water into a valley",
          "A river deposits sediment at its source",
          "A levee prevents all channel movement"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Fine sediment and vegetation may gradually fill an abandoned river _____.",
        "answer": "loop"
      },
      {
        "type": "tfng",
        "q": "Levees can influence conditions beyond the neighbourhood they were built to protect.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What may happen when a river is confined to a narrower corridor?",
        "options": [
          "Water may move faster",
          "All sediment immediately disappears",
          "Flooding becomes impossible",
          "The river stops eroding its bed"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Dams generally increase the amount of sediment delivered to downstream deltas.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Sediment can settle in water stored behind a _____.",
        "answer": "dam"
      },
      {
        "type": "mcq",
        "q": "Which method can help researchers identify former river channels?",
        "options": [
          "Historical maps and aerial photographs",
          "Interviews with shipping companies only",
          "Measurements of ocean salinity alone",
          "Daily counts of passing vehicles"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Satellite images are never affected by weather conditions.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Tree rings may be examined in vegetation growing on newly formed _____.",
        "answer": "bars"
      },
      {
        "type": "tfng",
        "q": "Modern restoration always attempts to recreate one exact historical channel shape.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is a central aim of some contemporary restoration projects?",
        "options": [
          "Restore ecological processes and allow managed movement",
          "Prevent all contact between rivers and floodplains",
          "Replace natural channels with concrete",
          "Remove the need for community agreement"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Restoration projects may require long-term _____.",
        "answer": "monitoring"
      },
      {
        "type": "tfng",
        "q": "Conservators consider whether some visible changes form part of an artwork's history.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What can ultraviolet illumination help reveal?",
        "options": [
          "Certain coatings or later retouching",
          "The exact age of every pigment",
          "The artist's spoken instructions",
          "The weight of the wooden frame"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Infrared imaging may provide information about underdrawing.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "X-ray images can show the distribution of certain _____.",
        "answer": "pigments"
      },
      {
        "type": "tfng",
        "q": "A painting consists only of a support and a single paint layer.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why are cleaning materials tested on small areas first?",
        "options": [
          "Different layers may react differently",
          "The whole painting must be made wet",
          "Testing makes the varnish permanently darker",
          "Small tests determine the artist's identity"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Removing darkened varnish is always completely reversible.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Modern conservation generally favours limited intervention and detailed _____.",
        "answer": "documentation"
      },
      {
        "type": "mcq",
        "q": "How may retouching materials be selected?",
        "options": [
          "So they can be distinguished under close examination",
          "So they permanently cover all original paint",
          "So they react strongly to humidity",
          "So they cannot be recorded"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Environmental monitoring can help museums adjust display arrangements.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Rapid changes in relative _____ may cause materials to expand and contract.",
        "answer": "humidity"
      },
      {
        "type": "tfng",
        "q": "Digital models fully reproduce every property of an original painting.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is one benefit of high-resolution digital photographs?",
        "options": [
          "Specialists can compare details without repeated transport",
          "They eliminate the need to preserve the object",
          "They reveal every material with equal accuracy",
          "They automatically repair surface damage"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Digital records support comparison, transparency and future _____.",
        "answer": "study"
      }
    ]
  },
  {
    "id": 12,
    "title": "Academic Reading Practice Test 12 • Public Clocks, Animal Migration & Soil Microorganisms",
    "passages": [
      "THE DEVELOPMENT OF PUBLIC CLOCKS\n\n[A] Before mechanical clocks became common, communities relied on several ways to organise the day. Bells, sundials and the changing position of the sun provided shared signals, but these were not equally useful in every season or weather condition. In medieval European towns, the installation of a large public clock represented more than a technical improvement. It created a visible reference that could coordinate trading, religious observance and civic administration. The clock was often placed in a tower where its face or bell could be heard across a substantial part of the settlement.\n\n[B] Early public clocks were expensive and required specialist knowledge. Their mechanisms used weights, gears and an escapement that regulated the release of energy. The escapement was essential because it converted a continuous pull from the driving weight into a sequence of controlled movements. Early examples were not especially accurate by modern standards. They could lose or gain significant time, and their performance was affected by wear, temperature and the quality of their construction. Nevertheless, a clock that was consistently wrong by a small amount could still provide a useful common schedule.\n\n[C] Public timekeeping also changed social expectations. When work was organised around daylight and seasonal tasks, people could adjust their activities to local conditions. A town clock made it easier for authorities and employers to announce a fixed starting time. Markets could establish opening hours, courts could schedule proceedings and workshops could coordinate shifts. Historians caution, however, against assuming that every resident immediately followed the clock. Rural labour, domestic work and informal exchange often continued according to flexible routines long after urban institutions had adopted more regular timetables.\n\n[D] The spread of railways increased the demand for more precise time. In the early railway era, towns sometimes maintained different local times based on the sun's position. This created confusion when passengers read timetables or when trains crossed regions. Railway companies began using a common standard for their networks, and governments later formalised time zones. Public clocks were adjusted to reflect these standards, although the transition could be gradual. The railway timetable thus helped transform time from a primarily local convention into an increasingly coordinated national and international system.\n\n[E] Electric technology altered the maintenance of public clocks. Some mechanisms were connected to a central master clock, while others received electrical impulses that kept them synchronised. This reduced the need for each tower to be wound and adjusted independently. Later, inexpensive quartz devices offered greater accuracy with less mechanical complexity. Yet many historic clocks continued to operate through traditional mechanisms because communities valued their craftsmanship and sound. Conservation projects now face the challenge of keeping these clocks functional without erasing evidence of earlier repairs or replacing distinctive components unnecessarily.\n\n[F] Today, public clocks coexist with phones, computers and networked displays that update automatically. Their practical role has diminished, but they remain important landmarks and symbols of shared civic life. A clock tower may help residents navigate a town or provide a focus for ceremonies. Its continued presence also raises questions about heritage: should restoration aim for perfect accuracy, preserve the original mechanism, or retain the audible character that people associate with the building? The answer often depends on local priorities, but successful projects generally document interventions and explain why particular choices were made.",
      "HOW ANIMAL MIGRATION IS TRACKED\n\n[A] The movement of migratory animals has long fascinated naturalists, but observing a journey across a continent or ocean presents considerable difficulties. A bird seen at a breeding site may travel thousands of kilometres before it is observed again. Traditional methods relied on direct sightings, field notes and the marking of individual animals. These approaches established important patterns, yet they could not always reveal the precise route taken between two locations. Modern tracking technologies have expanded the range of questions researchers can investigate.\n\n[B] One established technique is ringing, also known as banding in some countries. A small, individually numbered ring is attached to a bird's leg before it is released. If the bird is later captured or found, the number can connect the new observation to the original record. Large ringing programmes have produced valuable information about survival, migration timing and the distances travelled by particular populations. Their weakness is that a ring provides no continuous location data. Researchers depend on another person finding the bird, and recoveries are unevenly distributed because some places have more observers than others.\n\n[C] Radio tracking uses a small transmitter that emits a signal detected by receivers. In some studies, researchers follow an animal with a portable antenna; in others, automated stations record signals when tagged animals pass nearby. The method can provide detailed information about local movements, nesting behaviour or the use of particular habitats. Its effectiveness depends on the distance over which signals can be detected, the availability of receivers and the weight of the equipment. For small species, even a modest transmitter may be too heavy or may affect normal behaviour, so researchers must consider animal welfare as well as technical performance.\n\n[D] Satellite tags and global positioning devices can record locations over much larger areas. Some units transmit data through satellites, while others store information until the animal comes within range of a receiver or is recaptured. These systems have revealed routes used by sea turtles, large fish and seabirds. However, devices can be expensive, and battery life places limits on how frequently positions can be recorded. A location estimate also has a margin of error. Researchers therefore avoid treating every point as an exact representation of an animal's position and may combine tracking data with observations of weather, habitat and ocean conditions.\n\n[E] Newer approaches sometimes use technology that does not require attaching a device to every animal. Automated cameras can identify individuals through distinctive markings, while acoustic monitoring records calls or other sounds. Genetic samples collected from feathers, hair or environmental material can help establish relationships between populations and identify areas used at different stages of a life cycle. These methods may reduce handling, but they produce different kinds of evidence. A camera records an animal only when it passes within view, and a sound recorder may fail to detect a species that is silent or calling outside the device's range.\n\n[F] Tracking information is increasingly used in conservation planning. If a migration route crosses several national boundaries, protecting a breeding site alone may not be enough. Animals may depend on stopover wetlands, feeding grounds or safe corridors between habitats. Researchers share data with governments and local organisations to identify important areas and assess threats such as fishing activity, roads or habitat loss. Nevertheless, tracking does not automatically lead to protection. Decisions also depend on funding, land use, community interests and the ability of institutions in different countries to cooperate over many years.",
      "THE ROLE OF SOIL MICROORGANISMS\n\n[A] Soil is often described as a physical mixture of minerals, water, air and decaying organic matter. Yet this description overlooks the enormous community of living organisms within it. Bacteria, fungi and other microorganisms participate in processes that make nutrients available to plants and influence the structure of the ground. Their activity varies with moisture, temperature, acidity and the type of material present. A handful of soil can contain a complex biological network whose members compete, cooperate and respond to changes in their surroundings.\n\n[B] Decomposition is one of the most familiar functions of soil microorganisms. Dead leaves, roots and animal remains contain compounds that plants cannot directly reuse. Fungi and bacteria release enzymes that break complex materials into simpler substances. As decomposition proceeds, nutrients such as nitrogen and phosphorus can enter forms that plants absorb. The process is not always rapid: material rich in resistant compounds may persist for long periods, while warm and moist conditions can encourage faster microbial activity. The balance affects how much organic carbon remains stored in the soil.\n\n[C] Some microorganisms form close relationships with plant roots. Mycorrhizal fungi extend thread-like structures into the soil and connect with roots, increasing the area from which plants can obtain water and minerals, particularly phosphorus. In return, the plant supplies the fungus with carbon compounds produced through photosynthesis. The relationship is often beneficial to both partners, but its effects depend on the species involved and environmental conditions. It should not be assumed that every fungal association improves plant growth under every circumstance.\n\n[D] Nitrogen fixation is another important microbial process. Certain bacteria can convert nitrogen gas from the atmosphere into compounds that plants can use. Some live freely in soil, while others form associations with the roots of particular plants, including many legumes. In root nodules, the bacteria receive energy from the plant and provide fixed nitrogen in return. This natural process can reduce the need for industrial nitrogen fertiliser in some agricultural systems. However, fixation rates vary with soil conditions, plant health and the availability of other nutrients.\n\n[E] Agricultural practices can alter microbial communities. Repeated intensive tillage breaks apart soil aggregates and may disturb fungal networks. Excessive fertiliser or pesticide use can change the balance of organisms, although the effects differ among chemicals, soils and application rates. Practices such as crop rotation, reduced disturbance and the addition of organic matter may support a more varied community. Scientists warn that no single method is suitable everywhere: a technique that improves soil structure in one climate or soil type may have limited benefits in another.\n\n[F] Studying soil life is challenging because many microorganisms cannot easily be grown in laboratory culture. DNA-based methods allow researchers to detect genetic material from a much wider range of organisms and estimate how communities differ between sites. These methods do not always show what each organism is doing at the moment a sample is taken, so scientists combine genetic evidence with chemical measurements and field experiments. A fuller understanding of soil biology could improve farming and ecosystem restoration, but it requires long-term observation rather than relying on a single measurement."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Public clocks initially served purposes beyond simply displaying the time.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Sundials were equally reliable in all weather conditions.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why was the escapement important in early mechanical clocks?",
        "options": [
          "It regulated the release of energy",
          "It powered the clock with electricity",
          "It automatically corrected seasonal calendars",
          "It measured the temperature of the tower"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Early clocks commonly used weights, gears and an _____.",
        "answer": "escapement"
      },
      {
        "type": "tfng",
        "q": "Early public clocks were always accurate by modern standards.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Which activity could become easier to coordinate through a town clock?",
        "options": [
          "Market opening hours",
          "Ocean tides",
          "The annual rainfall total",
          "The age of a building"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The adoption of fixed schedules immediately changed every form of rural labour.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Railway companies sought a common time standard to reduce timetable _____.",
        "answer": "confusion"
      },
      {
        "type": "tfng",
        "q": "Railway networks contributed to the development of formal time zones.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What was one advantage of connecting clocks to a master clock?",
        "options": [
          "It reduced the need for independent adjustment",
          "It removed the need for any power source",
          "It made every historic clock identical",
          "It prevented all mechanical wear"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "All historic public clocks have been replaced by quartz mechanisms.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Restoration projects should document their _____.",
        "answer": "interventions"
      },
      {
        "type": "tfng",
        "q": "Traditional sightings could reveal every stage of a long migration route.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What information can a numbered bird ring provide when the bird is found again?",
        "options": [
          "A link to an earlier individual record",
          "A continuous record of its exact route",
          "Its complete diet throughout the year",
          "The weather at every point of travel"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Ringing programmes have contributed information about survival and migration timing.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "A ring is attached to a bird's _____.",
        "answer": "leg"
      },
      {
        "type": "tfng",
        "q": "Radio transmitters are suitable for every animal regardless of body size.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is one use of automated radio receiver stations?",
        "options": [
          "Recording tagged animals when they pass nearby",
          "Measuring the depth of every river",
          "Identifying an animal's age from its call",
          "Providing food to migrating animals"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The weight of tracking equipment can affect the behaviour of small animals.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Satellite tags may have their recording frequency limited by _____.",
        "answer": "battery life"
      },
      {
        "type": "mcq",
        "q": "Why do researchers treat location estimates cautiously?",
        "options": [
          "Each estimate has a margin of error",
          "Satellite systems always record the same point",
          "Animals never move while being tracked",
          "Weather data cannot be collected alongside them"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Automated cameras can sometimes identify animals by distinctive markings.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Acoustic monitoring records animal _____.",
        "answer": "calls"
      },
      {
        "type": "tfng",
        "q": "Genetic samples always reveal the precise route taken by an individual animal.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why might protecting only a breeding site be insufficient?",
        "options": [
          "Migrants may also depend on stopover and feeding areas",
          "Animals never return to breeding sites",
          "Breeding areas are always outside national borders",
          "Tracking data cannot identify migration corridors"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Conservation planning may require cooperation across national _____.",
        "answer": "boundaries"
      },
      {
        "type": "tfng",
        "q": "Soil microorganisms influence nutrient availability and soil structure.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What role do microbial enzymes play in decomposition?",
        "options": [
          "They break complex materials into simpler substances",
          "They prevent all organic matter from decaying",
          "They convert minerals directly into sunlight",
          "They remove every form of nitrogen from soil"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Warm and moist conditions can encourage faster microbial decomposition.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Plants can absorb nutrients such as nitrogen and _____.",
        "answer": "phosphorus"
      },
      {
        "type": "tfng",
        "q": "Mycorrhizal fungi can increase the area from which roots obtain water and minerals.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What does a plant provide to mycorrhizal fungi?",
        "options": [
          "Carbon compounds produced through photosynthesis",
          "A continuous supply of atmospheric nitrogen gas",
          "Mineral particles from the bedrock",
          "Protection from all soil predators"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Every fungal association improves plant growth under all environmental conditions.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Some nitrogen-fixing bacteria live in root _____.",
        "answer": "nodules"
      },
      {
        "type": "tfng",
        "q": "Nitrogen fixation can reduce the need for industrial fertiliser in some systems.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Which agricultural practice may disturb fungal networks by breaking soil aggregates?",
        "options": [
          "Repeated intensive tillage",
          "Rotating crops",
          "Adding organic matter",
          "Reducing soil disturbance"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The effects of fertilisers and pesticides are identical in every soil.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Crop rotation and reduced disturbance may support a more _____ microbial community.",
        "answer": "varied"
      },
      {
        "type": "tfng",
        "q": "Most soil microorganisms can easily be grown in laboratory culture.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why do scientists combine DNA evidence with chemical measurements and field experiments?",
        "options": [
          "Genetic data alone may not show what organisms are doing",
          "DNA methods cannot detect any soil organisms",
          "Chemical measurements identify every species exactly",
          "Field experiments make laboratory work unnecessary"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": 13,
    "title": "Academic Reading Practice Test 13 • Acoustic Architecture, Weather Forecasting & Urban Heat",
    "passages": [
      "For much of the twentieth century, the design of public buildings treated sound as a technical problem to be controlled after the architecture had been completed. Schools, hospitals and civic halls were often fitted with hard surfaces because these were durable and easy to clean. Yet such rooms could become acoustically uncomfortable. A teacher might raise their voice to overcome reverberation, while pupils at the back struggled to distinguish speech from the reflected sound arriving from walls and ceilings. In hospitals, alarms and conversations could combine into a continuous background that made rest difficult. Architects and acoustic researchers increasingly argued that sound should be considered at the earliest stages of design rather than corrected with panels once a building was occupied.\n\nReverberation is the persistence of sound after its source has stopped. It depends on the size and shape of a room, the materials covering its surfaces, and the frequencies being considered. A large stone hall may preserve low-frequency energy for several seconds, whereas a small room with curtains and upholstered furniture may absorb much of the sound quickly. Neither condition is automatically desirable. A concert hall may need enough reverberation to give orchestral music a sense of richness, but a lecture theatre generally requires shorter reverberation so that spoken words remain distinct. Acoustic design therefore begins by identifying what a room is expected to support.\n\nOne influential approach is to distribute sound-absorbing materials across several surfaces rather than covering a single wall completely. Ceiling rafts, perforated timber, fabric panels and carefully designed floor coverings can reduce reflections while retaining a lively atmosphere. Their effectiveness depends on frequency: a thin fabric may absorb high-frequency sounds but do little to control deep bass. Designers may combine porous materials with cavities or resonant devices that target lower frequencies. The arrangement must also respect practical requirements. In a swimming pool, for example, materials must tolerate moisture and cleaning, while a hospital corridor must remain safe for movement and emergency access.\n\nThe geometry of a room can be as important as its materials. Parallel hard walls may create flutter echoes, a rapid series of reflections that can make speech sound metallic. Curved surfaces can focus sound at particular locations, producing unexpected loud spots and quiet zones. Irregularly angled walls and diffusing elements scatter reflections in different directions. Diffusion does not simply make a room quieter; it can preserve acoustic energy while preventing it from arriving as a concentrated echo. This distinction matters in music spaces, where excessive absorption can make performances feel unnaturally dry.\n\nA growing body of research examines the relationship between acoustic conditions and cognitive effort. When speech is unclear, listeners must devote additional attention to reconstructing words, leaving fewer mental resources for remembering information or solving a task. Children learning a second language may be especially affected because they are still developing the ability to distinguish unfamiliar sounds. Older adults and people with hearing difficulties can also experience disproportionate strain in noisy rooms. These findings have encouraged schools to treat acoustic quality as part of educational accessibility rather than a luxury.\n\nMeasurement alone, however, cannot capture every experience. Standard tests may record reverberation time and background noise, but occupants can respond differently to the same environment. A corridor that seems acceptably quiet during an inspection may become stressful when crowded at lunchtime. Researchers therefore combine technical measurements with interviews, observations and listening exercises. Some projects invite users to compare alternative sound environments through temporary installations before a final design is selected.\n\nThere are limits to what architectural treatment can achieve. Poorly maintained ventilation systems, noisy equipment and overcrowding may undermine an otherwise well-designed room. Acoustic improvements can also conflict with budgets, heritage restrictions or infection-control requirements. The most successful projects usually coordinate architects, engineers, facilities staff and users from the beginning. In this way, acoustic design becomes an ongoing process of matching the physical environment to the activities and people it serves, not simply a matter of attaching sound-absorbing products to walls.",
      "The first commercial weather forecasts were not produced by satellites or computer models. They emerged from networks of observers who recorded atmospheric conditions and exchanged reports by telegraph. During the nineteenth century, improvements in communication allowed measurements from distant locations to be assembled into maps. A pressure reading taken at a coastal station could be compared with observations hundreds of kilometres inland, revealing the movement of weather systems that no single observer could see. The resulting forecasts were limited, but they represented a major change: weather was becoming a coordinated information problem.\n\nEarly forecasting depended on standardisation. Observers needed agreed procedures for measuring temperature, pressure, wind and rainfall. Instruments had to be positioned consistently, and reports had to arrive with reliable time references. Without these conventions, differences between stations might reflect measurement habits rather than actual atmospheric change. International cooperation gradually encouraged shared units, observation schedules and symbols. The process was neither immediate nor uniform; local institutions often retained practices that suited their geography and resources.\n\nThe introduction of numerical weather prediction transformed the field. Instead of relying mainly on the movement of familiar pressure patterns, scientists began representing the atmosphere through mathematical equations describing fluid motion, heat transfer and moisture. These equations could be solved approximately on a grid, with each cell representing a portion of the atmosphere. The calculations required enormous computing power, and early models simplified many processes that occur at scales smaller than the grid. Even so, they provided a systematic way to estimate how atmospheric conditions might evolve.\n\nModern forecasts combine observations from weather stations, ships, aircraft, radar, balloons and satellites. Each source has strengths and weaknesses. A satellite can observe broad regions, including oceans where ground stations are sparse, but some measurements must be interpreted indirectly. A weather balloon provides a vertical profile of temperature and humidity, yet it follows the wind and cannot be retrieved easily. Radar is valuable for tracking precipitation over land, although mountains and the curvature of the Earth can limit coverage. Forecast centres use data-assimilation methods to reconcile these observations with a model's previous estimate of atmospheric conditions.\n\nForecast uncertainty is often misunderstood. A prediction of a high chance of rain does not mean that forecasters are unsure whether clouds exist; it expresses uncertainty about a defined event over a particular area and period. Ensembles help quantify this uncertainty by running a model many times with slightly different initial conditions or assumptions. If most simulations produce a similar outcome, confidence may be relatively high. If their results diverge, the forecast is less certain. A single deterministic map can conceal this spread, which is why professional users increasingly consult probability ranges as well as a central estimate.\n\nThe usefulness of a forecast also depends on the decision being made. A farmer may need to know whether rainfall is likely during a planting window, while an airport requires detailed information about visibility, wind shear and storm development. Emergency managers may care less about the exact path of a storm than about the probability that a river will exceed a warning threshold. Forecast services therefore translate atmospheric predictions into sector-specific guidance. This translation requires knowledge of local vulnerability, not merely meteorology.\n\nClimate change adds another challenge. Historical observations remain essential, but relationships inferred from the past may shift as average temperatures, sea levels and moisture patterns change. A warmer atmosphere can hold more water vapour, influencing the potential intensity of heavy precipitation, while changing circulation patterns may alter regional drought risks. Forecast models are continually evaluated against observations, and researchers investigate whether errors arise from incomplete data, imperfect physics or changing environmental conditions.\n\nDespite technological progress, communication remains a critical part of forecasting. A technically accurate warning can fail if its wording is unclear, arrives too late or does not explain what action is recommended. Communities differ in language, access to digital services and trust in official institutions. Effective systems therefore combine scientific skill with accessible communication and local knowledge. Forecasting is not simply the prediction of atmospheric behaviour; it is the delivery of useful information to people who must make decisions under uncertainty.",
      "The idea that a city should be designed around a single ideal temperature has become increasingly difficult to defend. Residents experience streets, parks and buildings through a combination of air temperature, sunlight, wind, humidity and the surfaces surrounding them. A shaded pavement may feel comfortable on a hot afternoon even when the official air-temperature reading remains high. Conversely, a street lined with dark stone can become unpleasant because the material absorbs solar energy and releases it slowly. Urban climate researchers therefore study thermal comfort as an interaction between weather, urban form and human activity.\n\nOne response has been the development of cool roofs. These use reflective coatings or materials that absorb less solar radiation than conventional dark roofing. By reducing the amount of heat entering buildings, they can lower indoor temperatures and decrease demand for mechanical cooling. Their benefits vary with climate and building type. In a hot region with substantial air-conditioning use, reflective roofs may reduce electricity consumption during peak periods. In a cold climate, however, reducing winter solar gains may slightly increase heating demand. Researchers consequently evaluate annual energy effects rather than assuming that a high-reflectance surface is universally beneficial.\n\nGreen roofs provide a different set of services. Vegetation and growing media can shade the roof surface, retain some rainfall and release moisture through evapotranspiration. This process can cool the immediate environment, although the effect depends on plant selection, substrate depth, irrigation and weather. Green roofs may also create habitat for insects and birds, especially where ground-level green space is limited. They are not maintenance-free: plants require suitable growing conditions, drainage must be reliable, and buildings need to support the additional load.\n\nAt street level, trees influence heat through shade and evapotranspiration. Their placement matters as much as their number. A row of trees may cool a pedestrian route, but dense planting in a narrow street can sometimes reduce air movement and trap pollution. Species selection involves trade-offs among canopy size, water demand, root behaviour, resilience to pests and maintenance costs. A tree that grows rapidly may provide early shade but have a shorter lifespan or require frequent pruning. Urban forestry teams increasingly consider the future climate in which a tree will mature, rather than selecting species solely on their current local performance.\n\nWater-sensitive design offers another way to moderate urban heat while managing rainfall. Rain gardens, permeable paving and vegetated channels can slow runoff and allow water to enter the soil. Where moisture is available, evaporation can contribute to local cooling. Yet these systems need careful design: compacted soil may prevent infiltration, contaminated runoff may require treatment, and prolonged drought can reduce vegetation performance. Maintenance arrangements are crucial because blocked inlets or neglected planting can quickly undermine the intended function.\n\nThe distribution of cooling benefits raises questions of environmental justice. Wealthier districts may have more mature trees, private gardens and well-insulated homes, while lower-income neighbourhoods may contain extensive paved areas and fewer shaded public spaces. Heat exposure is also shaped by age, occupation, housing quality and access to health services. Mapping surface temperature can identify hot locations, but it does not reveal who is exposed or whether residents can reach a cooler place. Planners increasingly combine satellite data with street-level surveys, demographic information and community consultation.\n\nSome cities have experimented with cooling centres, public fountains and temporary shade structures during heatwaves. These measures can provide immediate relief, but they do not replace long-term changes to buildings and streets. Cooling centres may be inaccessible to people with mobility limitations or those unable to leave work. Public fountains require safe water management, while temporary structures need storage and installation plans. Effective heat adaptation therefore combines emergency services with durable improvements to the urban environment.\n\nNo single intervention can eliminate urban heat. Reflective surfaces, vegetation, water-sensitive infrastructure and building upgrades work through different mechanisms and may compete for space or resources. Their performance depends on local climate, maintenance capacity and the needs of residents. The strongest strategies are usually portfolios of measures selected through evidence and public participation. Rather than pursuing a universal design formula, cities can build resilience by understanding where heat accumulates, who is most exposed and which interventions can be sustained over time."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Early public-building design often treated acoustics as an issue to address after construction.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "A room with the longest possible reverberation is ideal for every activity.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The passage states that thin fabric is particularly effective at absorbing deep bass frequencies.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Acoustic diffusers can scatter reflections without necessarily reducing all acoustic energy.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Children learning a second language may find unclear speech especially demanding.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The author claims technical measurements alone provide a complete account of occupants' acoustic experiences.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is the main purpose of the opening paragraph?",
        "options": [
          "To show why acoustics should be considered early in building design",
          "To compare the costs of different building materials",
          "To explain the history of hospital architecture",
          "To argue that all public buildings should use soft furnishings"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What determines the desired reverberation characteristics of a room?",
        "options": [
          "The activities the room is intended to support",
          "The age of the building alone",
          "The number of windows in the room",
          "The preferences of the construction company"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The persistence of sound after its source has stopped is called ________.",
        "answer": "reverberation"
      },
      {
        "type": "completion",
        "q": "A rapid series of reflections between parallel hard walls is known as ________ echo.",
        "answer": "flutter"
      },
      {
        "type": "completion",
        "q": "Some acoustic devices use cavities or resonant systems to target ________ frequencies.",
        "answer": "lower"
      },
      {
        "type": "completion",
        "q": "Researchers supplement technical measurements with interviews, observations and ________ exercises.",
        "answer": "listening"
      },
      {
        "type": "tfng",
        "q": "Telegraph networks allowed observers to compare weather reports from widely separated locations.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Early weather observers used identical procedures in every country from the beginning.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The passage says weather balloons can always be recovered after collecting data.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Satellite measurements sometimes require indirect interpretation.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Ensemble forecasts are produced by varying initial conditions or model assumptions.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The author suggests that one deterministic map always communicates forecast uncertainty adequately.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Emergency managers may focus on whether a river will cross a warning threshold.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What was the key significance of telegraph-based weather networks?",
        "options": [
          "They made it possible to assemble observations into regional maps",
          "They eliminated the need for local observers",
          "They allowed scientists to control weather systems",
          "They immediately produced highly accurate long-range forecasts"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why was standardisation important in early forecasting?",
        "options": [
          "It helped distinguish real atmospheric differences from inconsistent measurement practices",
          "It made all weather instruments cheaper",
          "It ensured that every station experienced identical weather",
          "It removed the need for accurate time records"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What limitation of numerical weather models is mentioned?",
        "options": [
          "Some atmospheric processes occur at scales smaller than the model grid",
          "They cannot represent temperature",
          "They use only satellite observations",
          "They are unable to calculate wind direction"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What does a divergent set of ensemble results usually indicate?",
        "options": [
          "Greater forecast uncertainty",
          "A guaranteed absence of severe weather",
          "A failure of all observations",
          "That the central estimate is certainly correct"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why are forecasts translated into sector-specific guidance?",
        "options": [
          "Different users need information relevant to different decisions",
          "Different industries use different temperature units",
          "Meteorological models cannot predict rainfall",
          "All users require identical warning thresholds"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Early commercial forecasts relied on networks of observers exchanging reports by ________.",
        "answer": "telegraph"
      },
      {
        "type": "completion",
        "q": "A weather balloon can provide a vertical profile of temperature and ________.",
        "answer": "humidity"
      },
      {
        "type": "tfng",
        "q": "A shaded pavement can feel comfortable even when the measured air temperature remains high.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Cool roofs are equally beneficial in every climate and season.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The cooling effect of a green roof depends partly on plant choice and substrate depth.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage recommends planting the greatest possible number of trees in every narrow street.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Urban trees can sometimes reduce air movement in narrow streets.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Rain gardens are guaranteed to function well even when their soil is compacted.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Which combination most directly shapes how people experience outdoor thermal comfort?",
        "options": [
          "Air temperature, sunlight, wind, humidity and surrounding surfaces",
          "Air pressure and rainfall totals only",
          "Building age and road width only",
          "Humidity and cloud cover without other factors"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why should cool roofs be assessed over an entire year?",
        "options": [
          "Reduced winter solar gains may increase heating needs in some climates",
          "Reflective roofs stop all rainfall",
          "Roof coatings change the direction of prevailing winds",
          "Their effects are limited to the first month after installation"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Which is identified as a potential benefit of green roofs beyond cooling?",
        "options": [
          "Providing habitat for insects and birds",
          "Eliminating the need for drainage",
          "Preventing every form of roof damage",
          "Removing all maintenance requirements"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is one trade-off involved in selecting urban tree species?",
        "options": [
          "Balancing canopy and resilience against water demand and maintenance",
          "Choosing between shade and the ability to absorb sound",
          "Prioritising fast growth over every other characteristic",
          "Avoiding species that can support wildlife"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What can undermine a water-sensitive street design?",
        "options": [
          "Blocked inlets and neglected planting",
          "The presence of any permeable surface",
          "Community consultation",
          "A moderate amount of rainfall"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why does the passage discuss environmental justice?",
        "options": [
          "Cooling resources and heat exposure are unevenly distributed among communities",
          "All neighbourhoods have identical access to green space",
          "Satellite mapping has made demographic data unnecessary",
          "Heat affects only people who work outdoors"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Green roofs can release moisture through a process known as ________.",
        "answer": "evapotranspiration"
      },
      {
        "type": "completion",
        "q": "Permeable paving can allow water to enter the ________.",
        "answer": "soil"
      }
    ]
  },
  {
    "id": 14,
    "title": "Academic Reading Practice Test 14 • Cartography, Museum Conservation & Seed Dormancy",
    "passages": [
      "The history of maps is often described as a gradual improvement in geographical accuracy, but maps have also changed because societies ask different questions of space. Medieval portolan charts, for example, were designed primarily to support navigation between coastal destinations. Their dense networks of rhumb lines helped sailors estimate direction, while coastlines and harbours received far more attention than inland political boundaries. These charts were practical instruments rather than attempts to represent every feature of the world equally.\n\nThe spread of printing altered how maps circulated. A chart copied by hand was expensive and could vary between versions, whereas printed maps could be reproduced in larger numbers. This did not automatically make them more accurate. Errors in an original plate could be repeated many times, and publishers sometimes combined observations of different ages without clearly identifying their sources. Nevertheless, print encouraged comparison: readers could place different maps side by side, notice disagreements and debate the claims made by their authors.\n\nSurveying methods gradually became more systematic. Triangulation allowed surveyors to calculate the position of distant points by measuring angles from a baseline of known length. Rather than measuring every distance directly across difficult terrain, teams established a network of connected triangles. The method depended on careful instruments, stable reference points and repeated checks. Small errors could accumulate across a large survey, so observations were adjusted through mathematical procedures to produce a consistent network.\n\nMaps also reflect choices about projection. Because the Earth is curved, representing its surface on a flat sheet inevitably distorts some combination of area, shape, distance or direction. A projection that preserves local angles may enlarge regions near the poles, while an equal-area projection can alter the appearance of shapes. There is therefore no single projection that is best for every purpose. Navigators, geographers and thematic mapmakers select projections according to the properties most important to their task.\n\nThe development of geographic information systems brought another shift. Digital maps can store separate layers for roads, elevation, land ownership, vegetation and public services. Users can combine these layers to investigate relationships that would be difficult to examine on a single printed sheet. A transport planner might compare bus routes with population density, while a conservation team could examine habitat fragmentation alongside proposed construction. The analytical value comes not simply from digitising a paper map but from linking spatial information to structured data.\n\nHowever, digital mapping can create a misleading impression of completeness. A detailed display may contain gaps where data were never collected, and the absence of a feature may be interpreted incorrectly as proof that it does not exist. Some communities are poorly represented in official datasets, particularly where addresses are informal or land tenure is disputed. The choice of what to record, how frequently to update it and which categories to use can influence decisions about funding and services.\n\nPublic participation offers one way to improve local information. Residents may identify footpaths, flood-prone crossings or informal meeting places that are missing from official records. Their contributions can reveal how spaces are actually used, not merely how they appear in administrative documents. Yet participatory mapping also raises questions about privacy and control. Publishing the location of a vulnerable community resource, for example, could expose it to unwanted attention. Good practice requires clear decisions about consent, access and the future use of collected information.\n\nMaps are therefore neither neutral pictures nor simple containers of facts. They are selective representations created for particular purposes, using methods that carry assumptions and limitations. Their reliability depends on evidence and technical quality, but also on transparency about omissions and on whether the people represented have a voice in how information is collected and interpreted.",
      "For many years, the management of museum collections focused on preserving individual objects in stable storage conditions. Temperature and relative humidity were monitored, light exposure was restricted, and fragile materials were handled with protective supports. These measures remain essential, but conservators increasingly recognise that an object does not exist independently of its history. Previous repairs, storage materials, display environments and patterns of use can all affect its present condition.\n\nPreventive conservation aims to reduce the likelihood of damage before treatment becomes necessary. It includes controlling environmental conditions, managing pests, improving security and preparing for emergencies such as leaks or fires. The approach is often more effective than repeatedly repairing objects after deterioration has occurred. A museum may, for instance, use sealed display cases to reduce dust and fluctuations in humidity, while also checking whether the materials inside the case release harmful gases.\n\nEnvironmental control involves compromise. Some materials respond poorly to rapid changes in humidity, expanding or contracting as they absorb or release moisture. Yet maintaining one narrow temperature and humidity range throughout a large historic building can be costly and may place stress on the structure itself. Different objects also have different needs: metals may corrode in damp conditions, while some organic materials become brittle when the air is too dry. Collection managers therefore consider the vulnerability of groups of objects, the building's characteristics and the resources available.\n\nLight presents a different challenge because its effects are cumulative. Ultraviolet radiation can accelerate fading and chemical change, but visible light can also damage sensitive dyes and papers. Reducing illumination and limiting the duration of display can slow deterioration. Museums sometimes rotate light-sensitive objects, allowing them to spend periods in dark storage. This practice creates a tension between access and preservation: an object cannot contribute to public understanding if it is never displayed, but continuous exhibition may shorten its useful life.\n\nScientific analysis has expanded the tools available to conservators. Microscopy can reveal the structure of paint layers, while infrared imaging may identify underdrawings hidden beneath a surface. X-ray techniques can show internal construction or corrosion that is not visible externally. These methods do not always provide definitive answers. A signal may have several possible explanations, and sampling can be destructive. Conservators weigh the expected value of additional information against the risks and may prefer non-invasive methods when uncertainty remains.\n\nTreatment decisions are also shaped by changing ideas about authenticity. Earlier restoration sometimes aimed to make an object look complete, filling losses and disguising repairs. Contemporary practice generally favours interventions that are distinguishable on close inspection and, where possible, reversible. Reversibility is not absolute: adhesives and consolidants may be difficult to remove without causing further harm. The more realistic goal is to choose materials and methods that allow future conservators to understand what has been done and, if necessary, reconsider it.\n\nMuseums increasingly involve communities in decisions about care and access. Objects may hold cultural or ceremonial significance that is not captured by laboratory analysis. Consultation can influence whether an item should be displayed, photographed, handled or returned to a community. Such discussions may challenge the assumption that a museum's professional judgement is the only relevant source of authority. They can also reveal that preservation sometimes involves respecting restrictions on access rather than maximising public exposure.\n\nConservation is consequently a continuing process rather than a final state in which an object becomes permanently safe. Monitoring, documentation, maintenance and dialogue all contribute to responsible care. The best choice is not always the most technologically advanced treatment; it is the approach that balances physical condition, historical meaning, ethical obligations and the needs of future generations.",
      "A seed does not begin growing simply because it is placed in soil. Many seeds remain dormant until environmental conditions signal that the surrounding season is suitable for establishment. Dormancy can be influenced by the seed coat, chemical inhibitors, embryo development and the conditions experienced by the parent plant. This delay can be advantageous in unpredictable environments, reducing the chance that a seed germinates during a brief warm spell followed by frost or drought.\n\nSome seeds require a period of cold, a process known as stratification, before they can germinate. In nature, winter conditions may gradually alter the tissues surrounding the embryo or reduce chemical barriers to growth. Other species respond to changes in light. Small seeds that remain close to the soil surface may need light as an indication that they are not buried too deeply. Seeds from plants adapted to fire-prone landscapes can respond to heat or chemicals in smoke, which may signal that competition has been reduced and nutrients have become available.\n\nWater uptake is one of the first visible stages of germination. The dry seed absorbs moisture and swells, a process called imbibition. Enzymes become active and stored food reserves are mobilised to support the embryo before it can produce enough energy through photosynthesis. The root usually emerges first, anchoring the young plant and allowing further water uptake. The shoot then develops towards the surface, although the exact sequence and speed vary among species.\n\nGermination experiments must distinguish between seeds that are dormant and those that are no longer viable. A seed that fails to sprout under one set of conditions may still be alive but require a different temperature, light exposure or treatment. Researchers may use viability tests to examine whether the embryo is alive, then apply controlled treatments to investigate dormancy. Recording only the final percentage of seeds that germinate can conceal important differences in the timing and uniformity of emergence.\n\nSeed banks use this knowledge to preserve plant diversity. Collections are dried to an appropriate moisture level and stored at low temperatures when the species can tolerate such conditions. Each sample is labelled with information about its origin, collection date and identification, and periodic tests assess whether germination capacity has declined. Some plants produce seeds that cannot survive conventional drying and freezing. These are often called recalcitrant seeds and may need alternative conservation approaches, including living collections or the storage of plant tissues.\n\nThe value of a seed bank depends on more than the number of samples it contains. A collection may be large yet represent only a narrow range of genetic variation if seeds were gathered from a few parent plants or one small location. Conservation teams therefore plan collection strategies to capture variation across populations and habitats. They must also avoid collecting so much that the wild population is damaged. Local knowledge can help identify seasonal patterns, rare populations and culturally important plants.\n\nStored seeds do not guarantee successful restoration. A species may depend on soil fungi, pollinators or disturbance patterns that are absent from a proposed site. Climate conditions may also have shifted since the seeds were collected. Restoration projects need to assess whether the original habitat still exists and whether ecological relationships can be re-established. In some cases, assisted movement to a more suitable location is considered, but this raises questions about ecological risk and the possibility of introducing a species where it could become invasive.\n\nSeed conservation links laboratory science with field ecology and long-term planning. Its purpose is not merely to keep seeds cold, but to retain options for future research, restoration and food security. Those options are most valuable when collections are genetically representative, carefully documented and connected to realistic plans for the landscapes and communities in which plants may one day grow again."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Portolan charts generally gave coastal features more attention than inland political boundaries.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The spread of printing guaranteed that every published map was geographically accurate.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Triangulation requires surveyors to measure every distance directly across the landscape.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "A projection that preserves local angles may distort area.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage says geographic information systems only reproduce paper maps without adding analytical functions.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Residents may contribute information about places missing from official datasets.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What is the main point about early portolan charts?",
        "options": [
          "They were practical navigational tools designed around coastal travel",
          "They aimed to show political borders in equal detail",
          "They were mainly used to record agricultural production",
          "They represented the entire world with consistent accuracy"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why did printing not automatically improve map accuracy?",
        "options": [
          "Errors in source material could be reproduced repeatedly",
          "Printed maps could not be compared with one another",
          "Printers were unable to include coastlines",
          "Hand-drawn maps always used better measurements"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is the basic principle of triangulation?",
        "options": [
          "Calculating distant positions from measured angles and a known baseline",
          "Measuring every route with a chain",
          "Estimating locations from written descriptions",
          "Using satellite images to identify political boundaries"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why do mapmakers select different projections?",
        "options": [
          "Each projection preserves some properties while distorting others",
          "Every projection can preserve area, shape and distance simultaneously",
          "Projection choice depends only on paper size",
          "All projections are designed for marine navigation"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "A network of connected triangles can be established through a method called ________.",
        "answer": "triangulation"
      },
      {
        "type": "completion",
        "q": "Digital geographic systems can store information in separate data ________.",
        "answer": "layers"
      },
      {
        "type": "tfng",
        "q": "Preventive conservation includes measures intended to reduce damage before treatment is required.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage recommends maintaining exactly the same humidity for every material in every museum.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Visible light can damage sensitive papers and dyes.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Museums may rotate light-sensitive objects between display and storage.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "X-ray techniques are described as useful for examining internal construction.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The author says all conservation treatments can be completely reversed without risk.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Community consultation may affect decisions about whether an object is photographed or displayed.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What is the central aim of preventive conservation?",
        "options": [
          "Reducing the likelihood of damage before it occurs",
          "Making every object appear newly manufactured",
          "Replacing scientific analysis with visual inspection",
          "Increasing the length of every exhibition"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why can environmental control be difficult in historic buildings?",
        "options": [
          "Narrow environmental targets may be expensive and can stress the building",
          "Historic buildings cannot be monitored",
          "All objects react identically to humidity",
          "Temperature has no effect on collection materials"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why do museums limit the display time of some objects?",
        "options": [
          "Light damage accumulates over time",
          "Objects become heavier when displayed",
          "Visitors may change the chemical composition of every object",
          "Dark storage increases ultraviolet exposure"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is one limitation of scientific imaging methods?",
        "options": [
          "A signal may have more than one possible interpretation",
          "They always require destruction of the object",
          "They cannot reveal hidden structures",
          "They provide no information about materials"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is a contemporary preference in restoration described in the passage?",
        "options": [
          "Making interventions distinguishable on close inspection",
          "Disguising every repair so that it cannot be noticed",
          "Replacing original material whenever possible",
          "Avoiding written records of treatment"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The process by which a dry seed absorbs water and swells is called ________.",
        "answer": "imbibition"
      },
      {
        "type": "completion",
        "q": "Museums may use sealed display cases to reduce dust and humidity ________.",
        "answer": "fluctuations"
      },
      {
        "type": "tfng",
        "q": "Seed dormancy can reduce the risk of germination during a short favourable period followed by harsh conditions.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "All seeds require a period of cold before they can germinate.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Some fire-adapted plants respond to chemicals present in smoke.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The root usually emerges before the shoot during germination.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "A seed that fails to germinate in one experiment is necessarily dead.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Recalcitrant seeds can generally be preserved through conventional drying and freezing.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Collecting seeds from only a few parent plants may limit the genetic variation represented in a collection.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What can dormancy help a seed avoid?",
        "options": [
          "Germinating during a brief spell of favourable weather before conditions worsen",
          "Absorbing any water from the environment",
          "Developing a root after the shoot",
          "Being dispersed by animals"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What may light indicate to a very small seed?",
        "options": [
          "That it is close enough to the soil surface to emerge",
          "That winter has lasted long enough",
          "That a fire has recently occurred",
          "That the seed has lost viability"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why do researchers conduct viability tests?",
        "options": [
          "To distinguish living dormant seeds from seeds that are no longer alive",
          "To measure the height of mature plants",
          "To determine the colour of the seed coat",
          "To identify the parent plant's age"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is a key concern when collecting seeds from wild populations?",
        "options": [
          "Capturing genetic diversity without damaging the population",
          "Collecting the largest possible quantity from one plant",
          "Avoiding all local ecological knowledge",
          "Ensuring every sample comes from the same habitat"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why might a restoration site be unsuitable even when viable seeds are available?",
        "options": [
          "Essential ecological relationships or habitat conditions may be missing",
          "Seed banks cannot label their samples",
          "Seeds always require artificial light",
          "Stored seeds cannot be transported"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The period of cold that can help some seeds become ready to germinate is called ________.",
        "answer": "stratification"
      },
      {
        "type": "completion",
        "q": "Seeds that cannot tolerate conventional drying and freezing are described as ________.",
        "answer": "recalcitrant"
      }
    ]
  },
  {
    "id": 15,
    "title": "Academic Reading Practice Test 15 • Submarine Cables, Handwriting & Mountain Water",
    "passages": [
      "The global internet is often imagined as an invisible system of satellites and wireless signals. In reality, most international data travels through fibre-optic cables laid across the seabed. These cables connect continents, island communities and coastal cities, carrying financial transactions, research data, video calls and ordinary messages. Their physical presence is easy to overlook because landing stations are usually discreet buildings, while the cables themselves lie beneath the ocean.\n\nA submarine cable contains bundles of optical fibres that transmit information as pulses of light. Protective layers surround the fibres, including materials that provide strength and insulation. The design varies according to the route. In shallow water, where fishing gear and anchors create a greater risk of damage, cables may be buried beneath the seabed or given additional armour. In deeper ocean regions, the cable can be lighter because human activity is less concentrated, although geological hazards remain.\n\nPlanning a route requires more than drawing the shortest line between two ports. Survey teams examine seabed topography, sediment, slopes and potential hazards. They seek to avoid areas of frequent landslides, volcanic activity and unstable ground where possible. Existing pipelines, protected habitats and busy fishing grounds may also influence the route. A cable that follows a slightly longer path can be preferable if it reduces the likelihood of expensive repairs or environmental disturbance.\n\nInstallation is a specialised operation. A cable ship carries the cable in large tanks and releases it gradually while following a surveyed route. In suitable shallow areas, a remotely operated plough may create a narrow trench and place the cable below the seabed. Deep-water installation usually involves laying the cable directly onto the ocean floor. The process requires careful control of tension and vessel speed; excessive tension can damage the cable, while slack cable may form loops that complicate future maintenance.\n\nDespite extensive precautions, faults occur. Fishing activity, ship anchors and undersea geological events can damage a cable. When a fault is reported, operators estimate its location using electrical and optical measurements, then dispatch a repair vessel. The crew retrieves the damaged section, identifies the failure, joins in a replacement length and lowers the repaired cable back to the seabed. Weather, permits and the distance from port can make this process lengthy. Network operators therefore maintain spare capacity and arrange alternative routes so that traffic can be redirected during an outage.\n\nThe concentration of international traffic through a limited number of landing points creates questions about resilience. A coastal region with several independent cable routes may have more options than an island connected by only one system. However, simply counting cables can be misleading if they share the same vulnerable corridor or landing station. Effective planning considers whether routes are genuinely independent and whether power, terrestrial backhaul and repair facilities are available.\n\nSubmarine cables also raise environmental questions. Installation can disturb seabed habitats, especially where trenching is required, and repair work may revisit the same areas. At the same time, cable systems occupy a relatively narrow physical corridor compared with many other forms of infrastructure. Environmental assessments examine local habitats and may recommend route changes, seasonal restrictions or monitoring. The goal is to reduce avoidable impacts while maintaining reliable connectivity.\n\nThe internet's physical infrastructure is therefore neither weightless nor invulnerable. Its reliability depends on marine surveying, engineering, international coordination and contingency planning. Understanding the cable network helps explain why digital communication can be affected by events far from the people using it, and why resilience requires more than adding capacity to the systems visible on land.",
      "Handwriting is sometimes treated as an outdated skill in an age when keyboards and speech recognition are widely available. Yet writing by hand remains an important activity in education, design and everyday note-taking. Researchers investigate whether the physical process of forming letters influences memory, attention and the development of literacy. The question is not simply whether handwriting is faster than typing, but whether different methods of recording information support different kinds of learning.\n\nWriting by hand requires a sequence of coordinated actions. The writer must plan a letter, guide a pen across a surface and monitor the resulting shape. These movements provide sensory feedback from the hand and the page. Typing, by contrast, often involves pressing a relatively small set of keys repeatedly, with each key producing a standard character. The two activities both require language processing, but their motor demands are not identical.\n\nSome experiments have found that learners who take handwritten notes may remember conceptual relationships better than those who attempt to record a lecture word for word on a laptop. One proposed explanation is that handwriting is often slower, encouraging students to select, summarise and reorganise information as they listen. Typing can make it easier to capture more words, but a complete transcript is not necessarily a sign of deeper understanding. The evidence does not imply that every handwritten note is effective or that digital notes are inherently poor; the strategy used by the learner matters.\n\nStudies of early literacy also examine the relationship between letter production and letter recognition. Practising the formation of letters may help children build stable representations of their shapes. When a child repeatedly produces a letter, visual information is combined with movement and tactile feedback. This may support recognition, although the benefits depend on instruction, practice and the learner's developmental stage. Digital writing tools can also provide useful feedback, particularly when they are designed to encourage deliberate practice rather than simply reward speed.\n\nHandwriting is not a single universal activity. Scripts differ in direction, letter connections and the complexity of their forms. Some writing systems require strokes that are arranged in a particular order, while others use characters with many components. Cultural conventions also influence what counts as legible or elegant writing. Research findings from one alphabet cannot automatically be applied to every script, and comparisons need to account for language and educational context.\n\nThere are practical reasons to preserve handwriting instruction even when most extended documents are produced digitally. People may need to complete forms during power failures, annotate printed material or communicate in settings where devices are unavailable. Handwritten signatures and brief notes remain common in many institutions. At the same time, excessive emphasis on penmanship can disadvantage students with motor difficulties or other learning needs. Schools can teach functional handwriting while offering assistive technologies and alternative ways to demonstrate knowledge.\n\nTechnology may also change handwriting rather than eliminate it. Styluses allow users to write on digital surfaces, where notes can be searched, rearranged and shared. Some applications convert handwriting into typed text, while others preserve the original strokes. These tools combine aspects of manual writing and digital storage, although their effectiveness depends on screen quality, latency and the user's familiarity with the device.\n\nThe most useful educational question is therefore not whether handwriting should defeat typing. It is which method best supports a particular task and learner. Handwriting can encourage active selection and provide valuable motor experience, while keyboards offer speed, editing flexibility and accessibility features. A balanced approach recognises the strengths and limitations of both, rather than assuming that a new technology makes older practices irrelevant.",
      "Mountain regions are often described as natural water towers because snow and ice store precipitation and release it gradually. Rivers originating in high terrain supply communities far downstream, supporting drinking water, irrigation, industry and ecosystems. Yet the contribution of mountain water is not determined by snowfall alone. Temperature, vegetation, soil, geology and the timing of melt all influence how much water enters streams and when it becomes available.\n\nSeasonal snowpack acts as a temporary reservoir. During colder months, precipitation accumulates as snow; in warmer periods, melting releases water into rivers and groundwater systems. The timing of this release matters. A slow melt may sustain river flow through spring and early summer, while rapid melting can produce high flows followed by reduced supply later in the season. Rain falling on an existing snowpack can accelerate melt and increase flood risk, especially when soils are already saturated.\n\nGlaciers store water over much longer periods. In some basins, glacier melt contributes significantly to river flow during dry seasons. Initially, rising temperatures can increase meltwater production, but this does not continue indefinitely. As glacier volume declines, the amount of ice available to melt eventually falls. Researchers sometimes describe a peak-water point, after which annual glacier contributions decrease even if temperatures continue to rise. The timing of this transition differs among regions and depends on glacier size, climate and local geography.\n\nVegetation affects mountain water systems in several ways. Forest canopies intercept rainfall and snowfall, while roots influence soil structure and infiltration. Plants also return water to the atmosphere through transpiration. Removing vegetation may increase surface runoff and erosion, but planting trees does not automatically increase downstream water supply. Trees consume water, and the balance between improved soil retention and additional evapotranspiration varies with species, climate and land management.\n\nMountain soils and fractured rocks can store water that is released gradually. When snow melts, some water moves across the surface into streams, while some infiltrates and replenishes subsurface stores. The proportion depends on soil depth, slope, frozen ground and the underlying geology. A steep rocky catchment may respond quickly to rainfall, whereas a deep soil profile can delay runoff. This underground storage is difficult to measure directly, so hydrologists combine field observations with models and remote sensing.\n\nClimate change is altering both the amount and seasonal pattern of mountain water. In many locations, more precipitation is falling as rain rather than snow, and snow is melting earlier. This can shift the period of highest river flow away from the time when agricultural and household demand is greatest. Changes are not uniform: some high-altitude areas may temporarily receive more snowfall, while others experience substantial declines. Local monitoring is essential because broad regional averages can conceal important differences between valleys.\n\nWater management must therefore consider the whole river basin. Reservoirs can store some seasonal runoff, but they may also affect sediment movement, fish migration and communities whose land is flooded. Forecasting meltwater can help operators plan releases, although uncertainty remains when weather changes rapidly. Farmers may adapt planting dates or irrigation methods, while cities can reduce leakage and diversify supplies. Cooperation is especially important when rivers cross administrative or national borders.\n\nMountain water systems connect distant places through processes that unfold over seasons and decades. Protecting their reliability requires more than measuring snow depth. Decision-makers need to understand glaciers, vegetation, soils, groundwater and human demand together. Such an approach recognises that downstream water security depends on ecological conditions and choices made throughout the catchment."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Most international internet traffic travels through fibre-optic cables beneath the sea.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Submarine cables are always buried beneath the seabed, including in deep ocean regions.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Survey teams consider seabed conditions when selecting a cable route.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The shortest possible cable route is always preferred by planners.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Excessive tension during installation can damage a cable.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage states that every cable fault can be repaired immediately regardless of weather or distance.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why may a cable route be longer than the direct distance between two ports?",
        "options": [
          "A longer route may avoid hazards and reduce future repair risks",
          "Longer cables transmit information more quickly",
          "Cable ships cannot travel in straight lines",
          "International law prohibits direct routes"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is the main role of protective layers around optical fibres?",
        "options": [
          "To provide strength and insulation",
          "To convert light pulses into radio waves",
          "To make the cable float above the seabed",
          "To prevent all geological activity"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What happens during a typical cable repair?",
        "options": [
          "The damaged section is retrieved, joined to a replacement and returned to the seabed",
          "The entire cable system is permanently removed",
          "A satellite is positioned above the fault",
          "The cable is cut at both landing stations"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why can counting cable routes give a misleading impression of resilience?",
        "options": [
          "Several routes may share the same vulnerable corridor or landing point",
          "Every cable has a different data capacity",
          "Cable routes never connect to terrestrial networks",
          "Landing stations are always located inland"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Submarine cables transmit information as pulses of ________.",
        "answer": "light"
      },
      {
        "type": "completion",
        "q": "The vessel that carries and releases a submarine cable is commonly called a cable ________.",
        "answer": "ship"
      },
      {
        "type": "tfng",
        "q": "The passage argues that handwriting and typing involve identical motor demands.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Handwritten note-taking may encourage learners to summarise rather than transcribe.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage claims that every handwritten note leads to better learning than digital notes.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Practising letter formation may support children's recognition of letter shapes.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Research findings from one alphabet can automatically be applied to every writing system.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The author recognises that excessive emphasis on penmanship may disadvantage some learners.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Digital styluses can combine manual writing with electronic storage.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What is the main question explored in the passage?",
        "options": [
          "How different recording methods may support learning and literacy",
          "Why keyboards should be removed from schools",
          "How handwriting developed in a single historical period",
          "Why all learners should use identical writing tools"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is one possible reason handwritten notes can support conceptual understanding?",
        "options": [
          "The slower process may encourage selection and reorganisation of ideas",
          "Handwriting automatically records every spoken word",
          "Pen movements eliminate the need to understand vocabulary",
          "Handwritten notes cannot be reviewed later"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why should handwriting research account for different scripts?",
        "options": [
          "Writing systems vary in direction, structure and letter formation",
          "All scripts use exactly the same strokes",
          "Only alphabetic scripts involve motor skills",
          "Cultural conventions have no influence on writing"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Which statement best reflects the author's view of digital writing tools?",
        "options": [
          "They can offer useful functions but their value depends on design and use",
          "They make all handwriting instruction unnecessary",
          "They are less accessible in every educational setting",
          "They cannot preserve handwritten marks"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What does the author identify as a practical reason to retain handwriting skills?",
        "options": [
          "People may need to write when devices are unavailable",
          "Handwriting is always faster than typing",
          "Digital documents cannot be edited",
          "Most institutions reject electronic communication"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The sensory information received from the hand and page provides ________ feedback.",
        "answer": "sensory"
      },
      {
        "type": "completion",
        "q": "A device used to write on a digital screen is called a ________.",
        "answer": "stylus"
      },
      {
        "type": "tfng",
        "q": "Mountain snowpack can store precipitation and release it over time.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Rapid snowmelt always produces a larger water supply later in the summer.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "The passage describes a point after which shrinking glaciers may contribute less water annually.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Planting trees necessarily increases the quantity of water reaching downstream communities.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Deep soils can delay the movement of water into streams.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "The passage says all mountain regions are experiencing identical changes in snowfall.",
        "answer": "FALSE"
      },
      {
        "type": "tfng",
        "q": "Reservoir construction can affect ecosystems and communities as well as water storage.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why are mountain regions called natural water towers?",
        "options": [
          "Snow and ice store precipitation and release it gradually",
          "They generate rainfall for all surrounding lowlands",
          "Their rivers are unaffected by seasonal changes",
          "They prevent water from entering groundwater"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What is meant by a glacier's peak-water point?",
        "options": [
          "The stage after which annual meltwater contributions begin to decline",
          "The maximum depth of snow in a single winter",
          "The moment a glacier first begins to move",
          "The highest elevation at which rain can fall"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "How can vegetation influence mountain water availability?",
        "options": [
          "Through interception, infiltration and transpiration",
          "Only by increasing the speed of river flow",
          "By preventing all evaporation",
          "By converting groundwater directly into snow"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why is underground water storage difficult to measure?",
        "options": [
          "Water moves through soils and fractured rocks below the surface",
          "All mountain rocks are impermeable",
          "Groundwater never reaches rivers",
          "Remote sensing cannot observe snow"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "What challenge can earlier snowmelt create for water users?",
        "options": [
          "Peak river flow may occur before periods of greatest demand",
          "Rivers stop flowing during winter",
          "Agricultural demand always falls to zero",
          "Reservoirs become impossible to operate"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Why does the passage recommend basin-wide water management?",
        "options": [
          "Water processes and human decisions connect upstream and downstream areas",
          "Every river remains within one local authority",
          "Mountain ecosystems are independent of downstream communities",
          "Water demand is identical in every valley"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The return of water to the atmosphere from plants is known as ________.",
        "answer": "transpiration"
      }
    ]
  },
  {
    "id": 16,
    "title": "Academic Reading Practice Test 16 • Geothermal Energy, Paper History & Mangrove Carbon",
    "passages": [
      "Geothermal energy is often described as a constant resource because heat is continuously produced within the Earth. Much of this heat is a remnant of the planet's formation, while additional heat is generated by the decay of naturally occurring radioactive elements in rocks. Near the surface, temperatures vary with climate and season, but deeper underground the temperature generally rises with depth. The rate of increase is known as the geothermal gradient. It differs considerably from one geological region to another, which is why the practical value of geothermal energy is highly location-dependent.\n\nThe simplest applications make use of relatively low-temperature resources. In some districts, water circulating through buried pipes absorbs warmth from the ground in winter and transfers excess heat back into the ground during summer. Such ground-source heat pumps do not generate electricity; instead, they move heat from one place to another. Their efficiency depends on building insulation, the design of the heat-exchange system and the temperature difference between the ground and the indoor environment. Although installation can be expensive, the equipment may reduce energy use over many years.\n\nElectricity generation usually requires hotter resources. In conventional geothermal fields, wells bring naturally heated water or steam to the surface. Steam can drive a turbine connected to a generator, while hot water may be passed through a heat exchanger to vaporise a secondary fluid with a lower boiling point. This arrangement, often called a binary cycle, allows electricity production from resources that are not hot enough to produce steam efficiently on their own. After the heat has been extracted, the cooled geothermal fluid is commonly returned underground through an injection well.\n\nReinjection is important for more than maintaining pressure. It can reduce the discharge of mineral-rich water at the surface and help manage the long-term behaviour of a reservoir. Nevertheless, a geothermal field is not automatically inexhaustible. If fluid is removed faster than heat and water can replenish the production zone, output may decline. Careful monitoring of pressure, temperature and fluid chemistry is therefore necessary. Operators may adjust extraction rates or move wells to avoid concentrating the effects of production in one part of a reservoir.\n\nA further approach, known as an enhanced geothermal system, aims to use hot rock where natural permeability or fluid supply is insufficient. Engineers create or improve pathways through which water can circulate between injection and production wells. The technique could broaden the range of suitable locations, but it introduces technical and social challenges. Changes in underground pressure can sometimes trigger small earthquakes, and projects require transparent monitoring and communication with nearby communities. The risk is site-specific rather than identical at every project.\n\nGeothermal facilities generally occupy less land per unit of electricity than many extensive energy installations, and they can provide power regardless of whether the sun is shining or the wind is blowing. However, exploration is costly because drilling must take place before the quality of a deep resource is fully known. A failed exploratory well can represent a substantial financial loss. This uncertainty makes geological surveys, staged investment and public risk-sharing mechanisms important in some regions. Geothermal energy is therefore neither a universal substitute for other sources nor a marginal curiosity: its contribution depends on geology, engineering, regulation and the needs of the local energy system.",
      "Paper is so familiar that its origins are sometimes treated as a single invention, yet the development of paper involved a long sequence of experiments with fibres, water, tools and methods of drying. Before paper became widespread, societies recorded information on materials such as clay tablets, stone, wood, parchment and papyrus. These surfaces served different purposes and had different costs. Some were durable but heavy; others were portable but required specialised preparation or scarce raw materials.\n\nThe material now recognised as paper emerged in China through the refinement of techniques for separating plant fibres and forming them into thin sheets. Early makers used sources that included bark, hemp and worn textile materials. The fibres were softened, beaten and suspended in water. A framed screen was then dipped into the mixture and lifted so that a layer of fibres remained on its surface. As water drained away, the fibres interlocked. The wet sheet could be pressed and dried, producing a light writing surface that was easier to transport than many earlier alternatives.\n\nThe spread of papermaking beyond East Asia was gradual. Knowledge travelled along commercial and cultural routes, and production methods changed as they encountered new materials and working conditions. In regions where suitable plants or discarded textiles were plentiful, makers adapted local fibres. Workshops also refined tools and organised labour differently. Paper was not simply copied unchanged from one place to another; it developed through practical adjustment and exchange.\n\nThe establishment of paper production in parts of the Islamic world helped connect the material with expanding networks of scholarship, administration and trade. Demand came from people who needed to copy texts, keep accounts, issue correspondence and preserve legal or scientific records. Paper's relative affordability encouraged the production of multiple copies, although the price and quality of sheets continued to vary. Workshops might produce different grades for writing, packaging or more specialised uses.\n\nIn Europe, the growth of paper production was associated with urban commerce and the increasing use of written records. Water-powered machinery eventually helped mechanise parts of the process, particularly the preparation of fibres. Yet handmade production remained important for a long period. The later development of printing increased demand, but it did not make paper quality irrelevant. Printers needed sheets with predictable thickness, surface properties and strength. Variations could affect how ink was absorbed and how clearly a page could be reproduced.\n\nIndustrial papermaking transformed both scale and raw materials. Mechanical processes made it possible to produce long, continuous webs of paper, while wood pulp became a major fibre source. This shift supported newspapers, mass education, commercial packaging and many other activities. It also created environmental pressures. Removing trees without adequate management can damage habitats, while pulping and bleaching require water and energy and may generate pollutants. Modern mills have introduced recycling, improved treatment systems and more efficient processes, but performance varies across facilities.\n\nRecycled paper is not an endlessly renewable material in a simple sense. Each cycle can shorten fibres, and contamination may limit the uses of recovered material. Fresh fibres are therefore still needed to maintain strength in many products. The practical aim is to combine responsible forestry, efficient production, collection systems and suitable recycling. The history of paper demonstrates how a seemingly modest material can reshape institutions and communication, while its future depends on decisions about resources and waste as much as on machinery.",
      "Mangrove forests occupy the shifting boundary between land and sea in tropical and subtropical regions. Their trees tolerate conditions that would damage most terrestrial plants, including salty water, waterlogged sediment and periodic tidal flooding. Different species cope with these stresses in different ways. Some exclude much of the salt at their roots, while others take up salt and later remove it through specialised leaves. Many possess unusual root structures that help them exchange gases in oxygen-poor mud or remain anchored in soft sediment.\n\nThese forests create habitat for a wide range of organisms. Their submerged roots provide shelter for juvenile fish and crustaceans, while fallen leaves and other organic matter support food webs within the forest and nearby waters. The roots also slow moving water and trap suspended particles. As sediment accumulates, the shape and elevation of a shoreline may change. This physical influence can reduce wave energy and help protect some coastal communities, although the degree of protection depends on forest width, species composition, water depth and the characteristics of a storm.\n\nMangroves are also important in discussions of climate change because they can store substantial quantities of carbon. Carbon is held in trunks, branches and leaves, but a large share may accumulate in waterlogged soils. Because oxygen is limited in these soils, decomposition can be slow, allowing organic material to remain buried for long periods. This stored carbon is sometimes called blue carbon, a term that also covers carbon held in other coastal ecosystems such as salt marshes and seagrass beds.\n\nThe climate benefit can be weakened when mangroves are cleared or drained. Disturbing the soil may expose buried organic matter to oxygen, increasing decomposition and releasing carbon dioxide. Conversion to aquaculture ponds, agriculture or built development can therefore cause emissions as well as remove future carbon storage. Restoration is not always as straightforward as planting seedlings. If the original tidal flows have been blocked or the ground level has changed, young trees may fail even when the chosen species is suitable.\n\nSuccessful restoration often begins with understanding why a forest disappeared. Practitioners may restore channels, remove barriers or allow natural water movement to return before planting. Where nearby trees remain, natural seed dispersal can sometimes recolonise a site without extensive planting. Monitoring should assess more than the number of seedlings placed in the ground. Survival, growth, species diversity, sediment conditions and the return of associated wildlife provide a fuller picture of ecological recovery.\n\nMangrove management can involve difficult choices. A coastal development may promise employment and infrastructure, while conservation may protect fisheries, reduce erosion and preserve carbon stocks. The benefits and costs are not always distributed among the same groups. Local fishers may depend on access to waterways, and communities may have customary rights that are not fully represented in formal planning. Projects are more likely to endure when residents participate in decisions and receive a fair share of the benefits.\n\nThe value of mangroves should not be reduced to a single carbon figure. Their contribution to biodiversity, food security, coastal stability and cultural life can be significant even where carbon estimates are uncertain. At the same time, carbon accounting can help direct finance towards protection and restoration if measurements are transparent and long-term. A credible programme must establish a baseline, explain how changes are measured and avoid claiming that every planted tree represents permanent carbon storage. Protecting existing forests is often less risky than attempting to recreate complex ecosystems after they have been destroyed."
    ],
    "questions": [
      {
        "type": "mcq",
        "q": "What mainly determines how useful a geothermal resource is in a particular region?",
        "options": [
          "Its geological characteristics",
          "The number of nearby rivers",
          "The local population's age profile",
          "The colour of surface rocks"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The temperature near the Earth's surface remains constant throughout the year.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "The rate at which underground temperature increases with depth is called the geothermal _____.",
        "answer": "gradient"
      },
      {
        "type": "mcq",
        "q": "What is the principal function of a ground-source heat pump?",
        "options": [
          "To transfer heat between the ground and a building",
          "To create electricity from steam",
          "To remove radioactive elements from soil",
          "To increase the geothermal gradient"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Ground-source heat pumps always generate electricity.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "In a binary-cycle plant, geothermal heat is used to vaporise what?",
        "options": [
          "A secondary fluid with a lower boiling point",
          "The surrounding groundwater only",
          "A gas released by trees",
          "The mineral deposits in a well"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Cooled geothermal fluid is commonly returned underground through an _____ well.",
        "answer": "injection"
      },
      {
        "type": "tfng",
        "q": "Reinjection can help maintain pressure in a geothermal reservoir.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What may happen if fluid is extracted faster than a reservoir can recover?",
        "options": [
          "Energy output may decline",
          "The geothermal gradient becomes zero",
          "All underground minerals disappear",
          "The surface temperature must rise"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Operators monitor pressure, temperature and fluid _____.",
        "answer": "chemistry"
      },
      {
        "type": "tfng",
        "q": "Enhanced geothermal systems are designed only for locations with naturally abundant underground water.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Which issue can arise when underground pressure is changed during enhanced geothermal projects?",
        "options": [
          "Small earthquakes may be triggered",
          "The Earth's orbit may change",
          "Solar radiation may be blocked",
          "All nearby wells become unusable"
        ],
        "answer": 0
      },
      {
        "type": "mcq",
        "q": "Which statement best describes the early development of paper?",
        "options": [
          "It involved successive refinements in fibre processing",
          "It was invented in Europe after printing",
          "It replaced every earlier writing surface immediately",
          "It depended entirely on wood pulp"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Before paper, all societies used the same material for recording information.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Early Chinese papermakers used materials including bark, hemp and worn _____.",
        "answer": "textiles"
      },
      {
        "type": "mcq",
        "q": "What happened when a framed screen was lifted from the fibre mixture?",
        "options": [
          "A layer of fibres remained on the screen",
          "The fibres dissolved permanently",
          "The water turned into ink",
          "The frame compressed dry wood"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The interlocking of fibres helped form a sheet as water drained away.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "How did papermaking change as it spread to new regions?",
        "options": [
          "Makers adapted methods to local materials and conditions",
          "Every workshop followed an identical process",
          "Production stopped wherever wood was scarce",
          "Only government officials were allowed to make it"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Paper supported activities such as correspondence, administration and the copying of _____.",
        "answer": "texts"
      },
      {
        "type": "tfng",
        "q": "The price and quality of paper were identical in all workshops.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why did predictable paper properties matter to printers?",
        "options": [
          "They affected ink absorption and reproduction clarity",
          "They determined the language of a book",
          "They prevented all printing errors",
          "They removed the need for movable type"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Water-powered machinery helped mechanise the preparation of _____.",
        "answer": "fibres"
      },
      {
        "type": "tfng",
        "q": "Handmade paper disappeared as soon as printing expanded.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What was one major consequence of using wood pulp on an industrial scale?",
        "options": [
          "Paper production could expand greatly",
          "Paper became impossible to recycle",
          "All forests were automatically protected",
          "The need for water was eliminated"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Recycling paper can shorten fibres over successive cycles.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Modern paper production aims to combine responsible forestry, efficient manufacturing and suitable _____.",
        "answer": "recycling"
      },
      {
        "type": "mcq",
        "q": "Which environmental conditions are mangroves adapted to tolerate?",
        "options": [
          "Salty water, flooded sediment and oxygen-poor mud",
          "Permanent snow and dry mountain air",
          "Freshwater lakes with no tidal movement",
          "Only sandy deserts"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "All mangrove species manage salt in exactly the same way.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Some mangrove roots help exchange gases in oxygen-poor _____.",
        "answer": "mud"
      },
      {
        "type": "mcq",
        "q": "What role do submerged mangrove roots play for young marine animals?",
        "options": [
          "They provide shelter",
          "They prevent all feeding",
          "They increase water salinity",
          "They remove every predator"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Mangrove roots can trap suspended particles by slowing water.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Where can a substantial amount of mangrove carbon be stored?",
        "options": [
          "In waterlogged soils",
          "Only in flowers",
          "Exclusively in nearby coral",
          "Only in the atmosphere"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Carbon stored in coastal ecosystems such as mangroves is often called _____ carbon.",
        "answer": "blue"
      },
      {
        "type": "tfng",
        "q": "Draining mangrove soils can expose organic matter to oxygen.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Why might planting seedlings fail at a degraded site?",
        "options": [
          "Tidal flows or ground levels may no longer be suitable",
          "Mangroves cannot grow near the sea",
          "Seedlings require permanent darkness",
          "All coastal sediment is toxic"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Restoration may begin by restoring channels and removing _____.",
        "answer": "barriers"
      },
      {
        "type": "tfng",
        "q": "The number of seedlings planted is a complete measure of restoration success.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why is community participation important in mangrove management?",
        "options": [
          "It helps address local rights and the distribution of benefits",
          "It guarantees that storms will not occur",
          "It removes the need for ecological monitoring",
          "It makes carbon measurement unnecessary"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Mangrove value includes benefits beyond carbon storage.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "A credible carbon programme should establish a measurement _____.",
        "answer": "baseline"
      }
    ]
  },
  {
    "id": 17,
    "title": "Academic Reading Practice Test 17 • Acoustic Accessibility, Postage Stamps & Irrigation Canals",
    "passages": [
      "For much of the twentieth century, the design of public buildings treated sound as a problem to be contained. Schools, hospitals and transport terminals were commonly assessed through measurements of reverberation and noise transmission, while the experience of people with different hearing abilities received less attention. In recent decades, however, researchers have begun to describe acoustic accessibility as a component of inclusive design. The aim is not to make every room silent. Rather, it is to ensure that speech, warnings and other important signals can be understood without unreasonable effort.\n\nA room's acoustic character depends on its size, shape, surface materials and the activities taking place inside it. Hard parallel walls may cause sound to persist through repeated reflections. This can make a short announcement difficult to understand even when it is loud enough to hear. Soft furnishings and specially designed ceiling panels can reduce reverberation, although excessive absorption may create a space that feels unnaturally dead. Designers therefore need to balance clarity with the purpose of the room. A music rehearsal space, for example, requires a different response from a clinic reception area.\n\nBackground noise is another source of difficulty. In a busy station, ventilation systems, conversations and the movement of vehicles may overlap. People who use hearing aids can experience particular problems when several sound sources compete. One approach is to install induction loop systems, which transmit audio directly to compatible hearing devices. Another is to provide visual information alongside spoken announcements. Neither measure makes the other unnecessary: a screen may be difficult to see from some positions, while an audio message may be missed by a person who cannot hear it clearly.\n\nThe location of information matters as much as its format. A display placed behind a queue or above a bright window may technically exist but remain practically inaccessible. Good design considers sightlines, lighting, contrast and the time available to read a message. In emergency situations, information should be repeated through more than one channel and should use consistent wording. A flashing light without an explanation, for instance, may attract attention but fail to communicate what action is required.\n\nAcoustic mapping offers a way to identify problems before a building opens. Consultants measure how sound behaves in different areas and may invite users to describe situations they find tiring or confusing. Such assessments can reveal that a corridor is manageable when empty but becomes difficult during a change of class. They can also show that a quiet room is not necessarily useful if visitors cannot find it or if staff treat it as unavailable.\n\nThere are limits to technical solutions. A loop system must be maintained and clearly signposted; otherwise, visitors may not know it exists. Digital displays require accessible language and timely updates. Staff training is also important because a carefully designed environment can still fail when employees speak while facing away, cover their mouths or assume that a companion should interpret. Acoustic accessibility is therefore best understood as a continuing service rather than a one-time construction feature.\n\nThe wider benefit may extend beyond people with diagnosed hearing loss. Older visitors, people learning the local language and anyone trying to understand an unfamiliar announcement may find a clearer environment less stressful. This does not mean that every user has identical needs. It means that buildings should offer several reliable ways to receive essential information and should be evaluated by how well people can use them in practice, not simply by whether equipment has been installed.",
      "The history of the postage stamp is often told as a story of administrative reform, but stamps also became miniature records of political identity, technology and popular taste. Before prepaid postage became widespread, the cost of sending a letter could depend on distance and the number of sheets. In some systems, the recipient rather than the sender paid. This arrangement created uncertainty for postal services and made correspondence expensive for people who could not predict whether a letter would be accepted.\n\nPostal reformers proposed a simpler principle: payment should be made in advance and indicated by a small adhesive label. The first widely recognised adhesive postage stamp appeared in Britain in 1840. Its success depended not only on the image printed on it but also on a broader reorganisation of postal charges. A uniform rate based on weight made the cost easier to understand, while prepayment reduced the need to collect money at the point of delivery. The stamp became visible evidence that a service had been paid for.\n\nEarly stamps were produced using printing methods that required careful preparation of plates and paper. Security mattered because an imitation stamp could deprive a postal authority of revenue. Printers experimented with fine lines, distinctive frames and watermarks. These features were intended to make counterfeiting more difficult, although no design could eliminate fraud entirely. Later developments included perforation, which allowed individual stamps to be separated from a sheet without scissors. Perforation was initially a practical convenience, but differences in the spacing and shape of holes later became useful to collectors.\n\nAs postal networks expanded, stamps circulated far beyond the places where they were issued. Their designs carried portraits of rulers, national emblems, landscapes and commemorations of public events. Governments could use a stamp to present a preferred image of the state to citizens and overseas recipients. A newly independent country might issue a series showing local architecture or historical figures, thereby asserting a distinct identity. Yet the same small format also encouraged experimentation by artists and printers.\n\nStamp collecting developed alongside this expansion. Collectors classified examples by country, date, printing process, watermark and perforation. Some specialised in a narrow subject, such as ships or medicinal plants, while others sought examples from every postal territory. The market encouraged the preservation of material that might otherwise have been discarded. At the same time, commercial demand sometimes led to the manufacture of reprints and commemorative issues aimed more at collectors than at everyday postal users.\n\nThe shift towards electronic communication reduced the volume of personal letters in many countries, but it did not make stamps irrelevant. Postal administrations continue to issue them for parcels, official correspondence and commemorative purposes. Digital catalogues have made it easier to compare designs and identify varieties, while online communities allow collectors to exchange information across borders. However, a high-resolution image cannot always reveal paper texture, gum condition or subtle printing differences. Physical inspection remains important for specialist study.\n\nStamps are therefore useful historical objects, but they must be interpreted carefully. An image chosen by a government does not necessarily show what all citizens believed, and a commemorative issue may reveal more about official priorities than everyday experience. Their value lies partly in what they depict and partly in the systems that produced, distributed and used them. Examining a stamp alongside postal regulations, newspapers and private correspondence can provide a fuller account of how communication changed.",
      "In dry regions, the restoration of an abandoned irrigation canal can appear to offer an immediate answer to water scarcity. A channel that once carried seasonal flows may be cleared, repaired and connected to fields again. Yet the return of water does not automatically restore the ecological and social relationships that developed around the original system. Engineers and local communities increasingly recognise that canal restoration requires attention to water allocation, sediment, maintenance and the needs of people and habitats beyond the cultivated land.\n\nTraditional irrigation networks often operated through a combination of physical structures and shared rules. Small gates divided a flow among farms, while local agreements determined who could take water and when. Such arrangements could be adapted to local rainfall and planting cycles. When a canal fell into disuse, the rules sometimes disappeared as well. Reopening the channel without rebuilding a trusted allocation process can create disputes, particularly when upstream users are able to divert water before it reaches downstream fields.\n\nSediment presents a technical challenge. Fine material carried by floods can settle in slow-moving sections and gradually reduce capacity. Removing all sediment may seem desirable, but deposits can also support wetland plants and provide habitat for invertebrates. A restoration plan therefore needs to distinguish between material that blocks essential flow and material that contributes to ecological function. Excavation carried out without surveys can damage buried structures or destabilise banks.\n\nWater quality also changes along a canal. Agricultural runoff may carry nutrients and pesticides, while settlements can introduce household waste. Vegetated margins can slow surface flow and trap some particles, but they cannot treat every pollutant. Monitoring at several points is more informative than taking a single sample near the source. It can reveal whether water quality deteriorates after passing particular fields, roads or communities. Where contamination is serious, the causes must be addressed rather than hidden by cosmetic repairs.\n\nThe ecological effects of restored flow may extend beyond the channel itself. Seasonal water can recharge shallow groundwater, sustain trees and create temporary pools used by amphibians and birds. However, permanent flooding in a landscape adapted to intermittent flows may harm species that depend on dry periods. Restoration should therefore reproduce an appropriate pattern of water movement, not simply maximise the amount delivered. Environmental flow requirements can be negotiated alongside agricultural demand.\n\nClimate variability makes planning more difficult. Historical records may describe a dependable seasonal supply that no longer exists. Higher temperatures can increase evaporation, while intense rainfall may arrive in fewer, more damaging events. Some projects use adjustable gates and local monitoring to respond to changing conditions. Others combine canal repairs with rainwater storage, soil improvements and more efficient irrigation at field level. These measures are not interchangeable; their suitability depends on local geology, crops and governance.\n\nA successful project usually includes a maintenance plan and a way to resolve disagreements. Community water committees can help coordinate schedules, but they need clear authority, transparent records and representation for groups that have historically had little influence. Women who manage household water, tenant farmers and downstream residents may experience the effects of a canal differently from landowners near its head. Consulting them after construction is too late to shape the design.\n\nCanal restoration is consequently not just an engineering exercise. Its performance should be judged through several indicators: reliable access for intended users, acceptable water quality, functioning habitats and the capacity to adapt during dry years. A repaired structure may be easy to photograph, whereas fair allocation and ecological recovery take longer to establish. The most durable projects treat the canal as part of a living watershed and recognise that its benefits depend on cooperation as much as concrete and earthworks."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "The passage argues that acoustic accessibility means eliminating all sound from public buildings.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is the main purpose of acoustic accessibility? ",
        "options": [
          "To make essential sounds and information understandable to different users",
          "To ensure that every room has identical acoustics",
          "To replace spoken announcements with screens",
          "To reduce the cost of all public construction"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The repeated reflection of sound between hard parallel walls can increase ___.",
        "answer": "reverberation"
      },
      {
        "type": "tfng",
        "q": "A music rehearsal room and a clinic reception area necessarily require the same acoustic treatment.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What difficulty can background noise create in a busy station?",
        "options": [
          "Several sound sources may compete and make messages difficult to distinguish",
          "It prevents all visual displays from functioning",
          "It makes induction loops transmit incorrect information",
          "It always causes announcements to become quieter"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "An induction loop sends audio directly to compatible hearing ___.",
        "answer": "devices"
      },
      {
        "type": "tfng",
        "q": "The passage states that visual displays make audio announcements unnecessary.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why should the position of a display be considered?",
        "options": [
          "A display may exist but remain difficult to see or read",
          "Displays work only in rooms with soft furnishings",
          "Bright lighting always improves contrast",
          "Visitors prefer information placed behind queues"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "In emergencies, information should be repeated through more than one ___.",
        "answer": "channel"
      },
      {
        "type": "tfng",
        "q": "Acoustic mapping can identify problems that occur only when a building is busy.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Which statement best describes the role of staff training?",
        "options": [
          "It helps ensure that human behaviour supports the accessible design",
          "It removes the need to maintain technical equipment",
          "It guarantees that all visitors have identical needs",
          "It is useful only during building construction"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage suggests that clearer acoustic environments may benefit people beyond those with diagnosed hearing loss.",
        "answer": "TRUE"
      },
      {
        "type": "tfng",
        "q": "Before prepaid postage, the recipient sometimes had to pay for a letter.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What change helped make postal charges easier to understand?",
        "options": [
          "A uniform rate based on weight",
          "A fee determined by the recipient's income",
          "A separate charge for every page",
          "A system in which payment was made after delivery"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The first widely recognised adhesive postage stamp appeared in Britain in ___.",
        "answer": "1840"
      },
      {
        "type": "tfng",
        "q": "The passage claims that the first stamp succeeded solely because of its printed portrait.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why did printers introduce security features such as watermarks?",
        "options": [
          "To make imitation stamps more difficult",
          "To help stamps dissolve in water",
          "To allow letters to be weighed automatically",
          "To identify the recipient's address"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Perforation made it possible to separate stamps without using ___.",
        "answer": "scissors"
      },
      {
        "type": "tfng",
        "q": "Differences in perforation later became useful to collectors.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What political function could stamp designs serve?",
        "options": [
          "They could present an official image of national identity",
          "They could determine the price of imported goods",
          "They could replace all government documents",
          "They could record every citizen's private opinions"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Collectors may classify stamps by date, watermark and printing ___.",
        "answer": "process"
      },
      {
        "type": "tfng",
        "q": "The passage says that all commemorative stamps were intended mainly for ordinary postal use.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What limitation of digital stamp catalogues is mentioned?",
        "options": [
          "Images may not show paper texture or subtle physical differences",
          "They cannot display stamps from other countries",
          "They prevent collectors from sharing information",
          "They are unable to record issue dates"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The author recommends interpreting stamp imagery alongside other historical evidence.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Which source combination is suggested for fuller historical interpretation?",
        "options": [
          "Stamps, postal regulations, newspapers and private correspondence",
          "Stamps and modern advertising alone",
          "Portraits and auction prices only",
          "Digital images without written records"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "A commemorative issue may reveal official ___.",
        "answer": "priorities"
      },
      {
        "type": "tfng",
        "q": "Reopening an old canal automatically restores the original system of water allocation.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why can reopening a canal lead to disputes?",
        "options": [
          "The former agreements about sharing water may no longer exist",
          "Sediment always prevents upstream users from taking water",
          "All downstream farms receive too much water",
          "Traditional gates cannot be repaired"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Fine material carried by floods may settle as ___.",
        "answer": "sediment"
      },
      {
        "type": "tfng",
        "q": "The passage recommends removing every sediment deposit from a canal.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is the purpose of monitoring water quality at several points?",
        "options": [
          "To identify where conditions may deteriorate along the channel",
          "To prove that water from the source is always clean",
          "To avoid investigating pollution sources",
          "To measure only the depth of the canal"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Vegetated margins can trap some pollutant ___.",
        "answer": "particles"
      },
      {
        "type": "tfng",
        "q": "Permanent flooding may harm species adapted to intermittent water flows.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What should environmental flow planning aim to reproduce?",
        "options": [
          "An appropriate pattern of water movement",
          "The maximum possible volume throughout the year",
          "A constant depth in every section",
          "The historical schedule regardless of current conditions"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Higher temperatures can increase water ___.",
        "answer": "evaporation"
      },
      {
        "type": "tfng",
        "q": "The passage states that adjustable gates are suitable for every canal restoration project.",
        "answer": "NOT GIVEN"
      },
      {
        "type": "mcq",
        "q": "Why should groups such as tenant farmers be consulted?",
        "options": [
          "They may experience the effects of canal decisions differently from landowners",
          "They are always responsible for maintaining the head gates",
          "They have no interest in downstream water quality",
          "They can replace the need for water monitoring"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage suggests that a maintenance plan should include a way to resolve disagreements.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "Which set of indicators is proposed for judging project performance?",
        "options": [
          "Fair access, water quality, functioning habitats and adaptability",
          "Construction cost, canal length and number of gates only",
          "Photographic appearance and visitor numbers",
          "Crop yield without regard to ecological effects"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The canal should be treated as part of a living ___.",
        "answer": "watershed"
      }
    ]
  },
  {
    "id": 18,
    "title": "Academic Reading Practice Test 18 • Lichen Monitoring, Standard Time & Biomimetic Buildings",
    "passages": [
      "Lichens as Living Instruments\n\nA lichen is not a single organism in the conventional sense. It is a stable partnership in which a fungus provides much of the physical structure while a photosynthetic partner, usually an alga or cyanobacterium, supplies carbohydrates. Some lichens also host additional microorganisms, and researchers continue to investigate how these communities contribute to the partnership. Their slow growth and ability to survive on exposed surfaces have made lichens familiar features of rocks, walls and tree bark. Less visibly, their sensitivity to particular environmental conditions has made them useful in ecological monitoring.\n\nMany lichens absorb water and dissolved substances directly across their surfaces rather than relying on roots. This allows them to obtain nutrients from rain, dust and the surrounding air, but it also means that airborne pollutants can accumulate in their tissues. Certain species are particularly sensitive to sulphur dioxide, nitrogen compounds or metal particles. Where pollution levels rise, sensitive species may decline or disappear, while more tolerant species remain. A change in the community can therefore provide evidence of altered environmental conditions.\n\nResearchers use two broad approaches. In active monitoring, a known lichen species is collected from a relatively clean site and placed at selected locations for a defined period. Scientists later analyse the material for accumulated substances. This method offers greater control over the organism being compared, although handling and transport can affect results. In passive monitoring, investigators record the species already growing at a site. The presence, absence and abundance of particular lichens can reveal patterns over longer periods, but interpretation requires knowledge of local climate, tree species and habitat history.\n\nNeither method is a simple substitute for an instrument that measures pollution in the air. A lichen sample may integrate exposure over weeks or months, whereas an electronic monitor can record short-term fluctuations. Moreover, the same pollutant may affect different lichen species in different ways. Temperature, humidity, sunlight and the acidity of bark can also influence which species thrive. A lichen-rich wall is not automatically evidence of clean air: some species tolerate conditions that others cannot.\n\nThe value of lichen monitoring lies partly in its geographical reach. Specialist air-monitoring stations are expensive to install and maintain, so they are often concentrated in cities or near major industrial facilities. Lichens, by contrast, grow in many rural and remote environments. Trained volunteers can map them across large areas, creating a network of observations that would be costly for a small research team to collect. Such projects are most reliable when participants use standard identification guides, photograph uncertain specimens and record the type of surface on which each lichen was found.\n\nNew analytical techniques are extending the field. Portable chemical instruments can identify elements in collected samples, while genetic methods help distinguish species that look almost identical. These advances do not remove the need for careful fieldwork. A chemical result without a record of where and how a sample was collected may be difficult to interpret. Equally, a map of species distributions needs to be considered alongside local weather and land-use information.\n\nLichens are therefore best understood as biological indicators rather than miniature pollution meters. They can show where environmental conditions differ, help identify areas that deserve closer investigation and reveal long-term ecological change. Their evidence becomes particularly powerful when combined with direct measurements, historical records and observations from local communities.",
      "How Standard Time Became Standard\n\nFor much of history, communities set their clocks according to the apparent position of the Sun. Noon was the moment when the Sun reached its highest point in the local sky. This arrangement was practical when most journeys were slow and communication between distant settlements was limited. It also meant that the time in one town could differ by several minutes from the time in another, even when both used clocks that were working accurately.\n\nThe expansion of railways made these local differences increasingly inconvenient. A train travelling east or west passed through many towns, each of which might publish its own timetable. Railway companies initially responded by adopting a common time within their networks. This reduced confusion for staff and passengers, but separate companies could still use different standards. Telegraph lines, which transmitted messages far faster than trains could travel, made it possible to distribute time signals over long distances and strengthened the case for coordination.\n\nThe technical problem was not simply to choose a convenient hour. Timekeepers needed a dependable reference. Astronomical observatories could determine local time by observing the positions of stars and other celestial objects. They then transmitted signals to clocks elsewhere. In some places, a visible signal such as a dropped ball allowed ships and nearby residents to set their watches. Later, electrical signals and radio broadcasts made distribution more precise and less dependent on a person seeing a distant landmark.\n\nDuring the nineteenth century, proposals for international time zones gained support. The basic idea was to divide the world into broad regions, each using a common standard time, while allowing local clocks to differ from neighbouring zones by a manageable amount. An international conference in 1884 recommended a global reference based on the meridian passing through Greenwich in England. The recommendation did not instantly make every country adopt the same system. Governments and railway authorities changed their practices at different rates, and some regions retained unusual offsets for political, commercial or geographical reasons.\n\nTime zones are often described as neat bands on a map, but their boundaries are administrative decisions rather than purely astronomical facts. A country may choose to keep one time across a wide territory to simplify government and business. Another may use several zones because its east-west distance is considerable. Borders can also bend around political boundaries, meaning that two nearby communities may follow different clocks despite sharing similar daylight conditions.\n\nThe reference itself has changed as measurement has improved. The Earth's rotation is not perfectly uniform: tidal friction, movements within the planet and exchanges of angular momentum with the atmosphere can cause small variations. Modern timekeeping therefore relies on atomic clocks, which measure highly regular transitions in atoms. Coordinated Universal Time, commonly abbreviated UTC, is maintained through an international system of atomic timekeeping, with adjustments historically used to keep it close to Earth's rotation.\n\nThis does not mean that the Sun has become irrelevant. Civil time remains a human arrangement designed to coordinate activity, while daylight continues to shape sleep, work and seasonal routines. Debates about changing clocks, including seasonal clock adjustments, demonstrate that a technically consistent standard can still have social consequences. The history of standard time is thus not merely a story of better clocks. It is also an account of how transport, communications, scientific measurement and political decisions reshaped everyday coordination.",
      "Buildings That Borrow from Nature\n\nArchitects and engineers increasingly study natural structures when designing materials and buildings. This approach, often called biomimicry, does not mean copying an animal or plant simply because its appearance is striking. Instead, researchers examine how biological systems solve practical problems, such as controlling heat, moving water, resisting damage or using limited resources. The challenge is to translate a principle that evolved in one environment into a safe and economical design for another.\n\nOne influential example comes from termite mounds. Some species construct large structures containing networks of channels and chambers. Air moves through these passages as temperature and pressure conditions change, helping to moderate the environment inside the mound. The details vary among species and sites, and the structures do not operate like simple mechanical air conditioners. Nevertheless, they have encouraged architects to investigate how building form, ventilation openings and thermal mass can reduce dependence on powered cooling.\n\nAnother source of inspiration is the lotus leaf. Its surface contains microscopic structures that limit the area in which water droplets make contact. Water tends to form beads and roll away, carrying some dirt with it. Materials scientists have used this principle to develop water-repellent coatings for glass, textiles and other surfaces. Such coatings can reduce cleaning requirements in certain applications, although performance depends on abrasion, contamination and the angle of the surface. A coating that works well on a sheltered panel may deteriorate quickly when exposed to heavy use.\n\nNature also offers examples of strength achieved with relatively little material. The internal structure of bones combines dense outer layers with a more open interior. This arrangement distributes forces while avoiding the weight of a completely solid structure. Engineers study similar principles in lightweight components, where internal patterns can be varied according to the stresses expected in different regions. Computer-controlled manufacturing makes some complex geometries easier to produce, but the design still needs testing under realistic loads.\n\nA further area of research concerns colour and temperature. Certain desert organisms have surfaces that reflect a substantial proportion of incoming sunlight, while some insects and birds possess microscopic structures that influence how light is reflected. Researchers investigate whether comparable surface designs could help buildings remain cooler or reduce the need for energy-intensive finishes. However, a material's behaviour in a laboratory does not guarantee the same result on a large building. Dust, weathering, installation quality and local climate can all change performance.\n\nBiomimetic design also raises questions about how success should be measured. A product may imitate a natural surface but require rare ingredients or a complicated manufacturing process. If its production consumes more energy than it saves during use, the environmental advantage may be limited. Life-cycle assessment helps compare the resources used in extraction, manufacture, transport, maintenance and disposal. This broader calculation can prevent a visually impressive innovation from being labelled sustainable without sufficient evidence.\n\nThe field works best when biologists, engineers, architects and manufacturers collaborate from the beginning. Biologists can explain what a natural system actually does; engineers can identify which principles are transferable; and manufacturers can assess whether a proposed solution can be produced consistently. Local knowledge matters too, because a design suitable for a humid coastal climate may perform poorly in a dry inland region.\n\nBiomimicry is not a guarantee that buildings will become cheaper, stronger or more sustainable. It is a research strategy that expands the range of possible solutions. Its most useful lessons often concern relationships—between shape and airflow, surface and water, or structure and force—rather than the reproduction of a natural object."
    ],
    "questions": [
      {
        "type": "tfng",
        "q": "Lichens obtain all their nutrients through underground roots.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What usually provides much of a lichen's physical structure?",
        "options": [
          "A fungus",
          "A tree root",
          "A mineral crust",
          "A bacterial colony"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "The photosynthetic partner supplies ______ to the partnership.",
        "answer": "carbohydrates"
      },
      {
        "type": "tfng",
        "q": "All lichen species respond identically to airborne pollutants.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why can pollutants accumulate in lichen tissues?",
        "options": [
          "They absorb water and dissolved substances across their surfaces",
          "They draw substances through deep roots",
          "They actively manufacture airborne metals",
          "They feed exclusively on polluted bark"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "In active monitoring, a known lichen species is placed at selected ______.",
        "answer": "locations"
      },
      {
        "type": "tfng",
        "q": "Passive monitoring records lichens already growing at a site.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What is one limitation of passive monitoring?",
        "options": [
          "Local habitat and climate can complicate interpretation",
          "It cannot record species abundance",
          "It always requires transporting lichens",
          "It only works inside laboratories"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Electronic monitors can record short-term ______ in pollution.",
        "answer": "fluctuations"
      },
      {
        "type": "tfng",
        "q": "A lichen-rich wall necessarily proves that the air is clean.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "Why are volunteers useful in lichen projects?",
        "options": [
          "They can collect observations across large areas",
          "They can replace every chemical laboratory",
          "They can make all species easy to identify",
          "They can prevent environmental change"
        ],
        "answer": 0
      },
      {
        "type": "completion",
        "q": "Lichen evidence is strongest when combined with direct ______.",
        "answer": "measurements"
      },
      {
        "type": "mcq",
        "q": "What defined local noon in many historical communities?",
        "options": [
          "The Sun's highest apparent position in the sky",
          "The arrival of the first railway",
          "A signal sent by a radio station",
          "The opening of the town market"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Local time differences became more problematic as railway travel expanded.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Railway companies adopted a common time within their ______.",
        "answer": "networks"
      },
      {
        "type": "mcq",
        "q": "What made it possible to transmit time signals over long distances quickly?",
        "options": [
          "Telegraph lines",
          "Printed calendars",
          "Mechanical odometers",
          "Road milestones"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Astronomical observatories helped establish dependable time references.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "A visible time signal in some ports was a dropped ______.",
        "answer": "ball"
      },
      {
        "type": "mcq",
        "q": "Which meridian was recommended as the basis for a global reference in 1884?",
        "options": [
          "Greenwich",
          "Paris",
          "Rome",
          "New York"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Every country immediately adopted the 1884 recommendation.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Time-zone boundaries are partly ______ decisions.",
        "answer": "administrative"
      },
      {
        "type": "mcq",
        "q": "Why might a country use one time across a very wide territory?",
        "options": [
          "To simplify government and business",
          "To make sunrise occur simultaneously everywhere",
          "To eliminate seasonal changes",
          "To keep all clocks linked to local noon"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The Earth's rotation is perfectly uniform.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Modern timekeeping uses highly regular transitions in ______.",
        "answer": "atoms"
      },
      {
        "type": "mcq",
        "q": "What does UTC stand for in common usage?",
        "options": [
          "Coordinated Universal Time",
          "Central Universal Calendar",
          "Common Unified Timing",
          "Continental Universal Time"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The Sun has become irrelevant to people's daily routines because atomic clocks exist.",
        "answer": "FALSE"
      },
      {
        "type": "mcq",
        "q": "What is the central aim of biomimicry in building design?",
        "options": [
          "Transferring useful principles from biological systems",
          "Reproducing animal shapes for decoration",
          "Replacing all manufactured materials with plants",
          "Making every building resemble a natural habitat"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage describes termite mounds as operating exactly like mechanical air conditioners.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Termite mound channels and chambers can help moderate the internal ______.",
        "answer": "environment"
      },
      {
        "type": "mcq",
        "q": "What feature of lotus leaves inspired water-repellent coatings?",
        "options": [
          "Microscopic structures that reduce water contact",
          "Deep channels that absorb rainfall",
          "A thick layer of natural oil",
          "Large pores that store dirt"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A coating that performs well in a sheltered location will always perform equally well under heavy use.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "The internal structure of bones combines dense outer layers with a more ______ interior.",
        "answer": "open"
      },
      {
        "type": "mcq",
        "q": "What makes some complex lightweight geometries easier to manufacture today?",
        "options": [
          "Computer-controlled manufacturing",
          "Hand-carved wooden moulds",
          "Traditional stone cutting",
          "Natural weathering"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Laboratory results alone guarantee a material's performance on a large building.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Dust and weathering can change a material's ______.",
        "answer": "performance"
      },
      {
        "type": "mcq",
        "q": "What does life-cycle assessment compare?",
        "options": [
          "Resources used from extraction through disposal",
          "Only the purchase price of a finished product",
          "The visual similarity between a product and an organism",
          "Only the energy used during installation"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A biomimetic product is automatically sustainable because its design is inspired by nature.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Biologists, engineers, architects and ______ are identified as useful collaborators.",
        "answer": "manufacturers"
      },
      {
        "type": "mcq",
        "q": "According to the passage, the most transferable lessons often concern relationships between:",
        "options": [
          "Shape, surfaces, airflow, water and force",
          "Animal names and building colours",
          "Decorative patterns and historical styles",
          "Plant locations and property prices"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage presents biomimicry as a research strategy rather than a guarantee of success.",
        "answer": "TRUE"
      }
    ]
  },
  {
    "id": 19,
    "title": "Academic Reading Practice Test 19 • Meteorite Collections, Public Bathhouses & Forest Carbon Records",
    "passages": [
      "The Science of Meteorite Collections\n\nMeteorites are fragments of natural objects that have survived passage through a planetary atmosphere and reached the ground. Most are pieces of asteroids, although a smaller number originated on the Moon or Mars. Their scientific value is considerable because they preserve materials formed during the early history of the Solar System. Unlike rocks that have remained on Earth, meteorites may retain chemical and mineral evidence from environments that existed before our planet had fully developed.\n\nFinding a meteorite is not always straightforward. A dark stone on pale ground may attract attention, but many ordinary terrestrial rocks look similar. Some meteorites contain metallic iron and feel unusually heavy for their size; others have a thin, dark fusion crust produced as their outer surface heats during atmospheric entry. Neither feature is conclusive on its own. Weathering can alter the surface, and iron-rich rocks also occur naturally on Earth. Specialists therefore combine visual inspection with measurements of density, magnetism and chemical composition.\n\nAntarctica has become an important collection region. The movement of ice can concentrate meteorites in particular areas. When ice encounters an obstacle beneath or within the landscape, it may be forced upward, carrying embedded stones towards the surface. Wind can remove some of the surrounding snow and ice, exposing the meteorites. Because dark stones are conspicuous against a bright background, search teams can locate specimens that might be difficult to see elsewhere. The process is not uniform, however, and researchers must understand local ice movement before interpreting the distribution of finds.\n\nDeserts provide another productive setting. In dry environments, limited rainfall slows some forms of chemical weathering, allowing meteorites to remain recognisable for long periods. Yet desert collection presents its own difficulties. Terrestrial rocks may have dark surfaces, and wind can move small specimens. Researchers also need to distinguish recently fallen meteorites from older material that has been altered by exposure to the environment. A specimen's location and surrounding conditions are therefore important scientific data, not incidental details.\n\nOnce a candidate is recovered, it receives a provisional description and is examined in a laboratory. A small sample may be cut or polished to reveal its internal structure. Microscopy can identify mineral relationships, while chemical analysis helps establish the specimen's composition. Some meteorites contain rounded inclusions known as chondrules, which formed from molten or partly molten droplets in the early Solar System. Other groups have different textures and histories. Classification is based on several lines of evidence rather than a single visual characteristic.\n\nCurators face a further responsibility: preserving the material for future research. Moisture can cause some iron-bearing meteorites to corrode, so storage conditions must be controlled. Labels and digital records should connect every fragment to its original specimen, collection location and analytical history. If samples are divided among laboratories, a reliable record makes it possible to trace the relationship between each portion and the original find.\n\nMuseum displays can make meteorites accessible to the public, but a specimen's scientific value is not determined by its size or appearance. A tiny fragment may answer a precise question about planetary formation, while a dramatic display piece may have limited information about its original context. Responsible collections balance public education with long-term preservation and access for qualified researchers.",
      "Public Bathhouses and the Making of Cities\n\nCommunal bathing has served purposes extending well beyond personal cleanliness. In many societies, bathhouses have functioned as places for social exchange, relaxation, exercise and sometimes medical treatment. Their design reflects local climates, available technologies and ideas about public life. Although the institutions differ greatly across regions, they reveal how a basic human activity can become part of a city's social and architectural structure.\n\nIn the ancient Roman world, large public bathing complexes were prominent urban institutions. They often included rooms with different temperatures, open courtyards and spaces for exercise. Heating systems circulated hot air beneath floors and through cavities in walls. Such engineering required fuel, labour and maintenance, so the largest complexes depended on substantial public or private resources. Bathing was not necessarily a brief, isolated activity: visitors could spend time talking, exercising or conducting informal business.\n\nBathing traditions in the eastern Mediterranean and parts of the Middle East developed distinctive arrangements. Some bathhouses used a sequence of rooms that gradually moved visitors from cooler areas to warmer ones. The transition helped the body adjust to heat and allowed different activities to take place in separate spaces. In many communities, bathhouses also provided facilities for people whose homes lacked adequate bathing arrangements. Their social role could be especially important in densely populated neighbourhoods.\n\nThe Ottoman hamam became a recognisable architectural form, with a heated central room, domed roofs and carefully managed water and heat. Light often entered through small openings in the domes, creating a subdued interior atmosphere. Attendants supported the bathing process, while the building's layout organised movement between changing, warming and washing areas. The hamam was not simply a replica of Roman practice; it developed within a different cultural, religious and urban context.\n\nIndustrialisation altered the economics of bathing. As piped water and private bathrooms became more common, the practical necessity of public bathing declined in some cities. Public facilities nevertheless remained important where housing was crowded or domestic plumbing was limited. Municipal bathhouses were sometimes established as part of public-health programmes, combining washing facilities with swimming pools and exercise spaces. Their success depended not only on construction but also on affordable access, regular maintenance and public confidence in cleanliness.\n\nToday, historic bathhouses are often treated as heritage buildings, tourist destinations or cultural centres. Restoration can be complicated because the original heating, drainage and ventilation systems may no longer function. Replacing them with modern equipment can improve safety and efficiency, but excessive alteration may remove features that explain how the building operated. Conservation specialists therefore need to distinguish essential structural repairs from changes that affect historical character.\n\nContemporary public bathing facilities also face questions of inclusion. Opening hours, admission prices, accessibility for disabled visitors and rules about clothing can determine who feels welcome. A building may be architecturally impressive yet fail as a public institution if large sections of the community cannot use it. Consultation with local residents can help planners understand practical needs and cultural expectations.\n\nThe history of bathhouses demonstrates that public infrastructure is never only technical. Water supply, heating and drainage are engineering matters, but the way a facility is organised also expresses ideas about health, privacy, sociability and shared space. Understanding these relationships helps explain why some bathhouses became enduring civic landmarks while others disappeared as cities changed.",
      "When Forests Become Carbon Records\n\nTrees take in carbon dioxide during photosynthesis and use carbon to build leaves, roots, wood and other tissues. Some of this carbon remains stored for decades or centuries, making forests important components of the global carbon cycle. Scientists estimate how much carbon forests hold by combining measurements of tree size, species information, soil surveys and satellite observations. No single method captures every part of the system, so estimates often include uncertainty.\n\nA tree's annual growth can be recorded in the width of its rings. In many temperate and boreal species, a new layer of wood forms during each growing season. Wide rings may indicate favourable conditions, such as adequate moisture and a long growing season, while narrow rings can reflect drought, cold or competition. The relationship is not universal: a tree growing in a dense stand may form narrow rings because neighbouring trees compete for light, even when the climate is favourable.\n\nDendrochronology, the science of dating tree rings, uses patterns of wide and narrow rings to establish timelines. Researchers compare overlapping patterns from living trees, dead wood and historic buildings. If a sequence matches a known chronology, the outermost preserved ring can help establish when a tree was cut or when a wooden structure was built. In some regions, these records extend far beyond written documentation.\n\nTree rings can also preserve evidence of disturbance. A fire may leave a scar in a trunk, after which the tree continues growing around the damaged area. By dating scars in multiple trees, researchers can reconstruct the timing and approximate extent of past fires. Insect outbreaks, floods and changes in land use may leave other signals, although interpreting them requires care. A growth reduction is not automatically proof of a single event; several stresses can produce similar patterns.\n\nSatellite instruments provide a different perspective. They can measure reflected light and other signals related to vegetation condition across large areas. Repeated observations help researchers identify changes in forest cover, seasonal growth and disturbance. However, satellite data do not directly reveal the age or exact carbon content of every tree. Ground measurements are needed to calibrate models and test whether remote observations correspond to conditions on the forest floor.\n\nCarbon accounting becomes especially challenging when forests are harvested or disturbed. A harvested area may lose some stored carbon immediately, but wood products can retain carbon for a period, depending on how they are used. Regrowth can absorb carbon again, although recovery may take decades and may not recreate the original ecosystem. Fires can release carbon rapidly, while some carbon remains in dead wood and soil. Estimates must account for these different pathways rather than treating every tree as a permanent storage unit.\n\nForest management decisions also involve trade-offs. Protecting mature trees can preserve existing carbon stocks and habitat, while carefully planned restoration may increase future storage in degraded landscapes. Planting a single fast-growing species may produce rapid wood volume but can reduce habitat diversity and increase vulnerability to pests or drought. Mixed forests may be more resilient in some conditions, though outcomes depend on species, soil and climate.\n\nThe strongest carbon assessments combine field plots, tree-ring evidence, soil sampling and satellite records. Each source has limitations, but together they provide a more complete picture than any one could offer alone. Forests are not static warehouses of carbon: they are changing ecological systems whose ability to store carbon depends on climate, disturbance, management and time."
    ],
    "questions": [
      {
        "type": "mcq",
        "q": "Where do most meteorites originate, according to the passage?",
        "options": [
          "Asteroids",
          "The Earth's mantle",
          "Comets from outside the Solar System",
          "Human-made satellites"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A dark stone found on pale ground is necessarily a meteorite.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Some meteorites contain metallic ______.",
        "answer": "iron"
      },
      {
        "type": "mcq",
        "q": "What can produce a meteorite's dark outer fusion crust?",
        "options": [
          "Heating during atmospheric entry",
          "Long-term growth beneath a tree",
          "Chemical treatment in a museum",
          "Pressure from ocean water"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Magnetism alone is sufficient to identify every meteorite.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Antarctic ice can concentrate meteorites when it encounters an ______ beneath the landscape.",
        "answer": "obstacle"
      },
      {
        "type": "mcq",
        "q": "Why can meteorites be easier to spot in some Antarctic areas?",
        "options": [
          "Dark stones contrast with bright ice",
          "All Antarctic rocks are metallic",
          "The atmosphere prevents weathering",
          "Search teams use underground radar exclusively"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Desert conditions can slow some forms of chemical weathering.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "A meteorite's collection ______ is important scientific data.",
        "answer": "location"
      },
      {
        "type": "mcq",
        "q": "What may microscopy help researchers identify?",
        "options": [
          "Mineral relationships within a specimen",
          "The exact date it entered the atmosphere",
          "The name of its original asteroid",
          "Its future position in space"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Chondrules are described as inclusions formed from molten or partly molten droplets.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Moisture can cause iron-bearing meteorites to ______.",
        "answer": "corrode"
      },
      {
        "type": "mcq",
        "q": "Which activity could take place in addition to bathing at Roman complexes?",
        "options": [
          "Exercise",
          "Commercial deep-sea fishing",
          "Agricultural harvesting",
          "Metal mining"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Large Roman bathing complexes required fuel, labour and maintenance.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Some bathhouses arranged rooms in a sequence from cooler to ______ areas.",
        "answer": "warmer"
      },
      {
        "type": "mcq",
        "q": "What helped define the Ottoman hamam's interior atmosphere?",
        "options": [
          "Small openings in domed roofs",
          "Large glass walls facing the street",
          "Open fireplaces in every room",
          "Underground railway platforms"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The Ottoman hamam was simply an unchanged copy of Roman bathing facilities.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Industrialisation made piped water and private ______ more common.",
        "answer": "bathrooms"
      },
      {
        "type": "mcq",
        "q": "Why did municipal bathhouses remain important in some areas?",
        "options": [
          "Crowded housing and limited domestic plumbing",
          "A complete absence of public transport",
          "A shortage of swimming competitions",
          "The disappearance of all private homes"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Restoring a historic bathhouse can involve decisions about modern equipment and historical character.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Conservation specialists distinguish structural repairs from changes affecting historical ______.",
        "answer": "character"
      },
      {
        "type": "mcq",
        "q": "Which factor can influence whether a contemporary facility is inclusive?",
        "options": [
          "Admission prices",
          "The age of its original roof tiles alone",
          "The number of tourists in the country",
          "The colour of nearby road signs"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "An architecturally impressive building automatically succeeds as a public institution.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Consultation with local ______ can reveal practical needs and cultural expectations.",
        "answer": "residents"
      },
      {
        "type": "mcq",
        "q": "What broader lesson does the history of bathhouses illustrate?",
        "options": [
          "Public infrastructure reflects social ideas as well as technical systems",
          "Water engineering has no effect on urban life",
          "All bathing traditions developed in exactly the same way",
          "Historic buildings should never be adapted"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage presents bathhouses as places that could support social exchange.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "How do trees obtain carbon used to build their tissues?",
        "options": [
          "Through photosynthesis",
          "By absorbing finished wood from soil",
          "By extracting carbon directly from rocks",
          "By converting oxygen into metal"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Tree-ring width always provides an unambiguous measure of annual rainfall.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "The science of dating tree rings is called ______.",
        "answer": "dendrochronology"
      },
      {
        "type": "mcq",
        "q": "How can overlapping ring patterns help establish a chronology?",
        "options": [
          "Researchers compare sequences from living trees, dead wood and buildings",
          "They count only the leaves on a tree",
          "They measure the colour of nearby flowers",
          "They compare the height of forest canopies"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The outermost preserved ring can help establish when a tree was cut.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "A fire may leave a ______ in a tree trunk.",
        "answer": "scar"
      },
      {
        "type": "mcq",
        "q": "What is one limitation of satellite observations?",
        "options": [
          "They do not directly reveal the exact carbon content of every tree",
          "They cannot observe vegetation over large areas",
          "They only operate during winter",
          "They measure soil carbon with perfect accuracy"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Ground measurements are used to help calibrate remote-sensing models.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Some carbon may remain stored in harvested wood ______.",
        "answer": "products"
      },
      {
        "type": "mcq",
        "q": "Why might regrowth after harvesting not recreate the original ecosystem?",
        "options": [
          "Recovery may take decades and conditions may have changed",
          "All new trees immediately become mature",
          "Soil and climate cease to influence growth",
          "Carbon is permanently removed from the atmosphere"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Planting a single fast-growing species always maximises habitat diversity and resilience.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "A forest's carbon storage depends partly on climate, disturbance, management and ______.",
        "answer": "time"
      },
      {
        "type": "mcq",
        "q": "Which combination provides the strongest carbon assessment in the passage?",
        "options": [
          "Field plots, tree rings, soil sampling and satellite records",
          "Satellite images alone",
          "Tree height and visitor numbers",
          "Wood prices and road maps"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage describes forests as static warehouses of carbon.",
        "answer": "FALSE"
      }
    ]
  },
  {
    "id": 20,
    "title": "Academic Reading Practice Test 20 • Seed Dispersal, Public Weather Forecasting & Writing Systems",
    "passages": [
      "The Hidden Work of Seed Dispersal\n\nPlants cannot move from place to place in the way that animals do, yet their offspring often travel considerable distances. Seed dispersal carries seeds away from the parent plant and can reduce competition for light, water and nutrients. It may also allow a species to reach a newly suitable habitat. The mechanisms are diverse: seeds can be transported by wind, water and animals, or moved by the plant's own physical structures.\n\nWind dispersal is especially familiar because many seeds have wings, hairs or other lightweight structures. These features increase the time a seed remains airborne, although the distance travelled depends on more than its shape. Wind speed, turbulence, vegetation height and the timing of release all influence the outcome. A seed released during a strong gust may travel farther than one released in still air, but it may also land in an unsuitable location. Models of wind dispersal therefore combine measurements of seed traits with local weather and landscape information.\n\nWater provides another route. Some plants produce buoyant fruits or seeds that can remain afloat long enough to cross rivers, lakes or coastal waters. Salt tolerance is important for species whose seeds travel through the sea, because prolonged exposure to seawater can damage living tissues. Even a seed that survives the journey must reach a place where it can settle, germinate and obtain the resources needed for growth. Dispersal is only the first stage of successful establishment.\n\nAnimals move seeds in several ways. Fruits may be eaten, with seeds later deposited in droppings at a distance from the parent plant. Other seeds attach to fur or feathers through hooks, sticky coatings or small barbs. These relationships can be highly specific. A fruit's colour, scent and nutritional content may attract certain animals, while the size and hardness of its seeds influence whether they survive digestion. Changes in animal populations can therefore alter the movement of plants across a landscape.\n\nSome plants use mechanical processes to disperse their seeds. As a fruit dries, tension can build within its tissues until the structure splits and ejects seeds. The resulting movement may cover only a short distance, but it can move seeds away from the immediate shade and competition of the parent. Researchers measure these events using high-speed cameras and controlled experiments, because the release can happen too quickly for ordinary observation.\n\nThe effectiveness of any dispersal strategy depends on the landscape. Roads, fences, farms and expanding settlements can interrupt the movement of animals or change wind patterns. Habitat fragmentation may leave a plant population isolated even when its seeds are capable of travelling long distances. Conservation planners sometimes create connected habitat corridors to support the movement of both plants and the animals that carry them. The success of a corridor depends on its width, vegetation, surrounding land use and the behaviour of local species.\n\nSeed dispersal is difficult to measure directly. Researchers may place seed traps at different distances from parent plants, track animals with cameras or GPS devices, and compare genetic patterns among plant populations. Each method reveals a different part of the process. A seed found far from its parent does not necessarily produce a mature plant, so studies must distinguish movement from successful recruitment.\n\nUnderstanding dispersal is important when restoring damaged ecosystems. Introducing seeds without considering how they will spread can produce plantings that remain isolated and vulnerable. Restoration projects increasingly consider the animals, water flows and landscape connections that help vegetation renew itself. The movement of seeds is not a minor detail in plant life; it is a process that shapes the composition and resilience of entire ecosystems.",
      "The Rise of Public Weather Forecasting\n\nFor centuries, people relied on local experience, seasonal patterns and observations of the sky to anticipate changes in the weather. Farmers watched clouds and wind; sailors judged conditions from the appearance of the sea; and communities passed down sayings about particular winds or animal behaviour. Such knowledge could be valuable, but it was difficult to transfer consistently between regions or to use for planning far beyond the immediate future.\n\nThe development of scientific meteorology depended on instruments that could measure atmospheric conditions. Thermometers, barometers and rain gauges turned observations into records that could be compared over time. The invention of the telegraph then transformed the scale of weather reporting. Observations from distant locations could be transmitted quickly, allowing meteorologists to assemble a broader picture of atmospheric conditions. This made it possible to identify developing weather systems rather than relying only on reports from a single town.\n\nEarly forecasting remained uncertain. Instruments were not always standardised, observations arrived at different times, and the physics of atmospheric movement was only partly understood. Nevertheless, organised weather services began to issue warnings and forecasts for shipping, agriculture and public safety. Their usefulness depended on clear communication: a technically accurate prediction was of little value if it reached a harbour or farming district too late to influence decisions.\n\nThe twentieth century brought major advances. Radiosondes carried instruments into the atmosphere, measuring temperature, humidity and pressure at different heights. Aircraft provided additional observations, while weather radar helped locate precipitation and follow the movement of storms. Satellites later supplied wide-area views of cloud systems and other atmospheric features, including over oceans where ground-based observations were sparse. Each new source improved the evidence available to forecasting systems, although no instrument could eliminate uncertainty.\n\nNumerical weather prediction became possible as scientists translated atmospheric physics into mathematical equations that computers could solve. A model divides the atmosphere into a three-dimensional grid and estimates how conditions will change in each section. Initial observations are essential: errors in the starting state can grow as the simulation proceeds. Modern forecasting centres combine measurements from many sources through data-assimilation methods, which seek to produce the most coherent estimate of current atmospheric conditions.\n\nForecast quality is not identical for every place or time horizon. Small-scale thunderstorms can develop rapidly and are difficult to predict precisely several days in advance. Large weather patterns may be more predictable over longer periods, though their local effects can still vary. Forecasters often use ensembles, running a model many times with slightly different starting conditions or assumptions. The spread of results provides information about uncertainty rather than a single guaranteed outcome.\n\nPublic communication is another essential part of forecasting. A warning needs to explain the hazard, the area affected and the action people should consider. Colour-coded maps can be useful, but colours and alert levels must be understood consistently. A probability of rain also requires careful interpretation: it describes the likelihood of measurable rainfall for a defined area and period, not necessarily the percentage of the day that will be wet.\n\nClimate change adds further challenges. Historical observations remain valuable, but changing temperatures and moisture patterns can alter the frequency or intensity of some hazards. Forecasting services must update their tools and communicate what is known without presenting every unusual event as proof of a single cause. The purpose of public forecasting is not to promise certainty. It is to turn the best available evidence into timely information that helps people make safer and better-informed decisions.",
      "Why Some Languages Develop Writing Systems\n\nA spoken language can exist for generations without a widely used writing system. People communicate through speech, gesture and shared memory, passing stories, laws, knowledge and practical instructions from one generation to another. Writing introduces a durable way to record language, but it is not a necessary measure of a language's complexity or cultural value. Communities adopt writing for many reasons, and the process often involves choices about identity, education, administration and technology.\n\nWriting systems represent language in different ways. An alphabet uses symbols that broadly correspond to individual consonant and vowel sounds. An abjad primarily records consonants, while readers supply much of the vowel information from context. A syllabary uses symbols for syllables, and a logographic system uses signs associated with words or meaningful units. Actual writing traditions may combine these principles, and the categories are useful descriptions rather than rigid boundaries.\n\nThe creation of a writing system is rarely a purely technical exercise. A community may adapt an existing script, develop new characters or choose among competing proposals. Decisions about spelling can influence how dialect differences are represented. If a standard form is based heavily on one regional variety, speakers of other varieties may feel that their speech has been treated as less legitimate. For this reason, consultation and broad participation can be important during standardisation.\n\nEducation is often a major reason for developing written materials. Textbooks, dictionaries and teaching resources can support literacy and make it easier to produce materials in subjects such as science, law and public administration. Yet a new script does not automatically create widespread literacy. Teachers need training, schools need appropriate materials and learners need opportunities to use the language in daily life. Digital fonts, keyboards and spell-checking tools can also influence whether a writing system is convenient to use.\n\nPrinting and digital communication have changed the economics of written language. A script that can be represented easily on standard devices may be more visible online, while one that lacks technical support can be difficult to publish or search. Unicode, an international character-encoding standard, has helped computers represent writing systems from many languages. However, encoding characters is only one step. Communities still need suitable fonts, input methods, software support and content that reflects their needs.\n\nWritten records can strengthen the preservation of oral traditions, but they cannot capture every feature of spoken performance. Rhythm, tone of voice, gesture and the relationship between storyteller and audience may be central to a narrative. Audio and video archives can complement written transcription, while community-led projects help ensure that recordings are collected and described in culturally appropriate ways. Access arrangements may also matter when some knowledge is restricted or intended for particular audiences.\n\nA writing system can become a visible symbol of cultural continuity, especially when a language has experienced pressure from a dominant language or educational policy. At the same time, communities may choose different approaches: some promote a new or revived script, while others prioritise teaching the language through an established alphabet. There is no single model that suits every situation. The most durable efforts tend to be those in which speakers have meaningful control over the choices and resources involved.\n\nWriting therefore changes how language can be stored, taught and circulated, but it does not create the language itself. Its success depends on social use, educational support, technical accessibility and community ownership."
    ],
    "questions": [
      {
        "type": "mcq",
        "q": "What is one benefit of seed dispersal for a parent plant's offspring?",
        "options": [
          "It can reduce competition with the parent",
          "It guarantees immediate flowering",
          "It removes the need for water",
          "It prevents all seed predators"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Wind is the only mechanism by which seeds move away from parent plants.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Some wind-dispersed seeds have wings or ______ that help them remain airborne.",
        "answer": "hairs"
      },
      {
        "type": "mcq",
        "q": "Which factor influences the distance a wind-dispersed seed travels?",
        "options": [
          "Turbulence",
          "The colour of nearby rocks",
          "The age of the parent plant alone",
          "The number of leaves on a distant tree"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A seed travelling farther always lands in a suitable place.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Salt tolerance matters for seeds travelling through the ______.",
        "answer": "sea"
      },
      {
        "type": "mcq",
        "q": "How can animals transport seeds after eating fruits?",
        "options": [
          "They deposit seeds in droppings",
          "They convert seeds into pollen",
          "They carry seeds only in their mouths",
          "They bury every seed in water"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The size and hardness of seeds can affect whether they survive digestion.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Some seeds attach to animal fur through hooks or small ______.",
        "answer": "barbs"
      },
      {
        "type": "mcq",
        "q": "What can cause some fruits to eject seeds mechanically?",
        "options": [
          "Tension building as the fruit dries",
          "A sudden change in soil acidity",
          "The arrival of pollinating insects",
          "The expansion of tree roots"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Habitat fragmentation can isolate plant populations.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Researchers may place seed ______ at different distances from parent plants.",
        "answer": "traps"
      },
      {
        "type": "mcq",
        "q": "What did people commonly use before organised scientific forecasting?",
        "options": [
          "Local experience and observations of the sky",
          "Global satellite images",
          "Computer simulations",
          "International radar networks"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Thermometers and barometers helped turn weather observations into comparable records.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "The telegraph allowed observations from distant locations to be transmitted ______.",
        "answer": "quickly"
      },
      {
        "type": "mcq",
        "q": "Why was clear communication important to early weather services?",
        "options": [
          "A late warning might not influence practical decisions",
          "It made atmospheric pressure constant",
          "It removed the need for instruments",
          "It guaranteed accurate forecasts"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Radiosondes measure atmospheric conditions at different heights.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Weather radar helps locate ______ and follow storm movement.",
        "answer": "precipitation"
      },
      {
        "type": "mcq",
        "q": "What does a numerical weather model divide the atmosphere into?",
        "options": [
          "A three-dimensional grid",
          "A set of ocean-only regions",
          "A list of historical calendars",
          "A single surface measurement"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Errors in a model's starting conditions can grow during a simulation.",
        "answer": "TRUE"
      },
      {
        "type": "completion",
        "q": "Data-assimilation methods combine observations to estimate current atmospheric ______.",
        "answer": "conditions"
      },
      {
        "type": "mcq",
        "q": "Why do forecasters run ensemble predictions?",
        "options": [
          "To examine uncertainty across different model runs",
          "To ensure every prediction is identical",
          "To replace all observations with averages",
          "To predict only the next hour"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Small-scale thunderstorms are always easy to predict precisely several days ahead.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "A probability of rain refers to the likelihood of measurable ______.",
        "answer": "rainfall"
      },
      {
        "type": "mcq",
        "q": "What does the passage identify as an added forecasting challenge?",
        "options": [
          "Changing climate conditions",
          "The disappearance of all weather instruments",
          "The end of satellite observations",
          "A permanent reduction in atmospheric variation"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The purpose of public forecasting is to provide useful evidence rather than promise certainty.",
        "answer": "TRUE"
      },
      {
        "type": "mcq",
        "q": "What does the passage say about languages without widely used writing systems?",
        "options": [
          "They can still be complex and culturally valuable",
          "They cannot preserve knowledge",
          "They are necessarily recent inventions",
          "They cannot be taught"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "A writing system is essential for a spoken language to exist.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "An alphabet uses symbols that broadly correspond to individual consonant and vowel ______.",
        "answer": "sounds"
      },
      {
        "type": "mcq",
        "q": "What primarily distinguishes an abjad in the passage?",
        "options": [
          "It mainly records consonants",
          "It uses only pictures of objects",
          "It assigns one symbol to every complete sentence",
          "It records only vowel sounds"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "The passage describes writing-system categories as rigid boundaries with no overlap.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "A standard spelling system may influence how ______ differences are represented.",
        "answer": "dialect"
      },
      {
        "type": "mcq",
        "q": "Why can consultation matter when standardising a writing system?",
        "options": [
          "It can help prevent some speakers' varieties being treated as less legitimate",
          "It guarantees that all dialects become identical",
          "It removes the need for teachers",
          "It prevents scripts from changing"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Developing a new script automatically produces widespread literacy.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Unicode is an international character-______ standard.",
        "answer": "encoding"
      },
      {
        "type": "mcq",
        "q": "What else is needed beyond character encoding for practical digital use?",
        "options": [
          "Fonts, input methods and software support",
          "Only a faster internet connection",
          "A separate language for every keyboard",
          "The removal of spoken communication"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Written transcription can capture every feature of spoken performance.",
        "answer": "FALSE"
      },
      {
        "type": "completion",
        "q": "Audio and video archives can complement written ______.",
        "answer": "transcription"
      },
      {
        "type": "mcq",
        "q": "What is described as important for durable writing-system efforts?",
        "options": [
          "Meaningful community control over choices and resources",
          "A single universal script for all languages",
          "The exclusion of regional speakers",
          "The replacement of all oral traditions"
        ],
        "answer": 0
      },
      {
        "type": "tfng",
        "q": "Writing changes how language is stored and circulated, but does not create the language itself.",
        "answer": "TRUE"
      }
    ]
  }
];
