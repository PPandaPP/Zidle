export async function GET() {
  const res = await fetch("http://ccdb.hemiola.com/characters");

  const data = await res.json();

  return Response.json(data);
}