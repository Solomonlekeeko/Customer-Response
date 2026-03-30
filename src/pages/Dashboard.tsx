import React from 'react';
import { Box, SimpleGrid } from '@chakra-ui/react';
import PageHeader from '../components/UI/PageHeader';
import MetricsCards from '../components/MetricsCards';
import BarChartCard from '../components/Charts/BarChartCard';
import DonutChartCard from '../components/Charts/DonutChartCard';
import FeedbackTable from '../components/FeedbackTable/FeedbackTable';
import { useFeedback } from '../context';
import { calculateMetrics, exportToExcel } from '../utils/feedbackUtils';

const Dashboard = () => {
  const { allFeedback, setFeedbackData } = useFeedback();
  const metrics = calculateMetrics(allFeedback);



  const handleExport = () => {
    exportToExcel(allFeedback, 'EKEDC_All_Feedback');
  };

  return (
    <Box>
      <PageHeader 
        title="Customer Satisfaction" 
        subtitle={`${allFeedback.length} submissions · Feb – Mar 2026`}
        onExport={handleExport}
      />
      
      <MetricsCards metrics={metrics} />

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} mb={8}>
        <BarChartCard data={allFeedback} />
        <DonutChartCard data={allFeedback} />
      </SimpleGrid>

      <FeedbackTable 
        data={allFeedback} 
        title="All Customer Feedback" 
        subtitle="Click ticket ID to open in SharePoint · click row to expand & add QA remark"
      />
    </Box>
  );
};

export default Dashboard;
