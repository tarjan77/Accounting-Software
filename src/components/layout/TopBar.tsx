"use client";

import { Bell, Search, Settings } from "lucide-react";
import { initials } from "@/lib/formatters";
import { useAccountingStore } from "@/store/accounting-store";
import type { AppSection } from "./Sidebar";

export function TopBar({
  onOpenSettings
}: {
  onOpenSettings: (section: AppSection) => void;
}) {
  const activeOrganization = useAccountingStore(
    (state) => state.activeOrganization
  );
  const ownerName = activeOrganization.ownerName;

  return (
    <header className="topbar">
      <div className="topbar-title">
        <span>{activeOrganization.name}</span>
        <strong>Finance Command Center</strong>
      </div>

      <label className="search-field">
        <Search aria-hidden="true" size={17} />
        <input placeholder="Search invoices, customers, quotes" />
      </label>

      <div className="topbar-actions">
        <button className="icon-button" type="button" aria-label="Notifications">
          <Bell aria-hidden="true" size={18} />
        </button>
        <button
          className="icon-button"
          onClick={() => onOpenSettings("settings")}
          type="button"
          aria-label="Settings"
        >
          <Settings aria-hidden="true" size={18} />
        </button>
        <div className="owner-chip">
          <span>{initials(ownerName)}</span>
          <div>
            <strong>{ownerName}</strong>
            <small>Account owner</small>
          </div>
        </div>
      </div>
    </header>
  );
}
