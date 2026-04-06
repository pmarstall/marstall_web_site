import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-5xl font-bold text-stone-800 mb-4 tracking-tight">
          The Marstall Family
        </h1>
        <p className="text-stone-500 text-lg mb-10">
          A private space for our family to share memories, plan adventures, and
          stay connected.
        </p>
        <Link
          href="/family"
          className="inline-block bg-stone-800 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-stone-700 transition-colors"
        >
          Family Area →
        </Link>
      </div>
    </main>
  );
}
