export default function BooksLayout({ children,
}: {
  children: React.ReactNode;
 }) {
  return (
    <section>
      <h2>Espace bibliothèque</h2>
      <label htmlFor="note" className="form-label">Note de lecture</label>
      <input id="note" type="text" className="form-control mb-3" />
      {children}
    </section>
  );
}