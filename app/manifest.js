export default function manifest() {
  return {
    id: "/",
    name: "8085 Timing Lab",
    short_name: "8085 Lab",
    description: "Explore Intel 8085 instruction timing diagrams one T-state at a time.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#f4f3ef",
    theme_color: "#18211d",
    categories: ["education", "developer tools", "utilities"],
    icons: [
      {
        src: "/icons/app-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/app-icon-maskable.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Open visualizer",
        short_name: "Visualizer",
        description: "Create and inspect an 8085 timing diagram",
        url: "/visualizer",
        icons: [{ src: "/icons/app-icon.svg", sizes: "any", type: "image/svg+xml" }],
      },
      {
        name: "Browse instructions",
        short_name: "Instructions",
        description: "Browse the documented 8085 instruction set",
        url: "/instructions",
        icons: [{ src: "/icons/app-icon.svg", sizes: "any", type: "image/svg+xml" }],
      },
    ],
  };
}
