import { NextResponse } from "next/server";
import crypto from "node:crypto";
import db from "@/lib/db";

function generateDonationId(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `IA-${year}-${suffix}`;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = (searchParams.get("email") || "").trim().toLowerCase();

    const rows = (
      email
        ? db
            .prepare(
              "SELECT * FROM donations WHERE LOWER(donorEmail) = ? ORDER BY createdAt DESC"
            )
            .all(email)
        : db.prepare("SELECT * FROM donations ORDER BY createdAt DESC").all()
    ) as Record<string, unknown>[];

    const donations = rows.map((row) => ({
      ...row,
      timeline: JSON.parse((row.timeline as string) || "[]"),
    }));

    return NextResponse.json(donations);
  } catch (error) {
    console.error("GET /api/donations error:", error);
    return NextResponse.json(
      { error: "Failed to fetch donations" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const donorEmail = (body.donorEmail || "").trim().toLowerCase();
    const createdAt = new Date().toISOString();
    const timeline = Array.isArray(body.timeline) ? body.timeline : [];

    let id = typeof body.id === "string" && body.id.trim() ? body.id.trim() : generateDonationId();

    const exists = db.prepare("SELECT 1 FROM donations WHERE id = ?").get(id);
    if (exists) {
      id = generateDonationId();
    }

    const record = {
      ...body,
      id,
      donorEmail,
      quantity: Number(body.quantity) || 1,
      status: body.status || "Scheduled",
      area: body.area || "",
      address: body.address || "",
      description: body.description || "",
      timeline,
      createdAt,
    };

    db.prepare(`
      INSERT INTO donations (
        id, donorEmail, title, category, quantity, condition, city, area,
        address, pickupDate, timeWindow, status, description, timeline, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      record.id,
      record.donorEmail,
      record.title,
      record.category,
      record.quantity,
      record.condition,
      record.city,
      record.area,
      record.address,
      record.pickupDate,
      record.timeWindow,
      record.status,
      record.description,
      JSON.stringify(record.timeline),
      record.createdAt
    );

    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    console.error("POST /api/donations error:", error);
    return NextResponse.json(
      { error: "Failed to create donation" },
      { status: 500 }
    );
  }
}

