import React from 'react';
import { 
  Box, 
  VStack, 
  HStack, 
  Image, 
  Text, 
  Button,
  Divider, 
  Icon,
  IconButton,
  Tooltip
} from '@chakra-ui/react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { 
  MdDashboard, 
  MdLocationCity, 
  MdEmail, 
  MdPieChart, 
  MdFeedback, 
  MdCalendarMonth, 
  MdLogout,
  MdChevronLeft,
  MdChevronRight
} from 'react-icons/md';
import { useAuth } from '../../utils/AuthContext';

interface SidebarContentProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
  onClose?: () => void; // Used for mobile drawer to close on link click
  isMobile?: boolean;
}

const SidebarContent = ({ isCollapsed = false, onToggle, onClose, isMobile = false }: SidebarContentProps) => {
  const location = useLocation();
  const { logout } = useAuth();
  
  const navItems = [
    { label: 'Overview', type: 'section' },
    { label: 'Dashboard', path: '/', icon: MdDashboard },
    { label: 'Feedback Views', type: 'section' },
    { label: 'District Feedback', path: '/district', icon: MdLocationCity },
    { label: 'Email Helpdesk', path: '/email', icon: MdEmail },
    { label: 'By District', path: '/by-district', icon: MdPieChart },
    { label: 'Reports', type: 'section' },
    { label: 'Feedback', path: '/complaints', icon: MdFeedback },
    { label: 'Monthly Report', path: '/monthly', icon: MdCalendarMonth },
  ];

  return (
    <Box 
      bg="navy.500" 
      h="100vh" 
      display="flex"
      flexDirection="column"
      overflowY="auto"
      transition="width 0.2s"
      w="100%"
    >
      <Box p={isCollapsed ? "26px 0 20px" : "26px 22px 20px"} borderBottom="1px solid rgba(255,255,255,.08)">
        <HStack spacing={3} align="center" justify={isCollapsed ? "center" : "space-between"}>
          {!isCollapsed && <Image src="/logo.png" w="48px" borderRadius="6px" />}
          {!isMobile && (
            <IconButton
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              icon={<Icon as={isCollapsed ? MdChevronRight : MdChevronLeft} />}
              onClick={onToggle}
              variant="ghost"
              color="white"
              size="sm"
              _hover={{ bg: "rgba(255,255,255,.08)" }}
            />
          )}
        </HStack>
      </Box>

      <VStack px={2} py={3} spacing={1} align="stretch" flex={1}>
        {navItems.map((item, idx) => {
          if (item.type === 'section') {
            if (isCollapsed) return <Divider key={idx} opacity={0.08} my={2} mx={4} />;
            return (
              <Text 
                key={idx}
                fontSize="10px" 
                color="rgba(255,255,255,.25)" 
                letterSpacing="1.3px" 
                textTransform="uppercase" 
                px={4} 
                pt={4} 
                pb={2} 
                fontWeight="600"
              >
                {item.label}
              </Text>
            );
          }
          
          if (!item.path) return null;
          
          const isActive = location.pathname === item.path;
          
          const buttonContent = (
            <Button
              as={RouterLink}
              to={item.path}
              variant="ghost"
              justifyContent={isCollapsed ? "center" : "flex-start"}
              h="40px"
              px={isCollapsed ? 0 : 4}
              fontSize="13.5px"
              fontWeight={isActive ? "500" : "400"}
              color={isActive ? "white" : "rgba(255,255,255,.52)"}
              bg={isActive ? "brand.red" : "transparent"}
              _hover={{
                bg: isActive ? "brand.red" : "rgba(255,255,255,.08)",
                color: "rgba(255,255,255,.92)"
              }}
              leftIcon={!isCollapsed ? <Icon as={item.icon} boxSize="15px" opacity={isActive ? 1 : 0.7} /> : undefined}
              onClick={onClose}
            >
              {isCollapsed ? <Icon as={item.icon} boxSize="18px" opacity={isActive ? 1 : 0.7} /> : item.label}
            </Button>
          );

          return (
            <Box key={idx}>
              {isCollapsed ? (
                <Tooltip label={item.label} placement="right" hasArrow>
                  {buttonContent}
                </Tooltip>
              ) : (
                buttonContent
              )}
            </Box>
          );
        })}
        <Divider opacity={0.08} my={2} mx={4} />
        
        {isCollapsed ? (
          <Tooltip label="Logout" placement="right" hasArrow>
            <IconButton
              aria-label="Logout"
              icon={<Icon as={MdLogout} boxSize="18px" opacity={0.7} />}
              onClick={logout}
              variant="ghost"
              h="40px"
              w="100%"
              color="rgba(255,255,255,.52)"
              _hover={{
                bg: "rgba(255,255,255,.08)",
                color: "#FF4D4D"
              }}
            />
          </Tooltip>
        ) : (
          <Button
            variant="ghost"
            justifyContent="flex-start"
            h="40px"
            px={4}
            mt={2}
            fontSize="13.5px"
            fontWeight="400"
            color="rgba(255,255,255,.52)"
            _hover={{
              bg: "rgba(255,255,255,.08)",
              color: "#FF4D4D"
            }}
            leftIcon={<Icon as={MdLogout} boxSize="15px" opacity={0.7} />}
            onClick={logout}
          >
            Logout
          </Button>
        )}
      </VStack>

      {!isCollapsed && (
        <Box 
          p="16px 20px" 
          borderTop="1px solid rgba(255,255,255,.08)" 
          fontSize="11px" 
          color="rgba(255,255,255,.28)" 
          lineHeight="1.7"
        >
          Eko Electricity Distribution Company<br/>
          Customer Service Desk &middot; Marina HQ, Lagos
        </Box>
      )}
    </Box>
  );
};

export default SidebarContent;
