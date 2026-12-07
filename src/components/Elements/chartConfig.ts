import { type BarSeries } from '@mui/x-charts/BarChart';
import { type DatasetElementType } from '@mui/x-charts/internals';

export interface DatasetProps {
  data: DatasetElementType<string | number>[];
  dataKey: string;
  series: Omit<BarSeries, 'type'>[];
}

export function valueFormatter(value: number | null) {
  return `${value}mm`;
}
