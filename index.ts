/// <reference path="./types.d.ts" />

const plugin: TulipPlugin = {
  name: "sitemap",

  generatePages(ctx: BuildContext): GeneratedPage[] {
    let urls = "";
    for (let i = 0; i < ctx.pages.length; i++) {
      let page = ctx.pages[i];
      let loc = ctx.site.base_url + "/" + page.slug;
      urls += "  <url><loc>" + loc + "</loc></url>\n";
    }

    let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    sitemap += urls;
    sitemap += "</urlset>";

    return [{ path: "sitemap.xml", content: sitemap }];
  },
};

export default plugin;
