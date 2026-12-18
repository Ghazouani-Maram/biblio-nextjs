import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Bibliothèque du campus",
  description: "Catalogue des livres du campus",
};

export default function RootLayout({ children,
}: {
  children: React.ReactNode;
  }) {
  return (
    <html lang="fr">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
        />
      </head>
      <body>
        <Navbar />
        <main className="container py-4">{children}</main>
      </body>
    </html>
  );
}