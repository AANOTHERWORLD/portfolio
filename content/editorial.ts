// Curated public sequences. Original project records retain the complete asset archive.
export type Field = "Brand" | "Spatial" | "Experiential" | "Hospitality";
export interface Chapter { title: string; paragraphs: string[]; assets: string[] }
export interface Editorial {
  thesis: string;
  opening?: string;
  openingImage?: string;
  fields: Field[];
  hero?: string;
  banner?: boolean;
  index?: string;
  intro: string;
  chapters: Chapter[];
  outcome?: string;
  status?: string;
  related?: { slug: string; text: string };
}
const chapter = (title: string, paragraphs: string[], assets: string[]): Chapter => ({ title, paragraphs, assets });
export const editorial: Record<string, Editorial> = {
  "tell-me-more": {
    thesis: "One guest writes the next guest’s prompt.",
    opening: "“What is your happy place?”",
    fields: ["Experiential", "Spatial"],
    intro: "A visitor left that question for a stranger in a railway vault during Milan Design Week. I designed a simple exchange for Tell Me More. Take a handwritten question from the person before you and leave one for the person who comes next.",
    chapters: [
      chapter("Behind the curtain", [
        "Inside a curtained booth, you could take a moment with someone else’s question. Then it was your turn. What would you ask someone you’d never meet?"
      ], ["tell-me-more-02", "tell-me-more-03"]),
      chapter("Above the lounge", [
        "You carried the question you received into the lounge and clipped it overhead. As more people arrived, the ceiling filled with questions in different languages. From the seats below, two strangers could look up and find a place to start a conversation."
      ], ["tell-me-more-04", "tell-me-more-05"]),
    ],
  },
  "google-marketing-live-2023": {
    thesis: "One circle, three ways to gather.",
    opening: "One circle, three ways to gather.",
    fields: ["Experiential", "Brand", "Spatial"],
    intro: "At Google Bay View, guests moved from product demos to roundtable discussions and an outdoor concert. I led Rapt’s spatial design team as we gave a circle from Google’s event graphics a different job at each stop.",
    chapters: [
      chapter("Across the counter", [
        "At the Demo Hub, a curve brought guests face to face with product experts. Outside, we turned the circle upright, gave it a number and raised it above the lawn so people could spot their roundtable from a distance."
      ], ["google-marketing-live-2023-02", "google-marketing-live-2023-03"]),
      chapter("Above the stage", [
        "By sunset, everyone had come back together. The circle that had marked a place for a handful of people now hung over the performers as a ring of light."
      ], ["google-marketing-live-2023-04", "google-marketing-live-2023-05"]),
    ],
  },
  "google-ai-talent-experience": {
    thesis: "Follow the green dinosaur.",
    opening: "Find your people. Then switch teams.",
    fields: ["Experiential", "Spatial"],
    intro: "Google’s two-day program brought people together in cohorts, split them into hackathon teams and reunited them for a final presentation. At the Schoolhouse, I helped plan how guests would find their way each time the groups changed.",
    chapters: [
      chapter("Follow the green dinosaur", [
        "Each cohort had a color and a character. If you were in Dino, you found a green dinosaur on the entry map, followed it down the hall and saw it again at your door."
      ], ["google-ai-talent-experience-02", "google-ai-talent-experience-03"]),
      chapter("You’re in the right place", [
        "The sign at the door confirmed you’d arrived. Inside, a canopy of fabric and a circle of seats gave each group a place to practice together before everyone split up for the afternoon."
      ], ["google-ai-talent-experience-04", "google-ai-talent-experience-05"]),
      chapter("Back together", [
        "Between breakouts, guests could stop by the Trading Post. On the second day, they came back together for a final round of Asks & Offers, a demo slam and a reception."
      ], ["google-ai-talent-experience-06", "google-ai-talent-experience-07"]),
    ],
  },
  "spruce-goose-leadership-pop-up": {
    thesis: "A backstage lounge built from Google’s prop collection.",
    opening: "What if we took guests backstage?",
    fields: ["Experiential", "Spatial", "Hospitality"],
    intro: "Google needed to host 40 to 60 leaders on short notice. We had an unfinished floor at Spruce Goose and a collection of furniture and props in storage. I proposed letting guests see what usually stays behind the scenes.",
    chapters: [
      chapter("Two sides of the stage", [
        "Blue light washed across the stage, chairs and floor. On the other side, we left the lighting stands, cables and backs of the fixtures in view. Guests could see exactly how we made the scene."
      ], ["spruce-goose-leadership-pop-up-02", "spruce-goose-leadership-pop-up-03"]),
      chapter("From the prop room", [
        "A stack of boxes spelled out a welcome. In the lounge, we filled shelves with mannequin heads in hats, wigs and sunglasses. Guests had something to talk about before they even sat down."
      ], ["spruce-goose-leadership-pop-up-04", "spruce-goose-leadership-pop-up-05"]),
    ],
  },
  "metropolis": {
  "thesis": "A workplace for what comes next",
  "fields": [
    "Spatial",
    "Hospitality"
  ],
  "hero": "metropolis-002",
  "index": "metropolis-002",
  opening: "From a daylit commons to a tucked-away speakeasy.",
    intro: "As Metropolis expanded beyond parking, its Santa Monica workplace had to introduce visitors to a changing company. We paired a bright commons facing the coast with a smaller room for conversations away from the crowd.",
  "chapters": [
    {
      "title": "Make a changing company tangible",
      "paragraphs": [
        "The brief called for a workplace that could express Metropolis’s expansion beyond parking while conveying the confidence of an established organization. Discovery explored how a fixed environment could support a business still evolving, bringing technological ambition together with human comfort."
      ],
      "assets": [
        "metropolis-011",
        "metropolis-030"
      ]
    },
    {
      "title": "Give people a reason to gather",
      "paragraphs": [
        "The design direction developed toward a hospitality-led workplace, with settings that allow people to choose how they work and connect. In the completed shared spaces, lounge seating, communal tables and banquettes create a range of scales for conversation, framed by daylight and views toward the coast."
      ],
      "assets": [
        "metropolis-023",
        "metropolis-019",
        "metropolis-026"
      ]
    },
    {
      "title": "Make room for discovery",
      "paragraphs": [
        "A more intimate speakeasy introduces a distinct social setting within the workplace. Curved seating, warm color and concealed lighting shift the atmosphere from the open, daylit commons. Together, these environments express the project’s ambition through the experience of moving between spaces."
      ],
      "assets": [
        "metropolis-027",
        "metropolis-017"
      ]
    }
  ]
},
  "lsd-running": {
    thesis: "A running brand expressed through identity, a first store and product imagery.",
    fields: ["Brand", "Spatial"], hero: "lsd-photo-bench-wide", index: "lsd-product-run-1",
    opening: "On Wednesdays, the run starts at the shop.",
    intro: "I led a workshop and explored five store concepts with the Rapt team. We chose concealed storage along the walls and movable displays so the Echo Park shop could make room for a group of runners.",
    chapters: [
      chapter("One language, from the mark to the image", ["The identity, store and product imagery developed together. Metal, stone and the precision of technical equipment gave the brand a physical vocabulary that could also frame a shoe or a runner."], ["lsd-video-30s-wordmark", "lsd-product-boulder"]),
      chapter("Put the stock along the walls", ["One study hid the shoe inventory at the perimeter. Another let us move the displays. We combined those ideas with the stone landscape from a third study, leaving space to gather around the curved bench.", "On Wednesday evenings, runners meet at the store, drop their bags and choose a three- or six-mile route through Echo Park."], ["lsd-workshop", "lsd-final-axon", "lsd-photo-bench-arc"]),
      chapter("Let the space direct the imagery", ["Stone supports and metal surfaces became settings for art-directed product and lifestyle photography. The same language carries from a place to sit or test a shoe into images seen beyond the store."], ["lsd-product-run-1", "lsd-product-grid-1", "lsd-video-06s-interior"]),
    ],
  },
  "google-gso-home-of-the-internet": {
    thesis: "A shared platform for the people who power the internet.", fields: ["Brand", "Spatial", "Experiential"], hero: "gso-steam-lab", index: "gso-steam-lab",
    opening: "From meeting a recruiter to leading a session.",
    intro: "I led creative direction for Google Global Server Operations with the Rapt team. We introduced the people behind the internet in recruitment materials, designed a space for operators to learn and gave facilitators cards to start a conversation.",
    chapters: [
      chapter("Meet the people behind the internet", ["Home of the Internet connects global infrastructure with the communities and people behind it. A common graphic language carries employer messaging across campaigns, recruitment materials and digital applications."], ["gso-campaign-home", "gso-campaign-careers", "gso-recruitment-brochure", "gso-recruitment-phone", "gso-website-walkthrough"]),
      chapter("Step inside the learning space", ["The education strategy connects recruitment, onboarding, professional development and advancement. At GSO University, arrival, group learning, workshops and breaks become a spatial sequence, with places to gather between sessions."], ["gso-university-space", "gso-audience-journey", "gso-university-shared-journey", "gso-university-space-documentation"]),
      chapter("Give the host a starting question", ["Prompt cards and shared resources help teams host the experience. Their graphic language belongs to the same system as the communications and environment. Field of Dreams, the proposed STEAM Lab kit and a data center on wheels demonstration vehicle extend the learning work into other settings."], ["gso-university-prompt-cards", "gso-field-of-dreams", "gso-data-center-on-wheels"]),
    ],
    outcome: "The brand platform was delivered, with applications across recruitment collateral, careers content, learning environments and internal playbooks. Further program and environment work continued through 2026. Photographs document the learning space; proposed applications remain labeled as concepts.",
  },
  "tinder-hq": {
    thesis: "A headquarters organized around the ways people connect.", fields: ["Spatial", "Brand"], hero: "tinder-social-film", banner: true,
    opening: "How should a team come together when it works apart?",
    intro: "When Tinder moved toward distributed work, I led a redesign of the headquarters. We tested six types of space and added four places for collaboration. A café, an arcade and a library give teams different ways to spend time together.",
    chapters: [
      chapter("Give connection different settings", ["A cafe supports people watching, an arcade invites play, a gallery makes sharing work visible and a speakeasy offers a more intimate setting. The Library's communal table supports quiet company. Each setting translates the same idea into a different social behavior."], ["tinder-07", "tinder-11", "tinder-20", "tinder-24"]),
      chapter("Adapt the plan as work changes", ["When Tinder moved toward a distributed workforce in 2020, I led a redesign around team working styles. The team tested six new space typologies and added four collaboration spaces. Mobile furniture and a pared-back work-floor framework kept the workplace open to change."], ["tinder-06", "tinder-15"]),
      chapter("Direct how the place is seen", ["I also authored the photography direction: familiar, populated spaces and details that reinforce the project story. People, shared activities and recognizable brand moments make the experience legible beyond the building."], ["tinder-13", "tinder-29", "tinder-26"]),
    ], outcome: "Completed in 2022. The work spans discovery, concept, interiors and environmental graphics, the distributed-work redesign, and photography direction.",
  },
  "google-room-98": {
    thesis: "An executive briefing becomes a working session.", fields: ["Experiential", "Spatial", "Brand"],
    opening: "The screen opens. The audience walks through.", openingImage: "room98-photo-presentation-audience",
    intro: "As Senior Designer at Rapt Studio, I helped name Room 98 and shape its interiors and program. We wanted the moment people left their seats to be the start of the workshop.",
    chapters: [
      chapter("The briefing", ["Guests enter Google’s 4,000-square-foot Los Angeles center through an arch marked with the Room 98 identity. At first, everyone faces the same screen."], ["room98-photo-entry-arch", "room98-photo-logo-wall"]),
      chapter("Through the stage", ["The presentation screen splits open to reveal the space beyond. Guests pass through what had been the stage, shifting from receiving information to working through it together."], ["room98-photo-screen-reveal", "room98-plan-floor"]),
      chapter("At the table", ["Interactive tables support small-group exploration. In the Deliberation Room, projection brings information to the floor while participants remain oriented toward one another. Swiveling seats, adjustable tables and changing light support different working postures."], ["room98-photo-collaboration-table", "room98-photo-table-touch", "room98-photo-deliberation-floor", "room98-photo-deliberation-conversation"]),
    ],
  },
  "intuit-turbotax-retail": {
    thesis: "Make help feel human.", fields: ["Spatial", "Experiential", "Brand"],
    opening: "Where does a conversation about money become private?",
    intro: "I led Rapt’s experience direction, retail design and Store Bible structure. We traced the path from a visible welcome to a private consultation, where a customer and an expert can look at the same screen.",
    chapters: [
      chapter("1. Make care consistent across formats", ["Wave 1 findings identified acoustic crossover, difficult intake, obscured concierge sightlines and insufficient staff support space. Wave 2 responds with a visible welcome, seated intake, protected documents and increasing privacy.", "The smallest format prioritizes service flow over a separate small-business lounge. Discovery becomes a distributed merchandising function. Back-of-house and overflow planning respond to peak occupancy, while shared screens give customer and expert a common focus."], ["intuit-hero-grid", "intuit-retail-plan", "intuit-consultation-room"]),
      chapter("2. Chicago: draw people toward a shared Forum", ["At Tribune Tower, the existing interior, historic facade and plaza framed the visitor journey. Sketches tested scale, planting and shared seating before the Forum and consultation plan developed. Limited daylight and ceiling constraints made overhead treatment central to the room's atmosphere."], ["intuit-chicago-existing", "intuit-chicago-early-sketch", "intuit-chicago-forum", "intuit-chicago-plan"]),
      chapter("3. Santa Monica: extend the life of the Promenade", ["Hospitality, learning and consultation share the flagship environment. Open settings offer ways to engage before a formal appointment, while protected rooms support personal conversations.", "A discovery interaction explores how physical controls, a printed takeaway and phone sharing could connect an encounter in the space with the next step beyond it."], ["intuit-concierge-deck", "intuit-sm-bar", "intuit-discovery-storyboard", "intuit-sm-filing"]),
    ],
  },
  "kilroy-oyster-point": {
    thesis: "A coastal food hall and shared amenities for everyday campus life.", fields: ["Spatial", "Hospitality"], hero: "kilroy-photo-amphitheatre-overhead", index: "kilroy-photo-amphitheatre-overhead",
    opening: "The campus walk continues indoors.",
    intro: "At Kilroy Oyster Point, a walk along the bay leads to the food hall, then up to a quieter mezzanine. I directed Rapt’s interiors and furnishings through development and construction. DGA designed the buildings and Field Operations designed the landscape.",
    chapters: [
      chapter("Connect the campus walk with the interior", ["The bay, marina and shoreline ecology informed a common direction across the interiors and landscape. Tall glazing connects the food hall to the amphitheater and outdoor dining."], ["kilroy-photo-campus-terrace", "kilroy-photo-dining-display", "kilroy-photo-atrium"]),
      chapter("Make room for dining and retreat", ["The cafe, private dining room and mezzanine lounge provide distinct settings across the day. A suspended fireplace and quieter seating give the upper level a different pace from the food hall below."], ["kilroy-photo-cafe", "kilroy-photo-dining-room", "kilroy-photo-mezzanine-lounge"]),
      chapter("Carry the coastal direction into the details", ["Oak and hand-cut tile establish a durable base. Upholstery, art and figured timber bring a more intimate scale to the shared campus spaces."], ["kilroy-photo-atrium-material", "kilroy-photo-art-seating"]),
    ],
  },
  "openai": {
    thesis: "One hospitality approach, interpreted for Bellevue and Tokyo.", fields: ["Spatial", "Hospitality"],
    intro: "Bellevue supports the Applied team in the Pacific Northwest; Tokyo hosts a team with a strong client-facing role. I developed the early concept with August Petersen and David Michon, then guided the Rapt team through client feedback and design development. The wider team and local partners carried the work into later phases.",
    status: "Bellevue: floors 16 and 17 built; floors 15 and 18 in development. Tokyo: completed.",
    chapters: [
      chapter("Bellevue: develop atmosphere alongside the plan", ["Materials, furniture, art and planting entered the design conversation early. Pacific Northwest forests and coastline informed a layered workplace with settings for focused work, gathering and retreat. Developing these elements together gave the team a shared reference as the plan evolved."], ["openai-bellevue-reception", "openai-bellevue-cafe-people", "openai-bellevue-brown-couch", "openai-bellevue-library", "openai-bellevue-teamroom"]),
      chapter("Tokyo: concentrate change where people experience it", ["The interim office retained much of its existing fit-out and systems within an accelerated twelve-month schedule. Furniture, finishes and targeted architectural changes focused the effort on how people arrive, meet and work.", "The anticipation of omotenashi meets Californian ease through a restrained welcome, informal hosting spaces, a library and shared pantry. These settings translate the common hospitality approach into a different local expression."], ["openai-tokyo-1666", "openai-tokyo-1661", "openai-tokyo-1627", "openai-tokyo-1733", "openai-tokyo-1717"]),
    ],
  },
  "watt-plaza": {
    thesis: "Three possible futures for a Century City office address.", fields: ["Spatial"],
    intro: "A plaza upgrade expanded into a question about the property's future. I led concept and design strategy with the New York and Los Angeles teams, developing alternatives for client discussion before committing to a single direction. All views are unbuilt studies.",
    chapters: [
      chapter("What changes at the curb?", ["Departure proposes an outward, civic address with landscape connections and shared public life. Extension concentrates on tenant hospitality and a vertical sequence of amenities. Expansion tests retail and dining at the base with tenant amenities above."], ["watt-extension-aerial", "watt-expansion-aerial", "watt-departure-arrival"]),
      chapter("Keep drawing in the loop", ["Sketches and site information guided the shared Weave workflow. On the Extension study, redlines locate the arrival, accessible ramp, landscape and glass atrium. The markups make design feedback specific; generated views remain concept visualizations rather than construction evidence."], ["watt-early-sketches", "watt-extension-markup", "watt-extension-arrival"]),
      chapter("Test the scope of intervention", ["Reduced-scope studies connect the larger ideas back to access, amenities and daily use. The alternatives make different levels of change available for discussion."], ["watt-earlier-plan", "watt-extension-reduced"]),
    ],
  },
  "google-tokyo-partner-plex": {
    thesis: "A transition from Shibuya's energy to a place for exchange.", fields: ["Experiential", "Spatial", "Hospitality"], hero: "ppx-03", index: "ppx-03",
    opening: "From Shibuya Crossing to a still pool.",
    intro: "Above the crossing, guests pass through timber doors and follow a narrow, curved corridor. The space opens onto a pool in the host lobby. Water shaped the sequence of rooms and the graphics that guide visitors between them.",
    chapters: [
      chapter("Stage the arrival", ["Timber doors and a curved, compressed corridor prepare guests for the host lobby reveal. Suspended forms and a still pool establish a different pace from the crossing below."], ["ppx-01", "ppx-02", "ppx-10", "ppx-04"]),
      chapter("Carry the concept into rooms and wayfinding", ["Clouds, ripples and deltas informed different spatial settings. Room names such as Aurora, Midnight, High Noon and Lakeshore draw on a broader landscape, sky and time vocabulary, carried in relief signage. Immersive light gives another room its own atmosphere."], ["ppx-16", "ppx-23", "ppx-09"]),
    ], outcome: "Completed partner experience center. My contribution covered the experience concept and its expression in interiors and graphics, from early development through delivery with the Rapt team.",
  },
  "lightspark": {
    thesis: "A workplace identity built into spaces for focus and exchange.", fields: ["Spatial", "Brand"],
    opening: "Step away from the shared table into a library alcove.",
    intro: "I led the Rapt team’s work on Lightspark’s interiors and workplace identity. Beneath the same timber trusses, long tables bring a team together and a library alcove gives someone a quieter place to work nearby.",
    chapters: [chapter("Identity in daily use", ["Collected objects, the illuminated company mark and a typographic light fixture bring identity into the settings people use. Dark millwork and the stair organize the larger floor while smaller spaces offer places to pause or meet."], ["lightspark-02", "lightspark-06", "lightspark-03", "lightspark-05", "lightspark-04"])],
    outcome: "Completed workplace interiors and brand expression, 2025.",
  },
  "mama-rouge": {
    thesis: "A restaurant interior unified by red lacquer, pattern and warm light.", fields: ["Spatial", "Hospitality"],
    opening: "Red lacquer sets the tone for dinner.",
    intro: "At Collective Architecture, I contributed to the restaurant design. We carried the red lacquer from the dining spaces toward the bar and paired it with warm timber, patterned upholstery and soft light.",
    chapters: [chapter("Carry the atmosphere beyond the table", ["Patterned banquettes and warm timber balance the red lacquer. A golden fiber chandelier focuses the dining room, while ornamental screens, a mirrored bar and colored corridor lighting extend its character."], ["mama-rouge-02", "mama-rouge-05", "mama-rouge-06", "mama-rouge-10"])],
    outcome: "Completed restaurant interiors, 2016.",
  },
  "april-jean": {
    thesis: "A neighborhood bar identity, from the street sign to the last round.", fields: ["Brand", "Hospitality"], hero: "april-jean-01", index: "april-jean-01",
    intro: "A flowing script, rust red and deep green palette, and cocktail collages connect April Jean's street presence with its menus and digital communication. I led the Rapt team's design across the identity and its applications.",
    chapters: [chapter("From the projecting sign to the menu", ["The wordmark and illustration establish the identity. Projecting signage introduces it at the street; printed menus carry it to the table. Social applications extend the same language beyond the bar."], ["april-jean-02", "april-jean-05", "april-jean-09", "april-jean-03", "april-jean-07"])],
    outcome: "Completed brand identity, signage, menus and digital applications, 2024.",
  },
  "the-mark": {
    thesis: "A continuous light installation connects the lobby's arrival spaces.", fields: ["Spatial"],
    opening: "One line of light leads from the entrance to reception.",
    intro: "I developed concepts and design strategy with the Rapt team from early development through delivery. A continuous light installation threads across black stone, vertical timber and pale terrazzo.",
    chapters: [chapter("Follow the light to the seating area", ["The reception desk and seating sit within the larger light composition. The terrace shifts to pale paving, planting and small tables. An installation photograph records how the continuous line meets the wall surface."], ["the-mark-02", "the-mark-03", "the-mark-01"])],
    outcome: "Completed lobby and terrace, 2021.",
  },
  "club-gemini": {
    thesis: "An evening lounge within the Napa Leadership Retreat.", fields: ["Experiential", "Hospitality"], hero: "club-gemini-02", index: "club-gemini-02",
    opening: "A lounge for conversations in twos and threes.",
    intro: "I led the design of Club Gemini, the evening lounge at the 2024 Napa Leadership Retreat. We used violet light, velvet curtains and clusters of low seats to give people a place to keep talking into the evening.",
    chapters: [chapter("Bring the room's atmosphere to the table", ["Dark florals, candlelight and printed menus brought the colors of the room down to the tables between the sofas."], ["club-gemini-03", "club-gemini-01"])],
    outcome: "Completed evening lounge for the Napa Leadership Retreat, 2024.",
    related: {slug: "napa-retreat", text: "Explore the wider Napa Leadership Retreat"},
  },
  "napa-retreat": {
    thesis: "A Napa retreat expressed through textiles, print and the shared table.", fields: ["Experiential", "Hospitality"], hero: "napa-retreat-04", index: "napa-retreat-04",
    opening: "From a shared table to an evening lounge.",
    intro: "As Senior Designer on the Napa Leadership Retreat, I worked with the Rapt team on the settings and printed materials for a multi-day gathering. I led the design of Club Gemini, where the larger group could break into smaller conversations.",
    chapters: [chapter("Connect room and table", ["Draped fabric and planted plinths frame the rooms. Menus and printed materials extend the direction into the program, while botanical centerpieces give the shared table a distinct character."], ["napa-retreat-05", "napa-retreat-02", "napa-retreat-01"])],
    outcome: "Retreat environments, experience design and printed materials delivered in Napa Valley, 2024. My role was Senior Designer with the Rapt team.",
    related: {slug: "club-gemini", text: "See Club Gemini, the retreat's evening lounge"},
  },
  "place-at-table": {
    thesis: "A dinner shaped by what guests bring, share and do together.", fields: ["Experiential", "Hospitality"], hero: "place-at-table-07", index: "place-at-table-08",
    opening: "Dinner starts with a chair.",
    intro: "I led the dinner concept and experience design with Rapt Studio. Guests carried their chairs to a long table, passed dishes down the line and gathered around a cake. By the end, everyone had helped set the scene.",
    chapters: [chapter("What the guests left behind", ["Patterned plates, green glassware, candles and small flowers give the table a consistent character. The sequence follows the guests, from taking a place to sharing the meal and the traces left afterward."], ["place-at-table-08", "place-at-table-06", "place-at-table-03", "place-at-table-01", "place-at-table-09"])],
    outcome: "Dinner experience delivered in 2024.",
  },
  "google-wsp": {
    thesis: "A former mall reimagined as 40-person team neighborhoods.", fields: ["Spatial"], status: "Unbuilt concept · concluded 2021",
    intro: "The proposed reuse of Westside Pavilion asked how a 540,000-square-foot workplace could feel personal. Team neighborhoods offered recognizable home bases within the large floor plate. The project concluded in 2021 after Google changed direction during the pandemic.",
    chapters: [
      chapter("Give the large floor plate a human scale", ["The existing mall and Nordstrom buildings framed the planning problem. Forty-person neighborhoods provide a repeatable structure, with components intended to adapt as team needs change."], ["wsp-building", "wsp-planning"]),
      chapter("Connect focus with shared activity", ["Distinct public and secure zones support different levels of access. A central activity floor and indoor-outdoor amenities connect individual neighborhoods with the wider campus, while concentrating noisier shared uses away from focused work."], ["wsp-anchor-cafe", "wsp-rideshare"]),
    ],
  },
};
