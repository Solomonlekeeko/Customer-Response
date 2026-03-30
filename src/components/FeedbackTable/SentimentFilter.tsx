import React from 'react';
import { HStack, Button } from '@chakra-ui/react';
import { FilterOption } from '../../types';

interface SentimentFilterProps {
  currentFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  isComplaints?: boolean;
}

const SentimentFilter: React.FC<SentimentFilterProps> = ({ 
  currentFilter, 
  onFilterChange,
  isComplaints = false
}) => {
  if (isComplaints) {
    return (
      <HStack spacing={1.5} flexWrap="wrap">
        <Button 
          variant={currentFilter === 'negative' ? 'solid' : 'outline'} 
          bg={currentFilter === 'negative' ? 'brand.green' : 'white'} 
          borderColor="brand.border" 
          color={currentFilter === 'negative' ? 'white' : 'brand.ink3'}
          borderRadius="full" 
          px={3.5} 
          h="32px" 
          fontSize="12.5px" 
          fontWeight="500"
          _hover={{ borderColor: 'brand.border2', color: 'brand.ink2' }}
          onClick={() => onFilterChange('negative')}
        >
          Negative
        </Button>
        <Button 
          variant={currentFilter === 'neutral' ? 'solid' : 'outline'} 
          bg={currentFilter === 'neutral' ? 'brand.gold' : 'white'} 
          borderColor="brand.border" 
          color={currentFilter === 'neutral' ? 'white' : 'brand.ink3'}
          borderRadius="full" 
          px={3.5} 
          h="32px" 
          fontSize="12.5px" 
          fontWeight="500"
          _hover={{ borderColor: 'brand.border2', color: 'brand.ink2' }}
          onClick={() => onFilterChange('neutral')}
        >
          Neutral
        </Button>
        <Button 
          variant={currentFilter === 'all-neg' ? 'solid' : 'outline'} 
          bg={currentFilter === 'all-neg' ? 'brand.red' : 'white'} 
          borderColor="brand.border" 
          color={currentFilter === 'all-neg' ? 'white' : 'brand.ink3'}
          borderRadius="full" 
          px={3.5} 
          h="32px" 
          fontSize="12.5px" 
          fontWeight="500"
          _hover={{ borderColor: 'brand.border2', color: 'brand.ink2' }}
          onClick={() => onFilterChange('all-neg')}
        >
          All
        </Button>
      </HStack>
    );
  }

  return (
    <HStack spacing={1.5} flexWrap="wrap">
      <Button 
        variant={currentFilter === 'all' ? 'solid' : 'outline'} 
        bg={currentFilter === 'all' ? 'navy.500' : 'white'} 
        borderColor="brand.border" 
        color={currentFilter === 'all' ? 'white' : 'brand.ink3'}
        borderRadius="full" 
        px={3.5} 
        h="32px" 
        fontSize="12.5px" 
        fontWeight="500"
        _hover={{ borderColor: 'brand.border2', color: 'brand.ink2' }}
        onClick={() => onFilterChange('all')}
      >
        All
      </Button>
      <Button 
        variant={currentFilter === 'positive' ? 'solid' : 'outline'} 
        bg={currentFilter === 'positive' ? 'brand.green' : 'white'} 
        borderColor="brand.border" 
        color={currentFilter === 'positive' ? 'white' : 'brand.ink3'}
        borderRadius="full" 
        px={3.5} 
        h="32px" 
        fontSize="12.5px" 
        fontWeight="500"
        _hover={{ borderColor: 'brand.border2', color: 'brand.ink2' }}
        onClick={() => onFilterChange('positive')}
      >
        Positive
      </Button>
      <Button 
        variant={currentFilter === 'neutral' ? 'solid' : 'outline'} 
        bg={currentFilter === 'neutral' ? 'brand.gold' : 'white'} 
        borderColor="brand.border" 
        color={currentFilter === 'neutral' ? 'white' : 'brand.ink3'}
        borderRadius="full" 
        px={3.5} 
        h="32px" 
        fontSize="12.5px" 
        fontWeight="500"
        _hover={{ borderColor: 'brand.border2', color: 'brand.ink2' }}
        onClick={() => onFilterChange('neutral')}
      >
        Neutral
      </Button>
      <Button 
        variant={currentFilter === 'negative' ? 'solid' : 'outline'} 
        bg={currentFilter === 'negative' ? 'brand.red' : 'white'} 
        borderColor="brand.border" 
        color={currentFilter === 'negative' ? 'white' : 'brand.ink3'}
        borderRadius="full" 
        px={3.5} 
        h="32px" 
        fontSize="12.5px" 
        fontWeight="500"
        _hover={{ borderColor: 'brand.border2', color: 'brand.ink2' }}
        onClick={() => onFilterChange('negative')}
      >
        Negative
      </Button>
    </HStack>
  );
};

export default SentimentFilter;
