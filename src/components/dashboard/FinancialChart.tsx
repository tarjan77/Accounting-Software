"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { formatCurrency } from "@/lib/formatters";
import {
  selectFinancialSeries,
  useAccountingStore
} from "@/store/accounting-store";
import type { Timeframe } from "@/types/accounting";

const timeframeOptions = [
  { value: "last-month", label: "Last Month" },
  { value: "3-months", label: "3 Months" },
  { value: "1-year", label: "1 Year" }
] satisfies { value: Timeframe; label: string }[];

export function FinancialChart() {
  const timeframe = useAccountingStore((state) => state.selectedTimeframe);
  const setTimeframe = useAccountingStore((state) => state.setTimeframe);
  const currency = useAccountingStore((state) => state.preferences.currency);
  const data = selectFinancialSeries(timeframe);

  return (
    <section className="panel chart-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Financial charts</span>
          <h2>Income vs. Expenditure</h2>
        </div>
        <SegmentedControl
          label="Financial timeframe"
          options={timeframeOptions}
          value={timeframe}
          onChange={setTimeframe}
        />
      </div>

      <div className="chart-frame">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#1d8f67" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#1d8f67" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="spendGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#b45f06" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#b45f06" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#dbe2dc" strokeDasharray="4 4" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#667085", fontSize: 12 }}
            />
            <YAxis
              tickFormatter={(value) => `$${Number(value) / 1000}k`}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#667085", fontSize: 12 }}
            />
            <Tooltip
              formatter={(value: unknown) =>
                formatCurrency(Number(value), currency)
              }
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #d7ded8",
                boxShadow: "0 12px 28px rgba(18, 32, 24, 0.12)"
              }}
            />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#1d8f67"
              strokeWidth={3}
              fill="url(#incomeGradient)"
              name="Income"
            />
            <Area
              type="monotone"
              dataKey="expenditure"
              stroke="#b45f06"
              strokeWidth={3}
              fill="url(#spendGradient)"
              name="Expenditure"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
