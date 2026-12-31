// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// The one place the public address lives.
// For a custom domain later: change this value and add public/CNAME with the domain.
const SITE = "https://parvthacker.github.io";

export default defineConfig({
  site: SITE,
  devToolbar: { enabled: false },
  // Fonts are downloaded at build time and served from this site (no Google Fonts requests).
  // On Apple devices the page uses the system fonts instead (San Francisco and New York),
  // so these two are what everyone else sees.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: ["400 700"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Helvetica Neue", "Arial", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "EB Garamond",
      cssVariable: "--font-garamond",
      weights: ["400 600"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
  ],
});
