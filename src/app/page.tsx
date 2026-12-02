import { SITE } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="container section">
      <h1>{SITE.name}</h1>
      <p>{SITE.tagline}</p>
    </div>
  );
}
