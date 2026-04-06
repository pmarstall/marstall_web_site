import { auth } from "@/auth";
import Link from "next/link";

export default async function FamilyHome() {
  const session = await auth();

  return (
    <div>
      <h1 className="text-3xl font-bold text-stone-800 mb-2">
        Welcome, {session?.user?.name?.split(" ")[0]}!
      </h1>
      <p className="text-stone-500 mb-8">What would you like to do today?</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/family/photos"
          className="group block rounded-xl bg-white border border-stone-200 p-6 hover:border-stone-400 hover:shadow-md transition-all"
        >
          <div className="text-4xl mb-3">📷</div>
          <h2 className="text-xl font-semibold text-stone-800 mb-1 group-hover:text-stone-600">
            Family Photos
          </h2>
          <p className="text-stone-500 text-sm">
            Browse our shared Google Photos albums.
          </p>
        </Link>

        <Link
          href="/family/vacation"
          className="group block rounded-xl bg-white border border-stone-200 p-6 hover:border-stone-400 hover:shadow-md transition-all"
        >
          <div className="text-4xl mb-3">🗺️</div>
          <h2 className="text-xl font-semibold text-stone-800 mb-1 group-hover:text-stone-600">
            Vacation Planning
          </h2>
          <p className="text-stone-500 text-sm">
            View trips, meal plans, and itineraries.
          </p>
        </Link>
      </div>
    </div>
  );
}
