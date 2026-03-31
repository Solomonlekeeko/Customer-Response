import React, { useState, useEffect } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Box,
  Text,
  VStack,
  HStack,
  Badge,
  Divider,
  SimpleGrid,
  Skeleton,
  SkeletonText,
  Icon,
  Button,
  Link,
  useToast,
  Tag,
  TagLabel,
} from '@chakra-ui/react';
import { useMsal } from '@azure/msal-react';
import { MdOutlineConfirmationNumber, MdOutlineHistory, MdOpenInNew, MdOutlineLabel } from 'react-icons/md';
import { fetchSharePointItem } from '../../utils/SharePointService';
import { FeedbackEntry } from '../../types';

interface TicketDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticketId: string;
  initialData?: FeedbackEntry;
}

const InfoBox = ({ label, value, icon, isLoading }: { label: string; value: string | React.ReactNode; icon?: any; isLoading?: boolean }) => (
  <Box>
    <HStack spacing={1} mb={0.5}>
      {icon && <Icon as={icon} color="brand.ink4" boxSize="12px" />}
      <Text fontSize="10px" color="brand.ink4" textTransform="uppercase" fontWeight="700" letterSpacing="0.5px">
        {label}
      </Text>
    </HStack>
    {isLoading ? (
      <Skeleton height="20px" width="100px" borderRadius="md" />
    ) : (
      <Text fontSize="14px" color="brand.ink" fontWeight="600">
        {value || '--'}
      </Text>
    )}
  </Box>
);

