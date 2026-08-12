import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  CardHeader,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  Dropdown,
  Input,
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarTitle,
  Option,
  Text,
  Toast,
  ToastTitle,
  Tooltip,
  makeStyles,
  useToastController,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  createTableColumn,
  type TableColumnDefinition,
} from "@fluentui/react-components";
import {
  Delete24Regular,
  Edit24Regular,
  PersonAdd24Regular,
  Search24Regular,
} from "@fluentui/react-icons";
import type { Customer } from "../types";

type FilterStatus = "alle" | "mit" | "ohne";

const useStyles = makeStyles({
  card: {
    padding: "8px",
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    alignItems: "center",
    margin: "16px 0 20px",
  },
  search: {
    minWidth: "220px",
    flexGrow: 1,
    maxWidth: "320px",
  },
  spacer: {
    flexGrow: 1,
  },
  emptyState: {
    marginTop: "8px",
  },
  actionsCell: {
    display: "flex",
    gap: "4px",
  },
  mobileList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  mobileCard: {
    padding: "12px 16px",
  },
  mobileCardTop: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "8px",
  },
  mobileCardDetails: {
    marginTop: "6px",
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
});

/** Liefert true, sobald der Viewport schmaler als der Breakpoint ist (Mobile). */
function useIsCompactViewport(breakpointPx: number): boolean {
  const query = `(max-width: ${breakpointPx}px)`;
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handleChange = () => setIsCompact(mql.matches);
    handleChange();
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, [query]);

  return isCompact;
}

interface CustomerListProps {
  customers: Customer[];
  toasterId: string;
  onEdit: (customer: Customer) => void;
  onDelete: (id: number) => void;
  onCreate: () => void;
}

