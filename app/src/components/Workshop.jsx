"use client";

import AccordionGallery from "@/components/AccordionGallery";
import Counter from "@/components/Counter";
import { Highlighter } from "@/components/ui/highlighter";
import Kicker from "./Kicker.jsx";
import SectionHeading from "./SectionHeading.jsx";
import WordReveal from "./WordReveal.jsx";
import { workshopGallery, workshopStory } from "../content.js";

export default function Workshop() {
  return (
    <section className="workshop" id="workshop" aria-labelledby="workshopTitle">
      <div className="workshop-head">
        <div>
          <Kicker>The workshop</Kicker>
          <SectionHeading id="workshopTitle">
            Six makers. One <em>town</em>.
          </SectionHeading>
        </div>
        <p className="data-note workshop-note">
          Six independent workshops across Somerset, each within twenty miles of
          Bruton.
        </p>
      </div>

      <div className="workshop-gallery">
        <AccordionGallery
          items={workshopGallery}
          defaultIndex={0}
          height={520}
          gap={12}
          radius={2}
          expandRatio={0.52}
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={0}
          trigger="hover"
          showLabels
          grayscale={false}
          accentColor="#F6F0E4"
          overlayColor="#241E18"
          textColor="#F6F0E4"
          className="workshop-accordion"
        />
        <p className="gallery-caption">
          The bench, the cloth and the glass. Photographs by Ono Kosuki, qiana
          zhang and cottonbro studio.
        </p>
      </div>

      <div className="workshop-story">
        <WordReveal text={workshopStory} className="workshop-story-text" />
        <dl className="facts">
          <div>
            <dt>Workshops we buy from</dt>
            <dd>
              <Counter value={6} fontSize="1.5rem" duration={0.9} />
            </dd>
          </div>
          <div>
            <dt>Furthest workshop from Bruton</dt>
            <dd>
              <Counter
                value={20}
                suffix=" miles"
                fontSize="1.5rem"
                duration={0.9}
              />
            </dd>
          </div>
          <div>
            <dt>Trading since</dt>
            <dd>
              <Counter
                value={2018}
                format={{ useGrouping: false }}
                fontSize="1.5rem"
                duration={0.9}
              />
            </dd>
          </div>
          <div>
            <dt>Materials</dt>
            <dd>FSC oak, European linen, recycled glass</dd>
          </div>
          <div>
            <dt>Packaging</dt>
            <dd>Paper only, no plastic</dd>
          </div>
          <div>
            <dt>Repairs</dt>
            <dd>
              <Highlighter
                action="highlight"
                color="#E3CFAE"
                strokeWidth={1.4}
                animationDuration={900}
                iterations={1}
                padding={4}
                isView
              >
                Repairs, free, for life
              </Highlighter>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
