import Photo from "@/components/Photo";

export const metadata = {
  title: "Projects — Swayam Rathod",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <div className="shell wide page">
      <header className="page-head">
        <p className="eyebrow">Projects</p>
        <h1>Spookey — a humanoid robot, built solo</h1>
        <p className="lede">
          My biggest project so far: an independently designed humanoid robot,
          started in April 2025 to understand what it actually takes to build
          a humanoid, not just study robotics in isolated pieces.
        </p>
      </header>
      <div className="page-body">
        <p>
          Spookey is a roughly 4.5-foot humanoid platform with articulated
          joints, built with the long-term goal of stable bipedal movement
          using sensor feedback for balance and motion correction. I&apos;ve
          worked on the mechanical structure, CAD, 3D-printed components,
          electronics, power distribution, wiring, motor and servo control,
          sensors, software architecture, AI, and motion systems myself.
        </p>

        <Photo
          src="/spookey-workshop.jpg"
          alt="Spookey, a white 3D-printed humanoid robot with SPOOKEY on its chest and exposed servos at the neck, hips and knees, standing in front of a desk"
          width={800}
          height={1686}
          caption="Spookey at my desk, with the CAD and code it runs on behind it."
          narrow
        />

        <div>
          <span className="pill">ROS 2</span>
          <span className="pill">Raspberry Pi</span>
          <span className="pill">Custom PCBs (KiCad)</span>
          <span className="pill">Computer Vision</span>
          <span className="pill">IMU Feedback</span>
          <span className="pill">3D Printing</span>
        </div>

        <h2>Software</h2>
        <p>
          The software is built around ROS 2, with the system split into
          separate nodes for motion, sensing, behaviors, and higher-level
          control, so the robot can eventually perceive its surroundings,
          interpret commands, and respond through physical movement.
          I&apos;ve experimented with Raspberry Pi-based computing, servo and
          motor control, IMU feedback, computer vision, and local AI /
          language-model interpretation as part of the control stack.
        </p>

        <h2>Electronics &amp; power</h2>
        <p>
          As the robot got more complex, temporary breadboard wiring and loose
          connections became unreliable, so I taught myself PCB design to
          replace them, learning KiCad and working through grounding,
          connector placement, trace widths, power distribution, decoupling,
          and manufacturing along the way. Electrical distribution and PCB
          design were both areas I knew very little about before this project
          forced me to learn them.
        </p>

        <Photo
          src="/swayam-with-spookey.jpg"
          alt="Swayam Rathod giving two thumbs up next to Spookey, the white humanoid robot, at a showcase table with laptops"
          width={944}
          height={1440}
          caption="Me with Spookey at a showcase."
          narrow
        />

        <h2>How I approach it</h2>
        <p>
          I don&apos;t need to already know how to build something before
          starting it. I learn the concepts required to make it work, apply
          them, find the problems, and iterate. That&apos;s been the process
          for basically every part of Spookey, and it&apos;s how I approach
          engineering in general.
        </p>

        <Photo
          src="/spookey-blue-showcase.jpg"
          alt="Spookey standing beside a table with two laptops, the blue robot Blue and two small 3D-printed figures, with its control electronics on a chair"
          width={1600}
          height={901}
          caption="Spookey and Blue set up at a showcase, with Spookey's electronics on the chair."
        />

        <h2>Blue — a desk companion robot</h2>
        <p>
          Blue is a small, friendly robot I designed and 3D printed: a
          rounded body with white eyes and speaker grilles in the chest. It
          talks with you through a Python voice assistant I wrote, with a
          polite, slightly playful personality. Where Spookey is about
          movement and balance, Blue is about conversation and character.
        </p>

        <Photo
          src="/blue-robot.jpg"
          alt="Blue, a light blue 3D-printed robot with a round head, white eyes and speaker grilles, next to a laptop showing a chat with it"
          width={1000}
          height={1250}
          caption="Blue, with its conversation running on the laptop beside it."
          narrow
        />

        <h2>Jarvis — where it started</h2>
        <p>
          Jarvis was my first robot: a black 3D-printed humanoid with red
          lit eyes, planned out in sketches taped to the wall above my desk.
          It&apos;s where I first put CAD, printing and electronics together
          into one machine, and the lessons from it fed straight into
          Spookey.
        </p>

        <Photo
          src="/jarvis.jpg"
          alt="Jarvis, a black 3D-printed humanoid robot with glowing red eyes, standing on a desk in front of a wall with design sketches"
          width={800}
          height={1057}
          caption="Jarvis, my first robot."
          narrow
        />

        <h2>Other work</h2>
        <p>
          I&apos;ve also worked on a robotic arm mounted to a four-wheeled
          mobile platform as part of a team, contributing to CAD modeling,
          mechanical assembly, electrical layout, motor-driver integration,
          power distribution, alignment, testing, and team coordination.
          Beyond that, I&apos;ve designed a range of 3D-printable parts,
          including humanoid components, rover structures, and custom
          mechanical pieces, with design files shared on my GitHub.
        </p>

        <a
          className="btn"
          href="https://github.com/sway-r"
          target="_blank"
          rel="noopener noreferrer"
        >
          See project files on GitHub
        </a>
      </div>
    </div>
  );
}
