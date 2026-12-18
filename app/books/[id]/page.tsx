import Link from "next/link";
import { notFound } from "next/navigation";
import { books } from "@/data/books";
import Retour from "@/components/Retour";

export default async function FicheLivre({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = books.find((b) => b.id === id);

  if (!book) {
    notFound();
  }

  return (
    <>
      <h1>{book.titre}</h1>
      <p>Auteur : {book.auteur}</p>
      <p>Genre : {book.genre}</p>
      <Retour />
      <Link className="btn btn-link" href="/books">Catalogue</Link>
    </>
  );
}