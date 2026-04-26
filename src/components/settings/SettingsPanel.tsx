"use client";

import { useState } from "react";
import {
  CreditCard,
  FilePenLine,
  Lock,
  Paintbrush,
  Plus,
  ShieldCheck,
  Smartphone,
  Trash2,
  Upload,
  Users
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { useAccountingStore } from "@/store/accounting-store";
import type { Preferences } from "@/types/accounting";

type SettingsSection =
  | "organization"
  | "preferences"
  | "users"
  | "modules"
  | "payments"
  | "security";

type BooleanPreference =
  | "discountsEnabled"
  | "shippingChargesEnabled"
  | "taxInclusivePricing"
  | "senderVerified";

const settingsNav = [
  { id: "organization", label: "Organization Profile", icon: FilePenLine },
  { id: "preferences", label: "Preferences", icon: Paintbrush },
  { id: "users", label: "User Management", icon: Users },
  { id: "modules", label: "Modules", icon: FilePenLine },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "security", label: "Security", icon: ShieldCheck }
] as const;

const preferenceToggles: { key: BooleanPreference; label: string }[] = [
  { key: "discountsEnabled", label: "Discounts" },
  { key: "shippingChargesEnabled", label: "Shipping charges" },
  { key: "taxInclusivePricing", label: "Tax inclusive pricing" },
  { key: "senderVerified", label: "Sender verified" }
];

