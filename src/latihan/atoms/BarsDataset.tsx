import { BarChart } from '@mui/x-charts/BarChart';

export interface RainfallData {
  month: string;
  london: number;
  paris: number;
  newYork: number;
  seoul: number;
  [key: string]: string | number;
}

interface BarsDatasetProps {
  data: RainfallData[];
}

function valueFormatter(value: number | null): string {
  return value !== null ? `${value}mm` : '';
}

const chartSetting = {
  yAxis: [
    {
      label: 'rainfall (mm)',
      width: 60,
    },
  ],
  height: 300,
};

// 3. Terapkan tipe ke parameter props
export default function BarsDataset({ data }: BarsDatasetProps) {
  return (
    <BarChart
      dataset={data}
      xAxis={[{ dataKey: 'month', scaleType: 'band' }]}
      series={[
        {
          dataKey: 'london',
          label: 'London',
          valueFormatter,
          color: '#EBFAF8',
        },
        { dataKey: 'paris', label: 'Paris', valueFormatter, color: '#A2E7E0' },
        {
          dataKey: 'newYork',
          label: 'New York',
          valueFormatter,
          color: '#59D4C8',
        },
        { dataKey: 'seoul', label: 'Seoul', valueFormatter, color: '#299D91' },
      ]}
      {...chartSetting}
    />
  );
}
