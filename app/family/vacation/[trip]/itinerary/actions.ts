"use server";

import { auth } from "@/auth";
import { addItineraryItem } from "@/lib/sheets";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type AddItineraryItemState = { error?: string };

export async function addItineraryItemAction(
  _prevState: AddItineraryItemState,
  formData: FormData
): Promise<AddItineraryItemState> {
  const session = await auth();
  if (!session?.user) return { error: "Not authorized." };

  const tripName = (formData.get("tripName") as string | null)?.trim() ?? "";
  const day = (formData.get("day") as string | null)?.trim() ?? "";
  const time = (formData.get("time") as string | null)?.trim() ?? "";
  const activity = (formData.get("activity") as string | null)?.trim() ?? "";
  const location = (formData.get("location") as string | null)?.trim() ?? "";
  const notes = (formData.get("notes") as string | null)?.trim() ?? "";

  if (!activity) return { error: "Activity is required." };

  try {
    await addItineraryItem(tripName, { day, time, activity, location, notes });
  } catch (e) {
    return { error: e instanceof Error ? e.message : String(e) };
  }

  revalidatePath(`/family/vacation/${encodeURIComponent(tripName)}/itinerary`);
  redirect(`/family/vacation/${encodeURIComponent(tripName)}/itinerary`);
}
