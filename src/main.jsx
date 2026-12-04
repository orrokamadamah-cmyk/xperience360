import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import CostCalculator from "./CostCalculator.jsx";
import "./site.css";

function LandingPage() {
  const dialog = useRef(null);
  const [visited, setVisited] = useState(false);

  function openTour(event) {
    event.preventDefault();
    setVisited(true);
    dialog.current.showModal();
  }

  return (
    <>
      <header>
        <a className="brand" href="#top" aria-label="Xperience360 home">
          <svg viewBox="0 0 45 38" aria-hidden="true">
            <ellipse
              cx="22"
              cy="19"
              rx="20"
              ry="9"
              transform="rotate(-37 22 19)"
            />
            <path d="m14 9 17 21m-1-21L14 29" />
          </svg>
          Xperience<span>360</span>
        </a>
        <nav>
          <a href="#why">Why 360°</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#calc">Cost per unit</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn sm" href="https://tally.so/r/KplL4M">
          Enquire about a pilot
        </a>
      </header>
      <main id="top">
        <section className="hero">
          <div>
            <p className="kicker">
              <i></i> Off-plan property tours
            </p>
            <h1>
              Open the door
              <br />
              before it’s <em>built.</em>
            </h1>
            <p className="lead">
              Give buyers a feel for your off-plan apartments with a branded
              360° tour they can explore from anywhere, on any phone, with no
              app to download.
            </p>
            <div className="actions">
              <a className="btn" href="#demo" onClick={openTour}>
                ▷ Explore sample tour
              </a>
              <a className="textlink" href="#calc">
                Work out your cost per apartment
              </a>
            </div>
            <div className="trust">
              <span>One link, works on mobile</span>
              <span>Your branding</span>
              <span>Pilot from £300</span>
            </div>
          </div>
          <a
            className="cover"
            href="#demo"
            onClick={openTour}
            aria-label="Explore the six-room Langdon apartment sample tour"
          >
            <img
              src="/cover.jpg"
              alt="Sunlit living room opening onto a private terrace"
            />
            <span className="tag">SAMPLE TOUR</span>
            <span className="orbit">360°</span>
            <span className="cap">
              THE LANGDON<strong>Apartment C.02</strong>
            </span>
            <span className="hint">6 viewpoints · tap to explore</span>
          </a>
        </section>
        <div className="ribbon">
          <span>Designed for</span>
          <strong>Property developers</strong>
          <i></i>
          <strong>New-homes agents</strong>
          <i></i>
          <strong>Off-plan sales teams</strong>
        </div>

        <section id="why">
          <div className="head">
            <p className="kicker">
              <i></i> Why it matters
            </p>
            <h2>
              Off-plan buyers are asked to commit to{" "}
              <em>something they can’t see.</em>
            </h2>
            <p>
              Floor plans show dimensions. Brochures show mood. Neither lets a
              buyer stand in the room. A 360° tour closes that gap, especially
              for buyers who can’t visit the sales suite.
            </p>
          </div>
          <div className="compare">
            <div className="card bad">
              <h3>Without a tour</h3>
              <ul>
                <li>Buyers decode floor plans and static CGI on their own</li>
                <li>
                  Overseas and out-of-town buyers wait for a site visit or video
                  call
                </li>
                <li>
                  Agents repeat the same layout explanation in every
                  conversation
                </li>
                <li>
                  Hesitation drags out the gap between enquiry and reservation
                </li>
              </ul>
            </div>
            <div className="card good">
              <h3>With a branded 360° tour</h3>
              <ul>
                <li>
                  Buyers look around each room and judge space, light and flow
                </li>
                <li>
                  One link shared by email or WhatsApp, viewed on any device
                </li>
                <li>Agents spend viewing time on questions, not orientation</li>
                <li>
                  Every apartment with the same layout reuses the same tour
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="alt">
          <div className="head">
            <p className="kicker">
              <i></i> Where it fits
            </p>
            <h2>
              One tour, <em>used across the whole buying journey.</em>
            </h2>
          </div>
          <div className="grid g4">
            <div className="card">
              <h3>Enquiry follow-up</h3>
              <p>Reply to a portal or social enquiry with a link, not a PDF.</p>
            </div>
            <div className="card">
              <h3>Overseas and remote buyers</h3>
              <p>
                Let investors and relocators explore before they travel or
                commit to a call.
              </p>
            </div>
            <div className="card">
              <h3>Sales suite and events</h3>
              <p>
                Show the layout on a tablet or screen where there’s no show
                apartment.
              </p>
            </div>
            <div className="card">
              <h3>Agent and broker networks</h3>
              <p>
                Give partner agents a polished asset so every channel presents
                the home consistently.
              </p>
            </div>
          </div>
        </section>

        <section id="how">
          <div className="head">
            <p className="kicker">
              <i></i> How it works
            </p>
            <h2>
              From floor plan to <em>first viewing.</em>
            </h2>
            <p>
              Start with one apartment your team is selling now. We handle the
              build; you review before any buyer sees it.
            </p>
          </div>
          <div className="grid g4 steps">
            <article>
              <h3>Choose one layout</h3>
              <p>
                Pick a layout with the most remaining stock. Send plans, a
                furnished model or finished panoramas.
              </p>
            </article>
            <article>
              <h3>We build the tour</h3>
              <p>
                We connect the rooms, apply your branding and agree finishes and
                viewpoints with you.
              </p>
            </article>
            <article>
              <h3>You review</h3>
              <p>
                Check the tour on your phone and request a revision round before
                launch.
              </p>
            </article>
            <article>
              <h3>Share and sell</h3>
              <p>
                Send one link by email or WhatsApp, add it to listings and use
                it at your sales suite.
              </p>
            </article>
          </div>
          <p className="fine">
            Timings depend on the starting point and how quickly assets arrive.
            We confirm a schedule when you enquire.
          </p>
        </section>

        <section className="dark">
          <div className="head">
            <p className="kicker">
              <i></i> What you get
            </p>
            <h2>
              Everything needed to <em>put it in front of buyers.</em>
            </h2>
          </div>
          <div className="grid g3">
            <div className="card">
              <span className="num">i</span>
              <h3>Branded tour link</h3>
              <p>
                Your name, colours and contact details on a clean, mobile-first
                page.
              </p>
            </div>
            <div className="card">
              <span className="num">ii</span>
              <h3>Room-by-room navigation</h3>
              <p>
                Thumbnails and a guided order so buyers can move through the
                home, or jump straight to the terrace.
              </p>
            </div>
            <div className="card">
              <span className="num">iii</span>
              <h3>Review before launch</h3>
              <p>
                You approve rooms, finishes and viewpoints. Revisions are built
                into the process.
              </p>
            </div>
            <div className="card">
              <span className="num">iv</span>
              <h3>Hosting included</h3>
              <p>
                Hosting is part of the pilot, so the link keeps working while
                you sell.
              </p>
            </div>
            <div className="card">
              <span className="num">v</span>
              <h3>Reuse across units</h3>
              <p>
                One tour covers every apartment with the same layout and
                specification.
              </p>
            </div>
            <div className="card">
              <span className="num">vi</span>
              <h3>Clear next step</h3>
              <p>
                We can add an enquiry or “book a call” action so interest goes
                straight to your agent.
              </p>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="head">
            <p className="kicker">
              <i></i> Pilot pricing
            </p>
            <h2>
              Start with <em>one layout.</em>
            </h2>
            <p>
              Pick the option that matches the assets you already have. No
              assets? We build from your plans.
            </p>
          </div>
          <div className="grid g3">
            <article className="card price">
              <small>FINISHED PANORAMAS</small>
              <div className="amt">£300</div>
              <p>Best if you already have 360° images.</p>
              <ul>
                <li>Three finished 360° images</li>
                <li>Rooms connected into one tour</li>
                <li>Branded mobile link</li>
              </ul>
            </article>
            <article className="card price focus">
              <span className="pill">MOST POPULAR</span>
              <small>FURNISHED 3D MODEL</small>
              <div className="amt">£950</div>
              <p>Best if you have a usable furnished model.</p>
              <ul>
                <li>Three rendered viewpoints</li>
                <li>Branded mobile link</li>
                <li>One revision round</li>
                <li>12 months’ hosting</li>
              </ul>
            </article>
            <article className="card price">
              <small>PLANS AND FINISHES</small>
              <div className="amt">
                <sub>from</sub> £1,500
              </div>
              <p>Best if you only have drawings.</p>
              <ul>
                <li>We model and furnish from dimensioned plans</li>
                <li>Fixed quote after plan review</li>
                <li>Full branded tour</li>
              </ul>
            </article>
          </div>
          <p className="fine">
            Not sure which fits? Share your development link and we’ll recommend
            one.
          </p>
        </section>

        <CostCalculator />

        <section>
          <div className="head">
            <p className="kicker">
              <i></i> After the pilot
            </p>
            <h2>
              Grow from one layout to <em>the whole scheme.</em>
            </h2>
            <p>
              Once the first tour is live, extend it where it earns its keep.
              Ask us about these options.
            </p>
          </div>
          <div className="grid g4 addons">
            <div className="card">
              <b>More layouts</b>Roll out the same style across every unit type,
              with volume pricing.
            </div>
            <div className="card">
              <b>Finish options</b>Let buyers compare specification choices,
              such as flooring or kitchen finishes.
            </div>
            <div className="card">
              <b>Amenities and views</b>Add communal spaces, show-home areas or
              outlook from higher floors.
            </div>
            <div className="card">
              <b>Language versions</b>Translate labels and captions for
              international buyer markets.
            </div>
            <div className="card">
              <b>Agent co-branding</b>Give partner agents their own contact
              details on the same tour.
            </div>
            <div className="card">
              <b>Sales-suite mode</b>Full-screen kiosk version for tablets,
              screens or VR headsets.
            </div>
            <div className="card">
              <b>View insights</b>See which rooms get attention so your team
              knows what buyers care about.
            </div>
            <div className="card">
              <b>Updates</b>Refresh the tour when specification or pricing
              details change.
            </div>
          </div>
        </section>

        <section className="alt" id="faq">
          <div className="head">
            <p className="kicker">
              <i></i> Questions
            </p>
            <h2>
              Good things to <em>ask first.</em>
            </h2>
          </div>
          <div className="faq">
            <details>
              <summary>What do I need to send?</summary>
              <p>
                Depends on your option: finished 360° images, a furnished 3D
                model, or dimensioned plans plus a note on finishes. If you’re
                unsure, share what you have and we’ll advise.
              </p>
            </details>
            <details>
              <summary>Do buyers need an app or headset?</summary>
              <p>
                No. The tour opens from a link in a phone or desktop browser. A
                headset or kiosk mode is an optional extra for sales suites.
              </p>
            </details>
            <details>
              <summary>Are the visuals a promise of the finished home?</summary>
              <p>
                Off-plan imagery is illustrative. We recommend labelling tours
                “indicative” and following your legal team’s guidance on
                marketing wording. We can add a disclaimer to the tour.
              </p>
            </details>
            <details>
              <summary>Can we reuse the tour for other apartments?</summary>
              <p>
                Yes, for any home with the same layout and specification.
                Different layouts, mirrored plans or finish changes may need an
                update; we’ll tell you what’s needed.
              </p>
            </details>
            <details>
              <summary>Who owns the tour?</summary>
              <p>
                You approve everything we publish, and the pilot includes
                hosting. We’ll confirm usage and ownership terms in your quote.
              </p>
            </details>
            <details>
              <summary>What if I only want to test the idea?</summary>
              <p>
                That’s what the pilot is for: one layout, a fixed price and a
                real tour in front of real buyers before you commit to more.
              </p>
            </details>
          </div>
        </section>

        <section className="dark cta">
          <p className="kicker" style={{ justifyContent: "center" }}>
            <i></i> Ready when you are
          </p>
          <h2>
            Which layout is on <em>your shortlist?</em>
          </h2>
          <p>
            Tell us whether you’re a developer, agent or broker, share your
            development link and we’ll suggest the right pilot.
          </p>
          <div className="actions">
            <a className="btn light" href="https://tally.so/r/KplL4M">
              Enquire about a pilot
            </a>
            <a
              className="btn ghost"
              style={{ color: "#fff", borderColor: "#fff" }}
              href="#demo"
              onClick={openTour}
            >
              Explore sample tour
            </a>
          </div>
        </section>
      </main>
      <footer>
        Xperience360 <span>360° tours for off-plan apartments</span>
      </footer>
      <div className="sticky">
        <span>Pilot tours from £300</span>
        <a className="btn light sm" href="https://tally.so/r/KplL4M">
          Enquire
        </a>
      </div>
      <dialog ref={dialog} id="demo" aria-label="Sample apartment tour">
        <button
          onClick={() => dialog.current.close()}
          id="dismiss"
          style={{
            height: "42px",
            width: "100%",
            background: "#152d28",
            color: "#fff",
            border: "0",
            cursor: "pointer",
          }}
        >
          Close sample tour
        </button>
        {visited && (
          <iframe
            src="./tour.html"
            title="The Langdon sample tour"
            allowFullScreen
            allow="accelerometer; gyroscope; fullscreen"
            style={{ width: "100%", height: "calc(100% - 48px)", border: "0" }}
          ></iframe>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")).render(<LandingPage />);
