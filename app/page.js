import Image from "next/image";
import Link from "next/link";
import Photo from "@/components/Photo";
import { SITE_URL, jsonLdScript } from "@/lib/person";

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  mainEntity: { "@id": `${SITE_URL}/#person` },
};

const press = [
  {
    outlet: "Hypepotamus",
    detail: "Feature story by Maija Ehlinger · Dec 16, 2026",
    title:
      "He Built Robots in High School. Now This GSU Student Wants To Teach More Metro Atlanta Students Robotics In Their Classrooms.",
    href: "https://www.hypepotamus.com/swayform-robotics-atlanta-startup/",
  },
  {
    outlet: "Hype Newsletter",
    detail: "Edition 1250 · Dec 16, 2026",
    title: "The story went out to Hypepotamus newsletter readers.",
    href: "https://www.hypepotamus.com/newsletter-edition-1250-swayform-herowear-proontech/",
  },
  {
    outlet: "Rough Draft Atlanta",
    detail: "Newsletter · Dec 17, 2026",
    title: "Shared with readers of the Rough Draft Atlanta newsletter.",
    href: "https://roughdraftatlanta.com/2026/12/17/trump-vetoes-epstein-bill/#:~:text=This%20GSU%20student%20wants%20to%20teach",
  },
  {
    outlet: "NewsBreak",
    detail: "Republished · Dec 16, 2026",
    title: "Carried the Hypepotamus story on its news app.",
    href: "https://www.newsbreak.com/news/5073674023162-he-built-robots-in-high-school-now-this-gsu-student-wants-to-teach-more-metro-atlanta-students-robotics-in-their-classrooms",
  },
];

export const metadata = {
  title: "Swayam Rathod",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(profilePageJsonLd)}
      />
      <div className="hero-panel">
        <div className="hero-row">
          <Image
            src="/swayam-rathod.jpg"
            alt="Swayam Rathod"
            width={88}
            height={88}
            className="avatar"
            quality={95}
            priority
          />
          <div>
            <p className="eyebrow">Physics · Robotics · AI</p>
            <h1 className="name-big">Swayam Rathod</h1>
          </div>
        </div>

        <p className="lede">
          I go by Sway. I&apos;m pursuing my Bachelor of Science in Physics
          at Georgia State University with a strong background in
          mechanical engineering and robotics. I build humanoid robots, and
          I founded SwayForm to get hands-on robotics into
          classrooms.
        </p>

        <p>
          A lot of what I know comes from learning by actually making
          things, breaking them, figuring out why they failed, and
          rebuilding them better. My biggest project is Spookey, an
          independently designed humanoid robot. I spent my freshman year of
          college at Gwinnett Technical College (2025–2026), where I co-founded
          and led the Engineering Club, and I&apos;m continuing my degree at
          Georgia State University, expected to graduate December 2028.
        </p>
      </div>

      <div className="card-grid">
        <Link href="/about" className="card">
          <div className="card-title">About me</div>
          <div className="card-desc">
            My background, education, skills, and the Engineering Club at
            GTC.
          </div>
        </Link>
        <Link href="/projects" className="card">
          <div className="card-title">Spookey</div>
          <div className="card-desc">
            The humanoid robot I&apos;ve designed and built solo since April
            2025.
          </div>
        </Link>
        <Link href="/swayform" className="card">
          <div className="card-title">SwayForm</div>
          <div className="card-desc">
            Why I built it, what it does, and what it&apos;s for.
          </div>
        </Link>
        <Link href="/contact" className="card">
          <div className="card-title">Contact</div>
          <div className="card-desc">
            Email, LinkedIn, and GitHub — where to find me.
          </div>
        </Link>
      </div>

      <Photo
        src="/swayform-team.jpg"
        alt="Swayam Rathod and two SwayForm teammates standing beside the S2 robot in a classroom"
        width={646}
        height={513}
        caption="Me, in the middle, with the SwayForm team and S2, our classroom robot."
      />

      <h2>In the news</h2>
      <p>
        In December 2026, Hypepotamus wrote a feature story about me and
        SwayForm. Two newsletters and NewsBreak then shared it with their
        readers.
      </p>
      <ul className="contact-list press-list">
        {press.map((item) => (
          <li key={item.outlet}>
            <div className="label">
              {item.outlet} · {item.detail}
            </div>
            <a
              className="value"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
