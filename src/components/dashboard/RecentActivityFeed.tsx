"use client";

import {
  CheckCircle2,
  FileText,
  ReceiptText,
  Settings2,
  UserRound
} from "lucide-react";
import { formatCurrency } from "@/lib/formatters";
import { useAccountingStore } from "@/store/accounting-store";
import type { ActivityKind } from "@/types/accounting";

const icons: Record<ActivityKind, typeof CheckCircle2> = {
  payment: CheckCircle2,
  quote: FileText,
  invoice: ReceiptText,
  customer: UserRound,
  system: Settings2
};

export function RecentActivityFeed() {
  const activities = useAccountingStore((state) => state.activities);
  const currency = useAccountingStore((state) => state.preferences.currency);

  return (
    <section className="panel activity-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Activity</span>
          <h2>Recent Transactions</h2>
        </div>
      </div>
      <div className="activity-feed">
        {activities.slice(0, 6).map((activity) => {
          const Icon = icons[activity.kind];
          return (
            <article className="activity-item" key={activity.id}>
              <span className={`activity-icon activity-${activity.kind}`}>
                <Icon aria-hidden="true" size={16} />
              </span>
              <div>
                <strong>{activity.title}</strong>
                <span>{activity.description}</span>
              </div>
              {activity.amount ? (
                <b>{formatCurrency(activity.amount, currency)}</b>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
