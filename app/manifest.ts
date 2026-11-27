import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PeptideMX",
    short_name: "PeptideMX",
    description: "Información científica sobre péptidos y GLP-1 en México.",
    start_url: "/",
    display: "standalone",
    background_color: "#070D17",
    theme_color: "#070D17",
    lang: "es-MX",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
