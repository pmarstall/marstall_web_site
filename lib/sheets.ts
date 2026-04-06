import { google } from "googleapis";

function getAuth(write = false) {
  const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON!);
  return new google.auth.GoogleAuth({
    credentials,
    scopes: [
      write
        ? "https://www.googleapis.com/auth/spreadsheets"
        : "https://www.googleapis.com/auth/spreadsheets.readonly",
    ],
  });
}

export interface Trip {
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface MealPlan {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  notes: string;
}

export interface ItineraryItem {
  day: string;
  time: string;
  activity: string;
  location: string;
  notes: string;
}

/** Reads rows from a named sheet tab, returns array of objects keyed by header row. */
async function readSheet(
  spreadsheetId: string,
  range: string
): Promise<Record<string, string>[]> {
  const auth = getAuth(false);
  const sheets = google.sheets({ version: "v4", auth });
  const res = await sheets.spreadsheets.values.get({ spreadsheetId, range });
  const rows = res.data.values ?? [];
  if (rows.length < 2) return [];
  const [headers, ...dataRows] = rows;
  return dataRows.map((row) =>
    Object.fromEntries(headers.map((h: string, i: number) => [h, row[i] ?? ""]))
  );
}

export async function getTrips(): Promise<Trip[]> {
  const spreadsheetId = process.env.VACATION_SHEET_ID!;
  const rows = await readSheet(spreadsheetId, "Trips!A:F");
  return rows.map((r) => ({
    name: r["Name"] ?? "",
    destination: r["Destination"] ?? "",
    startDate: r["Start Date"] ?? "",
    endDate: r["End Date"] ?? "",
    description: r["Description"] ?? "",
  }));
}

export async function getMealPlan(tripName: string): Promise<MealPlan[]> {
  const spreadsheetId = process.env.VACATION_SHEET_ID!;
  const rows = await readSheet(spreadsheetId, `${tripName} - Meals!A:F`);
  return rows.map((r) => ({
    day: r["Day"] ?? "",
    breakfast: r["Breakfast"] ?? "",
    lunch: r["Lunch"] ?? "",
    dinner: r["Dinner"] ?? "",
    notes: r["Notes"] ?? "",
  }));
}

export async function getItinerary(tripName: string): Promise<ItineraryItem[]> {
  const spreadsheetId = process.env.VACATION_SHEET_ID!;
  const rows = await readSheet(spreadsheetId, `${tripName} - Itinerary!A:F`);
  return rows.map((r) => ({
    day: r["Day"] ?? "",
    time: r["Time"] ?? "",
    activity: r["Activity"] ?? "",
    location: r["Location"] ?? "",
    notes: r["Notes"] ?? "",
  }));
}

/** Appends a new row to the "{tripName} - Itinerary" sheet tab. */
export async function addItineraryItem(
  tripName: string,
  item: ItineraryItem
): Promise<void> {
  const spreadsheetId = process.env.VACATION_SHEET_ID!;
  const auth = getAuth(true);
  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${tripName} - Itinerary!A:E`,
    valueInputOption: "RAW",
    requestBody: {
      values: [
        [item.day, item.time, item.activity, item.location, item.notes],
      ],
    },
  });
}

/** Creates a new trip: appends a row to "Trips" and adds Meals + Itinerary tabs. */
export async function createTrip(trip: Trip): Promise<void> {
  const spreadsheetId = process.env.VACATION_SHEET_ID!;
  const auth = getAuth(true);
  const sheets = google.sheets({ version: "v4", auth });

  // 1. Add the two new sheet tabs
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        { addSheet: { properties: { title: `${trip.name} - Meals` } } },
        { addSheet: { properties: { title: `${trip.name} - Itinerary` } } },
      ],
    },
  });

  // 2. Write headers to both new tabs
  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId,
    requestBody: {
      valueInputOption: "RAW",
      data: [
        {
          range: `${trip.name} - Meals!A1:E1`,
          values: [["Day", "Breakfast", "Lunch", "Dinner", "Notes"]],
        },
        {
          range: `${trip.name} - Itinerary!A1:E1`,
          values: [["Day", "Time", "Activity", "Location", "Notes"]],
        },
      ],
    },
  });

  // 3. Append the trip row to the Trips sheet (columns: Name, Destination, Start Date, End Date, Description)
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Trips!A:E",
    valueInputOption: "RAW",
    requestBody: {
      values: [
        [
          trip.name,
          trip.destination,
          trip.startDate,
          trip.endDate,
          trip.description,
        ],
      ],
    },
  });
}
