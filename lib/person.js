export const SITE_URL = "https://www.sway.bet";

export const PROFILES = {
  linkedin: "https://www.linkedin.com/in/swayam-rathod",
  github: "https://github.com/sway-r",
  instagram: "https://www.instagram.com/36sway/",
  swayform: "https://www.swayform.net/",
};

export const DESCRIPTION =
  "Swayam Rathod is the founder and CEO of SwayForm, a physics student at Georgia State University, and the builder of the humanoid robot Spookey.";

// Tells Google who this site is about (schema.org Person).
export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Swayam Rathod",
      alternateName: "Sway",
      givenName: "Swayam",
      familyName: "Rathod",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/swayam-rathod.jpg`,
      description: DESCRIPTION,
      jobTitle: "Founder and CEO",
      worksFor: {
        "@type": "Organization",
        "@id": "https://www.swayform.net/#organization",
        name: "SwayForm",
        url: PROFILES.swayform,
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Georgia State University",
        url: "https://www.gsu.edu/",
      },
      alumniOf: [
        { "@type": "HighSchool", name: "Miller Grove High School" },
        {
          "@type": "CollegeOrUniversity",
          name: "Gwinnett Technical College",
          url: "https://www.gwinnetttech.edu/",
        },
      ],
      knowsAbout: [
        "Robotics",
        "Humanoid robots",
        "Physics",
        "Mechanical engineering",
        "Artificial intelligence",
        "ROS 2",
        "STEM education",
      ],
      sameAs: [PROFILES.linkedin, PROFILES.github, PROFILES.instagram],
      subjectOf: {
        "@type": "NewsArticle",
        headline:
          "He Built Robots in High School. Now This GSU Student Wants To Teach More Metro Atlanta Students Robotics In Their Classrooms.",
        url: "https://www.hypepotamus.com/swayform-robotics-atlanta-startup/",
        datePublished: "2026-12-16",
        author: { "@type": "Person", name: "Maija Ehlinger" },
        publisher: { "@type": "Organization", name: "Hypepotamus" },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Swayam Rathod",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export function jsonLdScript(data) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
