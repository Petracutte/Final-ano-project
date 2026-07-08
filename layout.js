import "./globals.css";

export const metadata = {
  title: "Opal Commerce Chat",
  description: "AI e-commerce chatbot for English, Pidgin, and Igbo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
