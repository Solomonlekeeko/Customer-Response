import React from 'react';
import { Box } from '@chakra-ui/react';
import SidebarContent from './SidebarContent';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar = ({ isCollapsed, onToggle }: SidebarProps) => {
  return (
    <Box 
      as="aside" 
      w={isCollapsed ? "80px" : "256px"} 
      position="fixed" 
      left={0} 
      top={0} 
      h="100vh"
      zIndex={50}
      display={{ base: 'none', lg: 'block' }}
      transition="width 0.2s"
    >
      <SidebarContent isCollapsed={isCollapsed} onToggle={onToggle} />
    </Box>
  );
};

export default Sidebar;
