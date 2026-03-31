import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  VStack,
  HStack,
  Text,
  Divider,
  Flex,
  Center,
  Spinner,
  Image as ChakraImage,
  useToast,
} from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import { useAuth } from '../utils/AuthContext';
import { useNavigate } from 'react-router-dom';

/* ------------------------------------------------------------------ */
/*  Constants & animations                                             */
/* ------------------------------------------------------------------ */

const NAVY = '#0D1F4C';
const NAVY_LIGHT = '#162D6B';
const ACCENT_BLUE = '#638CFF';

const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-18px) rotate(2deg); }
`;

const floatReverse = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(14px) rotate(-1.5deg); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
`;

const rotateOrb = keyframes`
  0% { transform: translate(-50%, -50%) rotate(0deg); }
  100% { transform: translate(-50%, -50%) rotate(360deg); }
`;

const breathe = keyframes`
  0%, 100% { box-shadow: 0 0 60px 20px rgba(99, 140, 255, 0.08); }
  50% { box-shadow: 0 0 100px 40px rgba(99, 140, 255, 0.15); }
`;

/* ------------------------------------------------------------------ */
/*  Inline SVGs                                                        */
/* ------------------------------------------------------------------ */

const MicrosoftIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
    <rect x="0" y="0" width="9" height="9" fill="#f25022" rx="1" />
    <rect x="10.5" y="0" width="9" height="9" fill="#7fba00" rx="1" />
    <rect x="0" y="10.5" width="9" height="9" fill="#00a4ef" rx="1" />
    <rect x="10.5" y="10.5" width="9" height="9" fill="#ffb900" rx="1" />
  </svg>
);

const ShieldIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M7 1L2.5 3.2V6.5C2.5 9.6 4.5 12.4 7 13C9.5 12.4 11.5 9.6 11.5 6.5V3.2L7 1Z"
      stroke="rgba(255,255,255,0.5)"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <path d="M5 7L6.2 8.2L9 5.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChartIcon: React.FC<{ size?: number; opacity?: number }> = ({ size = 20, opacity = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" opacity={opacity}>
    <rect x="2" y="10" width="3" height="8" rx="1" fill="white" fillOpacity="0.6" />
    <rect x="7" y="6" width="3" height="12" rx="1" fill="white" fillOpacity="0.8" />
    <rect x="12" y="2" width="3" height="16" rx="1" fill="white" />
    <line x1="1" y1="18.5" x2="19" y2="18.5" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
  </svg>
);

