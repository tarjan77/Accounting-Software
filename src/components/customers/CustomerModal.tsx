"use client";

import { FormEvent, useEffect, useState } from "react";
import { Building2, UserRound, X } from "lucide-react";
import type { Customer } from "@/types/accounting";

const emptyCustomer: Omit<Customer, "id"> = {
  fullName: "",
  address: "",
  contact: "",
  email: "",
  taxable: true,
  type: "business",
  companyName: "",
  tradingName: "",
  abn: "",
  industry: ""
};

export function CustomerModal({
  customer,
  open,
  onClose,
  onSave
}: {
  customer?: Customer;
  open: boolean;
  onClose: () => void;
  onSave: (customer: Omit<Customer, "id"> | Customer) => void;
}) {
  const [form, setForm] = useState<Omit<Customer, "id"> | Customer>(
    customer ?? emptyCustomer
  );

  useEffect(() => {
    setForm(customer ?? emptyCustomer);
  }, [customer, open]);

  if (!open) {
    return null;
  }

  const updateField = <K extends keyof Omit<Customer, "id">>(
    field: K,
    value: Omit<Customer, "id">[K]
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload =
      form.type === "individual"
        ? {
            ...form,
            companyName: undefined,
            tradingName: undefined,
            abn: undefined,
            industry: undefined
          }
        : form;

    onSave(payload);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <section
        aria-labelledby="customer-modal-title"
        aria-modal="true"
        className="modal"
        role="dialog"
      >
        <div className="modal-heading">
          <div>
            <span className="eyebrow">Customer record</span>
            <h2 id="customer-modal-title">
              {customer ? "Edit Customer" : "Add Customer"}
            </h2>
          </div>
          <button
            className="icon-button"
            onClick={onClose}
            type="button"
            aria-label="Close"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={submit}>
          <div className="entity-toggle" aria-label="Customer type">
            <button
              className={form.type === "business" ? "is-active" : ""}
              onClick={() => updateField("type", "business")}
              type="button"
            >
              <Building2 aria-hidden="true" size={17} />
              Business
            </button>
            <button
              className={form.type === "individual" ? "is-active" : ""}
              onClick={() => updateField("type", "individual")}
              type="button"
            >
              <UserRound aria-hidden="true" size={17} />
              Individual
            </button>
          </div>

          <div className="form-grid">
            <label>
              Full Name
              <input
                required
                value={form.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
              />
            </label>
            <label>
              Contact
              <input
                required
                value={form.contact}
                onChange={(event) => updateField("contact", event.target.value)}
              />
            </label>
            <label className="span-2">
              Address
              <input
                required
                value={form.address}
                onChange={(event) => updateField("address", event.target.value)}
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            </label>
            <label className="check-field">
              <input
                checked={form.taxable}
                onChange={(event) =>
                  updateField("taxable", event.target.checked)
                }
                type="checkbox"
              />
              Taxable
            </label>
          </div>

          {form.type === "business" ? (
            <div className="business-fields">
              <div className="form-grid">
                <label>
                  Company Name
                  <input
                    value={form.companyName ?? ""}
                    onChange={(event) =>
                      updateField("companyName", event.target.value)
                    }
                  />
                </label>
                <label>
                  Trading Name
                  <input
                    value={form.tradingName ?? ""}
                    onChange={(event) =>
                      updateField("tradingName", event.target.value)
                    }
                  />
                </label>
                <label>
                  ABN
                  <input
                    inputMode="numeric"
                    pattern="[0-9 ]*"
                    value={form.abn ?? ""}
                    onChange={(event) => updateField("abn", event.target.value)}
                  />
                </label>
                <label>
                  Industry
                  <input
                    value={form.industry ?? ""}
                    onChange={(event) =>
                      updateField("industry", event.target.value)
                    }
                  />
                </label>
              </div>
            </div>
          ) : null}

          <div className="modal-actions">
            <button className="button button-ghost" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="button button-primary" type="submit">
              Save Customer
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
