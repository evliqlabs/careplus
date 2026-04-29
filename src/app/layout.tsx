import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CarePlus Medical Centre | Kandy, Sri Lanka",
  description:
    "Specialist-led private healthcare in the heart of Kandy. 20+ SLMC-registered doctors, 24/7 emergency care, modern diagnostics. Serving Central Province since 2005.",
  keywords: [
    "CarePlus Kandy",
    "private hospital Kandy",
    "medical centre Sri Lanka",
    "doctor channeling Kandy",
    "emergency care Central Province",
  ],
  openGraph: {
    title: "CarePlus Medical Centre | Kandy, Sri Lanka",
    description:
      "Compassionate, specialist-led healthcare in the heart of Kandy.",
    locale: "en_LK",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#087b77" />
        <meta name="color-scheme" content="light" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
