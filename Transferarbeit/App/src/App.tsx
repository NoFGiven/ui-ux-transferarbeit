import { useState } from "react";
import { FluentProvider, Toaster, makeStyles, tokens, useId } from "@fluentui/react-components";
import type { Customer } from "./types";
import { initialCustomers } from "./data";
import { appleLightTheme } from "./theme";
import { AppHeader, type Screen } from "./components/AppHeader";
import { CustomerList } from "./components/CustomerList";
import { CustomerForm } from "./components/CustomerForm";
import { InfoPanel } from "./components/InfoPanel";

const useStyles = makeStyles({
  root: {
    minHeight: "100vh",
    backgroundColor: tokens.colorNeutralBackground2,
  },
  main: {
    maxWidth: "960px",
    margin: "0 auto",
    padding: "24px 20px 64px",
  },
});

export default function App() {
  const styles = useStyles();
  const toasterId = useId("toaster");
  const [screen, setScreen] = useState<Screen>("list");
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [editId, setEditId] = useState<number | null>(null);

  const nextId = () =>
    customers.reduce((max, c) => Math.max(max, c.id), 0) + 1;

  const editingCustomer =
    editId !== null ? customers.find((c) => c.id === editId) ?? null : null;

  const handleStartCreate = () => {
    setEditId(null);
    setScreen("form");
  };

  const handleStartEdit = (customer: Customer) => {
    setEditId(customer.id);
    setScreen("form");
  };

  const handleSave = (values: Omit<Customer, "id">) => {
    if (editId !== null) {
      setCustomers((list) =>
        list.map((c) => (c.id === editId ? { ...c, ...values } : c))
      );
    } else {
      setCustomers((list) => [...list, { id: nextId(), ...values }]);
    }
    setEditId(null);
    setScreen("list");
  };

  const handleCancel = () => {
    setEditId(null);
    setScreen("list");
  };

  const handleDelete = (id: number) => {
    setCustomers((list) => list.filter((c) => c.id !== id));
  };

  return (
    <FluentProvider
      theme={appleLightTheme}
      className={styles.root}
      applyStylesToPortals={false}
    >
      <Toaster toasterId={toasterId} />
      <AppHeader
        screen={screen}
        onNavigateList={() => setScreen("list")}
        onNavigateNew={handleStartCreate}
        onNavigateAbout={() => setScreen("about")}
      />
      <main className={styles.main}>
        {screen === "list" && (
          <CustomerList
            customers={customers}
            toasterId={toasterId}
            onEdit={handleStartEdit}
            onDelete={handleDelete}
            onCreate={handleStartCreate}
          />
        )}
        {screen === "form" && (
          <CustomerForm
            key={editId ?? "new"}
            initialCustomer={editingCustomer}
            toasterId={toasterId}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
        {screen === "about" && (
          <InfoPanel onBack={() => setScreen("list")} />
        )}
      </main>
    </FluentProvider>
  );
}
