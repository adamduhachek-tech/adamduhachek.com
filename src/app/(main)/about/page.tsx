import type { Metadata } from "next";
import Link from "next/link";

const ABOUT_DESC =
  "Adam Duhachek is the Bielinski Family Faculty Scholar and Professor of Marketing at the University of Illinois Chicago. Research on consumer behavior, artificial intelligence, emotion and coping, political ideology, and well-being.";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_DESC,
};

const INTERESTS = [
  "Artificial intelligence & consumers",
  "Emotion & coping",
  "Political ideology",
  "Persuasion",
  "Well-being",
  "Marketing analytics",
];

export default function AboutPage() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <div className="grid">
            <div className="avatar" aria-hidden="true">
              AD
            </div>
            <div>
              <h1>Adam Duhachek</h1>
              <p className="title">
                Bielinski Family Faculty Scholar &middot; Professor of Marketing
              </p>
              <p className="affil">
                Department of Marketing, University of Illinois Chicago &middot;
                Honorary Professor, University of Sydney
              </p>
              <p className="contact">
                <span>
                  <b>Email</b> <a href="mailto:adamd@uic.edu">adamd@uic.edu</a>
                </span>
                <span>
                  <b>Office</b> 601 S. Morgan St., Chicago, IL 60607
                </span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <main id="content">
        <div className="wrap">
          <section>
            <p className="lede">
              I am a consumer psychologist who studies how people think, feel,
              and decide in the marketplace. My current work focuses on how
              consumers respond to artificial intelligence: when they trust it,
              when they resist it, and how it changes their own judgment. Across
              my career I have also studied how emotion and coping shape
              decisions, and how political ideology and well-being show up in
              consumer behavior.
            </p>
            <p>
              I am the Bielinski Family Faculty Scholar and Professor of Marketing
              at the University of Illinois Chicago, and Stanford University has
              named me among the top 2% of scientists worldwide. Before joining
              UIC, I was the Nestlé-Hustad Professor of Marketing at Indiana
              University. I earned my Ph.D. at Northwestern University&rsquo;s
              Kellogg School of Management. I have served on the editorial boards
              of leading consumer research journals, and I have held visiting and
              honorary appointments at the University of Sydney.
            </p>
            <div
              className="chips"
              role="list"
              aria-label="Research interests"
            >
              {INTERESTS.map((i) => (
                <span className="chip" role="listitem" key={i}>
                  {i}
                </span>
              ))}
            </div>
            <p style={{ marginTop: 18 }}>
              <Link href="/research">Research &amp; curriculum vitae</Link>
              {"  ·  "}
              <Link href="/teaching">Teaching</Link>
              {"  ·  "}
              <Link href="/">Data essays</Link>
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
