import { NextResponse } from "next/server";

export async function GET() {
  try {
    console.log(
      "[v0] Server: Returning demo ARGO float data for Indian Ocean region..."
    );

    // Demo ARGO floats concentrated in Indian Ocean region
    const demoFloats = [
      {
        id: "4902916",
        lat: -10.5,
        lng: 65.2,
        platform: "4902916",
        date: "2024-01-15",
        cycle: 245,
      },
      {
        id: "4902917",
        lat: -15.3,
        lng: 72.8,
        platform: "4902917",
        date: "2024-01-14",
        cycle: 189,
      },
      {
        id: "4902918",
        lat: -8.7,
        lng: 58.4,
        platform: "4902918",
        date: "2024-01-13",
        cycle: 312,
      },
      {
        id: "4902919",
        lat: -20.1,
        lng: 67.9,
        platform: "4902919",
        date: "2024-01-12",
        cycle: 156,
      },
      {
        id: "4902920",
        lat: -5.2,
        lng: 73.1,
        platform: "4902920",
        date: "2024-01-11",
        cycle: 278,
      },
      {
        id: "4902921",
        lat: -12.8,
        lng: 60.5,
        platform: "4902921",
        date: "2024-01-10",
        cycle: 198,
      },
      {
        id: "4902922",
        lat: -18.4,
        lng: 75.3,
        platform: "4902922",
        date: "2024-01-09",
        cycle: 334,
      },
      {
        id: "4902923",
        lat: -6.9,
        lng: 55.7,
        platform: "4902923",
        date: "2024-01-08",
        cycle: 167,
      },
      {
        id: "4902924",
        lat: -22.5,
        lng: 69.8,
        platform: "4902924",
        date: "2024-01-07",
        cycle: 289,
      },
      {
        id: "4902925",
        lat: -3.1,
        lng: 78.2,
        platform: "4902925",
        date: "2024-01-06",
        cycle: 145,
      },
      {
        id: "4902926",
        lat: -16.7,
        lng: 63.4,
        platform: "4902926",
        date: "2024-01-05",
        cycle: 203,
      },
      {
        id: "4902927",
        lat: -11.2,
        lng: 70.6,
        platform: "4902927",
        date: "2024-01-04",
        cycle: 178,
      },
      {
        id: "4902928",
        lat: -25.8,
        lng: 57.9,
        platform: "4902928",
        date: "2024-01-03",
        cycle: 256,
      },
      {
        id: "4902929",
        lat: -7.4,
        lng: 76.1,
        platform: "4902929",
        date: "2024-01-02",
        cycle: 134,
      },
      {
        id: "4902930",
        lat: -19.6,
        lng: 64.8,
        platform: "4902930",
        date: "2024-01-01",
        cycle: 189,
      },
      {
        id: "4902931",
        lat: -13.5,
        lng: 68.9,
        platform: "4902931",
        date: "2023-12-31",
        cycle: 167,
      },
      {
        id: "4902932",
        lat: -9.8,
        lng: 62.1,
        platform: "4902932",
        date: "2023-12-30",
        cycle: 223,
      },
      {
        id: "4902933",
        lat: -17.2,
        lng: 74.5,
        platform: "4902933",
        date: "2023-12-29",
        cycle: 145,
      },
      {
        id: "4902934",
        lat: -4.6,
        lng: 56.8,
        platform: "4902934",
        date: "2023-12-28",
        cycle: 298,
      },
      {
        id: "4902935",
        lat: -21.9,
        lng: 71.3,
        platform: "4902935",
        date: "2023-12-27",
        cycle: 176,
      },
    ];

    console.log(
      "[v0] Server: Successfully returning",
      demoFloats.length,
      "demo floats"
    );
    return NextResponse.json(demoFloats);
  } catch (error) {
    console.error("[v0] Server: Error returning demo data:", error);
    return NextResponse.json(
      { error: "Failed to return demo float data" },
      { status: 500 }
    );
  }
}
