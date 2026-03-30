import React from 'react';
import { 
  SimpleGrid, 
  Box, 
  Text, 
  Heading, 
  Icon

} from '@chakra-ui/react';
import { 
  MdBarChart, 
  MdStar, 
  MdCheckCircle, 
  MdWarning 
} from 'react-icons/md';
import { Metrics } from '../types';

interface MetricsCardsProps {
  metrics: Metrics;
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ metrics }) => {
  const cards = [
    {
      label: 'Total Responses',
      value: metrics.total.toString(),
      sub: 'All submissions on record',
      icon: MdBarChart,
      bg: 'navy.500',
      shadow: '0 4px 20px rgba(0,43,92,.3)',
    },
    {
      label: 'Avg. Star Rating',
      value: `${metrics.avgRating} ★`,
      sub: 'Out of 5.0',
      icon: MdStar,
      bg: 'brand.green',
      shadow: '0 4px 20px rgba(26,107,68,.3)',
    },
    {
      label: 'Satisfaction Rate',
      value: `${metrics.satisfactionRate}%`,
      sub: `${metrics.positiveCount} positive responses`,
      icon: MdCheckCircle,
      bg: '#7A5E00',
      shadow: '0 4px 20px rgba(122,94,0,.3)',
    },
    {
      label: 'Need Attention',
      value: metrics.negativeCount.toString(),
      sub: 'Negative feedback',
      icon: MdWarning,
      bg: 'brand.red',
      shadow: '0 4px 20px rgba(200,24,26,.3)',
    },
  ];

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing={4} mb={6}>
      {cards.map((card, idx) => (
        <Box 
          key={idx}
          bg={card.bg}
          p="22px 22px 18px"
          borderRadius="lg"
          position="relative"
          overflow="hidden"
          boxShadow={card.shadow}
          transition="transform 0.2s"
          _hover={{ transform: 'translateY(-2px)' }}
          color="white"
        >
          <Icon 
            as={card.icon} 
            position="absolute" 
            right="18px" 
            top="16px" 
            boxSize="40px" 
            opacity={0.12} 
          />
          <Text 
            fontSize="10.5px" 
            textTransform="uppercase" 
            letterSpacing="0.9px" 
            fontWeight="600" 
            mb={2.5} 
            color="whiteAlpha.600"
          >
            {card.label}
          </Text>
          <Heading 
            fontFamily="heading" 
            fontSize="44px" 
            lineHeight="1" 
            mb={1.5} 
            fontWeight="700"
          >
            {card.value}
          </Heading>
          <Text fontSize="12px" color="whiteAlpha.600" fontWeight="500" noOfLines={1}>
            {card.sub}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  );
};

export default MetricsCards;
