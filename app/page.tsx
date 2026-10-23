import { site } from "@/config/site";

export default function Home() {
  return (
    <main className= "flex flex-1 flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold">{site.name}</h1>
    </main>
  );
}