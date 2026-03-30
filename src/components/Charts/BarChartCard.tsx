import React from 'react';
import { 
  Box, 
  Text, 
  VStack 
} from '@chakra-ui/react';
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
import { FeedbackEntry } from '../../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface BarChartCardProps {
  data: FeedbackEntry[];
}

const BarChartCard: React.FC<BarChartCardProps> = ({ data }) => {
  const counts = [1, 2, 3, 4, 5].map(
    (s) => data.filter((r) => r.stars === s).length
  );

  const chartData = {
    labels: ['1 star', '2 stars', '3 stars', '4 stars', '5 stars'],
    datasets: [
      {
        data: counts,
        backgroundColor: [
          'rgba(200, 24, 26, 0.18)',
          'rgba(200, 24, 26, 0.09)',
          'rgba(184, 134, 11, 0.18)',
          'rgba(26, 107, 68, 0.18)',
          'rgba(26, 107, 68, 0.82)',
        ],
        borderColor: ['#C8181A', '#C8181A', '#B8860B', '#1A6B44', '#1A6B44'],
        borderWidth: 1.5,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (c: TooltipItem<'bar'>) => ` ${c.raw} responses`,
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
        ticks: { color: '#5A6E8C', stepSize: 1 },
      },
    },
  };

  return (
    <Box 
      bg="white" 
      border="1px solid" 
      borderColor="brand.border" 
      borderRadius="lg" 
      p={6}
      h="100%"
    >
      <VStack align="stretch" spacing={1} mb={4}>
        <Text 
          fontFamily="heading" 
          fontSize="17px" 
          color="brand.ink" 
          fontWeight="600"
        >
          Star rating distribution
        </Text>
        <Text fontSize="12px" color="brand.ink3">
          All {data.length} customer responses
        </Text>
      </VStack>
      <Box h="220px">
        <Bar data={chartData} options={options} />
      </Box>
    </Box>
  );
};

export default BarChartCard;
