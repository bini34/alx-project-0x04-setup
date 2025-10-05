import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <Link href="/counter-app" className="text-blue-600 underline text-xl">
        Counter App
      </Link>
    </main>
  );
}
