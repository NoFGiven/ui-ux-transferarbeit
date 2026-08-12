import { Button, Card, CardHeader, Text, makeStyles } from "@fluentui/react-components";
import { ArrowLeft24Regular } from "@fluentui/react-icons";

const useStyles = makeStyles({
  card: {
    padding: "8px",
    maxWidth: "520px",
  },
  body: {
    marginTop: "8px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  actions: {
    marginTop: "20px",
  },
});

interface InfoPanelProps {
  onBack: () => void;
}

export function InfoPanel({ onBack }: InfoPanelProps) {
  const styles = useStyles();

  return (
    <Card className={styles.card}>
      <CardHeader
        header={
          <Text weight="semibold" size={500}>
            Über diese Anwendung
          </Text>
        }
      />
      <div className={styles.body}>
        <Text>
          Kundenverwaltung – ein internes Tool zur Erfassung und Pflege von
          Kundendaten. Nutzen Sie die Navigation oben, um Kunden anzuzeigen
          oder neu zu erfassen.
        </Text>
        <Text>Bei Fragen wenden Sie sich an das interne Support-Team.</Text>
      </div>
      <div className={styles.actions}>
        <Button
          appearance="secondary"
          icon={<ArrowLeft24Regular />}
          onClick={onBack}
        >
          Zurück zur Übersicht
        </Button>
      </div>
    </Card>
  );
}
