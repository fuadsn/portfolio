import { useLayoutEffect, type ReactNode } from "react";
import { NavLink } from "react-router-dom";

type Section = "home" | "work" | "blog";

const themeColors: Record<Section, string> = {
  home: "#82aab0",
  work: "#40589e",
  blog: "#504975",
};

const sections: Section[] = ["home", "work", "blog"];

type SitePageProps = {
  section: Section;
  title: string;
  children: ReactNode;
  post?: boolean;
};

export default function SitePage({ section, title, children, post = false }: SitePageProps) {
  useLayoutEffect(() => {
    document.title = title;
    document.body.classList.add(section);
    if (post) document.body.classList.add("post");
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (favicon) favicon.href = `/assets/${section}-star.svg`;
    if (themeColor) themeColor.content = themeColors[section];

    return () => {
      document.body.classList.remove(section);
      if (post) document.body.classList.remove("post");
      document.title = "Fuad Sanin";
      if (favicon) favicon.href = "/assets/home-star.svg";
      if (themeColor) themeColor.content = themeColors.home;
    };
  }, [section, title, post]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }}>
        <defs>
          <filter id="worn-ink" x="-3%" y="-6%" width="106%" height="112%">
            <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.5" />
          </filter>
        </defs>
      </svg>
      <div className="page">
        <header className="masthead">
          <nav aria-label="Main navigation">
            {sections.filter((item) => item !== "home" || section !== "home").map((item) => (
              <NavLink key={item} to={item === "home" ? "/" : `/${item}`} end>~{item}</NavLink>
            ))}
          </nav>
        </header>
        {children}
      </div>
    </>
  );
}

export function PaintingCredit() {
  return (
    <footer className="art-credit">
      <a href="https://artsandculture.google.com/asset/waterloo-bridge-sunlight-effect-claude-monet/cAFOLUd_F83fWw?hl=en">
        Artwork: Waterloo Bridge, Sunlight Effect <span className="artist">— Claude Monet</span>
      </a>
    </footer>
  );
}
