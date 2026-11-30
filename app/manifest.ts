import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rebin Youssef — Full-stack developer",
    short_name: "Rebin Youssef",
    start_url: "/",
    display: "browser",
    background_color: "#fdf8f6",
    theme_color: "#fe6e68",
    icons: [
      { src: "/branding/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/branding/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/branding/ry-mark.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
