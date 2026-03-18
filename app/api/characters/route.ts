export async function GET() {
  // const res = await fetch("http://ccdb.hemiola.com/characters/string/水");

  // if (!res.ok) {
  // return Response.json({ error: "External API failed" }, { status: 500 })
  // }

  // const data = await res.json()

  // return Response.json(data)

  const res = await fetch("https://v2.jokeapi.dev/joke/Any")

  console.log("STATUS:", res.status)

  const text = await res.text()

  console.log("BODY:", text)

  
}