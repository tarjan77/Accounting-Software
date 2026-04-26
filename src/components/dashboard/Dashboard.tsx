"use client";

import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { AlertsPanel } from "./AlertsPanel";
import { FinancialChart } from "./FinancialChart";
import { ReceivablesSummary } from "./ReceivablesSummary";
import { RecentActivityFeed } from "./RecentActivityFeed";
import { formatCurrency } from "@/lib/formatters";
import {
  selectFinancialSeries,
  useAccountingStore
} from "@/store/accounting-store";

export function Dashboard() {
  const timeframe = useAccountingStore((state) => state.selectedTimeframe);
  const invoices = useAccountingStore((state) => state.invoices);
  const currency = useAccountingStore((state) => state.preferences.currency);
  const data = selectFinancialSeries(timeframe);

  const income = data.reduce((sum, point) => sum + point.income, 0);
  const expenditure = data.reduce((sum, point) => sum + point.expenditure, 0);
  const paid = invoices
    .filter((invoice) => invoice.status === "paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const margin = income - expenditure;

  return (
    <section className="content-section dashboard-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Advanced dashboard</span>
          <h1>Financial overview</h1>
          <p>
            Invoice risk, cash movement, receivables, and activity for Shree
            Cleaning.
          </p>
        </div>
      </div>

      <div className="metric-grid">
        <article className="metric-card">
          <span className="metric-icon income">
            <ArrowUpRight aria-hidden="true" size={18} />
          </span>
          <div>
            <small>Income</small>
            <strong>{formatCurrency(income, currency)}</strong>
          </div>
        </article>
        <article className="metric-card">
          <span className="metric-icon spend">
            <ArrowDownRight aria-hidden="true" size={18} />
          </span>
          <div>
            <small>Expenditure</small>
            <strong>{formatCurrency(expenditure, currency)}</strong>
          </div>
        </article>
        <article className="metric-card">
          <span className="metric-icon paid">
            <Wallet aria-hidden="true" size={18} />
          </span>
          <div>
            <small>Payments received</small>
            <strong>{formatCurrency(paid, currency)}</strong>
          </div>
        </article>
        <article className="metric-card">
          <span className="metric-icon margin">
            <ArrowUpRight aria-hidden="true" size={18} />
          </span>
          <div>
            <small>Operating margin</small>
            <strong>{formatCurrency(margin, currency)}</strong>
          </div>
        </article>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <AlertsPanel />
          <FinancialChart />
        </div>
        <div className="dashboard-side">
          <ReceivablesSummary />
          <RecentActivityFeed />
        </div>
      </div>
    </section>
  );
}
