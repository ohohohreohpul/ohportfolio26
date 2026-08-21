import type { Project } from './types';

const B = import.meta.env.BASE_URL;

/**
 * Pitch Work: one self-initiated spec campaign, then the four JuniorDepot routes
 * pitched to Union Investment on 24 April 2026 and rebuilt from that deck.
 * Web Work follows. Nothing here was commissioned as shown.
 */
export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'colour-doesnt-travel',
    kind: 'pitch',
    index: '01',
    title: "Colour Doesn't Travel",
    tagline:
      "A colour isn't a thing you buy. It's what happens when light meets pigment, in one room, at one hour. So instead of selling colours, publish what yours will actually do — in your light.",
    note: "Self-initiated. Farrow & Ball is not a client and did not commission this.",
    images: [
      { id: 'fb-52', src: `${B}work/fb/52n-overcast.jpg`, alt: 'Hague Blue · 52°N · overcast · 15:00 · #36515b' },
      { id: 'fb-14', src: `${B}work/fb/14n-highsun.jpg`, alt: 'Hague Blue · 14°N · high sun · 15:00 · #3c3d38' },
      { id: 'fb-64', src: `${B}work/fb/64n-lowsun.jpg`, alt: 'Hague Blue · 64°N · December low sun · 15:00 · #2f678f' },
      { id: 'fb-52b', src: `${B}work/fb/52n-alt.jpg`, alt: 'Hague Blue · 52°N · second aspect' },
    ],
    asides: [
      { id: 'fb-a0', at: 0, heading: 'Self-initiated', body: 'Not commissioned. Farrow & Ball had no involvement — this is a spec campaign made to prove that one person with AI production can originate and execute work at global scale.' },
      { id: 'fb-a1', at: 1, heading: 'Insight', body: 'People choosing paint want the certainty of a swatch, but colour refuses to hold still — because a colour is not a property of paint, it is an event between pigment and light. Screens taught us a colour is a hex code. Paint is where that belief breaks.' },
      { id: 'fb-a2', at: 2, heading: 'The same tin, three colours', body: 'Identical wall, identical paint, one sampled patch. At 52°N overcast it reads #36515b. Under high tropical sun the blue is gone entirely — #3c3d38, an olive grey. In December light at 64°N it comes back saturated, #2f678f.' },
      { id: 'fb-a3', at: 3, heading: 'Why it could only be made this way', body: 'The argument depends on it being provably the same room, so nothing was re-generated. One base plate was rendered once, then relit per latitude — the pixels are the same pixels. Six colours across eight light conditions is impossible to photograph and trivial to relight.' },
    ],
  },
  {
    id: 'ready',
    kind: 'pitch',
    index: '02',
    title: "Bist du bereit?",
    tagline:
      "Parents see that face a hundred times a day. Sometimes the adult inside it flashes up, and is gone before you can hold it.",
    note: "JuniorDepot route 01 of six.",
    film: {
      src: `${B}work/r1/film.mp4`,
      poster: `${B}work/r1/film-poster.jpg`,
    },
    images: [
      { id: 'r1-hero', src: `${B}work/r1/hero.jpg`, alt: 'A face, straight on, mid-sentence' },
      { id: 'r1-loop-vertical', src: `${B}work/r1/loop-vertical.jpg`, loop: `${B}work/r1/loop-vertical.mp4`, alt: 'Story cut' },
      { id: 'r1-post', src: `${B}work/r1/post.jpg`, alt: 'This face opens a restaurant one day' },
      { id: 'r1-social', src: `${B}work/r1/social.jpg`, alt: 'Feed placement' },
      { id: 'r1-loop-square', src: `${B}work/r1/loop-square.jpg`, loop: `${B}work/r1/loop-square.mp4`, alt: 'Paid social cut' },
      { id: 'r1-posters', src: `${B}work/r1/posters.jpg`, alt: 'Restaurant, stage, Atlantic — three futures on one street' },
      { id: 'r1-billboard', src: `${B}work/r1/billboard.jpg`, alt: 'Billboard' },
      { id: 'r1-engine', src: `${B}work/r1/engine.jpg`, alt: 'The generation board behind the faces' },
    ],
    asides: [
      { id: 'r1-a1', at: 1, heading: 'Insight', body: 'Parents see their child’s face a hundred times a day. Dishevelled, loud, covered in crumbs. And every so often the adult inside it flashes up for a second, gone before anyone can hold it. That is what carrying responsibility feels like.' },
      { id: 'r1-a2', at: 3, heading: 'The idea', body: 'One universal parent moment, turned into a system: the instant you look at your child and see who they will be. Every motif pairs an unfiltered face with a bold future line and the same question.' },
      { id: 'r1-a3', at: 5, heading: 'Role of the brand', body: 'The brand does not know who this child becomes. Nobody does. It only gives a name to a feeling parents already carry — am I ready? The JuniorDepot is not the answer. It is the first step.' },
      { id: 'r1-a4', at: 7, heading: 'The system', body: 'Extreme close-ups, raw and unstaged, never stock. Rotating face × future × question turns a handful of shoots into dozens of statics, carousels and short cuts.' },
    ],
  },
  {
    id: 'bigger',
    kind: 'pitch',
    index: '03',
    title: "Größer als es aussieht",
    tagline:
      "A child's whole world fits in one room. What looks small to an adult is where everything starts.",
    note: "JuniorDepot route 02 of six.",
    images: [
      { id: 'r2-hero', src: `${B}work/r2/hero.jpg`, alt: 'A bedroom that is also a stage' },
      { id: 'r2-room', src: `${B}work/r2/room.jpg`, alt: 'Today: the room' },
      { id: 'r2-loop-vertical', src: `${B}work/r2/loop-vertical.jpg`, loop: `${B}work/r2/loop-vertical.mp4`, alt: 'Story cut' },
      { id: 'r2-stage', src: `${B}work/r2/stage.jpg`, alt: 'Tomorrow: the Broadway' },
      { id: 'r2-curtain', src: `${B}work/r2/curtain.jpg`, alt: 'Behind the curtain' },
      { id: 'r2-loop-social', src: `${B}work/r2/loop-social.jpg`, loop: `${B}work/r2/loop-social.mp4`, alt: 'Paid social cut' },
      { id: 'r2-posters', src: `${B}work/r2/posters.jpg`, alt: 'On the street' },
      { id: 'r2-billboard', src: `${B}work/r2/billboard.jpg`, alt: 'Billboard' },
      { id: 'r2-engine', src: `${B}work/r2/engine.jpg`, alt: 'Scene regeneration and reframing' },
    ],
    asides: [
      { id: 'r2-a1', at: 1, heading: 'Insight', body: 'A child’s whole world fits in one room. Between soft toys, cardboard castles and bed-caves nobody is "just playing" — they are testing, rehearsing, negotiating. Who am I. What can I do. Where am I going.' },
      { id: 'r2-a2', at: 3, heading: 'The gap', body: 'What looks small to an adult is the beginning of everything to a child. That gap between today and later is where provision gets its emotional force — not because parents know what is coming, but because they know something is.' },
      { id: 'r2-a3', at: 5, heading: 'Role of the brand', body: 'Nothing is promised about who this child becomes. The brand does not judge, does not steer, does not press a future into shape. It makes possibilities. The JuniorDepot is the ramp from now into later.' },
      { id: 'r2-a4', at: 8, heading: 'The system', body: 'Real rooms, real play, observed rather than staged. Today and tomorrow held in one frame by compositing. Statics, carousel, and one wordless thirty-second film with the brand only at the end.' },
    ],
  },
  {
    id: 'last-time',
    kind: 'pitch',
    index: '04',
    title: "Wann das letzte Mal?",
    tagline:
      "A child eating a sandwich. Nothing staged, nothing sold. Momente vergehen. Ersparnisse nicht.",
    note: "JuniorDepot route 03 of six.",
    images: [
      { id: 'r3-hero', src: `${B}work/r3/hero.jpg`, alt: 'An ordinary evening, shot like an editorial' },
      { id: 'r3-kitchen', src: `${B}work/r3/kitchen.jpg`, alt: 'The sandwich, and the empty plate after' },
      { id: 'r3-loop-vertical', src: `${B}work/r3/loop-vertical.jpg`, loop: `${B}work/r3/loop-vertical.mp4`, alt: 'Story cut' },
      { id: 'r3-room', src: `${B}work/r3/room.jpg`, alt: 'A ukulele, nobody watching' },
      { id: 'r3-loop-social', src: `${B}work/r3/loop-social.jpg`, loop: `${B}work/r3/loop-social.mp4`, alt: 'Paid social cut' },
      { id: 'r3-loop-posters', src: `${B}work/r3/loop-posters.jpg`, loop: `${B}work/r3/loop-posters.mp4`, alt: 'Two posters, one passer-by' },
    ],
    asides: [
      { id: 'r3-a1', at: 1, heading: 'Insight', body: 'Parents know time passes — not as an abstract truth but as a physical feeling. The moment a child is simply eating, playing, existing, and you know: this will not stay. Not because something bad is coming. Because everything keeps going. That knowledge is not fear. It is love in its most honest form.' },
      { id: 'r3-a2', at: 3, heading: 'Role of the brand', body: 'Union Investment does not promise to stop time. It offers something more honest: the chance to hold the only thing that can be held — a financial head start for later. The moment passes. The decision to start early stays.' },
      { id: 'r3-a3', at: 5, heading: 'The system', body: 'Nine to twelve-year-olds in real everyday situations, shot like an editorial rather than an ad. Natural light, real rooms, no gloss. No child looks at the camera. The headline is the only text in frame.' },
    ],
  },
  {
    id: 'head-start',
    kind: 'pitch',
    index: '05',
    title: "Schenk ihnen einen Vorsprung",
    tagline:
      "A child on the blocks among Olympians. Same kit, same posture, same serious race — except they wink. Not because they are brave. Because they are not behind. They started earlier.",
    note: "JuniorDepot route 04 of six.",
    film: {
      src: `${B}work/headstart/film.mp4`,
      poster: `${B}work/headstart/poster.jpg`,
    },
    images: [
      { id: 'r4-start', src: `${B}work/r4/start.jpg`, alt: 'Sprint start — the child on the blocks between the adults' },
      { id: 'r4-loop-start', src: `${B}work/r4/loop-start.jpg`, loop: `${B}work/r4/loop-start.mp4`, alt: 'The wink, in motion' },
      { id: 'r4-ad-track', src: `${B}work/r4/ad-track.jpg`, alt: 'Velodrome — the child holding the line between two pros' },
      { id: 'r4-ad-bike', src: `${B}work/r4/ad-bike.jpg`, alt: 'The wink, on the blocks' },
      { id: 'r4-ad-swim', src: `${B}work/r4/ad-swim.jpg`, alt: 'Sprint start — a stride ahead' },
      { id: 'r4-loop-bike', src: `${B}work/r4/loop-bike.jpg`, loop: `${B}work/r4/loop-bike.mp4`, alt: 'Früh starten, früh gewinnen — paid social cut' },
      { id: 'r4-posters', src: `${B}work/r4/posters.jpg`, alt: 'Three sports, one system, on the street' },
      { id: 'r4-billboard', src: `${B}work/r4/billboard.jpg`, alt: 'Velodrome billboard' },
      { id: 'r4-engine', src: `${B}work/r4/engine.jpg`, alt: 'The generation board behind the series' },
    ],
    asides: [
      { id: 'r4-a1', at: 1, heading: 'Insight', body: 'In sport, one thing usually decides it: when you started. The best did not only train harder — they began earlier. That lead compounds into something nobody catches later.' },
      { id: 'r4-a2', at: 3, heading: 'The gap', body: 'Parents already know this. Music lessons, languages, sport. They have simply never carried the thought across to their child’s money.' },
      { id: 'r4-a3', at: 5, heading: 'The system', body: 'One child per motif. Always the only face in frame. Always a stride ahead of the adults. The left third stays empty, and the line lands there.' },
      { id: 'r4-a4', at: 7, heading: 'Role of the brand', body: 'No compound-interest explainer. Starting early is not luck, it is a decision — and the JuniorDepot is that decision.' },
      { id: 'r4-a5', at: 9, heading: 'Production', body: 'No shoot. Every sport, every light, every format generated and art-directed to one system, so twelve executions cost what one would have.' },
    ],
  },
  {
    id: 'ugc',
    kind: 'pitch',
    index: '06',
    title: "my kid accidentally found out",
    tagline:
      "A boy finds out his parents have been paying into something for him since the day he was born. No reveal, no music sting. He just crosses the road like he owns it.",
    note: "JuniorDepot route 06 of six.",
    images: [
      { id: 'r6-hero', src: `${B}work/r6/hero.jpg`, alt: 'Shot on a phone, held at arm’s length' },
      { id: 'r6-ugc-a', src: `${B}work/r6/ugc-a.jpg`, loop: `${B}work/r6/ugc-a.mp4`, alt: 'The crossing' },
      { id: 'r6-portrait', src: `${B}work/r6/portrait.jpg`, alt: 'Sunglasses, paper plane' },
      { id: 'r6-backpack', src: `${B}work/r6/backpack.jpg`, alt: 'First day energy' },
      { id: 'r6-ugc-b', src: `${B}work/r6/ugc-b.jpg`, loop: `${B}work/r6/ugc-b.mp4`, alt: 'Filmed from the car, like a parent would' },
      { id: 'r6-frame-street', src: `${B}work/r6/frame-street.jpg`, alt: 'The walk to school' },
      { id: 'r6-frame-car', src: `${B}work/r6/frame-car.jpg`, alt: 'The caption does the rest' },
    ],
    asides: [
      { id: 'r6-a1', at: 1, heading: 'Insight', body: 'Children do not react to financial products. They react to feelings. And the strongest feeling a JuniorDepot can set off is not security or return — it is knowing that somebody thought about you early, before you could think about it yourself.' },
      { id: 'r6-a2', at: 3, heading: 'Role of the brand', body: 'We do not show up as a bank. The brand is the quiet reason this boy walks through the world a little differently today. He has not known it long. But he knows it.' },
      { id: 'r6-a3', at: 5, heading: 'The system', body: 'Native UGC, 9:16, fifteen to thirty seconds. No voice-over, no explanation — the character carries it and the caption does the rest, posted from the parent’s side. Organic and paid, Meta and TikTok.' },
    ],
  },
  {
    id: 'zenno',
    kind: 'web',
    index: '01',
    title: "Zenno",
    link: 'https://zenno-website.vercel.app/',
    tagline:
      "An AI receptionist that answers every message and books the appointment — on the business's own WhatsApp, Telegram, LINE or website.",
    note: "",
    images: [
      { id: 'zenno-hero', src: `${B}work/web/zenno/hero.jpg`, alt: 'Your chats, answered. Your calendar, filled.' },
      { id: 'zenno-scroll', src: `${B}work/web/zenno/hero.jpg`, loop: `${B}work/web/zenno/scroll.mp4`, alt: 'The full page, top to bottom' },
      { id: 'zenno-mid', src: `${B}work/web/zenno/mid.jpg`, alt: 'How it works' },
      { id: 'zenno-mobile', src: `${B}work/web/zenno/mobile.jpg`, alt: 'On a phone' },
      { id: 'zenno-low', src: `${B}work/web/zenno/low.jpg`, alt: 'Pricing' },
    ],
    asides: [
      { id: 'zenno-a1', at: 1, heading: 'The pitch', body: 'Small businesses lose bookings in the gap between a message arriving and someone free to answer it. Zenno closes that gap on the channels they already use, so nothing changes for the customer.' },
      { id: 'zenno-a2', at: 3, heading: 'The build', body: 'A warm, photographic landing page rather than the usual SaaS gradient — real rooms, real light, live chat threads doing the demonstrating instead of a feature table.' },
    ],
  },
  {
    id: 'lovepetcare',
    kind: 'web',
    index: '02',
    title: "Love Pet Care",
    link: 'https://lpc-2026.vercel.app/',
    tagline:
      "Your pet's second favorite human. Twenty-four years of pet care in LA and New York, rebuilt as a site that sounds like the people who answer the phone.",
    note: "",
    images: [
      { id: 'lpc-hero', src: `${B}work/web/lpc/hero.jpg`, alt: "Your pet's second favorite human" },
      { id: 'lpc-scroll', src: `${B}work/web/lpc/hero.jpg`, loop: `${B}work/web/lpc/scroll.mp4`, alt: 'The full page, top to bottom' },
      { id: 'lpc-mid', src: `${B}work/web/lpc/mid.jpg`, alt: 'The people your pet is genuinely glad to see' },
      { id: 'lpc-mobile', src: `${B}work/web/lpc/mobile.jpg`, alt: 'On a phone' },
      { id: 'lpc-low', src: `${B}work/web/lpc/low.jpg`, alt: 'Services' },
    ],
    asides: [
      { id: 'lpc-a1', at: 1, heading: 'The problem', body: 'Pet care sites all reach for the same stock warmth. This one had twenty-four years of real sitters, real clients and a five-star record to work with, so the site leads with faces and names instead.' },
      { id: 'lpc-a2', at: 3, heading: 'The build', body: 'Two cities on one site without splitting it in half: a warm serif-and-script pairing, sitter cards filterable by city and role, and an inquiry flow that promises three minutes and takes three minutes.' },
    ],
  },
  {
    id: 'profjohns',
    kind: 'web',
    index: '03',
    title: "ProfJohns",
    link: 'https://profjohns.vercel.app/',
    tagline:
      "Research anything — find sources, synthesize, and write. A research workspace, not a chat window.",
    note: "",
    images: [
      { id: 'pj-hero', src: `${B}work/web/profjohns/hero.jpg`, alt: 'Ask a research question, or type a topic' },
      { id: 'pj-scroll', src: `${B}work/web/profjohns/hero.jpg`, loop: `${B}work/web/profjohns/scroll.mp4`, alt: 'Discover, panning down' },
      { id: 'pj-mid', src: `${B}work/web/profjohns/mid.jpg`, alt: 'Recent research, filtered by field' },
      { id: 'pj-low', src: `${B}work/web/profjohns/low.jpg`, alt: 'Sources, saved' },
    ],
    asides: [
      { id: 'pj-a1', at: 1, heading: 'The problem', body: 'A chat box is a bad container for research. Sources scroll away, nothing is saveable, and there is no way back to what you read last week.' },
      { id: 'pj-a2', at: 3, heading: 'The build', body: 'An app shell instead: spaces, a readroom, saved sources and agents down the left, with the question always at the top. Every result keeps its citation and a way back to the paper.' },
    ],
  },
  {
    id: 'designer-outlet-berlin',
    index: '01',
    title: "DESIGNER OUTLET BERLIN",
    tagline: "One engine, cut for every placement.",
    note: "",
    images: [
      { id: 'dob-0', src: `${B}work/dob/full/Artboard 1-01.jpg`, thumb: `${B}work/dob/thumb/Artboard 1-01.jpg`, alt: "Artboard 1 01" },
      { id: 'dob-1', src: `${B}work/dob/full/Artboard 1-08.jpg`, thumb: `${B}work/dob/thumb/Artboard 1-08.jpg`, alt: "Artboard 1 08" },
      { id: 'dob-2', src: `${B}work/dob/full/Artboard 1-09.jpg`, thumb: `${B}work/dob/thumb/Artboard 1-09.jpg`, alt: "Artboard 1 09" },
      { id: 'dob-3', src: `${B}work/dob/full/Artboard 1-18.jpg`, thumb: `${B}work/dob/thumb/Artboard 1-18.jpg`, alt: "Artboard 1 18" },
      { id: 'dob-4', src: `${B}work/dob/full/Artboard 1-19.jpg`, thumb: `${B}work/dob/thumb/Artboard 1-19.jpg`, alt: "Artboard 1 19" },
    ],
  },
];
