import type { Plugin } from "vite";
import { config } from "./src/config";
import { pageMetadata, pagePaths, siteUrl, type PagePath } from "./src/seo";

function escape(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderPage(template: string, path: PagePath) {
  const page = pageMetadata(path);
  const title = escape(page.title);
  const description = escape(page.description);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${page.url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${page.url}">`,
    '<meta property="og:site_name" content="Charan B Portfolio">',
    '<meta property="og:type" content="website">',
    `<meta property="og:image" content="${siteUrl}/images/charan_about_color.webp">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script id="page-schema" type="application/ld+json">${JSON.stringify(page.structuredData).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n  ");
  const projects = config.projects.map(p =>
    `<article><h2>${escape(p.title)}</h2><p>${escape(p.description)}</p></article>`
  ).join("\n");
  const content = path === "/"
    ? `<h1>Charan B Portfolio · XR Developer</h1><p>${escape(config.about.description[0])}</p><p>${escape(config.about.description[1])}</p><a href="/myworks">Explore my XR, AI and computer vision projects</a>`
    : `<h1>Projects by Charan B</h1>${projects}<a href="/">About Charan B</a>`;
  return template.replace("<!--page-head-->", head)
    .replace("<!--page-content-->", `<main>${content}</main>`);
}

export function portfolioPages(): Plugin {
  return {
    name: "portfolio-pages",
    transformIndexHtml(html, context) {
      if (context.server) {
        const path = context.originalUrl?.split("?")[0].replace(/\/$/, "");
        return renderPage(html, path === "/myworks" ? "/myworks" : "/");
      }
      return html;
    },
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const index = bundle["index.html"];
        if (index?.type !== "asset" || typeof index.source !== "string")
          throw new Error("Missing portfolio HTML template");
        const template = index.source;
        index.source = renderPage(template, "/");
        this.emitFile({ type: "asset", fileName: "myworks.html", source: renderPage(template, "/myworks") });
        const urls = pagePaths.map(path => `<url><loc>${siteUrl}${path}</loc></url>`).join("\n");
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
        this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n` });
      },
    },
  };
}
