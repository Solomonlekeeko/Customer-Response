import React from 'react';
import { 
  Box, 
  Flex, 
  Heading, 
  Text, 
  Button, 
  HStack, 
  Icon, 
  Input 
} from '@chakra-ui/react';
import { MdUpload, MdDownload, MdPrint } from 'react-icons/md';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  onExport?: () => void;
  showPrint?: boolean;
}

const PageHeader: React.FC<PageHeaderProps> = ({ 
  eyebrow = "Customer Experience Unit", 
  title, 
  subtitle, 
  onExport, 
  showPrint = true 
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  return (
    <Flex 
      justify="space-between" 
      align="flex-start" 
      mb={8} 
      wrap="wrap" 
      gap={4}
    >
      <Box>
        <Text 
          fontSize="11px" 
          letterSpacing="1px" 
          textTransform="uppercase" 
          color="brand.red" 
          fontWeight="600" 
          mb={1.5}
        >
          {eyebrow}
        </Text>
        <Heading 
          as="h1" 
          fontFamily="heading" 
          fontSize="34px" 
          color="brand.ink" 
          fontWeight="700" 
          lineHeight="1.15" 
          mb={1}
        >
          {title}
        </Heading>
        {subtitle && (
          <Text fontSize="13px" color="brand.ink3">
            {subtitle}
          </Text>
        )}
      </Box>

      <HStack spacing={2} pt={2}>

        {onExport && (
          <Button 
            leftIcon={<Icon as={MdDownload} boxSize="13px" />} 
            bg="brand.green" 
            color="white" 
            borderRadius="full" 
            fontSize="13px" 
            fontWeight="500"
            h="38px"
            px={5}
            _hover={{ bg: "#155a38" }}
            onClick={onExport}
          >
            Export to Excel
          </Button>
        )}
        {showPrint && (
          <Button 
            leftIcon={<Icon as={MdPrint} boxSize="13px" />} 
            bg="navy.500" 
            color="white" 
            borderRadius="full" 
            fontSize="13px" 
            fontWeight="500"
            h="38px"
            px={5}
            _hover={{ bg: "navy.400" }}
            onClick={() => window.print()}
          >
            Print
          </Button>
        )}
      </HStack>
    </Flex>
  );
};

export default PageHeader;
