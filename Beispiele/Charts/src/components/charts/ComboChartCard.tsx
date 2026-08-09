import { useMemo } from 'react';
import {
  DataVizPalette,
  getColorFromToken,
  VerticalBarChart,
} from '@fluentui/react-charting';

import { gradeDistribution } from '../../data/sampleData';
import { mapToGradeDistributionChartPoints } from '../../mappers/chartMappers';
import { ChartCard } from '../ChartCard';

export function ComboChartCard() {
  const chartPoints = useMemo(
    () => mapToGradeDistributionChartPoints(gradeDistribution),
    [],
  );

  const lineColor = getColorFromToken(DataVizPalette.color7);

  return (
    <ChartCard
      title="Combo Chart"
      description="Notenverteilung: Balken zeigen die Anzahl Studierende, die Linie die angepasste Gaußsche Normalverteilung (Glockenkurve)."
      chartMinHeight={320}
    >
      <VerticalBarChart
        chartTitle="Notenverteilung mit Gauß-Kurve"
        data={chartPoints}
        enableReflow
        useSingleColor
        hideLabels
        yAxisTitle="Anzahl Studenten"
        secondaryYAxistitle="Gauss"
        xAxisTitle="Note"
        lineLegendText="Gauss"
        lineLegendColor={lineColor}
        lineOptions={{ strokeWidth: 3, lineBorderWidth: '2', curve: 'natural' }}
        height={320}
        barWidth={32}
        margins={{ left: 48, right: 48, bottom: 48 }}
      />
    </ChartCard>
  );
}
