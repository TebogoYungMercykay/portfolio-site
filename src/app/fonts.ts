import localFont from "next/font/local";

export const poppins = localFont({
  src: [
    { path: "../../public/fonts/poppins/Poppins-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/poppins/Poppins-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/poppins/Poppins-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/poppins/Poppins-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const montserrat = localFont({
  src: [
    { path: "../../public/fonts/montserrat/Montserrat-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/montserrat/Montserrat-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/montserrat/Montserrat-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/montserrat/Montserrat-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

/** Self-hosted, like the others: builds need no network. */
export const mono = localFont({
  src: [
    { path: "../../public/fonts/jetbrains-mono/JetBrainsMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/jetbrains-mono/JetBrainsMono-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});
