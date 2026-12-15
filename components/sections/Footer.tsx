import { behanceUrl, linkedinUrl } from "./links";

const link =
  "rounded-control hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between"
    >
      <p>© 2026 Alla Kulykova</p>
      <nav aria-label="Profiles">
        <ul className="flex flex-col gap-4 md:flex-row md:gap-6">
          <li>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={behanceUrl} target="_blank" rel="noopener noreferrer" className={link}>
              Behance
            </a>
          </li>
        </ul>
      </nav>
      <a href="#home" className={link}>
        Back to top ↑
      </a>
    </footer>
  );
}
