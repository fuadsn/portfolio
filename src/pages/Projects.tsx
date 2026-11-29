import SitePage from "@/components/SitePage";

export default function Projects() {
  return (
    <SitePage section="projects" title="Projects · Fuad Sanin">
      <div className="comet" aria-hidden="true" />
      <main className="inner projects-main" id="main">
        <h1 className="outline-title">Projects</h1>
        <dl className="project-list">
          <div><dt><a href="https://github.com/fuadsn/archeologist">Archeologist</a></dt><dd>Shows how a function changed across Git commits.</dd></div>
          <div><dt><a href="https://github.com/fuadsn/metis">Metis</a></dt><dd>Finds recurring problems in online discussions and links to the evidence.</dd></div>
          <div><dt><a href="https://github.com/fuadsn/athena">Athena</a></dt><dd>Checks trial requests against policies in a knowledge graph.</dd></div>
          <div><dt><a href="https://github.com/fuadsn/calico">Calico</a></dt><dd>Uses an Android camera to count workout reps offline.</dd></div>
        </dl>
        <p className="more-projects"><a href="https://github.com/fuadsn?tab=repositories">More on GitHub</a></p>
        <section className="toolkit">
          <h2>Toolkit</h2>
          <dl className="skills">
            <div><dt>Areas</dt><dd>On-device vision, voice interfaces, developer tools, knowledge graphs</dd></div>
            <div><dt>Frameworks</dt><dd>Jetpack Compose, Flutter, React, Next.js</dd></div>
            <div><dt>Languages</dt><dd>Kotlin, Python, TypeScript, JavaScript, Dart</dd></div>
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
