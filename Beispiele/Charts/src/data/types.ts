/** Domänentypen – unabhängig von Fluent UI Chart-APIs */

export interface TimeSeriesPoint {
  /** ISO-Datum, z. B. "2025-03-01" */
  date: string;
  value: number;
}

export interface TimeSeriesSeries {
  id: string;
  label: string;
  points: TimeSeriesPoint[];
}

export interface CategoryValue {
  category: string;
  value: number;
  unit?: string;
}

export interface ShareSlice {
  label: string;
  value: number;
  unit?: string;
}

export interface ProgressGoal {
  title: string;
  currentValue: number;
  minValue: number;
  maxValue: number;
  sublabel?: string;
  segments: ProgressSegment[];
}

export interface ProgressSegment {
  label: string;
  size: number;
}

/** Notenverteilung mit empirischer Häufigkeit und Gauß-Kurve */
export interface GradeDistributionPoint {
  /** Note auf der Schweizer Skala, z. B. 5.5 */
  note: number;
  /** Anzahl Studierende mit dieser Note */
  studentCount: number;
  /** Wert der angepassten Normalverteilung (Glockenkurve) */
  gauss: number;
}
