import Link from "next/link";
import Photo from "@/components/Photo";

export const metadata = {
  title: "SwayForm — Swayam Rathod",
  alternates: { canonical: "/swayform" },
};

export default function SwayForm() {
  return (
    <div className="shell wide page">
      <header className="page-head">
        <p className="eyebrow">SwayForm</p>
        <h1>Why I built SwayForm</h1>
        <p className="lede">
          Students hear about AI and robotics constantly, but most never get
          to build, program, troubleshoot, and understand a real robotic
          system before college. I started SwayForm to close that gap.
        </p>
      </header>
      <div className="page-body">
        <Photo
          src="/s2-classroom.jpg"
          alt="The white S2 humanoid robot on a cart in front of a classroom screen showing a coding puzzle"
          width={1319}
          height={1274}
          caption="S2, the SwayForm classroom robot, at a school demo."
        />

        <p>
          Building{" "}
          <Link className="link" href="/projects">
            Spookey
          </Link>
          , my own humanoid robot, taught me firsthand how much is actually
          involved in getting a robot to move, sense, and respond, and how
          little of that most students ever get to touch. SwayForm grew out
          of wanting to hand that experience to more people, earlier.
        </p>

        <p>
          I founded SwayForm to bring hands-on robotics and AI to middle and high
          schools. Students write Python in guided labs and see their code
          move a simulated humanoid or a physical classroom robot.
        </p>

        <blockquote>
          &ldquo;What I cannot create, I do not understand.&rdquo; — Richard
          Feynman
        </blockquote>

        <p>
          That idea is the whole premise behind SwayForm. Reading about
          robotics and automation isn&apos;t the same as building and
          debugging it yourself, and I don&apos;t think students should be
          left behind by the tools that are going to shape the next decade of
          work. Kids who get hands-on with robotics early are in a much
          better position to end up guiding these systems later, instead of
          just reacting to them.
        </p>

        <h2>What it is</h2>
        <p>
          Students use the online learning portal to work through labs and
          practice in simulation. For a physical run, their code goes through
          automated checks and teacher approval before the onboard Raspberry
          Pi executes it using ROS 2.
        </p>

        <Photo
          src="/portal-wave-lab.jpg"
          alt="The SwayForm learning portal with a lesson on the left, a code editor on the right and a simulated robot waving below it"
          width={2000}
          height={1250}
          caption="A lab in the learning portal: the lesson, the code editor and the simulation side by side."
        />

        <p>
          I also designed around affordability: replacement 3D-printed parts
          cost under $20, so a classroom robot doesn&apos;t become unusable
          after the first broken part.
        </p>

        <div>
          <span className="pill">ROS 2 + Python</span>
          <span className="pill">Upper-body humanoid</span>
          <span className="pill">Classroom simulation</span>
          <span className="pill">Built for classrooms</span>
        </div>

        <h2>What it&apos;s for</h2>
        <p>
          The goal is simple: bring real robotics into every classroom. Not a
          watered-down kit, and not a lecture about robots: an actual machine
          students can build, program, and understand. I want the people who
          grow up with this technology to be confident around it, not
          intimidated by it. The future gets built by people who understand
          the systems shaping it, and that understanding has to start
          somewhere hands-on.
        </p>

        <p>
          I registered SwayForm LLC in Georgia in July 2026. Our free
          eight-week pilot gives schools access to the learning portal and
          simulation.
        </p>

        <Photo
          src="/sim-classroom.jpg"
          alt="A simulated classroom with the S2 robot at a desk in front of a whiteboard that reads Wave Lab"
          width={2508}
          height={760}
          caption="The simulated classroom, where students try their code before it reaches a real robot."
        />

        <p>
          Hypepotamus wrote about SwayForm in December 2026:{" "}
          <a
            className="link"
            href="https://www.hypepotamus.com/swayform-robotics-atlanta-startup/"
            target="_blank"
            rel="noopener noreferrer"
          >
            He Built Robots in High School. Now This GSU Student Wants To Teach
            More Metro Atlanta Students Robotics In Their Classrooms.
          </a>
        </p>

        <a
          className="btn"
          href="https://swayform.net"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit swayform.net
        </a>
      </div>
    </div>
  );
}
