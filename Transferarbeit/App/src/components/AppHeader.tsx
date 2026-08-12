import {
  Button,
  Tab,
  TabList,
  Text,
  makeStyles,
  tokens,
  type SelectTabEventHandler,
} from "@fluentui/react-components";
import { QuestionCircle24Regular } from "@fluentui/react-icons";

export type Screen = "list" | "form" | "about";

const useStyles = makeStyles({
  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "8px 16px",
    padding: "12px 24px",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "saturate(180%) blur(20px)",
    borderBottomWidth: "1px",
    borderBottomStyle: "solid",
    borderBottomColor: tokens.colorNeutralStroke2,
    "@media (max-width: 480px)": {
      padding: "10px 16px",
    },
  },
  brand: {
    whiteSpace: "nowrap",
  },
  tabs: {
    flexGrow: 1,
    minWidth: "200px",
    order: 3,
    flexBasis: "100%",
    "@media (min-width: 481px)": {
      flexBasis: "auto",
      order: 0,
    },
  },
});

interface AppHeaderProps {
  screen: Screen;
  onNavigateList: () => void;
  onNavigateNew: () => void;
  onNavigateAbout: () => void;
}

export function AppHeader({
  screen,
  onNavigateList,
  onNavigateNew,
  onNavigateAbout,
}: AppHeaderProps) {
  const styles = useStyles();
  const selectedValue = screen === "form" ? "form" : "list";

  const handleTabSelect: SelectTabEventHandler = (_event, data) => {
    if (data.value === "form") {
      onNavigateNew();
    } else {
      onNavigateList();
    }
  };

  return (
    <header className={styles.header}>
      <Text className={styles.brand} weight="semibold" size={500}>
        Kundenverwaltung
      </Text>
      <TabList
        className={styles.tabs}
        selectedValue={selectedValue}
        onTabSelect={handleTabSelect}
      >
        <Tab value="list">Kunden</Tab>
        <Tab value="form">Neuer Kunde</Tab>
      </TabList>
      <Button
        appearance={screen === "about" ? "primary" : "subtle"}
        shape="circular"
        icon={<QuestionCircle24Regular />}
        aria-label="Information anzeigen"
        onClick={onNavigateAbout}
      />
    </header>
  );
}
