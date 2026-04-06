"use client";

import { useActionState, useState } from "react";
import {
  addItineraryItemAction,
  AddItineraryItemState,
} from "./actions";

const initialState: AddItineraryItemState = {};

export function NewItineraryItemButton({ tripName }: { tripName: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(
    addItineraryItemAction,
    initialState
  );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-sm bg-stone-800 text-white px-4 py-2 rounded-lg hover:bg-stone-700 transition-colors"
      >
        + Add Item
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 shadow-xl">
            <h2 className="text-xl font-semibold text-stone-800 mb-4">
              Add Itinerary Item
            </h2>
            <form action={action} className="flex flex-col gap-4">
              <input type="hidden" name="tripName" value={tripName} />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Day
                  </label>
                  <input
                    name="day"
                    placeholder="e.g. Day 1"
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Time
                  </label>
                  <input
                    name="time"
                    placeholder="e.g. 9:00 AM"
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Activity <span className="text-red-500">*</span>
                </label>
                <input
                  name="activity"
                  required
                  placeholder="e.g. Snorkeling at Molokini Crater"
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Location
                </label>
                <input
                  name="location"
                  placeholder="e.g. Maui, Hawaii"
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Notes
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Any additional details..."
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 resize-none"
                />
              </div>

              {state.error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {state.error}
                </p>
              )}

              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  disabled={pending}
                  className="flex-1 bg-stone-800 text-white py-2 rounded-lg text-sm font-medium hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {pending ? "Saving…" : "Save Item"}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 border border-stone-300 text-stone-700 py-2 rounded-lg text-sm font-medium hover:bg-stone-100 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
