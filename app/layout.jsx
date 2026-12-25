import "./globals.css";

export const metadata = {
  title: "Pankaj Kumar Sah | Aspiring Data Analyst",
  description:
    "Portfolio of Pankaj Kumar Sah, an aspiring Data Analyst pursuing MCA at K.R. Mangalam University.",
  keywords: [
    "Pankaj Kumar Sah",
    "Data Analyst",
    "SQL",
    "Excel",
    "Python",
    "Power BI",
    "Gurugram"
  ],
  openGraph: {
    title: "Pankaj Kumar Sah | Aspiring Data Analyst",
    description: "Turning raw data into meaningful business insights.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
