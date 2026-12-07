import BarsDataset from '../Elements/BarsDataset';
import Card from '../Elements/Card';
import type { DatasetProps } from '../Elements/chartConfig';

interface CardStatisticProps {
  data: DatasetProps;
}

function CardStatistic(props: CardStatisticProps) {
  const { data } = props;

  return (
    <>
      <Card
        title="Statistics"
        desc={
          <>
            <select className="font-bold text-2xl ">
              <option>Weekly Comparison</option>
            </select>
            <BarsDataset dataset={data} />
          </>
        }
      />
    </>
  );
}

export default CardStatistic;
