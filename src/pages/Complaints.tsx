import React from 'react';
import { Box } from '@chakra-ui/react';
import PageHeader from '../components/UI/PageHeader';
import FeedbackTable from '../components/FeedbackTable/FeedbackTable';
import { useFeedback } from '../context';
import { exportToExcel } from '../utils/feedbackUtils';

const Complaints = () => {
  const { allFeedback } = useFeedback();
  const complaintsData = allFeedback.filter(r => r.s !== 'positive');

  const handleExport = () => {
    exportToExcel(complaintsData, 'EKEDC_Complaints_Log');
  };

  return (
    <Box>
      <PageHeader 
        title="Complaints Log" 
        subtitle="All negative & neutral feedback requiring action"
        onExport={handleExport}
      />
      
      <FeedbackTable 
        data={complaintsData} 
        title="Unresolved & Partial Complaints" 
        subtitle="Click ticket to view in SharePoint · expand to add QA remarks"
        showDistrict={true}
        defaultFilter="negative"
        isComplaints={true}
      />
    </Box>
  );
};

export default Complaints;
