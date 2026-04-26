import { Badge } from "@/components/ui/Badge";

const labels: Record<string, string> = {
  reports: "Reports",
  notifications: "Notifications",
  expenses: "Expenses",
  "payment-received": "Payment Received",
  projects: "Projects",
  timesheet: "Timesheet",
  timer: "Timer",
  support: "Help & Support",
  rate: "Rate Our App"
};

export function FeaturePlaceholder({ section }: { section: string }) {
  return (
    <section className="content-section">
      <div className="section-heading">
        <div>
          <Badge tone="blue">More</Badge>
          <h1>{labels[section] ?? "Module"}</h1>
          <p>
            A focused workspace for finance operations, approvals, and service
            records.
          </p>
        </div>
      </div>
      <div className="placeholder-panel">
        <span>Workspace</span>
        <strong>{labels[section] ?? "Module"}</strong>
      </div>
    </section>
  );
}
