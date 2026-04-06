import { getTrips, Trip } from "@/lib/sheets";
import Link from "next/link";
import { NewTripButton } from "./NewTripForm";

function TripCard({ trip }: { trip: Trip }) {
  const slug = encodeURIComponent(trip.name);
  return (
    <div className="rounded-xl bg-white border border-stone-200 p-6 hover:border-stone-400 hover:shadow-md transition-all">
      <h2 className="text-xl font-semibold text-stone-800 mb-1">{trip.name}</h2>
      <p className="text-stone-500 text-sm mb-1">
        📍 {trip.destination}
        {trip.startDate && (
          <span className="ml-3">
            🗓️ {trip.startDate}
            {trip.endDate && ` – ${trip.endDate}`}
          </span>
        )}
      </p>
      {trip.description && (
        <p className="text-stone-600 text-sm mt-2 mb-4">{trip.description}</p>
      )}
      <div className="flex gap-3 mt-4">
        <Link
          href={`/family/vacation/${slug}/itinerary`}
          className="text-sm bg-stone-800 text-white px-4 py-1.5 rounded-lg hover:bg-stone-700 transition-colors"
        >
          Itinerary
        </Link>
        <Link
          href={`/family/vacation/${slug}/meals`}
          className="text-sm border border-stone-300 text-stone-700 px-4 py-1.5 rounded-lg hover:bg-stone-100 transition-colors"
        >
          Meal Plan
        </Link>
      </div>
    </div>
  );
}

export default async function VacationPage() {
  let trips: Trip[] = [];
  let error: string | null = null;

  try {
    trips = await getTrips();
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
    console.error(e);
  }

  return (
    <div>
      <div className="flex items-start justify-between mb-2">
        <h1 className="text-3xl font-bold text-stone-800">Vacation Planning</h1>
        <NewTripButton />
      </div>
      <p className="text-stone-500 mb-8">
        Trips, itineraries, and meal plans pulled from our Google Sheet.
      </p>

      {error ? (
        <div className="rounded-xl border border-dashed border-amber-300 bg-amber-50 p-8 text-center">
          <p className="text-amber-700 text-sm">{error}</p>
        </div>
      ) : trips.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-400 text-sm">
            No trips found. Add rows to the &ldquo;Trips&rdquo; sheet tab.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {trips.map((trip) => (
            <TripCard key={trip.name} trip={trip} />
          ))}
        </div>
      )}
    </div>
  );
}
