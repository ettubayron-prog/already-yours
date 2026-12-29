// Plain <a>: a full load makes /go count as its own page view, which is how "Get mine" is measured.
export default function GetIt({ id }: { id: string }) {
  return (
    <a href={`/go/${id}`} className="btn">
      Get mine
    </a>
  );
}
