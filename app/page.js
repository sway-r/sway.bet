import Image from "next/image";
import Link from "next/link";
import { SITE_URL, jsonLdScript } from "@/lib/person";

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  mainEntity: { "@id": `${SITE_URL}/#person` },
};

const spookeyPhotos = [
  {
    src: "/spookey-workshop.jpg",
    alt: "Spookey, a white 3D-printed humanoid robot with SPOOKEY on its chest, standing in front of a desk",
    width: 800,
    height: 1686,
    caption: "Spookey at my desk.",
  },
  {
    src: "/swayam-with-spookey.jpg",
    alt: "Swayam Rathod giving two thumbs up next to Spookey at a showcase table with laptops",
    width: 944,
    height: 1440,
    caption: "With Spookey at a showcase.",
  },
  {
    src: "/spookey-blue-showcase.jpg",
    alt: "Spookey standing beside a table with two laptops and the blue robot Blue, with its control electronics on a chair",
    width: 1600,
    height: 901,
    caption: "Spookey and Blue on the showcase table, with Spookey's electronics on the chair.",
    wide: true,
  },
];

const swayformPhotos = [
  {
    src: "/s2-classroom.jpg",
    alt: "The white S2 humanoid robot on a cart in front of a classroom screen showing a coding puzzle",
    width: 1319,
    height: 1274,
    caption: "S2, the SwayForm classroom robot, at a school demo.",
    wide: true,
  },
  {
    src: "/portal-wave-lab.jpg",
    alt: "The SwayForm learning portal with a lesson, a code editor and a simulated robot waving",
    width: 2000,
    height: 1250,
    caption: "A lab in the learning portal: lesson, code editor and simulation.",
    wide: true,
  },
];

const alsoShared = [
  {
    outlet: "Hype Newsletter",
    detail: "Edition 1250",
    href: "https://www.hypepotamus.com/newsletter-edition-1250-swayform-herowear-proontech/",
  },
  {
    outlet: "Rough Draft Atlanta",
    detail: "Newsletter, Dec 17",
    href: "https://roughdraftatlanta.com/2026/12/17/trump-vetoes-epstein-bill/#:~:text=This%20GSU%20student%20wants%20to%20teach",
  },
  {
    outlet: "NewsBreak",
    detail: "Republished, Dec 16",
    href: "https://www.newsbreak.com/news/5073674023162-he-built-robots-in-high-school-now-this-gsu-student-wants-to-teach-more-metro-atlanta-students-robotics-in-their-classrooms",
  },
];

export const metadata = {
  title: "Swayam Rathod",
  alternates: { canonical: "/" },
};

