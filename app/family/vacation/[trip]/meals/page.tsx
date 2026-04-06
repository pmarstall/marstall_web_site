import { getMealPlan } from "@/lib/sheets";
import Link from "next/link";

export default async function MealsPage({
  params,
}: {
  params: Promise<{ trip: string }>;
}) {
  const { trip: tripSlug } = await params;
  const tripName = decodeURIComponent(tripSlug);
  const meals = await getMealPlan(tripName);

  return (
    <div>
      <Link
        href="/family/vacation"
        className="text-sm text-stone-500 hover:text-stone-800 mb-6 inline-block"
      >
        ← Back to trips
      </Link>
      <h1 className="text-3xl font-bold text-stone-800 mb-2">{tripName}</h1>
      <h2 className="text-lg text-stone-500 mb-8">Meal Plan</h2>

      {meals.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-400 text-sm">
            No meal plan found. Add rows to the &ldquo;{tripName} - Meals&rdquo;
            sheet tab.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {meals.map((meal, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-stone-200 px-6 py-5"
            >
              <h3 className="font-semibold text-stone-800 mb-3">{meal.day}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-stone-400 block mb-0.5">Breakfast</span>
                  <span className="text-stone-700">
                    {meal.breakfast || "—"}
                  </span>
                </div>
                <div>
                  <span className="text-stone-400 block mb-0.5">Lunch</span>
                  <span className="text-stone-700">{meal.lunch || "—"}</span>
                </div>
                <div>
                  <span className="text-stone-400 block mb-0.5">Dinner</span>
                  <span className="text-stone-700">{meal.dinner || "—"}</span>
                </div>
              </div>
              {meal.notes && (
                <p className="text-stone-400 text-xs mt-3">{meal.notes}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
