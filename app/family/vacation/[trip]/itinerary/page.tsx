import { getItinerary } from "@/lib/sheets";
import Link from "next/link";
import { NewItineraryItemButton } from "./NewItineraryItemForm";

export default async function ItineraryPage({
  params,
}: {
  params: Promise<{ trip: string }>;
}) {
  const { trip: tripSlug } = await params;
  const tripName = decodeURIComponent(tripSlug);
  const items = await getItinerary(tripName);

  // Group by day
  const byDay = items.reduce<Record<string, typeof items>>((acc, item) => {
    const key = item.day || "Unscheduled";
    acc[key] = acc[key] ?? [];
    acc[key].push(item);
    return acc;
  }, {});

  return (
    <div>
      <Link
        href="/family/vacation"
        className="text-sm text-stone-500 hover:text-stone-800 mb-6 inline-block"
      >
        ← Back to trips
      </Link>
      <div className="flex items-start justify-between mb-2">
        <h1 className="text-3xl font-bold text-stone-800">{tripName}</h1>
        <NewItineraryItemButton tripName={tripName} />
      </div>
      <h2 className="text-lg text-stone-500 mb-8">Itinerary</h2>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-400 text-sm">
            No itinerary items found. Add rows to the &ldquo;{tripName} -
            Itinerary&rdquo; sheet tab.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(byDay).map(([day, dayItems]) => (
            <div key={day}>
              <h3 className="text-base font-semibold text-stone-700 border-b border-stone-200 pb-2 mb-4">
                {day}
              </h3>
              <div className="space-y-3">
                {dayItems.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 bg-white rounded-lg border border-stone-200 px-5 py-4"
                  >
                    {item.time && (
                      <span className="text-stone-400 text-sm w-16 shrink-0 pt-0.5">
                        {item.time}
                      </span>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-stone-800">
                        {item.activity}
                      </p>
                      {item.location && (
                        <p className="text-stone-500 text-sm">
                          📍 {item.location}
                        </p>
                      )}
                      {item.notes && (
                        <p className="text-stone-400 text-sm mt-1">
                          {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
