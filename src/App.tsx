import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { EyeTest } from "./EyeTest";
import { Frames } from "./Frames";
import { Header, NAV, Wordmark } from "./Header";
import { Home } from "./Home";
import { Lenses } from "./Lenses";
import { whatsappUrl } from "./logic.js";
import { href, page } from "./nav";
import { Collection } from "./Collection";
import { About } from "./Pages";
import { DEVELOPER, PLACE } from "./site";

const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const PAGES = { home: Home, frames: Frames, lenses: Lenses, eyetest: EyeTest, collection: Collection, about: About };

export default function App() {
  const Page = PAGES[page];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />

      <main id="main"><Page /></main>

      <footer>
        <div className="wrap">
          <div>
            <Wordmark />
            <p>{PLACE.tagline}</p>
            <p>{PLACE.hours}.</p>
            <p>{PLACE.address}</p>
            <p><a href={`tel:+91${PLACE.phone}`}>+91 {PLACE.phone}</a></p>
          </div>
          <nav aria-label="Footer pages">
            {NAV.map(({ label, slug }) => <a key={label} href={href(slug)}>{label}</a>)}
          </nav>
          <p>Sample website by <a href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a></p>
        </div>
      </footer>

      {/* The builder and eye test pages have their own bar at the bottom. */}
      {page !== "frames" && page !== "eyetest" && (
        <nav aria-label="Quick actions" className="quick">
          <a className="btn" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>
          <a className="btn" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
          <a className="btn main" href={href("eye-test/")}><CalendarCheck size={18} aria-hidden />Test</a>
        </nav>
      )}
    </>
  );
}
