import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { portfolio } from "../content/portfolio";
import { FinishingMotion } from "../components/finishing-motion";

export const metadata: Metadata = {
  title: { default: portfolio.nickname + " — " + portfolio.name, template: "%s — " + portfolio.nickname },
  description: "Aisyah Apriliani Putri — Computer Engineering undergraduate, web and GIS enthusiast, community leader, MC, and moderator.",
};

const themeScript = `try {
  const saved = localStorage.getItem("aprilia-theme") ?? localStorage.getItem("caca-theme");
  document.documentElement.dataset.theme = saved === "dark" ? "dark" : "light";
} catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <FinishingMotion />
        <footer className="shell footer">
          <span className="wordmark">{portfolio.nickname}</span>
          <span>{portfolio.name}</span>
          {portfolio.social.map(link => <a key={link.url} href={link.url}>{link.label}</a>)}
        </footer>
      </body>
    </html>
  );
}
