import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarthak Shaw — Software Developer Portfolio",
    short_name: "Sarthak Shaw",
    description:
      "Portfolio of Sarthak Shaw, aspiring Software Developer and B.Tech CSBS student at Academy of Technology (MAKAUT), Hooghly, West Bengal, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#08090A",
    theme_color: "#08090A",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
