"use client";

import { useState } from "react";
import { CustomerManagement } from "@/components/customers/CustomerManagement";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { InvoicingReconciliation } from "@/components/invoices/InvoicingReconciliation";
import { QuotesModule } from "@/components/quotes/QuotesModule";
import { SettingsPanel } from "@/components/settings/SettingsPanel";
import { FeaturePlaceholder } from "./FeaturePlaceholder";
import { Sidebar, type AppSection } from "./Sidebar";
import { TopBar } from "./TopBar";

export function AppShell() {
  const [activeSection, setActiveSection] = useState<AppSection>("dashboard");

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "customers":
        return <CustomerManagement />;
      case "quotes":
        return <QuotesModule />;
      case "invoices":
        return <InvoicingReconciliation />;
      case "settings":
        return <SettingsPanel />;
      default:
        return <FeaturePlaceholder section={activeSection} />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar activeSection={activeSection} onSelect={setActiveSection} />
      <div className="workspace">
        <TopBar onOpenSettings={setActiveSection} />
        <main className="main-surface">{renderSection()}</main>
      </div>
    </div>
  );
}
