import Link from "next/link";
import { books } from "@/data/books";

export default function Catalogue() {
  return (
    <>
      <h1>Catalogue des livres</h1>
      <p>Choisissez un livre pour afficher sa fiche.</p>
      <ul className="list-group">
        {books.map((book) => (
          <li key={book.id} className="list-group-item">
            <a href={`/books/${book.id}`}>{book.titre}</a> – {book.auteur}
          </li>
        ))}
      </ul>
    </>
  );
}