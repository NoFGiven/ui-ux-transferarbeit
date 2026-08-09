import type {
  CategoryValue,
  GradeDistributionPoint,
  ProgressGoal,
  ShareSlice,
  TimeSeriesSeries,
} from './types';

/** Einschreibungen pro Monat – zwei Studiengänge */
export const enrollmentTrend: TimeSeriesSeries[] = [
  {
    id: 'informatik',
    label: 'Informatik',
    points: [
      { date: '2025-01-01', value: 820 },
      { date: '2025-02-01', value: 845 },
      { date: '2025-03-01', value: 910 },
      { date: '2025-04-01', value: 935 },
      { date: '2025-05-01', value: 960 },
      { date: '2025-06-01', value: 988 },
    ],
  },
  {
    id: 'design',
    label: 'Mediendesign',
    points: [
      { date: '2025-01-01', value: 410 },
      { date: '2025-02-01', value: 425 },
      { date: '2025-03-01', value: 440 },
      { date: '2025-04-01', value: 452 },
      { date: '2025-05-01', value: 468 },
      { date: '2025-06-01', value: 475 },
    ],
  },
];

/** Durchschnittliche Modulbewertungen nach Fachbereich (Schweizer Notenskala 1–6) */
export const moduleGrades: CategoryValue[] = [
  { category: 'Mathematik', value: 4.5, unit: 'Note' },
  { category: 'Programmierung', value: 5.2, unit: 'Note' },
  { category: 'UX Design', value: 5.5, unit: 'Note' },
  { category: 'Projektmanagement', value: 4.3, unit: 'Note' },
  { category: 'Englisch', value: 4.8, unit: 'Note' },
];

/** Wöchentliche Lernzeit nach Aktivität */
export const learningTimeShares: ShareSlice[] = [
  { label: 'Vorlesungen', value: 12, unit: 'Std.' },
  { label: 'Übungen', value: 8, unit: 'Std.' },
  { label: 'Selbststudium', value: 18, unit: 'Std.' },
  { label: 'Gruppenarbeit', value: 6, unit: 'Std.' },
  { label: 'Prüfungsvorbereitung', value: 4, unit: 'Std.' },
];

/** Fortschritt beim Abschlussprojekt */
export const thesisProgress: ProgressGoal = {
  title: 'Abschlussprojekt',
  currentValue: 72,
  minValue: 0,
  maxValue: 100,
  sublabel: 'Zielerreichung',
  segments: [
    { label: 'Recherche', size: 20 },
    { label: 'Implementierung', size: 40 },
    { label: 'Dokumentation', size: 25 },
    { label: 'Präsentation', size: 15 },
  ],
};

/**
 * Notenverteilung einer Prüfung inkl. angepasster Gauß-Kurve.
 * Balken = empirische Häufigkeit, Linie = Normalverteilung.
 */
export const gradeDistribution: GradeDistributionPoint[] = [
  { note: 4.5, studentCount: 0, gauss: 0.0094 },
  { note: 4.75, studentCount: 1, gauss: 0.0997 },
  { note: 5.0, studentCount: 0, gauss: 0.5641 },
  { note: 5.25, studentCount: 2, gauss: 1.709 },
  { note: 5.5, studentCount: 4, gauss: 2.772 },
  { note: 5.75, studentCount: 2, gauss: 2.4073 },
  { note: 6.0, studentCount: 0, gauss: 1.1194 },
];
