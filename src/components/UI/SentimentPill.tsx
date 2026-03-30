import React from 'react';
import { HStack, Box, Text } from '@chakra-ui/react';
import { Sentiment } from '../../types';
import { getSentimentColor, getSentimentBg } from '../../utils/feedbackUtils';

interface SentimentPillProps {
  sentiment: Sentiment;
}

const SentimentPill: React.FC<SentimentPillProps> = ({ sentiment }) => {
  const color = getSentimentColor(sentiment);
  const bg = getSentimentBg(sentiment);
  const label = sentiment.charAt(0).toUpperCase() + sentiment.slice(1);

  return (
    <HStack 
      bg={bg} 
      color={color} 
      px={3} 
      py={1} 
      borderRadius="full" 
      display="inline-flex" 
      spacing={1.5}
      fontSize="11.5px"
      fontWeight="500"
    >
      <Box w="5px" h="5px" borderRadius="full" bg="currentColor" />
      <Text>{label}</Text>
    </HStack>
  );
};

export default SentimentPill;
