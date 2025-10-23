import { useSearchParams, Link } from "react-router-dom";

export default function Resultados() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";

  return (
    <section>
      <h1>Resultados</h1>
      <p>Búsqueda: <strong>{q}</strong></p>
      <Link to="/apunte/abc123">Ir a Ficha de ejemplo</Link>
    </section>
  );
}