const GridDotsIcon: React.FC<{ size?: number; opacity?: number }> = ({ size = 18, opacity = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" opacity={opacity}>
    <circle cx="3" cy="3" r="1.5" fill="white" />
    <circle cx="9" cy="3" r="1.5" fill="white" />
    <circle cx="15" cy="3" r="1.5" fill="white" />
    <circle cx="3" cy="9" r="1.5" fill="white" />
    <circle cx="9" cy="9" r="1.5" fill="white" />
    <circle cx="15" cy="9" r="1.5" fill="white" />
    <circle cx="3" cy="15" r="1.5" fill="white" />
    <circle cx="9" cy="15" r="1.5" fill="white" />
    <circle cx="15" cy="15" r="1.5" fill="white" />
  </svg>
);

const StarIcon: React.FC<{ size?: number; opacity?: number }> = ({ size = 16, opacity = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" opacity={opacity}>
    <path d="M8 2L10 6L14 6.5L11 9.5L12 14L8 12L4 14L5 9.5L2 6.5L6 6L8 2Z" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Floating particle component                                        */
/* ------------------------------------------------------------------ */

const FloatingParticle: React.FC<{
  top: string;
  left: string;
  size: string;
  delay: string;
  duration: string;
}> = ({ top, left, size, delay, duration }) => (
  <Box
    position="absolute"
    top={top}
    left={left}
    w={size}
    h={size}
    borderRadius="full"
    bg={`rgba(99, 140, 255, 0.15)`}
    animation={`${pulse} ${duration} ${delay} infinite`}
    pointerEvents="none"
  />
);

/* ------------------------------------------------------------------ */
/*  Feature pill                                                       */
/* ------------------------------------------------------------------ */

const FeaturePill: React.FC<{ icon: React.ReactNode; label: string; delay: string }> = ({
  icon,
  label,
  delay,
}) => (
  <HStack
    spacing={2.5}
    bg="whiteAlpha.100"
    backdropFilter="blur(16px)"
    border="1px solid"
    borderColor="whiteAlpha.200"
    borderRadius="full"
    px={4}
    py={2.5}
    animation={`${fadeUp} 0.6s ${delay} both`}
    transition="all 0.3s ease"
    _hover={{
      bg: 'whiteAlpha.200',
      borderColor: 'whiteAlpha.300',
      transform: 'translateY(-2px)',
    }}
  >
    {icon}
    <Text fontSize="12px" fontWeight={500} color="whiteAlpha.900" letterSpacing="0.03em">
      {label}
    </Text>
  </HStack>
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const { login, user, isAuthenticated, isLoading } = useAuth();
  const toast = useToast();
  const [signingIn, setSigningIn] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async () => {
    setSigningIn(true);
    try {
      await login();
      toast({
        title: 'Signed in successfully',
        description: 'Welcome back — redirecting you now.',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } catch (e) {
      console.error(e);
      toast({
        title: 'Sign-in failed',
        description: 'Something went wrong. Please try again.',
        status: 'error',
        duration: 4000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setSigningIn(false);
    }
  };

  if (isLoading) {
    return (
      <Center minH="100vh" bg={NAVY}>
        <Spinner size="lg" color="white" thickness="3px" />
      </Center>
    );
  }

  const greeting = (() => {
    const h = time.getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  })();

  return (
    <Flex
      h="100vh"
      direction={{ base: 'column', lg: 'row' }}
      fontFamily="'Inter', 'DM Sans', -apple-system, sans-serif"
      overflow="hidden"
    >
      {/* ============================================================= */}
      {/*  LEFT  — Immersive brand panel                                 */}
      {/* ============================================================= */}
      <Box
        flex={{ base: 'none', lg: 1.2 }}
        h={{ base: '280px', lg: 'auto' }}
        bg={NAVY}
        position="relative"
        overflow="hidden"
        display="flex"
        flexDirection="column"
        justifyContent="space-between"
      >
        {/* Background photo with overlay */}
        <Box 
          position="absolute"
          inset={0}
          bgImage="url('/login-bg.png')"
          bgSize="cover"
          bgPosition="center"
          opacity={0.3}
        />

        {/* Gradient overlay — deeper, richer */}
        <Box
          position="absolute"
          inset={0}
          bgGradient={`linear(145deg, ${NAVY} 0%, ${NAVY_LIGHT} 35%, #1A3580 65%, #0F2555 100%)`}
          opacity={0.94}
        />

        {/* Animated grid pattern */}
        <Box
          position="absolute"
          inset={0}
          opacity={0.035}
          backgroundImage="linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)"
          backgroundSize="56px 56px"
          pointerEvents="none"
        />

        {/* Floating particles */}
        <FloatingParticle top="15%" left="75%" size="6px" delay="0s" duration="4s" />
        <FloatingParticle top="35%" left="85%" size="4px" delay="1s" duration="5s" />
        <FloatingParticle top="60%" left="20%" size="5px" delay="2s" duration="6s" />
        <FloatingParticle top="80%" left="65%" size="3px" delay="0.5s" duration="4.5s" />
        <FloatingParticle top="25%" left="40%" size="4px" delay="1.5s" duration="5.5s" />
        <FloatingParticle top="70%" left="45%" size="5px" delay="3s" duration="7s" />

        {/* Large decorative elements */}
        <Box
          position="absolute"
          top="10%"
          right="8%"
          animation={`${float} 8s ease-in-out infinite`}
          opacity={0.08}
        >
          <ChartIcon size={180} />
        </Box>
        <Box
          position="absolute"
          bottom="15%"
          left="6%"
          animation={`${floatReverse} 10s ease-in-out infinite 1.5s`}
          opacity={0.06}
        >
          <GridDotsIcon size={140} />
        </Box>

        {/* Rotating gradient orb */}
        <Box
          position="absolute"
          top="30%"
          left="50%"
          transform="translate(-50%, -50%)"
          w="500px"
          h="500px"
          borderRadius="full"
          bg="conic-gradient(from 0deg, rgba(99,140,255,0.12), transparent, rgba(99,140,255,0.08), transparent)"
          animation={`${rotateOrb} 20s linear infinite`}
          filter="blur(40px)"
          pointerEvents="none"
        />

        {/* Breathing glow */}
        <Box
          position="absolute"
          top="40%"
          left="45%"
          w="300px"
          h="300px"
          borderRadius="full"
          animation={`${breathe} 6s ease-in-out infinite`}
          pointerEvents="none"
        />

        {/* Content */}
        <Flex
          direction="column"
          justify="center"
          flex={1}
          position="relative"
          zIndex={1}
          px={{ base: 8, md: 14, xl: 20 }}
          py={{ base: 8, lg: 10 }}
        >
          <Flex align="center" justify="flex-start" mb={{ base: 6, lg: 10 }}>
            <ChakraImage 
              src="/logo.png" 
              h={{ base: "44px", lg: "56px" }} 
              objectFit="contain"
              filter="drop-shadow(0 4px 12px rgba(0,0,0,0.3))"
            />
          </Flex>

          {/* Headline */}
          <Box animation={`${fadeUp} 0.7s 0.1s both`}>
            <Text
              fontSize={{ base: '34px', md: '50px', xl: '58px' }}
              fontWeight={300}
              lineHeight={1.08}
              color="white"
              letterSpacing="-1.5px"
              mb={5}
            >
              Customer Response
              <br />
              Dashboard{' '}
              <Box
                as="span"
                bgGradient="linear(90deg, #638CFF, #8CB4FF, #BDD4FF, #8CB4FF, #638CFF)"
                bgClip="text"
                backgroundSize="300% auto"
                animation={`${shimmer} 5s linear infinite`}
              >
                Portal
              </Box>
            </Text>
            <Text
              fontSize={{ base: '14px', md: '15.5px' }}
              fontWeight={400}
              color="whiteAlpha.800"
              lineHeight={1.8}
              maxW="460px"
            >
              Access real-time customer feedback, track performance metrics, 
              and generate insights — all within a unified, secure platform.
            </Text>
          </Box>

          {/* Feature pills */}
          <HStack
            spacing={3}
            mt={{ base: 5, lg: 8 }}
            flexWrap="wrap"
            display={{ base: 'none', md: 'flex' }}
          >
            <FeaturePill
              delay="0.35s"
              icon={<ChartIcon size={16} opacity={0.85} />}
              label="Real-time Analytics"
            />
            <FeaturePill
              delay="0.5s"
              icon={<StarIcon size={15} opacity={0.85} />}
              label="Customer Insights"
            />
            <FeaturePill
              delay="0.65s"
              icon={<ShieldIcon />}
              label="Secure & Monitored"
            />
          </HStack>

          {/* Stats row */}
          <HStack
            spacing={8}
            mt={{ base: 5, lg: 10 }}
            display={{ base: 'none', lg: 'flex' }}
            animation={`${fadeUp} 0.7s 0.8s both`}
          >
            {[
              { value: '5,000+', label: 'Responses Tracked' },
              { value: '12', label: 'Service Districts' },
              { value: '99.9%', label: 'Uptime' },
            ].map((stat, i) => (
              <Box key={i}>
                <Text fontSize="28px" fontWeight={700} color="white" letterSpacing="-0.5px">
                  {stat.value}
                </Text>
                <Text fontSize="11px" fontWeight={500} color="whiteAlpha.600" letterSpacing="0.05em" textTransform="uppercase">
                  {stat.label}
                </Text>
              </Box>
            ))}
          </HStack>
        </Flex>

        {/* Bottom bar */}
        <HStack
          position="relative"
          zIndex={1}
          px={{ base: 8, md: 14, xl: 20 }}
          pb={7}
          spacing={5}
          display={{ base: 'none', lg: 'flex' }}
        >
          <Text fontSize="11px" color="whiteAlpha.600" letterSpacing="0.02em">
            © {new Date().getFullYear()} Eko Electricity Distribution PLC
          </Text>
          <Box w="1px" h="12px" bg="whiteAlpha.300" />
          <Text fontSize="11px" color="whiteAlpha.600" letterSpacing="0.02em">
            Powered by EKEDP Digital
          </Text>
        </HStack>
      </Box>

      {/* ============================================================= */}
      {/*  RIGHT — Login form                                            */}
      {/* ============================================================= */}
      <Flex
        flex={{ base: 1, lg: 0.8 }}
        bg="#F8F9FC"
        align="center"
        justify="center"
        position="relative"
        overflow="hidden"
        px={{ base: 6, md: 12, lg: 16 }}
        py={{ base: 8, lg: 0 }}
      >
        {/* Subtle background gradient */}
        <Box
          position="absolute"
          inset={0}
          bgGradient="radial(ellipse at 70% 20%, rgba(99,140,255,0.04), transparent 60%)"
          pointerEvents="none"
        />
        <Box
          position="absolute"
          inset={0}
          bgGradient="radial(ellipse at 30% 80%, rgba(13,31,76,0.03), transparent 60%)"
          pointerEvents="none"
        />

        {/* Mobile background */}
        <Box 
          position="absolute"
          inset={0}
          bgImage="url('/login-bg.png')"
          bgSize="cover"
          bgPosition="center"
          opacity={0.04}
          display={{ base: 'block', lg: 'none' }}
        />

        <Box 
          w="full" 
          maxW="400px" 
          animation={`${fadeUp} 0.5s 0.15s both`} 
          position="relative" 
          zIndex={1}
        >
          {/* Mobile logo */}
          <Flex align="center" justify="flex-start" mb={7} display={{ base: 'flex', lg: 'none' }}>
            <ChakraImage 
              src="/logo.png" 
              h="40px" 
              objectFit="contain" 
            />
          </Flex>

          {/* Greeting / time badge */}
          <HStack spacing={2} mb={5} animation={`${fadeUp} 0.5s 0.2s both`}>
            <Box
              w="8px"
              h="8px"
              borderRadius="full"
              bg={ACCENT_BLUE}
              animation={`${pulse} 2s ease-in-out infinite`}
            />
            <Text fontSize="12px" fontWeight={600} color="gray.500" letterSpacing="0.06em" textTransform="uppercase">
              {greeting} · {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </HStack>

          {/* Heading */}
          <Text
            as="h1"
            fontSize={{ base: '36px', md: '44px' }}
            fontWeight={700}
            lineHeight={1.1}
            color="#0A0A0A"
            mb={2}
            letterSpacing="-0.8px"
            animation={`${fadeUp} 0.5s 0.25s both`}
          >
            Welcome back.
          </Text>
          <Text
            fontSize="15px"
            fontWeight={400}
            color="gray.500"
            lineHeight={1.7}
            mb={8}
            animation={`${fadeUp} 0.5s 0.3s both`}
          >
            Sign in with your EKEDP Microsoft account to access the Customer Response Dashboard.
          </Text>

          {/* Glassmorphism card */}
          <Box
            bg="white"
            borderRadius="20px"
            p={8}
            border="1px solid"
            borderColor="gray.100"
            boxShadow="0 4px 32px rgba(13, 31, 76, 0.06), 0 1px 4px rgba(0,0,0,0.04)"
            animation={`${fadeUp} 0.5s 0.35s both`}
          >
            {/* Divider label */}
            <HStack spacing={4} mb={6} w="full">
              <Divider borderColor="gray.200" />
              <Text
                fontSize="10px"
                color="gray.400"
                fontWeight={700}
                letterSpacing="0.1em"
                textTransform="uppercase"
                whiteSpace="nowrap"
              >
                Single Sign-On
              </Text>
              <Divider borderColor="gray.200" />
            </HStack>

            {/* SSO Button */}
            <VStack spacing={4} w="full">
              <Button
                w="full"
                h="56px"
                bg={NAVY}
                color="white"
                borderRadius="14px"
                fontSize="14.5px"
                fontWeight={600}
                letterSpacing="0.02em"
                leftIcon={<MicrosoftIcon />}
                _hover={{
                  bg: NAVY_LIGHT,
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 32px rgba(13,31,76,0.3)',
                }}
                _active={{ 
                  transform: 'translateY(-1px)',
                  boxShadow: '0 6px 20px rgba(13,31,76,0.2)',
                }}
                isLoading={signingIn}
                loadingText="Authenticating…"
                onClick={handleLogin}
                transition="all 0.25s cubic-bezier(0.16, 1, 0.3, 1)"
              >
                Sign in with Microsoft
              </Button>

              {/* Security note */}
              <HStack spacing={2} mt={1}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path
                    d="M6.5 1L2 3.5V6.5C2 9.5 3.85 12.2 6.5 13C9.15 12.2 11 9.5 11 6.5V3.5L6.5 1Z"
                    stroke="#9CA3AF"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                  <path d="M4.8 6.8L5.8 7.8L8 5.6" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <Text fontSize="11.5px" color="gray.400" fontWeight={500}>
                  Secured by Microsoft Entra ID
                </Text>
              </HStack>
            </VStack>
          </Box>

          {/* Footer */}
          <Box mt={8} pt={5} borderTop="1px solid" borderColor="gray.100" animation={`${fadeUp} 0.5s 0.45s both`}>
            <Text
              fontSize="11px"
              color="gray.400"
              lineHeight={1.8}
              textAlign="center"
              letterSpacing="0.01em"
            >
              Use of this dashboard is restricted to authorized EKEDP staff.
              <br />
              All activity is monitored and recorded.
            </Text>
          </Box>
        </Box>
      </Flex>
    </Flex>
  );
};

export default SignIn;
