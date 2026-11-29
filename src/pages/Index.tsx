import SitePage from "@/components/SitePage";

export default function Index() {
  return (
    <SitePage section="home" title="Fuad Sanin">
      <div className="shore" aria-hidden="true" />
      <main id="main" className="home-main">
        <h1 className="outline-title">Fuad Sanin</h1>
        <p className="where">
          Kerala, India<br />
          Currently @ <a className="employer" href="https://hoomans.co">Hoomans.co</a>
        </p>
        <p className="intro">Wanted to build things.<br />Didn’t know how, so I learned.</p>
        <div className="contact">
          <a href="https://github.com/fuadsn">GitHub</a>
          <a href="mailto:fuadsanin2665@gmail.com">Email</a>
        </div>
      </main>
      <footer className="art-credit">
        <a href="https://midairthief.bandcamp.com/album/crumbling">
          Album cover: Crumbling <span className="artist">— Mid-Air Thief</span>
        </a>
      </footer>
    </SitePage>
  );
}
