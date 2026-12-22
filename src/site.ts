// All the words and numbers of the site. The business, its prices and its address are made up.

export const PLACE = {
  name: "Drishti",
  tagline: "Eye tests, frames and lenses in Vadodara",
  phone: "9852104967",
  address: "21 Sample Road, Alkapuri, Vadodara, Gujarat 390007",
  hours: "Monday to Saturday, 10 am to 8 pm",
};

export const DEVELOPER = { name: "Aman Raj", phone: "9852104967" };

/* ---------- Frames ---------- */

export type FaceId = "round" | "square" | "oval" | "heart";
export type ShapeId = "round" | "square" | "aviator" | "cat" | "rect" | "rimless";
export type ColorId = "black" | "tortoise" | "crystal" | "navy" | "gold" | "silver";
export type SizeId = "s" | "m" | "l";
export type Kind = "frame" | "shop";

export type Shape = { id: ShapeId; name: string; made: string; blurb: string; price: number; suits: FaceId[] };

export const SHAPES: Shape[] = [
  { id: "round", name: "Round", made: "Thin metal", blurb: "A thin metal circle. Light on the nose, easy to forget you are wearing.", price: 2200, suits: ["square", "heart"] },
  { id: "square", name: "Square", made: "Acetate", blurb: "A bold acetate frame with a straight brow. The one people ask about.", price: 2600, suits: ["round", "oval"] },
  { id: "aviator", name: "Aviator", made: "Metal, double bridge", blurb: "Wide at the top, narrow at the cheek, with a double bridge.", price: 3200, suits: ["square", "heart", "oval"] },
  { id: "cat", name: "Cat-eye", made: "Acetate", blurb: "The outer corners sweep up. It lifts a soft face and brightens a tired one.", price: 2800, suits: ["round", "oval", "square"] },
  { id: "rect", name: "Slim rectangle", made: "Slim acetate", blurb: "A shallow, wide frame. Quiet at work and sharp in a meeting.", price: 2000, suits: ["round", "oval"] },
  { id: "rimless", name: "Rimless", made: "Lenses and hardware only", blurb: "No rim at all, so it weighs next to nothing. Needs a careful fit.", price: 3600, suits: ["square", "heart", "oval"] },
];

export type Color = { id: ColorId; name: string; extra: number; hex: string };

export const COLORS: Color[] = [
  { id: "black", name: "Gloss black", extra: 0, hex: "#14171c" },
  { id: "tortoise", name: "Tortoiseshell", extra: 300, hex: "#8a4a1c" },
  { id: "crystal", name: "Crystal", extra: 200, hex: "#cfe4ea" },
  { id: "navy", name: "Navy", extra: 0, hex: "#1d2f60" },
  { id: "gold", name: "Soft gold", extra: 600, hex: "#c9a24b" },
  { id: "silver", name: "Silver", extra: 300, hex: "#c9d1d8" },
];

export const SIZES: { id: SizeId; name: string; note: string }[] = [
  { id: "s", name: "Small", note: "Narrow faces and most children over 10" },
  { id: "m", name: "Medium", note: "The usual fit" },
  { id: "l", name: "Large", note: "Wide faces and a broad nose bridge" },
];

export const FACES: { id: FaceId; name: string; note: string }[] = [
  { id: "round", name: "Round", note: "Soft jaw, cheeks as wide as the face is long. Straight lines add shape." },
  { id: "square", name: "Square", note: "A strong jaw and a broad forehead. Curves soften it." },
  { id: "oval", name: "Oval", note: "Balanced. Almost anything works, so pick what you like." },
  { id: "heart", name: "Heart", note: "A wide forehead and a narrow chin. Frames that are light at the bottom suit it." },
];

/* ---------- Lenses ---------- */

export type TypeId = "single" | "progressive" | "screen" | "sun";
export type IndexId = "150" | "156" | "160" | "167" | "174";
export type CoatId = "glare" | "blue" | "photo";
export type SunTint = "grey" | "brown" | "green";

export const TYPES: { id: TypeId; name: string; note: string; price: number; power: boolean; days: number }[] = [
  { id: "single", name: "Single vision", note: "One power, for distance or for reading", price: 0, power: true, days: 3 },
  { id: "progressive", name: "Progressive", note: "Far, middle and near in one pair, with no line", price: 3800, power: true, days: 6 },
  { id: "screen", name: "No power", note: "Clear lenses for screens, or just for looks", price: 0, power: false, days: 2 },
  { id: "sun", name: "Sunglasses", note: "Dark lenses, with or without your power", price: 700, power: true, days: 4 },
];

