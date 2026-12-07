import { SITE_URL } from "@/lib/person";

const pages = ["", "/about", "/projects", "/swayform", "/resume", "/contact"];

export default function sitemap() {
  return pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
