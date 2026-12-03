// Link-preview image (WhatsApp, Facebook, X). Previews need a full URL, so update
// SITE_URL here if the site moves to its own domain.
export const SITE_URL = "https://green-yard.idlesfinx.workers.dev";

export const ogImageMeta = [
  { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: "Green Yard: indoor & outdoor plants, order on WhatsApp" },
  { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
];
