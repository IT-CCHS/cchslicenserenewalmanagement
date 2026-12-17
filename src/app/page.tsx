import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

type LicenseRow = {
  id: number;
  license_no: string;
  application_hosting: string;
  application_version: string | null;
  licenser: string | null;
  total_users: number;
  purpose_of_use: string | null;
  plan_term: string | null;
  yearly_renewal_schedule: string | null;
  monthly_renewal_schedule: string | null;
  renewal_status: string;
  assigned_users: number;
};

export default async function HomePage() {
  const rows = (await sql`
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
  `) as LicenseRow[];

  return (
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "32px 20px" }}>
      <h1 style={{ margin: "0 0 8px", fontSize: 28 }}>CCHS License Tracker</h1>
      <p style={{ margin: "0 0 24px", color: "#475569" }}>
        Live software licenses and renewal schedules from Neon Postgres.
      </p>

      <div style={{ overflowX: "auto", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>License No</th>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>Application / Hosting</th>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>Version</th>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>Licenser</th>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>Plan</th>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>Renewal Date</th>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>Assigned / Total</th>
              <th style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const schedule = row.yearly_renewal_schedule || row.monthly_renewal_schedule || "-";
              return (
                <tr key={row.id}>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0", fontWeight: 600 }}>
                    {row.license_no}
                  </td>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>
                    <div>{row.application_hosting}</div>
                    {row.purpose_of_use ? (
                      <div style={{ fontSize: 12, color: "#64748b" }}>{row.purpose_of_use}</div>
                    ) : null}
                  </td>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>
                    {row.application_version || "-"}
                  </td>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>
                    {row.licenser || "-"}
                  </td>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>
                    {row.plan_term || "-"}
                  </td>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>{schedule}</td>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>
                    {row.assigned_users} / {row.total_users}
                  </td>
                  <td style={{ padding: "12px 14px", borderBottom: "1px solid #e2e8f0" }}>
                    {row.renewal_status}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