export const INDEXES: { id: IndexId; value: string; name: string; note: string; price: number }[] = [
  { id: "150", value: "1.50", name: "Standard", note: "Up to about ±2", price: 0 },
  { id: "156", value: "1.56", name: "Slim", note: "About ±2 to ±4", price: 600 },
  { id: "160", value: "1.60", name: "Thin", note: "About ±4 to ±6", price: 1400 },
  { id: "167", value: "1.67", name: "Extra thin", note: "About ±6 to ±8", price: 2600 },
  { id: "174", value: "1.74", name: "Thinnest", note: "Beyond ±8", price: 4200 },
];

export const COATS: { id: CoatId; name: string; note: string; price: number }[] = [
  { id: "glare", name: "Anti-glare", note: "Fewer reflections at night and on camera", price: 500 },
  { id: "blue", name: "Blue-light filter", note: "Softens screen glare. A faint blue sheen shows in the lens", price: 800 },
  { id: "photo", name: "Turns dark in the sun", note: "Clear indoors, a sunglass outdoors", price: 2000 },
];

export const SUN_TINTS: { id: SunTint; name: string }[] = [
  { id: "grey", name: "Grey" },
  { id: "brown", name: "Brown" },
  { id: "green", name: "Green" },
];

/** The fee for an eye test when no pair is bought. */
export const TEST_FEE = 300;

/* ---------- Eye test ---------- */

export const VISITS = [
  { id: "test", name: "Eye test", minutes: 30, note: "₹300, free if you buy a pair" },
  { id: "kids", name: "Children's eye test", minutes: 30, note: "From age 3. Bring a toy" },
  { id: "contact", name: "Contact lens trial", minutes: 30, note: "Fitting and a practice session" },
  { id: "fit", name: "Fitting or repair", minutes: 15, note: "Free for pairs bought here" },
];

export const SIGNS = [
  "Headaches or tired eyes after a day on screens",
  "Squinting at road signs or the board",
  "Holding the phone or a menu further away to read it",
  "Rubbing your eyes a lot, or they water",
  "Headlights glare badly at night",
  "It has been more than two years since your last test",
];

export const TEST_STEPS = [
  { title: "A chat", text: "We ask about your day, your screens, your work and any headaches." },
  { title: "Your old pair", text: "We read the power of the glasses you wear now." },
  { title: "Which is clearer", text: "The familiar “one or two”, to find your power." },
  { title: "A look at the eye", text: "A light and a lens check how the front of the eye looks." },
  { title: "Your prescription", text: "You get it on paper and on WhatsApp, and you may take it anywhere." },
];

/* ---------- The shop ---------- */

export const STEPS = [
  { title: "Test your eyes", text: "Thirty minutes with an optometrist. Free when you buy a pair." },
  { title: "Choose a frame", text: "Try six shapes on the screen, then on your face." },
  { title: "We cut the lenses", text: "Made to your prescription and fitted to the frame." },
  { title: "Collect and adjust", text: "We fit it to your nose and ears. Come back to tighten it for free." },
];

export const PROMISES = [
  { title: "A thirty minute test", text: "An optometrist who takes the time to ask, not only to measure." },
  { title: "Ready in three days", text: "For plain single vision lenses. Progressives take six." },
  { title: "Free adjustments", text: "Tighten, straighten or fit new nose pads, as often as you like." },
];

export const FAQ = [
  { q: "Do I need an eye test before I buy frames?", a: "Not to buy frames. To put lenses with power in them, we need a prescription made in the last two years, from us or from anyone else." },
  { q: "Can I use my old prescription?", a: "Yes, if it is recent. Bring it, or send a photo on WhatsApp, and we will check it." },
  { q: "How long do lenses take?", a: "Three days for single vision, two for no-power lenses and six for progressives. The builder shows the day." },
  { q: "What if I cannot get used to progressives?", a: "Most people settle in within two weeks. If not, we remake them once at no charge." },
  { q: "Do you test children?", a: "Yes, from age three. Bring a toy or a book. The test is a game of pictures." },
  { q: "What if the frame does not suit me when it arrives?", a: "Try every frame in the shop first. If you still change your mind, we exchange the frame within seven days." },
];
