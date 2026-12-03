import "../styles.css";

export const metadata = {
  title: {
    default: "8085 Timing Lab",
    template: "%s · 8085 Timing Lab",
  },
  description: "Interactive Intel 8085 instruction timing diagram visualizer",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
    { media: "(prefers-color-scheme: dark)", color: "#101713" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
