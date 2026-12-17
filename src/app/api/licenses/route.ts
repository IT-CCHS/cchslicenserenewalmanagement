import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const licenses = await sql`
      SELECT
        l.id,
        l.license_no,
        l.application_hosting,
        l.application_version,
        l.licenser,
        l.total_users,
        l.purpose_of_use,
        l.plan_term,
        l.yearly_renewal_schedule,
        l.monthly_renewal_schedule,
        l.renewal_status,
        COUNT(ul.id)::int AS assigned_users
      FROM licenses l
      LEFT JOIN user_licenses ul ON ul.license_id = l.id
      GROUP BY l.id
      ORDER BY l.license_no ASC
    `;

    const [counts] = await sql`
      SELECT
        (SELECT COUNT(*)::int FROM departments) AS departments_count,
        (SELECT COUNT(*)::int FROM licenses) AS licenses_count,
        (SELECT COUNT(*)::int FROM users) AS users_count,
        (SELECT COUNT(*)::int FROM user_licenses) AS assignments_count
    `;

    return NextResponse.json({ licenses, counts });
  } catch (error) {
    console.error("Failed to fetch licenses:", error);
    return NextResponse.json(
      { error: "Failed to load license data" },
      { status: 500 }
    );
  }
}
