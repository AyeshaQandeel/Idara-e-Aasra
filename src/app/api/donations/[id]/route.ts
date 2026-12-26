import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const row = db
    .prepare("SELECT * FROM donations WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;

  if (!row) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...row,
    timeline: JSON.parse((row.timeline as string) || "[]"),
  });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  db.prepare("DELETE FROM donations WHERE id = ?").run(id);
  return NextResponse.json({ deleted: true });
}