import { Box, SimpleGrid, VStack, Text } from '@chakra-ui/react';
import PageHeader from '../components/UI/PageHeader';
import MetricsCards from '../components/MetricsCards';
import { useFeedback } from '../context';
import { calculateMetrics, exportToExcel } from '../utils/feedbackUtils';
import { FeedbackEntry, Metrics } from '../types';

const MonthlyReport = () => {
  const { allFeedback } = useFeedback();
  const metrics: Metrics = calculateMetrics(allFeedback);

  const topPositive = allFeedback
    .filter(r => r.s === 'positive' && r.comment && r.comment.length > 8)
    .slice(0, 5);

  const topNegative = allFeedback
    .filter(r => r.s === 'negative' && r.comment && r.comment.length > 8)
    .slice(0, 5);

  const handleExport = () => {
    exportToExcel(allFeedback, 'EKEDC_Monthly_Report');
  };

  const FeedbackCard = ({ entry, color }: { entry: FeedbackEntry; color: string }) => (
    <Box 
      p="12px 14px" 
      bg={`${color}Light`} 
      borderRadius="md" 
      borderLeft="3px solid" 
      borderLeftColor={color}
    >
      <Text fontSize="12px" color={color} fontWeight="600" mb={1}>
        {entry.id} {entry.district ? ` - ${entry.district}` : ''} - {entry.date}
      </Text>
      <Text fontSize="14px" color="brand.ink2" fontStyle="italic">
        "{entry.comment.length > 130 ? `${entry.comment.slice(0, 130)}...` : entry.comment}"
      </Text>
    </Box>
  );

  return (
    <Box>
      <PageHeader 
        title="Monthly Report" 
        subtitle="Feb – Mar 2026 · Full summary"
        onExport={handleExport}
      />
      
      <MetricsCards metrics={metrics} />

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={4}>
        <Box bg="white" border="1px solid" borderColor="brand.border" borderRadius="lg" overflow="hidden">
          <Box p="20px 26px 16px" borderBottom="1px solid" borderColor="brand.border">
            <Text fontFamily="heading" fontSize="19px" color="brand.ink" fontWeight="600">
              Top Positive Feedback
            </Text>
            <Text fontSize="12.5px" color="brand.ink3" mt={1}>
              Best rated this period
            </Text>
          </Box>
          <VStack p={5} spacing={3} align="stretch">
            {topPositive.map((r) => (
              <FeedbackCard key={r.id} entry={r} color="brand.green" />
            ))}
          </VStack>
        </Box>

        <Box bg="white" border="1px solid" borderColor="brand.border" borderRadius="lg" overflow="hidden">
          <Box p="20px 26px 16px" borderBottom="1px solid" borderColor="brand.border">
            <Text fontFamily="heading" fontSize="19px" color="brand.ink" fontWeight="600">
              Critical Issues Raised
            </Text>
            <Text fontSize="12.5px" color="brand.ink3" mt={1}>
              Most urgent negative feedback
            </Text>
          </Box>
          <VStack p={5} spacing={3} align="stretch">
            {topNegative.map((r) => (
              <FeedbackCard key={r.id} entry={r} color="brand.red" />
            ))}
          </VStack>
        </Box>
      </SimpleGrid>
    </Box>
  );
};

export default MonthlyReport;
