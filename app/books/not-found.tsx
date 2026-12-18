import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Livre introuvable</h1>
      <Link href="/books">Retour au catalogue</Link>
    </>
  );
}