import React, { useState } from 'react';
import { 
  Box, 
  SimpleGrid, 
  Text, 
  Link, 
  VStack, 
  Textarea, 
  Button, 
  HStack, 
  Badge, 
  Fade,
  Icon
} from '@chakra-ui/react';
import { MdInsertLink } from 'react-icons/md';
import { FeedbackEntry } from '../../types';
import { getSharePointUrl } from '../../utils/feedbackUtils';
import StarRating from '../UI/StarRating';
import { useFeedback } from '../../context';

interface ExpandedRowProps {
  entry: FeedbackEntry;
}

const InfoItem = ({ label, value, isLink = false, spUrl, entryId }: { 
  label: string; 
  value: string | React.ReactNode; 
  isLink?: boolean;
  spUrl: string;
  entryId: string;
}) => (
  <Box>
    <Text 
      fontSize="10.5px" 
      color="brand.ink3" 
      textTransform="uppercase" 
      letterSpacing="0.7px" 
      fontWeight="600" 
      mb={1}
    >
      {label}
    </Text>
    {isLink ? (
      <Link 
        href={spUrl} 
        isExternal 
        color="navy.500" 
        fontWeight="700" 
        fontSize="14px"
        display="flex"
        alignItems="center"
        gap={1}
      >
        {entryId} <Icon as={MdInsertLink} />
      </Link>
    ) : (
      <Text fontSize="14px" color="brand.ink" fontWeight="500">
        {value}
      </Text>
    )}
  </Box>
);

const ExpandedRow: React.FC<ExpandedRowProps> = ({ entry }) => {
  const { getRemark, setRemark } = useFeedback();
  const [remark, setRemarkValue] = useState(() => getRemark(entry.id, entry.ts));
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setRemark(entry.id, entry.ts, remark);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2200);
  };

  const handleClear = () => {
    setRemarkValue('');
    setRemark(entry.id, entry.ts, '');
  };

  const spUrl = getSharePointUrl(entry.id);

  return (
    <Box p="20px 22px 24px" bg="navy.50" borderBottom="1px solid" borderColor="navy.100">
      <SimpleGrid columns={{ base: 2, md: 5 }} spacing={4} mb={4}>
        <InfoItem label="Ticket ID" value={entry.id} isLink spUrl={spUrl} entryId={entry.id} />
        <InfoItem label="Stars" value={<StarRating rating={entry.stars} />} spUrl={spUrl} entryId={entry.id} />
        <InfoItem label="Date" value={entry.date} spUrl={spUrl} entryId={entry.id} />
        <InfoItem label="Time" value={entry.time || '--'} spUrl={spUrl} entryId={entry.id} />
        <InfoItem label="District" value={entry.district || '--'} spUrl={spUrl} entryId={entry.id} />
      </SimpleGrid>

      <VStack align="stretch" spacing={2} mb={4}>
        <Text 
          fontSize="10.5px" 
          color="brand.ink3" 
          textTransform="uppercase" 
          letterSpacing="0.7px" 
          fontWeight="600"
        >
          Customer comment
        </Text>
        <Box 
          bg="white" 
          border="1px solid" 
          borderColor="navy.100" 
          borderRadius="md" 
          p="14px 16px 14px 20px" 
          fontSize="15px" 
          color="brand.ink2" 
          lineHeight="1.8" 
          fontStyle="italic" 
          borderLeft="3px solid" 
          borderLeftColor="navy.500"
        >
          "{entry.comment || 'No comment provided'}"
        </Box>
      </VStack>

      <Box bg="white" p={4} borderRadius="md" border="1px solid" borderColor="brand.border">
        <HStack mb={3} spacing={2}>
          <Text 
            fontSize="10.5px" 
            color="brand.ink3" 
            textTransform="uppercase" 
            letterSpacing="0.7px" 
            fontWeight="600"
          >
            QA Remark
          </Text>
          <Badge bg="brand.gold" color="white" fontSize="9.5px" px={2} borderRadius="full">
            QA ONLY
          </Badge>
        </HStack>
        
        <Textarea 
          placeholder="Add QA observation..." 
          value={remark} 
          onChange={(e) => setRemarkValue(e.target.value)}
          fontSize="13.5px"
          borderColor="brand.border2"
          _focus={{ borderColor: "navy.500", boxShadow: "none" }}
          minH="70px"
          mb={3}
        />

        <HStack spacing={2} align="center">
          <Button 
            bg="navy.500" 
            color="white" 
            size="sm" 
            fontSize="13px" 
            fontWeight="500"
            _hover={{ bg: "navy.400" }}
            onClick={handleSave}
          >
            Save Remark
          </Button>
          <Button 
            variant="outline" 
            color="brand.red" 
            borderColor="brand.redLight" 
            size="sm" 
            fontSize="13px"
            _hover={{ bg: "brand.redLight" }}
            onClick={handleClear}
          >
            Clear
          </Button>
          <Fade in={isSaved}>
            <Text fontSize="12px" color="brand.green" fontWeight="500">
              Saved
            </Text>
          </Fade>
        </HStack>
      </Box>
    </Box>
  );
};

export default ExpandedRow;
