import "../styles.css";

export const metadata = {
  title: {
    default: "8085 Timing Lab",
    template: "%s · 8085 Timing Lab",
  },
  description: "Interactive Intel 8085 instruction timing diagram visualizer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
