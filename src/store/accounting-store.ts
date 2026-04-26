"use client";

import { create } from "zustand";
import {
  activities,
  customers,
  financialSeries,
  invoices,
  organizations,
  preferences,
  quotes,
  teamMembers
} from "@/data/mock-accounting";
import type {
  Activity,
  Customer,
  Invoice,
  InvoiceTab,
  Organization,
  PaymentWebhookPayload,
  Preferences,
  Quote,
  QuoteTemplate,
  TeamMember,
  Timeframe
} from "@/types/accounting";

interface AccountingState {
  activeOrganization: Organization;
  organizations: Organization[];
  preferences: Preferences;
  customers: Customer[];
  invoices: Invoice[];
  quotes: Quote[];
  activities: Activity[];
  teamMembers: TeamMember[];
  selectedTimeframe: Timeframe;
  invoiceTab: InvoiceTab;
  selectedQuoteTemplate: QuoteTemplate;
  setTimeframe: (timeframe: Timeframe) => void;
  setInvoiceTab: (tab: InvoiceTab) => void;
  setQuoteTemplate: (template: QuoteTemplate) => void;
  addCustomer: (customer: Omit<Customer, "id">) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  sendOverdueReminders: () => void;
  reconcilePaymentWebhook: (payload: PaymentWebhookPayload) => void;
  reconcileBankFeedTransaction: (payload: PaymentWebhookPayload) => void;
  updateQuoteStatusFromWebhook: (
    quoteId: string,
    status: "accepted" | "rejected"
  ) => void;
  updatePreferences: (updates: Partial<Preferences>) => void;
  switchOrganization: (organizationId: string) => void;
  addTeamMember: (member: Omit<TeamMember, "id">) => void;
  removeTeamMember: (memberId: string) => void;
}

const today = "2026-04-26";

const newActivity = (
  kind: Activity["kind"],
  title: string,
  description: string,
  amount?: number
): Activity => ({
  id: `act-${Date.now()}`,
  kind,
  title,
  description,
  timestamp: new Date().toISOString(),
  amount
});

const isInvoiceOverdue = (invoice: Invoice) =>
  invoice.status === "unpaid" && invoice.dueDate < today;

export const useAccountingStore = create<AccountingState>()((set, get) => ({
  activeOrganization: organizations[0],
  organizations,
  preferences,
  customers,
  invoices,
  quotes,
  activities,
  teamMembers,
  selectedTimeframe: "3-months",
  invoiceTab: "unpaid",
  selectedQuoteTemplate: "premium",
  setTimeframe: (timeframe) => set({ selectedTimeframe: timeframe }),
  setInvoiceTab: (tab) => set({ invoiceTab: tab }),
  setQuoteTemplate: (template) =>
    set((state) => ({
      selectedQuoteTemplate: template,
      quotes: state.quotes.map((quote) => ({
        ...quote,
        template
      }))
    })),
  addCustomer: (customer) =>
    set((state) => ({
      customers: [
        {
          ...customer,
          id: `cus-${Date.now()}`
        },
        ...state.customers
      ],
      activities: [
        newActivity("customer", "Customer created", customer.fullName),
        ...state.activities
      ]
    })),
  updateCustomer: (id, updates) =>
    set((state) => {
      const current = state.customers.find((customer) => customer.id === id);
      return {
        customers: state.customers.map((customer) =>
          customer.id === id ? { ...customer, ...updates } : customer
        ),
        activities: current
          ? [
              newActivity(
                "customer",
                "Customer updated",
                updates.fullName ?? current.fullName
              ),
              ...state.activities
            ]
          : state.activities
      };
    }),
  sendOverdueReminders: () =>
    set((state) => {
      const overdueInvoices = state.invoices.filter(isInvoiceOverdue);
      return {
        invoices: state.invoices.map((invoice) =>
          isInvoiceOverdue(invoice)
            ? { ...invoice, lastReminderAt: today }
            : invoice
        ),
        activities: [
          newActivity(
            "invoice",
            "Bulk reminders sent",
            `${overdueInvoices.length} overdue invoice reminders queued`
          ),
          ...state.activities
        ]
      };
    }),
  reconcilePaymentWebhook: (payload) =>
    set((state) => {
      const invoice = state.invoices.find(
        (candidate) =>
          candidate.id === payload.invoiceId ||
          candidate.number === payload.invoiceNumber
      );

      if (!invoice) {
        return {
          activities: [
            newActivity(
              "system",
              "Payment requires review",
              `${payload.provider} transaction ${payload.transactionId} did not match an invoice`,
              payload.amount
            ),
            ...state.activities
          ]
        };
      }

      return {
        invoices: state.invoices.map((candidate) =>
          candidate.id === invoice.id
            ? {
                ...candidate,
                status: "paid",
                paidAt: payload.paidAt,
                matchedTransactionId: payload.transactionId
              }
            : candidate
        ),
        invoiceTab: "paid",
        activities: [
          newActivity(
            "payment",
            "Invoice auto-reconciled",
            `${invoice.number} matched from ${payload.provider}`,
            payload.amount
          ),
          ...state.activities
        ]
      };
    }),
  reconcileBankFeedTransaction: (payload) => {
    const candidate = get().invoices.find(
      (invoice) =>
        invoice.status === "unpaid" &&
        (invoice.number === payload.invoiceNumber ||
          invoice.amount === payload.amount)
    );

    get().reconcilePaymentWebhook({
      ...payload,
      provider: "bank-feed",
      invoiceId: payload.invoiceId ?? candidate?.id
    });
  },
  updateQuoteStatusFromWebhook: (quoteId, status) =>
    set((state) => {
      const quote = state.quotes.find((candidate) => candidate.id === quoteId);
      return {
        quotes: state.quotes.map((candidate) =>
          candidate.id === quoteId ? { ...candidate, status } : candidate
        ),
        activities: quote
          ? [
              newActivity(
                "quote",
                `Quote ${status}`,
                `${quote.number} was ${status} from email action`
              ),
              ...state.activities
            ]
          : state.activities
      };
    }),
  updatePreferences: (updates) =>
    set((state) => ({
      preferences: {
        ...state.preferences,
        ...updates
      }
    })),
  switchOrganization: (organizationId) =>
    set((state) => {
      const activeOrganization =
        state.organizations.find(
          (organization) => organization.id === organizationId
        ) ?? state.activeOrganization;

      return { activeOrganization };
    }),
  addTeamMember: (member) =>
    set((state) => ({
      teamMembers: [
        ...state.teamMembers,
        {
          ...member,
          id: `team-${Date.now()}`
        }
      ]
    })),
  removeTeamMember: (memberId) =>
    set((state) => ({
      teamMembers: state.teamMembers.filter((member) => member.id !== memberId)
    }))
}));

export const selectFinancialSeries = (timeframe: Timeframe) =>
  financialSeries[timeframe];
