"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/formatters";
import { useAccountingStore } from "@/store/accounting-store";

export function ReceivablesSummary() {
  const invoices = useAccountingStore((state) => state.invoices);
  const currency = useAccountingStore((state) => state.preferences.currency);

  const totalReceivable = invoices
    .filter((invoice) => invoice.status === "unpaid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const overdue = invoices
    .filter((invoice) => invoice.status === "unpaid" && invoice.dueDate < "2026-04-26")
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const notYetDue = Math.max(totalReceivable - overdue, 0);

  const data = [
    { name: "Overdue", value: overdue, color: "#cf3f3f" },
    { name: "Due soon", value: notYetDue, color: "#2f6fed" }
  ];

  return (
    <section className="panel receivable-panel">
      <div className="panel-heading">
        <div>
          <Badge tone="amber">Receivables</Badge>
          <h2>Accounts Receivable</h2>
        </div>
      </div>

      <div className="receivable-body">
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={56}
                outerRadius={78}
                paddingAngle={4}
              >
                {data.map((entry) => (
                  <Cell fill={entry.color} key={entry.name} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: unknown) =>
                  formatCurrency(Number(value), currency)
                }
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center">
            <span>Total</span>
            <strong>{formatCurrency(totalReceivable, currency)}</strong>
          </div>
        </div>

        <div className="receivable-legend">
          {data.map((entry) => (
            <div key={entry.name}>
              <i style={{ background: entry.color }} />
              <span>{entry.name}</span>
              <strong>{formatCurrency(entry.value, currency)}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
