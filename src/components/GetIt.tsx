// Plain <a>: a full load makes /go count as its own page view, which is how "Get mine" is measured.
export default function GetIt({ id, label = "Get mine" }: { id: string; label?: string }) {
  return (
    <a href={`/go/${id}`} className="btn">
      {label}
    </a>
  );
}
