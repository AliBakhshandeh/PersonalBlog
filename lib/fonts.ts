import localFont from "next/font/local";

export const aliYekanBakh = localFont({
  src: [
    {
      path: "../fonts/yekan/AliYekanBakh-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../fonts/yekan/AliYekanBakh-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/yekan/AliYekanBakh-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/yekan/AliYekanBakh-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-ali-yekan",
  display: "swap",
});
