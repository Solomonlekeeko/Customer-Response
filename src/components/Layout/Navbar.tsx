import React from 'react';
import {
  Box,
  Flex,
  HStack,
  Text,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import { MdLogout, MdPerson, MdSettings, MdMenu } from 'react-icons/md';
import { useAuth } from '../../utils/AuthContext';
import { IconButton } from '@chakra-ui/react';

interface NavbarProps {
  onOpenSidebar: () => void;
}

const Navbar = ({ onOpenSidebar }: NavbarProps) => {
  const { user, logout } = useAuth();
  
  const bgColor = useColorModeValue('white', 'navy.700');
  const borderColor = useColorModeValue('rgba(0,0,0,0.05)', 'rgba(255,255,255,0.05)');

  return (
    <Box 
      as="nav" 
      bg={bgColor} 
      borderBottom="1px solid" 
      borderColor={borderColor}
      px={{ base: 4, md: 6 }} 
      height="64px" 
      display="flex" 
      alignItems="center"
      position="sticky"
      top={0}
      zIndex="40"
    >
      <Flex justify="space-between" align="center" w="100%">
        {/* Left Side: Welcome or Page Title context could go here */}
        <HStack spacing={4}>
          <IconButton
            display={{ base: 'flex', lg: 'none' }}
            onClick={onOpenSidebar}
            icon={<Icon as={MdMenu} />}
            variant="ghost"
            aria-label="Open menu"
          />
          <Box>
            <Text fontSize="sm" color="gray.500" fontWeight="500">
              Welcome back,
            </Text>
            <Text fontSize="md" fontWeight="bold" color="navy.500">
              {user?.name || 'User'}
            </Text>
          </Box>
        </HStack>

        {/* Right Side: User Profile */}
        <HStack spacing={4}>
          <Box textAlign="right" display={{ base: 'none', md: 'block' }}>
            <Text fontSize="sm" fontWeight="bold" color="gray.700">
              {user?.name}
            </Text>
            <Text fontSize="xs" color="gray.500">
              {user?.email}
            </Text>
          </Box>

          <Menu>
            <MenuButton
              as={Box}
              cursor="pointer"
              rounded="full"
              _hover={{ opacity: 0.8 }}
            >
              <Avatar 
                size="sm" 
                name={user?.name} 
                bg="brand.red" 
                color="white"
                fontWeight="bold"
              />
            </MenuButton>
            <MenuList zIndex="100" boxShadow="xl" border="none">
              <Box px={4} py={3}>
                <Text fontSize="sm" fontWeight="bold">{user?.name}</Text>
                <Text fontSize="xs" color="gray.500">{user?.email}</Text>
                <Text 
                  fontSize="10px" 
                  mt={1} 
                  px={2} 
                  py={0.5} 
                  bg="gray.100" 
                  display="inline-block" 
                  borderRadius="full" 
                  fontWeight="bold"
                  color="gray.600"
                >
                  {user?.role}
                </Text>
              </Box>
              <MenuDivider />
              <MenuItem icon={<Icon as={MdPerson} />}>Profile</MenuItem>
              <MenuItem icon={<Icon as={MdSettings} />}>Settings</MenuItem>
              <MenuDivider />
              <MenuItem 
                icon={<Icon as={MdLogout} />} 
                color="red.500" 
                onClick={logout}
              >
                Logout
              </MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Navbar;