export function CustomerList({
  customers,
  toasterId,
  onEdit,
  onDelete,
  onCreate,
}: CustomerListProps) {
  const styles = useStyles();
  const { dispatchToast } = useToastController(toasterId);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("alle");
  const [pendingDelete, setPendingDelete] = useState<Customer | null>(null);
  const isCompact = useIsCompactViewport(640);

  const filterLabels: Record<FilterStatus, string> = {
    alle: "Alle Kunden",
    mit: "Mit Notiz",
    ohne: "Ohne Notiz",
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q);
      const matchesFilter =
        filterStatus === "alle" ||
        (filterStatus === "mit" && c.note.trim() !== "") ||
        (filterStatus === "ohne" && c.note.trim() === "");
      return matchesSearch && matchesFilter;
    });
  }, [customers, search, filterStatus]);

  const columns: TableColumnDefinition<Customer>[] = useMemo(
    () => [
      createTableColumn<Customer>({
        columnId: "name",
        compare: (a, b) => a.name.localeCompare(b.name),
        renderHeaderCell: () => "Name",
        renderCell: (item) => item.name,
      }),
      createTableColumn<Customer>({
        columnId: "email",
        compare: (a, b) => a.email.localeCompare(b.email),
        renderHeaderCell: () => "E-Mail",
        renderCell: (item) => item.email,
      }),
      createTableColumn<Customer>({
        columnId: "phone",
        compare: (a, b) => a.phone.localeCompare(b.phone),
        renderHeaderCell: () => "Telefon",
        renderCell: (item) => item.phone || "–",
      }),
      createTableColumn<Customer>({
        columnId: "company",
        compare: (a, b) => a.company.localeCompare(b.company),
        renderHeaderCell: () => "Firma",
        renderCell: (item) => item.company || "–",
      }),
      createTableColumn<Customer>({
        columnId: "actions",
        renderHeaderCell: () => "Aktionen",
        renderCell: (item) => (
          <div className={styles.actionsCell}>
            <Tooltip content="Kunde bearbeiten" relationship="label">
              <Button
                appearance="subtle"
                icon={<Edit24Regular />}
                aria-label={`${item.name} bearbeiten`}
                onClick={() => onEdit(item)}
              />
            </Tooltip>
            <Tooltip content="Kunde löschen" relationship="label">
              <Button
                appearance="subtle"
                icon={<Delete24Regular />}
                aria-label={`${item.name} löschen`}
                onClick={() => setPendingDelete(item)}
              />
            </Tooltip>
          </div>
        ),
      }),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onEdit]
  );

  const confirmDelete = () => {
    if (!pendingDelete) return;
    const name = pendingDelete.name;
    onDelete(pendingDelete.id);
    dispatchToast(
      <Toast>
        <ToastTitle>„{name}“ wurde gelöscht</ToastTitle>
      </Toast>,
      { intent: "success" }
    );
    setPendingDelete(null);
  };

  return (
    <Card className={styles.card}>
      <CardHeader
        header={
          <Text weight="semibold" size={500}>
            Kunden
          </Text>
        }
        description={
          <Text size={200}>{customers.length} Kunden insgesamt</Text>
        }
      />

      <div className={styles.toolbar}>
        <Input
          className={styles.search}
          contentBefore={<Search24Regular />}
          placeholder="Kunden suchen (Name oder E-Mail)"
          value={search}
          onChange={(_e, data) => setSearch(data.value)}
        />
        <Dropdown
          placeholder="Filtern"
          aria-label="Kunden filtern"
          value={filterLabels[filterStatus]}
          selectedOptions={[filterStatus]}
          onOptionSelect={(_e, data) => {
            if (data.optionValue) {
              setFilterStatus(data.optionValue as FilterStatus);
            }
          }}
        >
          <Option value="alle">Alle Kunden</Option>
          <Option value="mit">Mit Notiz</Option>
          <Option value="ohne">Ohne Notiz</Option>
        </Dropdown>
        <div className={styles.spacer} />
        <Button
          appearance="primary"
          icon={<PersonAdd24Regular />}
          onClick={onCreate}
        >
          Neuer Kunde
        </Button>
      </div>

      {filtered.length > 0 ? (
        isCompact ? (
          <div className={styles.mobileList}>
            {filtered.map((item) => (
              <Card key={item.id} className={styles.mobileCard}>
                <div className={styles.mobileCardTop}>
                  <Text weight="semibold">{item.name}</Text>
                  <div className={styles.actionsCell}>
                    <Tooltip content="Kunde bearbeiten" relationship="label">
                      <Button
                        appearance="subtle"
                        icon={<Edit24Regular />}
                        aria-label={`${item.name} bearbeiten`}
                        onClick={() => onEdit(item)}
                      />
                    </Tooltip>
                    <Tooltip content="Kunde löschen" relationship="label">
                      <Button
                        appearance="subtle"
                        icon={<Delete24Regular />}
                        aria-label={`${item.name} löschen`}
                        onClick={() => setPendingDelete(item)}
                      />
                    </Tooltip>
                  </div>
                </div>
                <div className={styles.mobileCardDetails}>
                  <Text size={200}>{item.email}</Text>
                  <Text size={200}>{item.phone || "–"}</Text>
                  <Text size={200}>{item.company || "–"}</Text>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <DataGrid items={filtered} columns={columns} sortable getRowId={(item) => item.id}>
            <DataGridHeader>
              <DataGridRow>
                {({ renderHeaderCell }) => (
                  <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                )}
              </DataGridRow>
            </DataGridHeader>
            <DataGridBody<Customer>>
              {({ item, rowId }) => (
                <DataGridRow<Customer> key={rowId}>
                  {({ renderCell }) => (
                    <DataGridCell>{renderCell(item)}</DataGridCell>
                  )}
                </DataGridRow>
              )}
            </DataGridBody>
          </DataGrid>
        )
      ) : (
        <MessageBar intent="info" className={styles.emptyState}>
          <MessageBarBody>
            <MessageBarTitle>Keine Kunden gefunden</MessageBarTitle>
            {customers.length === 0
              ? "Es wurden noch keine Kunden erfasst."
              : "Für die aktuelle Suche/Filterkombination gibt es keine Treffer."}
          </MessageBarBody>
          {customers.length > 0 && (
            <MessageBarActions>
              <Button
                appearance="secondary"
                onClick={() => {
                  setSearch("");
                  setFilterStatus("alle");
                }}
              >
                Filter zurücksetzen
              </Button>
            </MessageBarActions>
          )}
        </MessageBar>
      )}

      <Dialog
        open={pendingDelete !== null}
        onOpenChange={(_e, data) => !data.open && setPendingDelete(null)}
      >
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Kunde löschen?</DialogTitle>
            <DialogContent>
              Möchten Sie „{pendingDelete?.name}“ wirklich endgültig löschen?
              Diese Aktion kann nicht rückgängig gemacht werden.
            </DialogContent>
            <DialogActions>
              <DialogTrigger disableButtonEnhancement>
                <Button appearance="secondary" onClick={() => setPendingDelete(null)}>
                  Abbrechen
                </Button>
              </DialogTrigger>
              <Button appearance="primary" onClick={confirmDelete}>
                Löschen
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </Card>
  );
}
