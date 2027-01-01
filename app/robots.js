export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://shopzy.netlify.app/sitemap.xml",
  };
}
