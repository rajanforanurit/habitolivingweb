import { useState, useRef, useEffect } from "react";
import { examples, type Role } from "./data";
import { FooterLinks } from "./FooterLinks";
import { Directory } from "./Directory";
import { Demo } from "./Demo";

export function Home() {
  const [role, setRole] = useState<Role>("Residents");
  const [query, setQuery] = useState("");
  function browse(next: Role) {
    setRole(next);
    setQuery("");
  }
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(e: Event) {
      if (
        e.target instanceof Node &&
        !nav.current?.contains(e.target) &&
        !menu.current?.contains(e.target)
      )
        setMenuOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("click", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);
  const [demo, setDemo] = useState(false);
  function openDemo() {
    setDemo(true);
  }
  const [feature, setFeature] = useState<keyof typeof examples>("visitors");
  const [expanded, setExpanded] = useState<keyof typeof examples | null>(
    "visitors",
  );
  function toggleFeature(id: keyof typeof examples, open: boolean) {
    if (open) setFeature(id);
    setExpanded(current => open ? id : current === id ? null : current);
  }
  const example = examples[feature];
  return (
    <>
      <svg
        className="symbols"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <symbol id="call" viewBox="0 0 24 24">
          <path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 1A19 19 0 0 1 3 6Q2 3 4 3Z" />
        </symbol>
        <symbol id="scan" viewBox="0 0 24 24">
          <path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M7 7h3v3H7zm7 0h3v3h-3zM7 14h3v3H7zm7 0h3v3" />
        </symbol>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </symbol>
        <symbol id="plus" viewBox="0 0 24 24">
          <path d="M4 12h16M12 4v16" />
        </symbol>
        <symbol id="check" viewBox="0 0 24 24">
          <path d="m5 12 5 5 9-10" />
        </symbol>
        <symbol id="person" viewBox="0 0 24 24">
          <circle cx="10" cy="7" r="4" />
          <path d="M2 21v-2a6 6 0 0 1 6-5h3m3 2 3 3 5-6" />
        </symbol>
        <symbol id="parcel" viewBox="0 0 24 24">
          <path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5v4" />
        </symbol>
        <symbol id="notice" viewBox="0 0 24 24">
          <path d="M3 9h5l12-5v16L8 15H3Zm5 0v6m-3 0 2 6h4l-2-5" />
        </symbol>
        <symbol id="bill" viewBox="0 0 24 24">
          <path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21Zm4 5h6m-6 4h4" />
        </symbol>
      </svg>
      <main>
        <section className="hero" id="overview">
          <header className="wrap">
            <a className="brand" href="#overview">
              <img src="/assets/mark.svg" alt="" />
              Habito Living
            </a>
            <nav
              ref={nav}
              className={menuOpen ? "open" : ""}
              id="nav"
              onClick={() => setMenuOpen(false)}
              aria-label="Main"
            >
              <a href="#overview" aria-current="location">
                Overview
              </a>
              <a href="#apps">Our apps</a>
              <a href="#features">Features</a>
              <a href="#faq">FAQs</a>
            </nav>
            <button className="pill demo" onClick={openDemo}>
              Try the demo{" "}
              <svg className="ne">
                <use href="#arrow" />
              </svg>
            </button>
            <button
              className="menu"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              ref={menu}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-controls="nav"
            >
              <span></span>
              <span></span>
            </button>
          </header>
          <div className="wrap intro">
            <h1>
              Society living,
              <br />
              <em>
                made{" "}
                <span>
                  simple.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 282 20"
                    preserveAspectRatio="none"
                  >
                    <path
                      fill="currentColor"
                      stroke="none"
                      d="M2 16Q119-11 279 11Q284 13 279 14Q145 2 4 19Z"
                    />
                    <path
                      stroke="currentColor"
                      d="M10 18Q114-4 253 9M70 13Q149 5 207 10"
                    />
                  </svg>
                </span>
              </em>
            </h1>
            <p>
              Habito Living brings residents, security guards and society admins
              together to manage visitors, maintenance and everyday community
              life.
            </p>
            <div className="actions">
              <a className="pill" href="#apps">
                Explore the apps{" "}
                <svg className="down">
                  <use href="#arrow" />
                </svg>
              </a>
              <button className="play" onClick={openDemo}>
                <svg viewBox="0 0 28 28">
                  <circle cx="14" cy="14" r="12.5" />
                  <path
                    d="M11 8.8v10.4l8.5-5.2z"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                How it works
              </button>
            </div>
          </div>
          <div className="scene" aria-hidden="true">
            <div className="toast">
              <i>
                <svg>
                  <use href="#person" />
                </svg>
              </i>
              <div>
                <b>Visitor approved</b>
                <small>Main gate · Just now</small>
              </div>
              <svg>
                <use href="#check" />
              </svg>
            </div>
          </div>
        </section>
        <section className="wrap section roles" id="apps">
          <h2>
            One society. <em>Three apps.</em>
          </h2>
          <div className="people">
            <article>
              <div className="portrait resident"></div>
              <h3>Residents</h3>
              <p>
                Share a guest pass before friends arrive, book the clubhouse or
                track a repair you reported from home.
              </p>
              <a href="#directory" onClick={() => browse("Residents")}>
                Explore resident features{" "}
                <svg>
                  <use href="#arrow" />
                </svg>
              </a>
            </article>
            <article>
              <div className="portrait guard"></div>
              <h3>Security guards</h3>
              <p>
                Verify passes at the gate, check who’s expected and see whether
                a parcel should go upstairs or stay at the desk.
              </p>
              <a href="#directory" onClick={() => browse("Guards")}>
                Explore guard features{" "}
                <svg>
                  <use href="#arrow" />
                </svg>
              </a>
            </article>
            <article>
              <div className="portrait admin"></div>
              <h3>Society admins</h3>
              <p>
                Approve new residents, send maintenance bills and keep everyone
                informed when the water supply is due for a repair.
              </p>
              <a href="#directory" onClick={() => browse("Admins")}>
                Explore admin features{" "}
                <svg>
                  <use href="#arrow" />
                </svg>
              </a>
            </article>
          </div>
        </section>
        <section className="features" id="features">
          <div className="wrap section split">
            <div>
              <h2>
                A day at <em>Habito.</em>
              </h2>
              <div className="choices">
                <details
                  name="features"
                  id="visitors"
                  open={expanded === "visitors"}
                  onToggle={(e) => toggleFeature("visitors", e.currentTarget.open)}
                >
                  <summary>
                    <svg>
                      <use href="#person" />
                    </svg>
                    Instant visitor approvals
                    <svg>
                      <use href="#plus" />
                    </svg>
                  </summary>
                  <p>
                    When someone arrives without a pass, the guard sends a
                    request to your phone. Tap to approve or decline and the
                    guard sees your answer at the gate.
                  </p>
                  <button onClick={openDemo}>
                    Try a visitor approval{" "}
                    <svg>
                      <use href="#arrow" />
                    </svg>
                  </button>
                </details>
                <details
                  name="features"
                  id="calling"
                  open={expanded === "calling"}
                  onToggle={(e) => toggleFeature("calling", e.currentTarget.open)}
                >
                  <summary>
                    <svg>
                      <use href="#call" />
                    </svg>
                    App-to-app calling
                    <svg>
                      <use href="#plus" />
                    </svg>
                  </summary>
                  <p>
                    Expecting a guest at the wrong gate? Call security or the
                    society office straight from Habito. Find recent calls in
                    the same place.
                  </p>
                </details>
                <details
                  name="features"
                  id="scanning"
                  open={expanded === "scanning"}
                  onToggle={(e) => toggleFeature("scanning", e.currentTarget.open)}
                >
                  <summary>
                    <svg>
                      <use href="#scan" />
                    </svg>
                    QR pass verification
                    <svg>
                      <use href="#plus" />
                    </svg>
                  </summary>
                  <p>
                    Share a pass before your guests arrive. The guard can scan
                    their QR code or type in the one-time code to verify the
                    visit.
                  </p>
                </details>
                <details
                  name="features"
                  id="deliveries"
                  open={expanded === "deliveries"}
                  onToggle={(e) => toggleFeature("deliveries", e.currentTarget.open)}
                >
                  <summary>
                    <svg>
                      <use href="#parcel" />
                    </svg>
                    Deliveries
                    <svg>
                      <use href="#plus" />
                    </svg>
                  </summary>
                  <p>
                    When a courier arrives, the guard registers the delivery.
                    You can allow entry, decline it or ask the guard to hold the
                    parcel for collection.
                  </p>
                </details>
                <details
                  name="features"
                  id="billing"
                  open={expanded === "billing"}
                  onToggle={(e) => toggleFeature("billing", e.currentTarget.open)}
                >
                  <summary>
                    <svg>
                      <use href="#bill" />
                    </svg>
                    Maintenance bills
                    <svg>
                      <use href="#plus" />
                    </svg>
                  </summary>
                  <p>
                    Admins generate invoices and record offline payments.
                    Residents can check the charges for their flat, see what’s
                    due and look up past payments.
                  </p>
                </details>
                <details
                  name="features"
                  id="notices"
                  open={expanded === "notices"}
                  onToggle={(e) => toggleFeature("notices", e.currentTarget.open)}
                >
                  <summary>
                    <svg>
                      <use href="#notice" />
                    </svg>
                    Community notices
                    <svg>
                      <use href="#plus" />
                    </svg>
                  </summary>
                  <p>
                    Admins post updates to the society notice board. Residents
                    can find the details again later, even after the
                    notification disappears.
                  </p>
                </details>
              </div>
              <a className="browse" href="#directory">
                Explore all features{" "}
                <svg className="down">
                  <use href="#arrow" />
                </svg>
              </a>
            </div>
            <div className="preview">
              <div className="phone">
                <div className="status">
                  <time>{example.time}</time>
                  <span></span>
                  <svg viewBox="0 0 52 14">
                    <path d="M2 12V9m4 3V7m4 5V5m4 7V2M19 5q6-5 12 0m-10 3q4-3 8 0m-5 3h2M36 3h13v8H36zM39 6h7v2h-7z" />
                  </svg>
                </div>
                <div className="phone-brand">
                  <img src="/assets/mark.svg" alt="" />
                  Habito Living
                </div>
                <div id="screen" aria-live="polite">
                  <div className="sheet" key={feature}>
                    <i>
                      <svg>
                        <use href={"#" + example.icon} />
                      </svg>
                    </i>
                    <h4>{example.title}</h4>
                    <p>{example.text}</p>
                    <dl>
                      {example.rows.map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Directory
          role={role}
          browse={browse}
          query={query}
          setQuery={setQuery}
        />
        <section className="wrap section faq" id="faq">
          <h2>
            Common
            <br /> <em>questions.</em>
          </h2>
          <div>
            <details>
              <summary>
                Which app should I use?
                <svg>
                  <use href="#plus" />
                </svg>
              </summary>
              <p>
                Choose the resident app if you live in the society. Guards use
                the guard app at the gate, and committee members with admin
                access manage the society through the admin app.
              </p>
            </details>
            <details>
              <summary>
                How do I join my society?
                <svg>
                  <use href="#plus" />
                </svg>
              </summary>
              <p>
                If your society uses Habito Living, request access to your flat
                in the resident app. You can follow the status of your request
                while your society admin reviews it.
              </p>
            </details>
            <details>
              <summary>
                Do guests need to install an app?
                <svg>
                  <use href="#plus" />
                </svg>
              </summary>
              <p>
                No. Guests can show the QR pass or share the entry code you sent
                them. If they arrive without a pass, the guard can request your
                approval at the gate.
              </p>
            </details>
            <details>
              <summary>
                What if I’m away when a parcel arrives?
                <svg>
                  <use href="#plus" />
                </svg>
              </summary>
              <p>
                Choose “Leave at gate” when you receive the delivery request.
                The guard can hold the parcel there until you collect it.
              </p>
            </details>
            <details>
              <summary>
                Can I follow up on a maintenance issue?
                <svg>
                  <use href="#plus" />
                </svg>
              </summary>
              <p>
                Yes. Open the help desk in the resident app to report the
                problem, attach a photo and check the status of your request.
              </p>
            </details>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <a className="brand" href="#overview">
            <img src="/assets/mark.svg" alt="" />
            Habito Living
          </a>
          <FooterLinks />
          <span>© 2026 Habito Living</span>
          <a href="#overview">
            Back to top{" "}
            <svg className="up">
              <use href="#arrow" />
            </svg>
          </a>
        </div>
      </footer>
      {demo && <Demo onClose={() => setDemo(false)} />}
    </>
  );
}