export function SettingsPanel() {
  const [active, setActive] = useState<SettingsSection>("organization");
  const activeOrganization = useAccountingStore(
    (state) => state.activeOrganization
  );
  const organizations = useAccountingStore((state) => state.organizations);
  const switchOrganization = useAccountingStore(
    (state) => state.switchOrganization
  );
  const preferences = useAccountingStore((state) => state.preferences);
  const updatePreferences = useAccountingStore(
    (state) => state.updatePreferences
  );
  const teamMembers = useAccountingStore((state) => state.teamMembers);
  const addTeamMember = useAccountingStore((state) => state.addTeamMember);
  const removeTeamMember = useAccountingStore(
    (state) => state.removeTeamMember
  );

  const updatePreference = <K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ) => updatePreferences({ [key]: value } as Partial<Preferences>);

  return (
    <section className="content-section settings-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Comprehensive settings</span>
          <h1>Settings</h1>
          <p>Organization, preferences, team, templates, payments, and security.</p>
        </div>
      </div>

      <div className="settings-layout">
        <aside className="settings-nav panel">
          {settingsNav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={active === item.id ? "is-active" : ""}
                key={item.id}
                onClick={() => setActive(item.id)}
                type="button"
              >
                <Icon aria-hidden="true" size={17} />
                {item.label}
              </button>
            );
          })}
        </aside>

        <section className="panel settings-detail">
          {active === "organization" ? (
            <div className="settings-block">
              <div className="panel-heading">
                <div>
                  <Badge tone="blue">{activeOrganization.name}</Badge>
                  <h2>Organization Profile</h2>
                </div>
              </div>
              <div className="settings-grid">
                <label>
                  Organization
                  <select
                    value={activeOrganization.id}
                    onChange={(event) => switchOrganization(event.target.value)}
                  >
                    {organizations.map((organization) => (
                      <option key={organization.id} value={organization.id}>
                        {organization.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Customer portal
                  <input defaultValue={activeOrganization.portalUrl} />
                </label>
              </div>
              <div className="upload-panel">
                <Upload aria-hidden="true" size={22} />
                <div>
                  <strong>Logo upload</strong>
                  <span>PNG, SVG, or JPG for invoices, quotes, and portal.</span>
                </div>
                <button className="button button-ghost" type="button">
                  Upload
                </button>
              </div>
            </div>
          ) : null}

          {active === "preferences" ? (
            <div className="settings-block">
              <div className="panel-heading">
                <div>
                  <Badge tone="amber">Defaults</Badge>
                  <h2>Preferences</h2>
                </div>
              </div>
              <div className="settings-grid">
                <label>
                  Sender email
                  <input
                    value={preferences.senderEmail}
                    onChange={(event) =>
                      updatePreference("senderEmail", event.target.value)
                    }
                  />
                </label>
                <label>
                  Currency
                  <select
                    value={preferences.currency}
                    onChange={(event) =>
                      updatePreference(
                        "currency",
                        event.target.value as Preferences["currency"]
                      )
                    }
                  >
                    <option value="AUD">AUD</option>
                    <option value="USD">USD</option>
                    <option value="NZD">NZD</option>
                    <option value="GBP">GBP</option>
                  </select>
                </label>
                <label>
                  Tax name
                  <input
                    value={preferences.taxName}
                    onChange={(event) =>
                      updatePreference("taxName", event.target.value)
                    }
                  />
                </label>
                <label>
                  Tax rate
                  <input
                    max={100}
                    min={0}
                    type="number"
                    value={preferences.taxRate}
                    onChange={(event) =>
                      updatePreference("taxRate", Number(event.target.value))
                    }
                  />
                </label>
              </div>
              <div className="toggle-grid">
                {preferenceToggles.map(({ key, label }) => (
                  <label className="switch-row" key={key}>
                    <span>{label}</span>
                    <input
                      checked={preferences[key]}
                      onChange={(event) =>
                        updatePreference(key, event.target.checked)
                      }
                      type="checkbox"
                    />
                  </label>
                ))}
              </div>
            </div>
          ) : null}

          {active === "users" ? (
            <div className="settings-block">
              <div className="panel-heading">
                <div>
                  <Badge tone="green">{teamMembers.length} active</Badge>
                  <h2>User Management</h2>
                </div>
                <button
                  className="button button-primary"
                  onClick={() =>
                    addTeamMember({
                      name: "New Team Member",
                      email: `member${Date.now()}@shreecleaning.example`,
                      role: "Staff"
                    })
                  }
                  type="button"
                >
                  <Plus aria-hidden="true" size={16} />
                  Add Member
                </button>
              </div>
              <div className="team-list">
                {teamMembers.map((member) => (
                  <article className="team-row" key={member.id}>
                    <div>
                      <strong>{member.name}</strong>
                      <span>{member.email}</span>
                    </div>
                    <Badge tone={member.role === "Owner" ? "blue" : "neutral"}>
                      {member.role}
                    </Badge>
                    <button
                      className="icon-button"
                      disabled={member.role === "Owner"}
                      onClick={() => removeTeamMember(member.id)}
                      type="button"
                      aria-label={`Remove ${member.name}`}
                    >
                      <Trash2 aria-hidden="true" size={16} />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {active === "modules" ? (
            <div className="settings-block">
              <div className="panel-heading">
                <div>
                  <Badge tone="blue">Templates</Badge>
                  <h2>Modules</h2>
                </div>
              </div>
              <div className="module-grid">
                <article>
                  <FilePenLine aria-hidden="true" size={22} />
                  <strong>Quote templates</strong>
                  <span>Premium and Standard design slots.</span>
                </article>
                <article>
                  <FilePenLine aria-hidden="true" size={22} />
                  <strong>Invoice templates</strong>
                  <span>Header, logo, tax, payment terms, and footer.</span>
                </article>
              </div>
            </div>
          ) : null}

          {active === "payments" ? (
            <div className="settings-block">
              <div className="panel-heading">
                <div>
                  <Badge tone="green">Gateway ready</Badge>
                  <h2>Payments</h2>
                </div>
              </div>
              <div className="module-grid">
                <article>
                  <CreditCard aria-hidden="true" size={22} />
                  <strong>Online Payment Gateways</strong>
                  <span>Stripe webhook scaffolding for invoice settlement.</span>
                </article>
                <article>
                  <Smartphone aria-hidden="true" size={22} />
                  <strong>Tap to Pay on iPhone</strong>
                  <span>Integration slot for in-person mobile collection.</span>
                </article>
              </div>
            </div>
          ) : null}

          {active === "security" ? (
            <div className="settings-block">
              <div className="panel-heading">
                <div>
                  <Badge tone="green">Protected</Badge>
                  <h2>Privacy and Security</h2>
                </div>
              </div>
              <div className="security-list">
                <article>
                  <Lock aria-hidden="true" size={20} />
                  <div>
                    <strong>Role-based access</strong>
                    <span>Permissions can be scoped by owner, accountant, and staff roles.</span>
                  </div>
                </article>
                <article>
                  <ShieldCheck aria-hidden="true" size={20} />
                  <div>
                    <strong>Webhook signature verification</strong>
                    <span>Payment and quote actions should validate provider signatures.</span>
                  </div>
                </article>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </section>
  );
}
