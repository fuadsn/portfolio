import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { parseFrontmatter } from "../src/lib/frontmatter";

type Entry = { slug: string; title: string; excerpt: string; route: string };
const artworkCredit = "Artwork: Valtari — Sigur Rós";

async function entries(root: string): Promise<Entry[]> {
  const dir = path.join(root, "src/content/blog");
  const posts = await Promise.all((await readdir(dir)).filter(name => name.endsWith(".md")).map(async name => {
    const slug = name.slice(0, -3);
    const { data } = parseFrontmatter(await readFile(path.join(dir, name), "utf8"));
    return { slug, title: data.title ?? slug, excerpt: data.excerpt ?? "", route: "/blog/" + encodeURIComponent(slug) + "/" };
  }));
  return [{ slug: "", title: "Blog", excerpt: "Writing by Fuad Sanin.", route: "/blog/" }, ...posts];
}

async function coverRenderer(root: string) {
  const assets = path.join(root, "public/assets");
  GlobalFonts.registerFromPath(path.join(assets, "mono.woff"), "Portfolio Mono");
  const [art, grain] = await Promise.all(["valtari.webp", "paper.png"].map(name => loadImage(path.join(assets, name))));
  return (title: string, story: boolean) => {
    const width = story ? 1080 : 1200;
    const height = story ? 1920 : 630;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext("2d");
    const left = story ? 80 : 54;
    const coverSize = story ? 920 : 630;
    ctx.fillStyle = "#e5e5d0";
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = .12;
    ctx.fillStyle = ctx.createPattern(grain, "repeat")!;
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    ctx.drawImage(art, story ? left : width - coverSize, story ? 650 : 0, coverSize, coverSize);
    ctx.fillStyle = "#594b59";
    ctx.font = (story ? 34 : 25) + 'px "Portfolio Mono"';
    ctx.fillText("Fuad Sanin", left, story ? 260 : 85);
    ctx.font = (story ? 25 : 18) + 'px "Portfolio Mono"';
    ctx.fillText(artworkCredit, left, story ? 1635 : 573);

    const maxWidth = story ? 920 : 470;
    const maxHeight = story ? 298 : 358;
    let size = story ? 78 : 60;
    let lines: string[];
    do {
      ctx.font = size + 'px "Portfolio Mono"';
      lines = [""];
      for (const word of title.split(/\s+/u)) {
        const last = lines.length - 1;
        const next = lines[last] ? lines[last] + " " + word : word;
        if (lines[last] && ctx.measureText(next).width > maxWidth) lines.push(word);
        else lines[last] = next;
      }
      if (size <= 12 || (lines.length * size * 1.13 <= maxHeight && lines.every(line => ctx.measureText(line).width <= maxWidth))) break;
      size -= 2;
    } while (true);
    ctx.fillStyle = "#303327";
    const leading = size * 1.13;
    const firstLine = (story ? 478 : 315) - (lines.length - 1) * leading / 2 + size * .32;
    lines.forEach((line, index) => ctx.fillText(line, left, firstLine + index * leading, maxWidth));
    return canvas.toBuffer("image/jpeg", 90);
  };
}

function imagePath(entry: Entry, format: "story" | "link") {
  return "/blog-covers/" + (entry.slug ? encodeURIComponent(entry.slug) + "/" : "") + format + ".jpg";
}

function sharingHead(entry: Entry, origin: string) {
  const image = new URL(imagePath(entry, "link"), origin).href;
  const url = new URL(entry.route, origin).href;
  const alt = entry.title + " by Fuad Sanin, beside the green seascape from Valtari by Sigur Rós.";
  const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const values = {
    "og:type": entry.slug ? "article" : "website", "og:title": entry.title, "og:description": entry.excerpt,
    "og:site_name": "Fuad Sanin", "og:url": url, "og:image": image, "og:image:type": "image/jpeg",
    "og:image:width": "1200", "og:image:height": "630", "og:image:alt": alt,
    "twitter:card": "summary_large_image", "twitter:title": entry.title, "twitter:description": entry.excerpt,
    "twitter:image": image, "twitter:image:alt": alt,
  };
  const tags = Object.entries(values).map(([key, value]) => {
    const attr = key.startsWith("og:") ? "property" : "name";
    return '<meta ' + attr + '="' + key + '" content="' + escape(value) + '" />';
  });
  return ['<title>' + escape(entry.title) + ' · Fuad Sanin</title>',
    '<meta name="description" content="' + escape(entry.excerpt) + '" />', ...tags].join("\n    ");
}

export function blogSharing(): Plugin {
  let config: ResolvedConfig;
  const origin = process.env.SITE_ORIGIN || (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? "https://" + process.env.VERCEL_URL : "https://fuadsan.in");
  return {
    name: "blog-sharing",
    configResolved(value) { config = value; },
    configureServer(server) {
      const render = coverRenderer(config.root);
      server.middlewares.use("/blog-covers", async (req, res, next) => {
        try {
          const url = new URL(req.url || "/", "http://localhost");
          const format = url.pathname.endsWith("/story.jpg") ? "story" : "link";
          const match = (await entries(config.root)).find(post =>
            imagePath(post, format) === "/blog-covers" + url.pathname && (post.slug || format === "link"));
          if (!match) return next();
          res.setHeader("Content-Type", "image/jpeg");
          res.end((await render)(match.title, format === "story"));
        } catch (error) { next(error); }
      });
    },
    async writeBundle() {
      const out = path.resolve(config.root, config.build.outDir);
      const shell = await readFile(path.join(out, "index.html"), "utf8");
      const render = await coverRenderer(config.root);
      for (const entry of await entries(config.root)) {
        const dir = path.join(out, "blog", entry.slug);
        const covers = path.join(out, "blog-covers", entry.slug);
        await Promise.all([mkdir(dir, { recursive: true }), mkdir(covers, { recursive: true })]);
        const html = shell.replace(/<meta name="description"[^>]*>/, "")
          .replace(/<title>[^<]*<\/title>/, () => sharingHead(entry, origin));
        await writeFile(path.join(dir, "index.html"), html);
        await writeFile(path.join(covers, "link.jpg"), render(entry.title, false));
        if (entry.slug) await writeFile(path.join(covers, "story.jpg"), render(entry.title, true));
      }
    },
  };
}
