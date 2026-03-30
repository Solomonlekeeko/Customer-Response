import React from 'react';
import { Box } from '@chakra-ui/react';
import PageHeader from '../components/UI/PageHeader';
import FeedbackTable from '../components/FeedbackTable/FeedbackTable';
import { useFeedback } from '../context';
import { exportToExcel } from '../utils/feedbackUtils';

const DistrictFeedback = () => {
  const { districtFeedback } = useFeedback();

  const handleExport = () => {
    exportToExcel(districtFeedback, 'EKEDC_District_Feedback');
  };

  return (
    <Box>
      <PageHeader 
        title="District Feedback" 
        subtitle={`Walk-in & direct submissions · ${districtFeedback.length} entries`}
        onExport={handleExport}
      />
      
      <FeedbackTable 
        data={districtFeedback} 
        title="District Tickets" 
        subtitle="Click ticket ID to open exact ticket in SharePoint Issue Tracker"
        showDistrict={true}
      />
    </Box>
  );
};

export default DistrictFeedback;
