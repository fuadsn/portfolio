import SitePage from "@/components/SitePage";

export default function Work() {
  return (
    <SitePage section="work" title="Work · Fuad Sanin">
      <div className="comet" aria-hidden="true" />
      <main className="inner work-main" id="main">
        <h1 className="outline-title">Work</h1>
        <section className="work-section">
          <h2>Product Engineer</h2>
          <p className="meta"><a href="https://hoomans.co">Hoomans</a> · June 2025–present</p>
          <ul className="duties">
            <li>Maintaining the <a href="https://kissa.app/">Kissa</a> mobile app.</li>
            <li>Building web apps such as <a href="https://parvara.com/">Parvara</a> and <a href="https://www.aiimpactcommons.global/">AI Impact Commons</a>.</li>
          </ul>
        </section>
        <section className="work-section">
          <h2>Education</h2>
          <p>BSc in Data Science<br /><span className="meta">IIT Madras · First Year</span></p>
        </section>
        <section className="work-section">
          <h2>Skills</h2>
          <dl className="skills">
            <div><dt>Languages</dt><dd>Python, TypeScript, JavaScript, Dart</dd></div>
            <div><dt>Frameworks</dt><dd>React, Next.js, React Router, Flutter</dd></div>
            <div><dt>Specializations</dt><dd>Full-stack web development, cross-platform mobile development, API design, UI/UX implementation</dd></div>
          </dl>
        </section>
      </main>
      <footer className="art-credit">
        <a href="https://kingkrule.bandcamp.com/album/the-ooz">
          Album cover: The OOZ <span className="artist">— King Krule</span>
        </a>
      </footer>
    </SitePage>
  );
}
