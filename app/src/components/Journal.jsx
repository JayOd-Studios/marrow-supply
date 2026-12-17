"use client";

import ImageTrail from "@/components/ImageTrail";
import Kicker from "./Kicker.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { journalNotes, journalTrailImages } from "../content.js";

export default function Journal() {
  return (
    <section className="journal" id="journal" aria-labelledby="journalTitle">
      <div className="journal-head">
        <div>
          <Kicker>Journal</Kicker>
          <SectionHeading id="journalTitle">
            Notes from the <em>bench</em>.
          </SectionHeading>
        </div>
        <p className="data-note journal-note">
          Notes from the bench on materials, making and the people behind the
          pieces.
        </p>
      </div>

      <ImageTrail
        items={journalTrailImages}
        size={180}
        aspectRatio={1.2}
        radius={2}
        threshold={70}
        lifetime={0.45}
        rotation={5}
        stack={2}
        className="journal-trail"
      >
        <ol className="journal-rows">
          {journalNotes.map((note) => (
            <li key={note.slug} className="journal-row">
              <div className="journal-meta">
                <span>{note.date}</span>
                <span>{note.category}</span>
                <span>{note.readTime}</span>
              </div>
              <h3>{note.title}</h3>
              <p>{note.blurb}</p>
            </li>
          ))}
        </ol>
      </ImageTrail>
    </section>
  );
}
