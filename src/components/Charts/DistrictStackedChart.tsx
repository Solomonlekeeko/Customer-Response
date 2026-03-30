import React from 'react';
import { Box } from '@chakra-ui/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TooltipItem,
  ChartOptions,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { DistrictSummary } from '../../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface DistrictStackedChartProps {
  summaries: DistrictSummary[];
}

const DistrictStackedChart: React.FC<DistrictStackedChartProps> = ({ summaries }) => {
  const chartData = {
    labels: summaries.map((d) => d.name),
    datasets: [
      {
        label: 'Positive',
        data: summaries.map((d) => d.pos),
        backgroundColor: '#1A6B44',
        borderRadius: 4,
        stack: 's',
      },
      {
        label: 'Neutral',
        data: summaries.map((d) => d.neu),
        backgroundColor: '#B8860B',
        stack: 's',
      },
      {
        label: 'Negative',
        data: summaries.map((d) => d.neg),
        backgroundColor: '#C8181A',
        stack: 's',
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callbacks: {
          label: (c: TooltipItem<'bar'>) => ` ${c.raw} ${c.dataset.label}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#5A6E8C' },
      },
      y: {
        grid: { color: '#EEF2F8' },
        border: { display: false },
        ticks: { color: '#5A6E8C', stepSize: 2 },
      },
    },
  };

  return (
    <Box bg="white" border="1px solid" borderColor="brand.border" borderRadius="lg" p={6} mb={5}>
      <Box h="250px">
        <Bar data={chartData} options={options} />
      </Box>
    </Box>
  );
};

export default DistrictStackedChart;
