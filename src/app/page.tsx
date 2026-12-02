import { SITE } from "@/lib/constants";

export default function HomePage() {
  return (
    <main className="container section">
      <h1>{SITE.name}</h1>
      <p>{SITE.tagline}</p>
    </main>
  );
}