const TicketDetailModal: React.FC<TicketDetailModalProps> = ({ isOpen, onClose, ticketId, initialData }) => {
  const { instance, accounts } = useMsal();
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState<any>(null);
  const toast = useToast();

  useEffect(() => {
    if (isOpen && ticketId) {
      loadTicketDetails();
    }
  }, [isOpen, ticketId]);

  const loadTicketDetails = async () => {
    setLoading(true);
    setDetails(null);
    try {
      const isEmail = ticketId.startsWith('E-');
      const listName = isEmail ? "Email Helpdesk" : "Issue tracker";
      const itemId = isEmail ? ticketId.replace('E-', '') : ticketId.replace(/[^0-9]/g, '');
      
      // If it's a numeric ID but looks like it might be from the "Issue tracker" 
      // We use the numeric ID. If it's the "E-" format, we might need a different lookup.
      // For now, following the user's "id that does not contain E" logic.
      
      const data = await fetchSharePointItem(instance, accounts[0], listName, itemId);
      setDetails(data);
    } catch (error) {
      console.error("Error loading ticket details:", error);
      toast({
        title: "Error loading details",
        description: "Could not fetch information from SharePoint.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });
    } finally {
      setLoading(false);
    }
  };

  const getSharePointUrl = () => {
    if (ticketId.startsWith('E-')) {
      const num = ticketId.replace('E-', '');
      return `https://ekedp.sharepoint.com/sites/CustomerServiceDesk/Lists/Email%20Helpdesk/DispForm.aspx?ID=${num}`;
    }
    const num = ticketId.replace(/[^0-9]/g, '');
    return `https://ekedp.sharepoint.com/sites/CustomerServiceDesk/Lists/Issue%20tracker/DispForm.aspx?ID=${num}`;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl" scrollBehavior="inside">
      <ModalOverlay backdropFilter="blur(4px)" bg="blackAlpha.600" />
      <ModalContent borderRadius="xl" overflow="hidden" boxShadow="2xl">
        <ModalHeader bg="gray.50" borderBottom="1px solid" borderColor="brand.border" px={8} py={6}>
          <HStack justify="space-between" align="start">
            <VStack align="start" spacing={1}>
              <HStack>
                <Badge colorScheme="navy" fontSize="11px" px={2} py={0.5} borderRadius="md" variant="solid">
                  {ticketId.startsWith('E-') ? "EMAIL HELPDESK" : "ISSUE TRACKER"}
                </Badge>
                <Text fontSize="12px" color="brand.ink3" fontWeight="500">
                  Ref: {ticketId}
                </Text>
              </HStack>
              <Text fontSize="24px" fontWeight="700" color="brand.ink">
                Ticket Details
              </Text>
            </VStack>
            <HStack spacing={3}>
              <Button 
                as={Link} 
                href={getSharePointUrl()} 
                isExternal 
                rightIcon={<MdOpenInNew />} 
                size="sm" 
                variant="outline"
                _hover={{ textDecoration: 'none', bg: 'gray.100' }}
              >
                Open in SharePoint
              </Button>
              <ModalCloseButton position="static" />
            </HStack>
          </HStack>
        </ModalHeader>

        <ModalBody p={8}>
          <VStack spacing={8} align="stretch">
            {/* Top Cards Section */}
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
              <Box p={5} bg="navy.50" borderRadius="lg" border="1px solid" borderColor="navy.100">
                <InfoBox 
                  label="Status" 
                  value={
                    <Tag size="md" variant="solid" colorScheme={details?.Status === 'Completed' ? 'green' : 'blue'}>
                      <TagLabel textTransform="uppercase" fontSize="11px">{details?.Status || 'Active'}</TagLabel>
                    </Tag>
                  } 
                  icon={MdOutlineLabel}
                  isLoading={loading}
                />
              </Box>
              <Box p={5} bg="gray.25" borderRadius="lg" border="1px solid" borderColor="brand.border">
                <InfoBox 
                  label="Created Date" 
                  value={details?.Created ? new Date(details.Created).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : initialData?.date} 
                  icon={MdOutlineHistory} 
                  isLoading={loading}
                />
              </Box>
              <Box p={5} bg="gray.25" borderRadius="lg" border="1px solid" borderColor="brand.border">
                <InfoBox 
                  label="Ticket ID" 
                  value={details?.Title || ticketId} 
                  icon={MdOutlineConfirmationNumber} 
                  isLoading={loading}
                />
              </Box>
            </SimpleGrid>

            <Divider borderColor="brand.border" />

            <VStack align="stretch" spacing={6}>
              <Box>
                <Text fontSize="12px" color="brand.ink3" fontWeight="700" mb={3} textTransform="uppercase" letterSpacing="1px">
                  Original Feedback
                </Text>
                <Box 
                  p={6} 
                  bg="white" 
                  borderRadius="xl" 
                  border="1px solid" 
                  borderColor="brand.border" 
                  position="relative"
                  _before={{
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: '4px',
                    bg: 'navy.500',
                    borderRadius: '4px 0 0 4px'
                  }}
                >
                  <Text fontSize="16px" color="brand.ink2" fontStyle="italic" lineHeight="1.7">
                    "{initialData?.fb || details?.Feedback || 'No feedback available'}"
                  </Text>
                </Box>
              </Box>

              {initialData?.comment && (
                <Box>
                  <Text fontSize="12px" color="brand.ink3" fontWeight="700" mb={3} textTransform="uppercase" letterSpacing="1px">
                    Customer Comment
                  </Text>
                  <Box p={5} bg="gray.50" borderRadius="lg" border="1px dashed" borderColor="brand.border2">
                    <Text fontSize="15px" color="brand.ink3">
                      {initialData.comment}
                    </Text>
                  </Box>
                </Box>
              )}

              {/* Dynamic SharePoint Fields */}
              {!loading && details && (
                <Box mt={4}>
                   <Text fontSize="12px" color="brand.ink3" fontWeight="700" mb={4} textTransform="uppercase" letterSpacing="1px">
                    SharePoint Fields
                  </Text>
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                    {Object.entries(details)
                      .filter(([key]) => !['odata.etag', 'odata.id', 'odata.type', 'odata.editLink', 'Feedback', 'Status', 'Created', 'Title', 'ID'].includes(key))
                      .filter(([_, value]) => value && typeof value === 'string' && value.length < 500)
                      .map(([key, value]) => (
                        <Box key={key} p={4} bg="white" borderRadius="md" border="1px solid" borderColor="brand.border">
                           <Text fontSize="10px" color="brand.ink4" textTransform="uppercase" fontWeight="700" mb={1}>
                            {key.replace(/_x0020_/g, ' ')}
                          </Text>
                          <Text fontSize="14px" color="brand.ink" fontWeight="500">
                            {String(value)}
                          </Text>
                        </Box>
                      ))
                    }
                  </SimpleGrid>
                </Box>
              )}
            </VStack>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default TicketDetailModal;
