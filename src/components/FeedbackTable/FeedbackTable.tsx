import React, { useState, useMemo } from 'react';
import { 
  Box, 
  Table, 
  Thead, 
  Tbody, 
  Tr, 
  Th, 
  Td, 
  Text, 
  Select, 
  HStack, 
  Button, 
  Link,
  TableContainer,
  Icon,
  Collapse,
  Badge, 
  Center,
  useDisclosure
} from '@chakra-ui/react';
import { FeedbackEntry, FilterOption, SortOption } from '../../types';
import { getSharePointUrl } from '../../utils/feedbackUtils';
import StarRating from '../UI/StarRating';
import SentimentPill from '../UI/SentimentPill';
import SentimentFilter from './SentimentFilter';
import ExpandedRow from './ExpandedRow';
import TicketDetailModal from './TicketDetailModal';
import { useFeedback } from '../../context';

interface FeedbackTableProps {
  data: FeedbackEntry[];
  title: string;
  subtitle: string;
  showDistrict?: boolean;
  defaultFilter?: FilterOption;
  isComplaints?: boolean;
}

const FeedbackTable: React.FC<FeedbackTableProps> = ({ 
  data, 
  title, 
  subtitle, 
  showDistrict = true,
  defaultFilter = 'all',
  isComplaints = false
}) => {
  const { getRemark } = useFeedback();
  const [filter, setFilter] = useState<FilterOption>(defaultFilter);
  const [sort, setSort] = useState<SortOption>('d');
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedTicketId, setSelectedTicketId] = useState<string>('');
  const [selectedEntry, setSelectedEntry] = useState<FeedbackEntry | undefined>();

  const filteredData = useMemo(() => {
    let result = [...data];
    
    // Filter
    if (filter !== 'all') {
      if (filter === 'all-neg') {
        result = result.filter(r => r.s !== 'positive');
      } else {
        result = result.filter(r => r.s === filter);
      }
    }

    // Sort
    result.sort((a, b) => {
      if (sort === 'hi') return b.stars - a.stars;
      if (sort === 'lo') return a.stars - b.stars;
      // Default 'd' (newest first)
      return b.ts - a.ts;
    });

    return result;
  }, [data, filter, sort]);

  const toggleRow = (key: string) => {
    setExpandedRows(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleTicketClick = (e: React.MouseEvent, entry: FeedbackEntry) => {
    e.stopPropagation();
    setSelectedTicketId(entry.id);
    setSelectedEntry(entry);
    onOpen();
  };

  return (
    <Box bg="white" border="1px solid" borderColor="brand.border" borderRadius="lg" overflow="hidden">
      <Box p="20px 26px 16px" borderBottom="1px solid" borderColor="brand.border">
        <HStack justify="space-between" align="center" wrap="wrap" spacing={4}>
          <Box>
            <Text fontFamily="heading" fontSize="19px" color="brand.ink" fontWeight="600">
              {title}
            </Text>
            <Text fontSize="12.5px" color="brand.ink3" mt={1}>
              {subtitle}
            </Text>
          </Box>
          <HStack spacing={2} wrap="wrap">
            <SentimentFilter 
              currentFilter={filter} 
              onFilterChange={setFilter} 
              isComplaints={isComplaints} 
            />
            <Select 
              value={sort} 
              onChange={(e) => setSort(e.target.value as SortOption)}
              size="sm"
              w="150px"
              borderRadius="md"
              borderColor="brand.border"
              fontSize="12.5px"
              bg="white"
            >
              <option value="d">Newest first</option>
              <option value="hi">Highest rated</option>
              <option value="lo">Lowest rated</option>
            </Select>
          </HStack>
        </HStack>
      </Box>

      <TableContainer overflowX="auto" sx={{
        '&::-webkit-scrollbar': { height: '6px' },
        '&::-webkit-scrollbar-thumb': { background: 'brand.border2', borderRadius: '10px' }
      }}>
        <Table variant="simple" size="sm" sx={{ tableLayout: 'auto', minW: '1000px' }}>
          <Thead bg="gray.50">
            <Tr>
              <Th fontSize="11px" color="brand.ink3" py={4} letterSpacing="0.8px" minW="100px">Ticket ID</Th>
              <Th fontSize="11px" color="brand.ink3" py={4} letterSpacing="0.8px" minW="250px">Feedback</Th>
              <Th fontSize="11px" color="brand.ink3" py={4} letterSpacing="0.8px">Rating</Th>
              <Th fontSize="11px" color="brand.ink3" py={4} letterSpacing="0.8px">Sentiment</Th>
              <Th fontSize="11px" color="brand.ink3" py={4} letterSpacing="0.8px" minW="140px">Date & Time</Th>
              {showDistrict && <Th fontSize="11px" color="brand.ink3" py={4} letterSpacing="0.8px" minW="120px">District</Th>}
              <Th fontSize="11px" color="brand.ink3" py={4} letterSpacing="0.8px" minW="140px">QA Remark</Th>
              <Th></Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredData.map((entry) => {
              const rowKey = `${entry.id}_${entry.ts}`;
              const isExpanded = expandedRows[rowKey];
              const remark = getRemark(entry.id, entry.ts);
              const preview = entry.comment && entry.comment.length > 55 
                ? `${entry.comment.slice(0, 55)}...` 
                : entry.comment || '--';

              return (
                <React.Fragment key={rowKey}>
                  <Tr 
                    cursor="pointer" 
                    bg={isExpanded ? "navy.50" : "transparent"}
                    _hover={{ bg: isExpanded ? "navy.50" : "gray.50" }}
                    onClick={() => toggleRow(rowKey)}
                    transition="background 0.1s"
                  >
                    <Td py={3}>
                      <Link 
                        onClick={(e) => handleTicketClick(e, entry)}
                        display="inline-block"
                        p="5px 11px"
                        borderRadius="md"
                        bg="brand.slate"
                        border="1px solid"
                        borderColor="brand.border2"
                        color="navy.500"
                        fontWeight="700"
                        fontSize="14px"
                        _hover={{ bg: "navy.500", color: "white", textDecoration: 'none' }}
                      >
                        {entry.id}
                      </Link>
                      <Text fontSize="11px" color="brand.ink4" mt={1}>View Details</Text>
                    </Td>
                    <Td py={4}>
                      <Text fontWeight="600" color="brand.ink" fontSize="14px" noOfLines={1}>{entry.fb}</Text>
                      <Text fontSize="13px" color="brand.ink4" mt={0.5} maxW={{ base: "200px", xl: "350px" }} noOfLines={1}>{preview}</Text>
                    </Td>
                    <Td py={3}><StarRating rating={entry.stars} /></Td>
                    <Td py={3}><SentimentPill sentiment={entry.s} /></Td>
                    <Td py={3}>
                      <Text fontSize="13px" color="brand.ink3">{entry.date}</Text>
                      <Text fontSize="11.5px" color="brand.ink4" mt={0.5}>{entry.time}</Text>
                    </Td>
                    {showDistrict && (
                      <Td py={3}>
                        {entry.district ? (
                          <Badge 
                            variant="outline" 
                            colorScheme="blue" 
                            borderRadius="full" 
                            px={3} 
                            py={0.5}
                            fontSize="12px"
                            textTransform="none"
                            bg="blue.50"
                          >
                            {entry.district}
                          </Badge>
                        ) : (
                          <Text fontSize="12px" color="brand.ink4" fontStyle="italic">--</Text>
                        )}
                      </Td>
                    )}
                    <Td py={3}>
                      <Badge 
                        bg={remark ? "brand.goldLight" : "brand.slate"} 
                        color={remark ? "#7A5E00" : "brand.ink3"}
                        borderColor={remark ? "#E8D68A" : "brand.border"}
                        borderWidth="1px"
                        px={2}
                        py={0.5}
                        borderRadius="md"
                        fontSize="11px"
                        maxW="130px"
                        noOfLines={1}
                        textTransform="none"
                      >
                        {remark || 'No remark'}
                      </Badge>
                    </Td>
                    <Td py={3}>
                      <Button 
                        size="xs" 
                        variant={isExpanded ? "solid" : "outline"}
                        bg={isExpanded ? "navy.500" : "transparent"}
                        color={isExpanded ? "white" : "brand.ink3"}
                        _hover={{ bg: isExpanded ? "navy.400" : "navy.50" }}
                        onClick={(e) => { e.stopPropagation(); toggleRow(rowKey); }}
                      >
                        {isExpanded ? 'Close' : 'View'}
                      </Button>
                    </Td>
                  </Tr>
                  <Tr>
                    <Td colSpan={8} p={0} borderBottom="none">
                      <Collapse in={isExpanded}>
                        <ExpandedRow entry={entry} />
                      </Collapse>
                    </Td>
                  </Tr>
                </React.Fragment>
              );
            })}
          </Tbody>
        </Table>
      </TableContainer>

      <Box p="13px 24px" bg="gray.50" borderTop="1px solid" borderColor="brand.border">
        <HStack justify="space-between">
          <Text fontSize="12.5px" color="brand.ink3">
            Showing {filteredData.length} of {data.length} entries
          </Text>
          <HStack spacing={1.5}>
            <Center bg="navy.500" p={1} borderRadius="sm">
              <Icon viewBox="0 0 10 10" color="white" boxSize="12px">
                <path d="M2 5l2.5 2.5L8 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </Icon>
            </Center>
            <Text fontSize="11px" color="brand.ink4">
              EKEDC &middot; Customer Service Desk
            </Text>
          </HStack>
        </HStack>
      </Box>

      <TicketDetailModal 
        isOpen={isOpen} 
        onClose={onClose} 
        ticketId={selectedTicketId} 
        initialData={selectedEntry} 
      />
    </Box>
  );
};

export default FeedbackTable;
