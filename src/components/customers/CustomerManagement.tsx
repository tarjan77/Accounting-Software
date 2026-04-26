"use client";

import { useMemo, useState } from "react";
import { Edit3, Plus, Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAccountingStore } from "@/store/accounting-store";
import type { Customer } from "@/types/accounting";
import { CustomerModal } from "./CustomerModal";

export function CustomerManagement() {
  const customers = useAccountingStore((state) => state.customers);
  const addCustomer = useAccountingStore((state) => state.addCustomer);
  const updateCustomer = useAccountingStore((state) => state.updateCustomer);
  const [query, setQuery] = useState("");
  const [editingCustomer, setEditingCustomer] = useState<Customer | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredCustomers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return customers;
    }

    return customers.filter((customer) =>
      [
        customer.fullName,
        customer.address,
        customer.contact,
        customer.email,
        customer.abn,
        customer.companyName
      ]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(normalizedQuery))
    );
  }, [customers, query]);

  const openNewCustomer = () => {
    setEditingCustomer(undefined);
    setIsModalOpen(true);
  };

  const saveCustomer = (customer: Omit<Customer, "id"> | Customer) => {
    if ("id" in customer) {
      updateCustomer(customer.id, customer);
      return;
    }

    addCustomer(customer);
  };

  return (
    <section className="content-section customer-section">
      <div className="section-heading row-heading">
        <div>
          <span className="eyebrow">Customer management</span>
          <h1>Customers</h1>
          <p>Business and individual records with taxable status.</p>
        </div>
        <button className="button button-primary" onClick={openNewCustomer} type="button">
          <Plus aria-hidden="true" size={17} />
          Add Customer
        </button>
      </div>

      <div className="table-toolbar">
        <label className="search-field table-search">
          <Search aria-hidden="true" size={17} />
          <input
            placeholder="Search customers"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <Badge tone="blue">{filteredCustomers.length} records</Badge>
      </div>

      <section className="panel table-panel">
        {filteredCustomers.length ? (
          <div className="data-grid-wrap">
            <table className="data-grid">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Address</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Taxable Status</th>
                  <th>Type</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <strong>{customer.fullName}</strong>
                      {customer.companyName ? (
                        <span>{customer.companyName}</span>
                      ) : null}
                    </td>
                    <td>{customer.address}</td>
                    <td>{customer.contact}</td>
                    <td>{customer.email}</td>
                    <td>
                      <Badge tone={customer.taxable ? "green" : "neutral"}>
                        {customer.taxable ? "Taxable" : "Non-taxable"}
                      </Badge>
                    </td>
                    <td>
                      <Badge tone={customer.type === "business" ? "blue" : "amber"}>
                        {customer.type === "business" ? "Business" : "Individual"}
                      </Badge>
                    </td>
                    <td>
                      <button
                        className="icon-button"
                        onClick={() => {
                          setEditingCustomer(customer);
                          setIsModalOpen(true);
                        }}
                        type="button"
                        aria-label={`Edit ${customer.fullName}`}
                      >
                        <Edit3 aria-hidden="true" size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No customers found">
            Search can match names, addresses, emails, companies, and ABNs.
          </EmptyState>
        )}
      </section>

      <CustomerModal
        customer={editingCustomer}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={saveCustomer}
      />
    </section>
  );
}
