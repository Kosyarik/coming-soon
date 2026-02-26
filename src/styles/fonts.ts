import localFont from "next/font/local";
import { Inter } from "next/font/google";

export const ilaLogo = localFont({
  src: "../fonts/ilalogo-regular-webfont.woff2",
  variable: "--font-ila-logo",
  display: "swap",
});

export const ilaSans = localFont({
  src: [
    {
      path: "../fonts/ilasans-light-webfont.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/ilasans-lightitalic-webfont.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../fonts/ilasans-regular-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/ilasans-regularitalic-webfont.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/ilasans-bold-webfont.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/ilasans-bolditalic-webfont.woff2",
      weight: "700",
      style: "italic",
    },
    {
      path: "../fonts/ilasans-heavy-webfont.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../fonts/ilasans-heavyitalic-webfont.woff2",
      weight: "800",
      style: "italic",
    },
  ],
  variable: "--font-ila-sans",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
