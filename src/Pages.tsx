import { Eye, Glasses, MapPin, Clock, Phone, ScanEye, Wrench } from "lucide-react";
import { href } from "./nav";
import { rupees } from "./logic.js";
import { photo } from "./shared";
import { FAQ, PLACE, SHAPES } from "./site";
import { Stage } from "./Stage";

export function Gallery() {
  return (
    <div className="page">
      <div className="wrap">
        <h1>Gallery</h1>
        <p className="lead">Six shapes and the shop, drawn in 3D from the same models the builder uses. Open a shape to turn it and choose a finish.</p>
        <ul className="cards gallery">
          {SHAPES.map((s) => (
            <li key={s.id}>
              <img src={photo(`shape-${s.id}`)} alt={`${s.name} frame, ${s.made.toLowerCase()}`} width={900} height={700} loading="lazy" />
              <h2>{s.name}</h2>
              <p>{s.blurb}</p>
              <div><b>from {rupees(s.price)}</b><a href={`${href("frames/")}?s=${s.id}`}>Open in the builder</a></div>
            </li>
          ))}
        </ul>
        <h2>The shop</h2>
        <div className="shopbig">
          <img src={photo("shop")} alt="The shop: a wall of frames, the test chair and chart, and the counter" width={1000} height={800} loading="lazy" />
        </div>
      </div>
    </div>
  );
}

const DOES = [
  { Icon: Eye, title: "Eye tests", text: "Thirty minutes for adults, and a picture game for children from three." },
  { Icon: Glasses, title: "Frames", text: "Six shapes in six finishes, from a thin wire to bold acetate." },
  { Icon: ScanEye, title: "Lenses", text: "Single vision, progressive, sun and screen lenses, cut for your frame." },
  { Icon: Wrench, title: "Fitting and repair", text: "Free adjustments and new nose pads for pairs bought here." },
];

export function About() {
  return (
    <div className="page">
      <div className="wrap">
        <h1>A small shop for your eyes</h1>
        <p className="lead">Drishti is a sample opticians’ shop. The people, prices and address on this site are made up, to show what a real shop’s website can do.</p>
        <ul className="cards4 does">
          {DOES.map(({ Icon, title, text }) => <li key={title}><Icon size={26} aria-hidden /><h2>{title}</h2><p>{text}</p></li>)}
        </ul>

        <div className="split about-split">
          <Stage kind="shop" still="shop" label="The shop: a wall of frames, the test chair and chart, and the counter" hint="Drag to turn the shop" />
          <div>
            <h2>Come and see</h2>
            <ul className="where">
              <li><MapPin size={22} aria-hidden /><span><b>The shop</b>{PLACE.address}</span></li>
              <li><Clock size={22} aria-hidden /><span><b>Hours</b>{PLACE.hours}. Closed on Sundays.</span></li>
              <li><Phone size={22} aria-hidden /><span><b>Call</b><a href={`tel:+91${PLACE.phone}`}>+91 {PLACE.phone}</a>. We reply on WhatsApp from 10 am to 8 pm.</span></li>
            </ul>
            <a className="btn main" href={href("eye-test/")}>Book an eye test</a>
          </div>
        </div>

        <h2>Questions</h2>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
