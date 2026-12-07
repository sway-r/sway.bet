import { PROFILES } from "@/lib/person";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell">
        <span>© {year} Swayam Rathod</span>
        <span className="footer-links">
          <a href={PROFILES.linkedin} target="_blank" rel="me noopener noreferrer">
            LinkedIn
          </a>
          <a href={PROFILES.github} target="_blank" rel="me noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILES.instagram} target="_blank" rel="me noopener noreferrer">
            Instagram
          </a>
          <a href={PROFILES.swayform} target="_blank" rel="noopener noreferrer">
            SwayForm
          </a>
          <a href="mailto:swayamrathod2006@gmail.com">
            swayamrathod2006@gmail.com
          </a>
        </span>
      </div>
    </footer>
  );
}
