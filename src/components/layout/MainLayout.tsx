import React, { type ReactNode, useState } from 'react';
import {
  Box,
  Flex,
  IconButton,
  useColorModeValue,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  Badge,
  Tooltip,
  HStack,
  VStack,
  Text,
  Menu,
  MenuButton,
  MenuList,
  Button,
  useToast
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiBook,
  FiAward,
  FiMessageSquare,
  FiBarChart2,
  FiMenu,
  FiUser,
  FiBell
} from 'react-icons/fi';
import { authService, notificationService } from '../../utils';

interface MainLayoutProps {
  children: ReactNode;
}

const navItems = [
  { label: 'Dashboard', icon: FiHome, path: '/dashboard' },
  { label: 'Cursos', icon: FiBook, path: '/courses' },
  { label: 'Ranking', icon: FiAward, path: '/ranking' },
  { label: 'Fórum', icon: FiMessageSquare, path: '/forum' },
];

const adminItems = [
  { label: 'Admin Dashboard', icon: FiBarChart2, path: '/admin' },
];

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  // Contador de notificações não lidas (opcional - pode ser usado futuramente)
  // const [unreadCount, setUnreadCount] = useState(0);

  const user = authService.getCurrentUser();
  const isAdmin = user?.role === 'admin';

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Logout será implementado no menu de perfil
  // const handleLogout = () => { ... };

  const NavLink = ({ item }: { item: typeof navItems[0] }) => {
    const isActive = location.pathname === item.path;
    return (
      <Button
        as={RouterLink}
        to={item.path}
        leftIcon={<item.icon />}
        variant={isActive ? 'solid' : 'ghost'}
        colorScheme={isActive ? 'brand' : 'gray'}
        w="full"
        justifyContent="flex-start"
        mb={2}
        borderRadius="md"
        size="sm"
      >
        {item.label}
      </Button>
    );
  };

  const Sidebar = () => (
    <VStack w="full" h="full" pt={4} px={3} spacing={1}>
      <Text fontWeight="bold" fontSize="lg" color="brand.600" mb={4}>
        EduGamify
      </Text>

      <VStack spacing={1} w="full">
        {navItems.map(item => <NavLink key={item.path} item={item} />)}
        {isAdmin && adminItems.map(item => <NavLink key={item.path} item={item} />)}
      </VStack>

      <Box flex={1} />

      <Button
        as={RouterLink}
        to="/profile"
        leftIcon={<FiUser />}
        variant="ghost"
        w="full"
        justifyContent="flex-start"
        mb={2}
      >
        Meu Perfil
      </Button>
    </VStack>
  );

  // Notificações
  const Notifications = () => {
    const [showNotifications, setShowNotifications] = useState(false);
    const notifications = notificationService.getNotifications(user?.id || '');
    const unread = notifications.filter(n => !n.isRead).length;

    return (
      <Menu>
        <Tooltip label="Notificações">
          <MenuButton
            as={IconButton}
            icon={<FiBell />}
            variant="ghost"
            position="relative"
            onClick={() => setShowNotifications(!showNotifications)}
          />
        </Tooltip>
        {unread > 0 && (
          <Badge
            colorScheme="red"
            position="absolute"
            top="0"
            right="0"
            fontSize="0.7rem"
            borderRadius="full"
            px={1}
            transform="translate(25%, -25%)"
          >
            {unread}
          </Badge>
        )}
        <MenuList minW="300px" maxH="400px" overflowY="auto">
          <VStack align="stretch" spacing={2} p={2}>
            {notifications.length === 0 ? (
              <Text color="gray.500" fontSize="sm" textAlign="center" py={4}>
                Nenhuma notificação
              </Text>
            ) : (
              notifications.slice(0, 10).map(notif => (
                <Box
                  key={notif.id}
                  p={3}
                  bg={notif.isRead ? 'transparent' : 'blue.50'}
                  borderRadius="md"
                  cursor="pointer"
                  onClick={() => {
                    notificationService.markAsRead(notif.id);
                    setShowNotifications(false);
                    if (notif.type === 'certificate') {
                      navigate('/certificates');
                    }
                  }}
                >
                  <Text fontWeight="semibold" fontSize="sm">{notif.title}</Text>
                  <Text fontSize="xs" color="gray.600">{notif.message}</Text>
                </Box>
              ))
            )}
          </VStack>
        </MenuList>
      </Menu>
    );
  };

  // Header mobile
  const Header = () => (
    <Flex
      h="60px"
      px={4}
      bg={bgColor}
      borderBottom="1px"
      borderColor={borderColor}
      align="center"
      justify="space-between"
      display={{ base: 'flex', md: 'none' }}
    >
      <Text fontWeight="bold" fontSize="lg" color="brand.600">
        EduGamify
      </Text>
      <HStack spacing={2}>
        <Notifications />
        <IconButton
          aria-label="Abrir menu"
          icon={<FiMenu />}
          variant="ghost"
          onClick={onOpen}
        />
      </HStack>
    </Flex>
  );

  return (
    <Box minH="100vh">
      <Header />

      <Flex>
        {/* Sidebar Desktop */}
        <Box
          w="240px"
          h="calc(100vh - 60px)"
          bg={bgColor}
          borderRight="1px"
          borderColor={borderColor}
          display={{ base: 'none', md: 'block' }}
          p={4}
        >
          <Sidebar />
        </Box>

        {/* Sidebar Mobile Drawer */}
        <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
          <DrawerOverlay />
          <DrawerContent>
            <DrawerCloseButton />
            <VStack h="full" pt={10} px={4}>
              <Sidebar />
            </VStack>
          </DrawerContent>
        </Drawer>

        {/* Conteúdo Principal */}
        <Box
          flex={1}
          p={{ base: 4, md: 6 }}
          ml={{ base: 0, md: '240px' }}
          mt={{ base: '60px', md: 0 }}
          maxW="full"
        >
          {children}
        </Box>
      </Flex>
    </Box>
  );
};

export default MainLayout;
