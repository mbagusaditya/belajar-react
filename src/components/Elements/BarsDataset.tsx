import { BarChart, type BarSeries } from '@mui/x-charts/BarChart';
import { type DatasetElementType } from '@mui/x-charts/internals';
import { useTheme } from '../../context/themeContext';

const chartSetting = {
  height: 300,
  yAxis: [
    {
      disableTicks: true,
      disableLine: true,
      width: 50,
    },
  ],
  grid: {
    horizontal: true,
  },
  sx: {
    ['& .MuiChartsAxis-left .MuiChartsAxis-tickLabel']: {
      fill: '#9F9F9F',
    },
    ['& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel']: {
      fill: '#9F9F9F',
    },
  },
};

export interface DatasetProps {
  data: DatasetElementType<string | number>[];
  dataKey: string;
  series: Omit<BarSeries, 'type'>[];
}

interface BarsDatasetProps {
  dataset: DatasetProps;
}

export default function BarsDataset(props: BarsDatasetProps) {
  const { dataset } = props;
  const { theme } = useTheme();

  const expensesSeries = dataset.series.map((item) => {
    return item.dataKey === 'amountLastWeek'
      ? { ...item, color: theme.color }
      : item;
  });

  return (
    <BarChart
      dataset={dataset.data}
      xAxis={[{ dataKey: dataset.dataKey, categoryGapRatio: 0.5 }]}
      series={expensesSeries}
      {...chartSetting}
    />
  );
}
