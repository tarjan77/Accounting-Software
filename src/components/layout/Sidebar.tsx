"use client";

import {
  Bell,
  BriefcaseBusiness,
  Clock3,
  CreditCard,
  FileBarChart,
  FileText,
  Gauge,
  HelpCircle,
  MoreHorizontal,
  ReceiptText,
  Settings,
  Star,
  Timer,
  Users,
  WalletCards
} from "lucide-react";

export type AppSection =
  | "dashboard"
  | "customers"
  | "quotes"
  | "invoices"
  | "reports"
  | "settings"
  | "notifications"
  | "expenses"
  | "payment-received"
  | "projects"
  | "timesheet"
  | "timer"
  | "support"
  | "rate";

const primaryNav = [
  { id: "dashboard", label: "Dashboard", icon: Gauge },
  { id: "customers", label: "Customers", icon: Users },
  { id: "quotes", label: "Quotes", icon: FileText },
  { id: "invoices", label: "Invoices", icon: ReceiptText }
] as const;

const moreNav = [
  { id: "reports", label: "Reports", icon: FileBarChart },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "expenses", label: "Expenses", icon: WalletCards },
  { id: "payment-received", label: "Payment Received", icon: CreditCard },
  { id: "projects", label: "Projects", icon: BriefcaseBusiness },
  { id: "timesheet", label: "Timesheet", icon: Clock3 },
  { id: "timer", label: "Timer", icon: Timer },
  { id: "support", label: "Help & Support", icon: HelpCircle },
  { id: "rate", label: "Rate Our App", icon: Star }
] as const;

export function Sidebar({
  activeSection,
  onSelect
}: {
  activeSection: AppSection;
  onSelect: (section: AppSection) => void;
}) {
  const renderItem = (item: (typeof primaryNav)[number] | (typeof moreNav)[number]) => {
    const Icon = item.icon;

    return (
      <button
        className={`nav-item ${activeSection === item.id ? "is-active" : ""}`}
        key={item.id}
        onClick={() => onSelect(item.id)}
        type="button"
      >
        <Icon aria-hidden="true" size={18} />
        <span>{item.label}</span>
      </button>
    );
  };

  return (
    <aside className="sidebar">
      <div className="brand-lockup">
        <div className="brand-mark">SC</div>
        <div>
          <strong>Shree Cleaning</strong>
          <span>Accounting</span>
        </div>
      </div>

      <nav className="nav-stack" aria-label="Primary navigation">
        {primaryNav.map(renderItem)}
      </nav>

      <div className="more-menu">
        <div className="more-label">
          <MoreHorizontal aria-hidden="true" size={16} />
          <span>More</span>
        </div>
        <nav className="nav-stack more-stack" aria-label="More navigation">
          {moreNav.map(renderItem)}
        </nav>
      </div>
    </aside>
  );
}
