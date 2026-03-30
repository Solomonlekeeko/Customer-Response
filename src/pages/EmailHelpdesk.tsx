import React from 'react';
import { Box } from '@chakra-ui/react';
import PageHeader from '../components/UI/PageHeader';
import FeedbackTable from '../components/FeedbackTable/FeedbackTable';
import { useFeedback } from '../context';
import { exportToExcel } from '../utils/feedbackUtils';

const EmailHelpdesk = () => {
  const { emailFeedback } = useFeedback();

  const handleExport = () => {
    exportToExcel(emailFeedback, 'EKEDC_Email_Helpdesk_Feedback');
  };

  return (
    <Box>
      <PageHeader 
        title="Email Helpdesk Feedback" 
        subtitle={`E- prefix tickets · ${emailFeedback.length} entries`}
        onExport={handleExport}
      />
      
      <FeedbackTable 
        data={emailFeedback} 
        title="Email Helpdesk Tickets" 
        subtitle="E- prefix from customercare@ekedp.com · click ticket ID to open in SharePoint"
        showDistrict={false}
      />
    </Box>
  );
};

export default EmailHelpdesk;
