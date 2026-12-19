import { editorial } from "../editorial";
import { build, type Spec } from "./more-work";

// The four events use the site's light case-study template. Keep them off the
// animated landing field. The Work collections each have their own cover order.
type EventSpec = Pick<Spec, "id" | "title" | "typeLabel" | "sequence" | "lenses" | "role" |
  "involvement" | "outcome" | "scope" | "years" | "location" | "collaborators" |
  "relatedProject" | "images">;

function event(spec: EventSpec) {
  const edit = editorial[spec.id];
  return build({
    ...spec, kind: "Design the experience", disciplines: edit.fields.join(", "),
    landingTile: false, tileSize: 2, heroIndex: 1, indexIndex: 1,
    thesis: edit.thesis, summary: [edit.intro], storyTitle: edit.chapters[0].title,
    story: edit.chapters.flatMap((c) => c.paragraphs),
  });
}

const leila = "Photography: Leila Seppa";
const eric = "Photography: Eric Laignel";

export const events = [
  event({
    id: "tell-me-more",
    title: "Tell Me More",
    typeLabel: "Installation · Milan Design Week",
    sequence: 19,
    lenses: ["interiors-behavior", "culture-strategy", "architecture-place"],
    role: "Senior Designer, Rapt Studio",
    involvement: "I designed the interaction between guests. Asking each person to leave a note meant that visitors wrote the prompts for one another. That handoff became a central feature of the installation.",
    outcome: ["Rapt Studio reported more than 20,000 visitors to the 2,400-square-foot installation during Milan Design Week."],
    scope: "Interaction design for Rapt Studio’s installation at Ventura Centrale.",
    years: "2019",
    location: "Ventura Centrale, Milan, Italy",
    relatedProject: "google-room-98",
    images: [
      { file: "reading.jpg", type: "photo", caption: "Reading a stranger’s question.", alt: "A visitor looks through handwritten cards suspended from brass clips.", lens: "interiors-behavior", credit: leila },
      { file: "booths.jpg", type: "photo", caption: "A private booth for each exchange.", alt: "Visitors step between circular curtains beneath a vaulted ceiling.", lens: "architecture-place", credit: leila },
      { file: "happy-place.jpg", type: "photo", caption: "One visitor’s question.", alt: "A clipped card reads “What is your happy place?” in a visitor’s handwriting.", lens: "culture-strategy", credit: leila },
      { file: "exchange.jpg", type: "photo", caption: "Hanging questions in the lounge.", alt: "Two guests reach up to add cards to the cluster of notes above them.", lens: "interiors-behavior", credit: leila },
      { file: "lounge.jpg", type: "photo", caption: "The lounge beneath the canopy.", alt: "Globes and notes hang above red and cream chairs on a circular platform inside the railway vault.", lens: "architecture-place", credit: eric },
    ],
  }),
  event({
    id: "google-marketing-live-2023",
    title: "Google Marketing Live 2023",
    typeLabel: "Brand event",
    sequence: 20,
    lenses: ["brand-detail", "architecture-place", "interiors-behavior"],
    role: "Spatial Design Lead, Rapt Studio",
    involvement: "My team and I worked out the scale of each circle around what people needed to do. At a counter, two people had to be close enough to talk. On the lawn, a table number had to be legible from across the field.",
    outcome: ["The Demo Hub, outdoor roundtables and Sunset Stage opened at Google Bay View in May 2023."],
    scope: "Spatial design for product demonstrations, roundtables and the Sunset Stage.",
    years: "May 2023",
    location: "Google Bay View, Mountain View, California",
    collaborators: ["Google (client and event graphics)", "Salt (operations, logistics and fabrication)", "Freeman (content)"],
    relatedProject: "google-ai-talent-experience",
    images: [
      { file: "demo-hub.jpg", type: "photo", caption: "A two-sided counter in the Demo Hub.", alt: "A curved timber counter and yellow stools beneath a suspended sign inside a geodesic dome.", lens: "interiors-behavior" },
      { file: "counter-plan.jpg", type: "plan", caption: "Demo Hub layout and counter studies.", alt: "Plan shows curved counters arranged around the hub, with two views from inside.", lens: "architecture-place" },
      { file: "roundtables.jpg", type: "plan", caption: "Numbered markers across the lawn.", alt: "Site plan and views of guests among colored circular markers on tall poles.", lens: "brand-detail" },
      { file: "arrival.jpg", type: "photo", caption: "Arrival at Google Bay View.", alt: "Multicolored Google bikes flank the Marketing Live sign outside the venue.", lens: "brand-detail" },
      { file: "sunset-stage.jpg", type: "photo", caption: "The Sunset Stage before the performance.", alt: "Sunlight streams through a circular array of hanging lights above the outdoor stage.", lens: "architecture-place" },
    ],
  }),
  event({
    id: "google-ai-talent-experience",
    title: "Google AI Talent Experience",
    typeLabel: "Two-day capstone",
    sequence: 21,
    lenses: ["interiors-behavior", "brand-detail", "architecture-place"],
    role: "Experience Design and Production, Rapt Studio",
    involvement: "I worked with the Rapt team on the guest journey and floor plan, coordinated production and joined the on-site team from setup through the live program and strike.",
    outcome: ["Guests used the signs to find their cohort rooms. In the event recap, they also singled out the Asks & Offers takeaway as something they valued."],
    scope: "Guest journey, layout, wayfinding and on-site production.",
    years: "September 2026",
    location: "The Schoolhouse",
    collaborators: ["Google (client and program)", "Blueprint Studios (fabrication, furniture and installation)", "Eye Kick Visual (environmental fabrication)"],
    relatedProject: "google-marketing-live-2023",
    images: [
      { file: "cohort.jpg", type: "photo", caption: "A cohort working together at the Schoolhouse.", alt: "Guests sit in a circle beneath white fabric in a sunlit room.", lens: "interiors-behavior" },
      { file: "map.png", type: "diagram", caption: "The map at entry.", alt: "The entry map pairs five animal icons with rooms. A green dinosaur marks the Dino room.", lens: "brand-detail" },
      { file: "directional-signs.png", type: "diagram", caption: "Directional signs for each group.", alt: "Color-coded strips repeat the cohort characters alongside arrows, including a green dinosaur.", lens: "brand-detail" },
      { file: "dino-room.jpg", type: "photo", caption: "Arrival at the Dino room.", alt: "A green dinosaur and the words “You’re in the right place!” mark a doorway.", lens: "brand-detail" },
      { file: "practice.jpg", type: "photo", caption: "Small-group practice.", alt: "An instructor stands by a whiteboard facing guests on lounge chairs and a sofa under draped fabric.", lens: "interiors-behavior" },
      { file: "trading-post.jpg", type: "photo", caption: "A stop at the Trading Post.", alt: "A guest stands at a counter beside a large Trading Post sign and a wall of merchandise.", lens: "interiors-behavior" },
      { file: "presentation.jpg", type: "photo", caption: "Setup for the group presentation.", alt: "A Google display and lectern face rows of seats at the Schoolhouse.", lens: "architecture-place" },
    ],
  }),
  event({
    id: "spruce-goose-leadership-pop-up",
    title: "Spruce Goose Leadership Pop-Up",
    typeLabel: "Temporary leadership event",
    sequence: 22,
    lenses: ["architecture-place", "interiors-behavior", "brand-detail"],
    role: "Senior Designer, Rapt Studio",
    involvement: "I proposed backstage as the visual reference for the event. It shaped how we lit the presentation area, what equipment we left visible and how we arranged the props in the lounge.",
    outcome: ["Using Google’s existing inventory let the team furnish the floor on a short timeline. The design called for just one custom piece."],
    scope: "Backstage concept and design language for the presentation area and lounge.",
    years: "2019",
    location: "Google Spruce Goose, Level 3, Los Angeles, California",
    collaborators: ["Google (client)", "Tinkering Monkey (production design and procurement)"],
    relatedProject: "google-room-98",
    images: [
      { file: "backstage-lounge.jpg", type: "photo", caption: "The backstage lounge at Spruce Goose.", alt: "Leather seating, plants and shelves of props beside a blue-lit presentation area on an unfinished floor.", lens: "interiors-behavior", credit: "Photography: Jasper Sanidad" },
      { file: "onstage.jpg", type: "photo", caption: "Onstage, a wash of blue.", alt: "Blue light covers lounge chairs, a column and the floor in front of a presentation screen.", lens: "architecture-place" },
      { file: "lighting.jpg", type: "photo", caption: "The view from behind the lights.", alt: "Exposed stands, lights, cables and diffusers at the back of the presentation area.", lens: "architecture-place" },
      { file: "welcome.jpg", type: "photo", caption: "A welcome in three boxes.", alt: "Cardboard boxes stacked beside a hand truck spell out a welcome in large black letters.", lens: "brand-detail" },
      { file: "props.jpg", type: "photo", caption: "Google’s props, brought out of storage.", alt: "Shelves of mannequin heads in wigs, sunglasses and hats behind low lounge seating.", lens: "interiors-behavior" },
    ],
  }),
];
