import "./globals.css";

export const metadata = {
  title: "Supperclub — Recipes for the everyday table",
  description:
    "A thoughtfully gathered collection of good things to cook, from quick weeknight dinners to slow Sunday favorites."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
