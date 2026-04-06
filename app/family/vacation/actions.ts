"use server";

import { auth } from "@/auth";
import { createTrip } from "@/lib/sheets";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type CreateTripState = { error?: string };

export async function createTripAction(
  _prevState: CreateTripState,
  formData: FormData
): Promise<CreateTripState> {
  const session = await auth();
  if (!session?.user) return { error: "Not authorized." };

  const name = (formData.get("name") as string | null)?.trim() ?? "";
  const destination =
    (formData.get("destination") as string | null)?.trim() ?? "";
  const startDate = (formData.get("startDate") as string | null)?.trim() ?? "";
  const endDate = (formData.get("endDate") as string | null)?.trim() ?? "";
  const description =
    (formData.get("description") as string | null)?.trim() ?? "";

  if (!name) return { error: "Trip name is required." };
  if (!destination) return { error: "Destination is required." };

  try {
    await createTrip({ name, destination, startDate, endDate, description });
  } catch (e) {
    return { error: e instanceof Error ? e.message : String(e) };
  }

  revalidatePath("/family/vacation");
  redirect("/family/vacation");
}
