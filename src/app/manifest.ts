import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Loopr — Set it. Forget it. Drive clean.",
    short_name: "Loopr",
    description:
      "Hyperlocal car care marketplace for gated societies — on-demand washes or a subscription on quiet auto-pilot.",
    start_url: "/",
    display: "standalone",
    background_color: "#14161A",
    theme_color: "#14161A",
    icons: [
      {
        src: "/icon-192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-192",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