function Strip({ photos }) {
  return (
    <div className="strip">
      {photos.map((photo) => (
        <figure
          key={photo.src}
          className={photo.wide ? "wide" : undefined}
          style={{ "--r": photo.width / photo.height }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 760px) 100vw, 60vw"
          />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="shell wide home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(profilePageJsonLd)}
      />

      <section className="home-hero">
        <div>
          <p className="eyebrow">Physics · Robotics · AI</p>
          <h1 className="home-name">Swayam Rathod</h1>
          <p className="home-tagline">
            I founded SwayForm to get hands-on robotics into classrooms.
            Before that, I built a humanoid robot on my own.
          </p>
          <p className="home-intro">
            I go by Sway. I learn by making things, breaking them, figuring
            out why they failed, and rebuilding them better.
          </p>
          <ul className="home-facts">
            <li>
              <span>Studying</span>
              <span>
                Physics at Georgia State University. Expected transfer to
                Georgia Tech in Fall 2027, graduating December 2028
              </span>
            </li>
            <li>
              <span>Running</span>
              <span>SwayForm, the company I founded in 2026</span>
            </li>
            <li>
              <span>Built</span>
              <span>Spookey, a humanoid robot I designed and built solo</span>
            </li>
            <li>
              <span>Before</span>
              <span>
                Co-founded and led the Engineering Club at Gwinnett
                Technical College
              </span>
            </li>
          </ul>
          <div className="home-actions">
            <a className="btn" href="#work">
              See my work
            </a>
            <Link className="more-link" href="/resume">
              Resume →
            </Link>
          </div>
        </div>
        <div className="home-portrait">
          <Image
            src="/swayam-rathod.jpg"
            alt="Swayam Rathod"
            width={800}
            height={800}
            sizes="(max-width: 760px) 70vw, 440px"
            priority
          />
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-head">
          <div>
            <p className="work-kicker">01 · Robotics for classrooms</p>
            <h2 className="work-title">SwayForm</h2>
          </div>
          <div className="work-desc">
            <p>
              The company I founded to bring hands-on robotics and AI to
              middle and high schools. Students write Python in guided labs,
              test it in simulation, and see it move S2, our classroom
              humanoid.
            </p>
            <div className="work-tags">
              <span className="pill">ROS 2 + Python</span>
              <span className="pill">Upper-body humanoid</span>
              <span className="pill">Classroom simulation</span>
            </div>
            <Link className="more-link" href="/swayform">
              Why I built SwayForm →
            </Link>
          </div>
        </div>
        <Strip photos={swayformPhotos} />
      </section>

      <section className="work">
        <div className="work-head">
          <div>
            <p className="work-kicker">02 · Humanoid robot, built solo</p>
            <h2 className="work-title">Spookey</h2>
          </div>
          <div className="work-desc">
            <p>
              A roughly 4.5-foot humanoid I designed and built myself. I did
              the frame, the 3D-printed shell, the custom circuit boards, the
              wiring and the ROS 2 software. Building it taught me firsthand
              what it takes to get a robot to move, sense and respond.
            </p>
            <div className="work-tags">
              <span className="pill">ROS 2</span>
              <span className="pill">Raspberry Pi</span>
              <span className="pill">Custom PCBs (KiCad)</span>
              <span className="pill">3D Printing</span>
            </div>
            <Link className="more-link" href="/projects">
              How I built Spookey →
            </Link>
          </div>
        </div>
        <Strip photos={spookeyPhotos} />
      </section>

      <section className="work work-split">
        <figure className="work-split-photo">
          <Image
            src="/blue-robot.jpg"
            alt="Blue, a light blue 3D-printed robot with a round head, white eyes and speaker grilles, next to a laptop showing a chat with it"
            width={1000}
            height={1250}
            sizes="(max-width: 760px) 100vw, 380px"
          />
        </figure>
        <div className="work-desc">
          <p className="work-kicker">03 · Desk companion robot</p>
          <h2 className="work-title">Blue</h2>
          <p>
            A small, friendly robot I designed and 3D printed. It talks with
            you through a Python voice assistant I wrote, with a polite,
            slightly playful personality. Spookey was about movement and
            balance. Blue is about conversation and character.
          </p>
          <div className="work-tags">
            <span className="pill">Python voice assistant</span>
            <span className="pill">3D Printing</span>
          </div>
          <Link className="more-link" href="/projects">
            More on Blue →
          </Link>
        </div>
      </section>

      <section className="news">
        <div>
          <p className="work-kicker">
            In the news · Hypepotamus · Dec 16, 2026
          </p>
          <a
            className="news-headline"
            href="https://www.hypepotamus.com/swayform-robotics-atlanta-startup/"
            target="_blank"
            rel="noopener noreferrer"
          >
            He Built Robots in High School. Now This GSU Student Wants To
            Teach More Metro Atlanta Students Robotics In Their Classrooms.
          </a>
          <p className="news-by">Feature story by Maija Ehlinger</p>
        </div>
        <div>
          <p className="work-kicker">Also shared by</p>
          <ul className="news-list">
            {alsoShared.map((item) => (
              <li key={item.outlet}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.outlet}
                  <span>{item.detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav className="home-more" aria-label="More about me">
        <Link href="/about">
          About me <span>→</span>
        </Link>
        <Link href="/resume">
          Resume <span>→</span>
        </Link>
        <Link href="/contact">
          Contact <span>→</span>
        </Link>
      </nav>
    </div>
  );
}
