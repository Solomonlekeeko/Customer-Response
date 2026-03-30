import React from 'react';
import { HStack, Icon } from '@chakra-ui/react';
import { MdStar } from 'react-icons/md';

interface StarRatingProps {
  rating: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
  return (
    <HStack spacing={0.5}>
      {[...Array(5)].map((_, i) => (
        <Icon 
          key={i} 
          as={MdStar} 
          boxSize="15px" 
          color={i < rating ? "brand.gold" : "brand.border2"} 
        />
      ))}
    </HStack>
  );
};

export default StarRating;
