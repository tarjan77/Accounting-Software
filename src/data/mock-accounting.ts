import type {
  Activity,
  Customer,
  FinancialPoint,
  Invoice,
  Organization,
  Preferences,
  Quote,
  TeamMember
} from "@/types/accounting";

export const organizations: Organization[] = [
  {
    id: "org-shree-cleaning",
    name: "Shree Cleaning",
    ownerName: "Bikash Bhandari",
    portalUrl: "https://portal.shreecleaning.example"
  },
  {
    id: "org-shree-commercial",
    name: "Shree Commercial Services",
    ownerName: "Bikash Bhandari",
    portalUrl: "https://commercial.shreecleaning.example"
  }
];

export const preferences: Preferences = {
  senderEmail: "accounts@shreecleaning.example",
  senderVerified: true,
  currency: "AUD",
  taxName: "GST",
  taxRate: 10,
  discountsEnabled: true,
  shippingChargesEnabled: false,
  taxInclusivePricing: true
};

export const teamMembers: TeamMember[] = [
  {
    id: "team-1",
    name: "Bikash Bhandari",
    email: "bikash@shreecleaning.example",
    role: "Owner"
  },
  {
    id: "team-2",
    name: "Anita Sharma",
    email: "anita@shreecleaning.example",
    role: "Accountant"
  }
];

export const customers: Customer[] = [
  {
    id: "cus-1",
    fullName: "Arden Property Group",
    address: "22 Market Street, Sydney NSW 2000",
    contact: "+61 400 115 812",
    email: "payables@ardenproperty.example",
    taxable: true,
    type: "business",
    companyName: "Arden Property Group Pty Ltd",
    tradingName: "Arden Property",
    abn: "51 824 753 910",
    industry: "Property Management"
  },
  {
    id: "cus-2",
    fullName: "Maya Thompson",
    address: "8 Jasmine Avenue, Parramatta NSW 2150",
    contact: "+61 421 730 884",
    email: "maya.thompson@example.com",
    taxable: false,
    type: "individual"
  },
  {
    id: "cus-3",
    fullName: "Northline Medical Centre",
    address: "41 Ridge Road, Chatswood NSW 2067",
    contact: "+61 2 8011 2741",
    email: "admin@northlinemedical.example",
    taxable: true,
    type: "business",
    companyName: "Northline Health Pty Ltd",
    tradingName: "Northline Medical Centre",
    abn: "24 719 602 448",
    industry: "Healthcare"
  },
  {
    id: "cus-4",
    fullName: "Evergreen Apartments",
    address: "105 Elizabeth Bay Road, Elizabeth Bay NSW 2011",
    contact: "+61 2 8090 6614",
    email: "facilities@evergreen.example",
    taxable: true,
    type: "business",
    companyName: "Evergreen Apartments Owners Corp",
    abn: "67 111 892 442",
    industry: "Residential Strata"
  }
];

export const invoices: Invoice[] = [
  {
    id: "inv-1",
    number: "INV-1042",
    customerId: "cus-1",
    issueDate: "2026-04-03",
    dueDate: "2026-04-17",
    amount: 4820,
    tax: 438.18,
    status: "unpaid"
  },
  {
    id: "inv-2",
    number: "INV-1043",
    customerId: "cus-3",
    issueDate: "2026-04-05",
    dueDate: "2026-04-19",
    amount: 2960,
    tax: 269.09,
    status: "unpaid"
  },
  {
    id: "inv-3",
    number: "INV-1044",
    customerId: "cus-2",
    issueDate: "2026-04-12",
    dueDate: "2026-04-26",
    amount: 640,
    tax: 0,
    status: "draft"
  },
  {
    id: "inv-4",
    number: "INV-1038",
    customerId: "cus-4",
    issueDate: "2026-03-20",
    dueDate: "2026-04-03",
    amount: 5150,
    tax: 468.18,
    status: "paid",
    paidAt: "2026-04-04",
    matchedTransactionId: "stripe_pi_1038"
  },
  {
    id: "inv-5",
    number: "INV-1045",
    customerId: "cus-4",
    issueDate: "2026-04-19",
    dueDate: "2026-05-03",
    amount: 3740,
    tax: 340,
    status: "unpaid"
  }
];

export const quotes: Quote[] = [
  {
    id: "quo-1",
    number: "Q-2207",
    customerId: "cus-1",
    status: "sent",
    template: "premium",
    validUntil: "2026-05-10",
    lineItems: [
      {
        id: "qli-1",
        description: "Commercial deep clean package",
        quantity: 1,
        unitPrice: 6900
      }
    ]
  },
  {
    id: "quo-2",
    number: "Q-2208",
    customerId: "cus-2",
    status: "draft",
    template: "standard",
    validUntil: "2026-05-14",
    lineItems: [
      {
        id: "qli-2",
        description: "End of lease clean",
        quantity: 1,
        unitPrice: 820
      }
    ]
  }
];

export const financialSeries: Record<string, FinancialPoint[]> = {
  "last-month": [
    { label: "W1", income: 7200, expenditure: 3100 },
    { label: "W2", income: 9100, expenditure: 4200 },
    { label: "W3", income: 8600, expenditure: 3900 },
    { label: "W4", income: 10800, expenditure: 4700 }
  ],
  "3-months": [
    { label: "Feb", income: 26800, expenditure: 11800 },
    { label: "Mar", income: 30400, expenditure: 13600 },
    { label: "Apr", income: 35700, expenditure: 15900 }
  ],
  "1-year": [
    { label: "May", income: 22200, expenditure: 10500 },
    { label: "Jun", income: 24100, expenditure: 11200 },
    { label: "Jul", income: 25800, expenditure: 11900 },
    { label: "Aug", income: 26200, expenditure: 12300 },
    { label: "Sep", income: 28600, expenditure: 13100 },
    { label: "Oct", income: 29900, expenditure: 14200 },
    { label: "Nov", income: 31100, expenditure: 15100 },
    { label: "Dec", income: 33600, expenditure: 16400 },
    { label: "Jan", income: 25400, expenditure: 11700 },
    { label: "Feb", income: 26800, expenditure: 11800 },
    { label: "Mar", income: 30400, expenditure: 13600 },
    { label: "Apr", income: 35700, expenditure: 15900 }
  ]
};

export const activities: Activity[] = [
  {
    id: "act-1",
    kind: "payment",
    title: "Payment reconciled",
    description: "INV-1038 matched to Stripe payment",
    timestamp: "2026-04-26T08:10:00.000Z",
    amount: 5150
  },
  {
    id: "act-2",
    kind: "quote",
    title: "Quote sent",
    description: "Q-2207 sent to Arden Property Group",
    timestamp: "2026-04-25T13:42:00.000Z",
    amount: 6900
  },
  {
    id: "act-3",
    kind: "invoice",
    title: "Invoice overdue",
    description: "INV-1042 moved into overdue reminders",
    timestamp: "2026-04-24T09:00:00.000Z",
    amount: 4820
  },
  {
    id: "act-4",
    kind: "customer",
    title: "Customer updated",
    description: "Taxable status confirmed for Northline Medical Centre",
    timestamp: "2026-04-23T16:15:00.000Z"
  }
];
