export const metadata = {
  title: "Resume — Swayam Rathod",
  alternates: { canonical: "/resume" },
};

const skillGroups = [
  {
    name: "CAD & Fabrication",
    items: ["SolidWorks", "Fusion 360", "AutoCAD", "3D Printing"],
  },
  {
    name: "Robotics & Simulation",
    items: ["ROS 2", "Gazebo", "NVIDIA Isaac Sim", "URDF", "Servo Control"],
  },
  {
    name: "Electronics",
    items: ["Raspberry Pi", "Arduino", "EasyEDA", "Sensor Integration"],
  },
  {
    name: "Programming & Data",
    items: ["Python", "C++", "Java", "Advanced Excel"],
  },
];

export default function Resume() {
  return (
    <div className="shell wide page">
      <header className="page-head">
        <p className="eyebrow">Resume</p>
        <h1>Resume</h1>
        <p className="lede">
          The short version of everything on this site, laid out resume-style.
          Read it here, or use the PDF.
        </p>

        <div className="resume-actions">
          <a
            className="btn"
            href="/Swayam_Rathod_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open PDF
          </a>
          <a className="link" href="/Swayam_Rathod_Resume.pdf" download>
            Download PDF
          </a>
        </div>

        <p className="resume-contact">
          (404) 910-6857 ·{" "}
          <a href="mailto:swayamrathod2006@gmail.com">
            swayamrathod2006@gmail.com
          </a>{" "}
          ·{" "}
          <a
            href="https://linkedin.com/in/swayam-rathod"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>{" "}
          ·{" "}
          <a
            href="https://github.com/sway-r"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </p>
      </header>
      <div className="page-body">
        <h2>Education</h2>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">
              Georgia Institute of Technology
            </div>
            <div className="resume-entry-date">Expected graduation Dec 2028</div>
          </div>
          <div className="resume-entry-where">B.S. in Physics</div>
        </div>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">Georgia State University</div>
            <div className="resume-entry-date">Expected transfer Fall 2027</div>
          </div>
          <div className="resume-entry-where">
            B.S. in Physics · GPA 4.02/4.00
          </div>
          <div>Concentration: Computer Science · President's List, Fall 2026</div>
        </div>

        <h2>Technical Skills</h2>
        {skillGroups.map((group) => (
          <div className="resume-entry" key={group.name}>
            <div className="resume-entry-where">{group.name}</div>
            <div>
              {group.items.map((skill) => (
                <span className="pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}

        <h2>Work Experience</h2>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">
              Founder &amp; Head of Business Operations
            </div>
            <div className="resume-entry-date">Apr 2026 – Present</div>
          </div>
          <div className="resume-entry-where">SwayForm LLC</div>
          <ul>
            <li>
              Founded an educational robotics startup building humanoid robots
              and STEM learning tools; lead 9 contributors across engineering,
              curriculum, and outreach teams.
            </li>
            <li>
              Direct school outreach and business development, presenting
              products and meeting with school principals and district leaders
              about potential partnerships.
            </li>
          </ul>
        </div>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">
              CAD &amp; Mechanical Engineering
            </div>
            <div className="resume-entry-date">Apr 2026 – Nov 2026</div>
          </div>
          <div className="resume-entry-where">SwayForm LLC</div>
          <ul>
            <li>
              Designed custom humanoid robot assemblies in Fusion 360,
              including a newly engineered 2-DoF shoulder mechanism with fully
              concealed servos.
            </li>
            <li>
              Designed the robot&apos;s power and servo circuitry to operate
              within maximum current limits, sourced rated components, and
              designed a custom PCB in EasyEDA.
            </li>
          </ul>
        </div>

        <h2>Engineering Projects</h2>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">
              Humanoid Robot for Dynamic Motion &amp; AI Control
            </div>
            <div className="resume-entry-date">Jan 2025 – Apr 2026</div>
          </div>
          <ul>
            <li>
              Developed a design for a 4&apos;5&quot; bipedal humanoid robot
              using servo actuation and IMU feedback for pitch and roll
              correction.
            </li>
            <li>
              Designed a ROS 2 architecture combining motion control, local
              LLM interpretation, and sensor-based adaptation.
            </li>
          </ul>
        </div>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">
              Robotic Arm on a Four-Wheeled Mobile Platform
            </div>
            <div className="resume-entry-date">Dec 2025 – Mar 2026</div>
          </div>
          <ul>
            <li>
              Led CAD modeling and contributed to mechanical alignment,
              motor-driver integration, and power distribution layout.
            </li>
            <li>
              Supported system assembly, testing, and team coordination to
              validate platform operation.
            </li>
          </ul>
        </div>

        <h2>Leadership Experience</h2>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">
              Mechatronics Head, Robotics Club
            </div>
            <div className="resume-entry-date">Sep 2026 – Present</div>
          </div>
          <div className="resume-entry-where">Georgia State University</div>
          <ul>
            <li>
              Led BattleBots competition teams through mechanical design,
              electronics integration, prototyping, and preparation.
            </li>
          </ul>
        </div>
        <div className="resume-entry">
          <div className="resume-entry-head">
            <div className="resume-entry-title">
              Founder &amp; President, Engineering Club
            </div>
            <div className="resume-entry-date">Jan 2026 – May 2026</div>
          </div>
          <div className="resume-entry-where">Gwinnett Technical College</div>
          <ul>
            <li>
              Led mechanical, electrical, and programming teams in hands-on
              engineering projects and prototype development.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
