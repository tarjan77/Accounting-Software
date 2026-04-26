import {
  Document,
  Page,
  StyleSheet,
  Text,
  View
} from "@react-pdf/renderer";
import type { Customer, Organization, Preferences, Quote } from "@/types/accounting";

const styles = StyleSheet.create({
  page: {
    padding: 42,
    fontFamily: "Helvetica",
    color: "#17211b",
    backgroundColor: "#fbfaf7"
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#d8ded7",
    borderBottomStyle: "solid",
    paddingBottom: 20,
    marginBottom: 28
  },
  title: {
    fontSize: 28,
    fontWeight: 700
  },
  muted: {
    color: "#667085",
    fontSize: 10
  },
  section: {
    marginBottom: 18
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: "#e6ebe6",
    borderBottomStyle: "solid"
  },
  total: {
    marginTop: 18,
    padding: 14,
    backgroundColor: "#eaf5ef",
    flexDirection: "row",
    justifyContent: "space-between"
  }
});

export function QuotePdfDocument({
  quote,
  customer,
  organization,
  preferences
}: {
  quote: Quote;
  customer: Customer;
  organization: Organization;
  preferences: Preferences;
}) {
  const total = quote.lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );

  return (
    <Document
      author={organization.name}
      subject={`Quote ${quote.number}`}
      title={`${organization.name} ${quote.number}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Quote</Text>
            <Text style={styles.muted}>{quote.number}</Text>
          </View>
          <View>
            <Text>{organization.name}</Text>
            <Text style={styles.muted}>{organization.ownerName}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text>Prepared for</Text>
          <Text>{customer.fullName}</Text>
          <Text style={styles.muted}>{customer.email}</Text>
        </View>

        <View style={styles.section}>
          {quote.lineItems.map((item) => (
            <View style={styles.row} key={item.id}>
              <Text>{item.description}</Text>
              <Text>
                {preferences.currency} {item.quantity * item.unitPrice}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.total}>
          <Text>Total</Text>
          <Text>
            {preferences.currency} {total}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
