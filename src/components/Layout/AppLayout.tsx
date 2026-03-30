import React from 'react';
import { Box, Flex, useDisclosure, Drawer, DrawerContent, DrawerOverlay } from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import SidebarContent from './SidebarContent';
import Navbar from './Navbar';

const AppLayout = () => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const sidebarWidth = isCollapsed ? '80px' : '256px';

  return (
    <Flex minH="100vh">
      {/* Desktop Sidebar */}
      <Sidebar isCollapsed={isCollapsed} onToggle={() => setIsCollapsed(!isCollapsed)} />
      
      {/* Mobile Sidebar */}
      <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="xs">
        <DrawerOverlay />
        <DrawerContent bg="navy.500">
          <SidebarContent isMobile onClose={onClose} />
        </DrawerContent>
      </Drawer>

      <Box 
        as="main" 
        flex={1} 
        ml={{ base: 0, lg: sidebarWidth }} 
        transition="margin-left 0.2s"
        maxW="100%"
        overflowX="hidden"
        bg="gray.50"
      >
        <Navbar onOpenSidebar={onOpen} />
        <Box p={{ base: '16px', md: '24px', lg: '32px 18px' }}>
          <Outlet />
        </Box>
      </Box>
    </Flex>
  );
};

export default AppLayout;
