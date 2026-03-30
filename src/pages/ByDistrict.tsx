import React from 'react';
import { Box, SimpleGrid, HStack, Text, Badge } from '@chakra-ui/react';
import PageHeader from '../components/UI/PageHeader';
import DistrictStackedChart from '../components/Charts/DistrictStackedChart';
import { useFeedback } from '../context';
import { getDistrictSummaries } from '../utils/feedbackUtils';

const ByDistrict = () => {
  const { allFeedback } = useFeedback();
  const summaries = getDistrictSummaries(allFeedback);

  return (
    <Box>
      <PageHeader 
        title="By District" 
        subtitle="Satisfaction breakdown across all districts"
      />
      
      <DistrictStackedChart summaries={summaries} />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing={4}>
        {summaries.map((d) => {
          const sat = d.total > 0 ? Math.round((d.pos / d.total) * 100) : 0;
          const bc = sat >= 60 ? 'brand.green' : sat >= 40 ? 'brand.gold' : 'brand.red';
          
          return (
            <Box 
              key={d.name} 
              bg="white" 
              border="1px solid" 
              borderColor="brand.border" 
              borderRadius="lg" 
              overflow="hidden"
            >
              <Box p="18px 20px 16px">
                <HStack justify="space-between" mb={3}>
                  <Text 
                    fontFamily="heading" 
                    fontSize="17px" 
                    fontWeight="700" 
                    color="brand.ink"
                  >
                    {d.name}
                  </Text>
                  <Badge 
                    variant="solid" 
                    bg="navy.50" 
                    color="navy.500" 
                    borderRadius="full" 
                    px={3} 
                    fontSize="12px"
                    textTransform="none"
                    border="1px solid"
                    borderColor="navy.100"
                  >
                    {d.total} responses
                  </Badge>
                </HStack>

                <HStack spacing={2} mb={3}>
                  <HStack spacing={1.5} fontSize="11px" fontWeight="500">
                    <Box w="5px" h="5px" borderRadius="full" bg="brand.green" />
                    <Text color="brand.green">{d.pos} pos</Text>
                  </HStack>
                  <HStack spacing={1.5} fontSize="11px" fontWeight="500">
                    <Box w="5px" h="5px" borderRadius="full" bg="brand.gold" />
                    <Text color="brand.gold">{d.neu} neu</Text>
                  </HStack>
                  <HStack spacing={1.5} fontSize="11px" fontWeight="500">
                    <Box w="5px" h="5px" borderRadius="full" bg="brand.red" />
                    <Text color="brand.red">{d.neg} neg</Text>
                  </HStack>
                </HStack>

                <Box h="7px" bg="brand.border" borderRadius="full" overflow="hidden" mb={2}>
                  <Box h="100%" w={`${sat}%`} bg={bc} borderRadius="full" />
                </Box>
                
                <Text fontSize="12px" color="brand.ink3" fontWeight="500">
                  {sat}% satisfaction
                </Text>
              </Box>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
};

export default ByDistrict;
