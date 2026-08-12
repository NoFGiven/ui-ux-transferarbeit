import { useState } from "react";
import {
  Button,
  Card,
  CardHeader,
  Field,
  Input,
  Spinner,
  Text,
  Textarea,
  Toast,
  ToastTitle,
  makeStyles,
  tokens,
  useToastController,
} from "@fluentui/react-components";
import type { Customer } from "../types";

const useStyles = makeStyles({
  card: {
    padding: "8px",
    maxWidth: "640px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
    marginTop: "12px",
    "@media (max-width: 560px)": {
      gridTemplateColumns: "1fr",
    },
  },
  fullRow: {
    gridColumn: "1 / -1",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "24px",
  },
  hint: {
    color: tokens.colorNeutralForeground3,
  },
});

type FormValues = Omit<Customer, "id">;

interface CustomerFormProps {
  initialCustomer: Customer | null;
  toasterId: string;
  onSave: (values: FormValues) => void;
  onCancel: () => void;
}

const emptyForm: FormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  note: "",
};

export function CustomerForm({
  initialCustomer,
  toasterId,
  onSave,
  onCancel,
}: CustomerFormProps) {
  const styles = useStyles();
  const { dispatchToast } = useToastController(toasterId);
  const [values, setValues] = useState<FormValues>(
    initialCustomer
      ? {
          name: initialCustomer.name,
          email: initialCustomer.email,
          phone: initialCustomer.phone,
          company: initialCustomer.company,
          note: initialCustomer.note,
        }
      : emptyForm
  );
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [saving, setSaving] = useState(false);

  const isEditing = initialCustomer !== null;

  const validate = () => {
    const next: { name?: string; email?: string } = {};
    if (!values.name.trim()) {
      next.name = "Name ist ein Pflichtfeld.";
    }
    if (!values.email.trim()) {
      next.email = "E-Mail ist ein Pflichtfeld.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      next.email = "Bitte eine gültige E-Mail-Adresse eingeben.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    setSaving(true);
    window.setTimeout(() => {
      onSave(values);
      dispatchToast(
        <Toast>
          <ToastTitle>
            {isEditing ? "Kunde wurde aktualisiert" : "Kunde wurde angelegt"}
          </ToastTitle>
        </Toast>,
        { intent: "success" }
      );
      setSaving(false);
    }, 400);
  };

  return (
    <Card className={styles.card}>
      <CardHeader
        header={
          <Text weight="semibold" size={500}>
            {isEditing ? `„${initialCustomer!.name}“ bearbeiten` : "Neuer Kunde"}
          </Text>
        }
        description={
          <Text size={200} className={styles.hint}>
            Felder mit * sind Pflichtfelder.
          </Text>
        }
      />

      <div className={styles.grid}>
        <Field
          className={styles.fullRow}
          label="Name / Firma *"
          validationState={errors.name ? "error" : "none"}
          validationMessage={errors.name}
        >
          <Input
            value={values.name}
            onChange={(_e, data) => setValues((v) => ({ ...v, name: data.value }))}
          />
        </Field>

        <Field
          label="E-Mail *"
          validationState={errors.email ? "error" : "none"}
          validationMessage={errors.email}
        >
          <Input
            type="email"
            value={values.email}
            onChange={(_e, data) => setValues((v) => ({ ...v, email: data.value }))}
          />
        </Field>

        <Field label="Telefon">
          <Input
            value={values.phone}
            onChange={(_e, data) => setValues((v) => ({ ...v, phone: data.value }))}
          />
        </Field>

        <Field label="Unternehmen" className={styles.fullRow}>
          <Input
            value={values.company}
            onChange={(_e, data) => setValues((v) => ({ ...v, company: data.value }))}
          />
        </Field>

        <Field label="Notiz" className={styles.fullRow}>
          <Textarea
            resize="vertical"
            rows={3}
            value={values.note}
            onChange={(_e, data) => setValues((v) => ({ ...v, note: data.value }))}
          />
        </Field>
      </div>

      <div className={styles.actions}>
        <Button appearance="secondary" onClick={onCancel} disabled={saving}>
          Abbrechen
        </Button>
        <Button
          appearance="primary"
          onClick={handleSave}
          disabled={saving}
          icon={saving ? <Spinner size="tiny" /> : undefined}
        >
          {saving ? "Speichern…" : "Speichern"}
        </Button>
      </div>
    </Card>
  );
}
