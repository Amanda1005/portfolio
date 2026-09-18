import { site } from "@/data/content";

const links = [
  { href: "#focus", label: "What I do" },
  { href: "#projects", label: "Projects" },
  { href: "#technical", label: "Technical work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Rail() {
  return (
    <header className="rail">
      <div>
        <a href="#top" className="rail__name" style={{ textDecoration: "none", color: "inherit" }}>
          {site.name}
        </a>
        <nav>
          <ul className="rail__nav">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="rail__foot">Sydney, Australia</p>
    </header>
  );
}
