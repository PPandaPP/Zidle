
export default async function Home() {
  const res = await fetch("https://v2.jokeapi.dev/joke/Any");
  const data = await res.json();

  // The API can return either a single-part or two-part joke
  const joke =
    data.type === "single"
      ? data.joke
      : `${data.setup} ${data.delivery}`;

  return (
    <div>
      <h1>Here's a joke for you!</h1>
      <p>{joke}</p>
    </div>
  );
}
