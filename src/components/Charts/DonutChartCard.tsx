import React from 'react';
import { 
  Box, 
  Text, 
  VStack, 
  HStack, 
  Center
} from '@chakra-ui/react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  TooltipItem,
  ChartOptions,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { FeedbackEntry } from '../../types';

ChartJS.register(ArcElement, Tooltip, Legend);

interface DonutChartCardProps {
  data: FeedbackEntry[];
}

const LegendItem = ({ color, label, count }: { color: string; label: string; count: number }) => (
  <HStack justify="space-between" w="100%">
    <HStack spacing={2.5}>
      <Box w="10px" h="10px" borderRadius="full" bg={color} />
      <Text fontSize="13.5px" color="brand.ink2">{label}</Text>
    </HStack>
    <Text fontSize="14px" fontWeight="600" color="brand.ink">{count}</Text>
  </HStack>
);

const DonutChartCard: React.FC<DonutChartCardProps> = ({ data }) => {
  const pos = data.filter((r) => r.s === 'positive').length;
  const neu = data.filter((r) => r.s === 'neutral').length;
  const neg = data.filter((r) => r.s === 'negative').length;
  const total = data.length;
  const sat = total > 0 ? Math.round((pos / total) * 100) : 0;

  const chartData = {
    datasets: [
      {
        data: [pos, neu, neg],
        backgroundColor: ['#1A6B44', '#B8860B', '#C8181A'],
        borderWidth: 0,
        spacing: 3,
      },
    ],
  };

  const options: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '74%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (c: TooltipItem<'doughnut'>) => ` ${c.raw} responses`,
        },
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
    >
      <VStack align="stretch" spacing={1} mb={4}>
        <Text 
          fontFamily="heading" 
          fontSize="17px" 
          color="brand.ink" 
          fontWeight="600"
        >
          Sentiment overview
        </Text>
        <Text fontSize="12px" color="brand.ink3">
          Satisfaction breakdown
        </Text>
      </VStack>

      <Box position="relative" w="158px" h="158px" mx="auto" mb={5}>
        <Doughnut data={chartData} options={options} />
        <Center 
          position="absolute" 
          top="0" 
          left="0" 
          right="0" 
          bottom="0" 
          flexDirection="column"
        >
          <Text 
            fontFamily="heading" 
            fontSize="30px" 
            color="brand.ink" 
            lineHeight="1" 
            fontWeight="700"
          >
            {sat}%
          </Text>
          <Text fontSize="11px" color="brand.ink3">
            positive
          </Text>
        </Center>
      </Box>

      <VStack spacing={2.5} align="stretch">
        <LegendItem color="#1A6B44" label="Positive" count={pos} />
        <LegendItem color="#B8860B" label="Neutral" count={neu} />
        <LegendItem color="#C8181A" label="Negative" count={neg} />
      </VStack>
    </Box>
  );
};

export default DonutChartCard;
