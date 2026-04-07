import React, { useEffect, useState } from 'react';
import {
  VStack,
  HStack,
  Heading,
  Card,
  CardBody,
  Flex,
  Avatar,
  Badge,
  Grid,
  GridItem,
  Text,
  Icon,
  Divider,
  useColorModeValue,
  Skeleton,
  Button,
  List,
  ListItem,
  ListIcon,
  Stat,
  StatLabel,
  StatNumber,
  Progress,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Box
} from '@chakra-ui/react';
import { FiBook, FiMail, FiEdit2 } from 'react-icons/fi';
import { authService, certificateService } from '../utils';
import { levelThresholds } from '../data/mockData';

export const ProfilePage: React.FC = () => {
  const {isOpen: isCertModalOpen, onOpen: onCertModalOpen, onClose: onCertModalClose } = useDisclosure();

  const [user, setUser] = useState<any>(null);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'badges' | 'certificates'>('overview');

  const bgCard = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setIsLoading(true);
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        window.location.href = '/login';
        return;
      }
      setUser(currentUser);

      const certs = certificateService.getCertificates(currentUser.id);
      setCertificates(certs);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const currentLevelXP = levelThresholds[(user?.level || 1) - 1] || 0;
  const nextLevelXP = levelThresholds[user?.level || 1] || levelThresholds[levelThresholds.length - 1];
  const xpForNextLevel = nextLevelXP - (user?.xp || 0);
  const progressToNextLevel = ((user?.xp || 0) - currentLevelXP) / (nextLevelXP - currentLevelXP) * 100;

  if (isLoading) {
    return (
      <VStack spacing={6} align="stretch">
        <Flex align="center" gap={6}>
          <Skeleton height="120px" width="120px" borderRadius="full" />
          <VStack align="start" spacing={3}>
            <Skeleton height="28px" width="300px" />
            <Skeleton height="20px" width="200px" />
          </VStack>
        </Flex>
        <Skeleton height="200px" borderRadius="lg" />
      </VStack>
    );
  }

  const Tabs = () => (
    <Flex gap={4} mb={6} borderBottom="1px" borderColor={borderColor}>
      {(['overview', 'badges', 'certificates'] as const).map(tab => (
        <Button
          key={tab}
          variant="ghost"
          colorScheme={activeTab === tab ? 'brand' : 'gray'}
          onClick={() => setActiveTab(tab)}
          borderBottom={activeTab === tab ? '2px solid' : 'none'}
          borderColor="brand.500"
          borderRadius="0"
          mb="-1px"
        >
          {tab === 'overview' && 'Visão Geral'}
          {tab === 'badges' && 'Conquistas'}
          {tab === 'certificates' && 'Certificados'}
        </Button>
      ))}
    </Flex>
  );

  return (
    <VStack spacing={6} align="stretch">
      <Heading size="lg">Meu Perfil</Heading>

      {/* Card Principal */}
      <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
        <CardBody>
          <Flex direction={{ base: 'column', md: 'row' }} gap={6}>
            <Avatar
              size="2xl"
              name={user?.name}
              src={user?.avatar}
              bg="brand.500"
            />
            <VStack align="start" flex={1} spacing={3}>
              <Heading size="lg">{user?.name}</Heading>
              <HStack>
                <Icon as={FiMail} color="gray.500" />
                <Text color="gray.600">{user?.email}</Text>
              </HStack>
              <Badge colorScheme="purple" fontSize="md">
                Nível {user?.level}
              </Badge>
              <Button size="sm" variant="outline" leftIcon={<FiEdit2 />}>
                Editar Perfil
              </Button>
            </VStack>
            <VStack align="start" spacing={2}>
              <Stat>
                <StatLabel>XP Total</StatLabel>
                <StatNumber color="gamify.xp">{user?.xp?.toLocaleString() || 0}</StatNumber>
              </Stat>
              <Stat>
                <StatLabel>Cursos Concluídos</StatLabel>
                <StatNumber>{user?.totalCoursesCompleted || 0}</StatNumber>
              </Stat>
              <Stat>
                <StatLabel>Conquistas</StatLabel>
                <StatNumber>{user?.badges?.length || 0}</StatNumber>
              </Stat>
            </VStack>
          </Flex>

          <Divider my={6} />

          {/* Barra de Progresso de Nível */}
          <Box mb={6}>
            <Flex justify="space-between" mb={2}>
              <Text fontWeight="semibold">Progresso para o Nível {user?.level + 1}</Text>
              <Text>{xpForNextLevel > 0 ? xpForNextLevel : 0} XP restantes</Text>
            </Flex>
            <Progress
              value={Math.min(100, progressToNextLevel)}
              size="lg"
              colorScheme="purple"
              borderRadius="full"
            />
          </Box>

          <Tabs />

          {activeTab === 'overview' && (
            <VStack spacing={6} align="stretch">
              <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
                <GridItem>
                  <Stat>
                    <StatLabel>Cursos em Andamento</StatLabel>
                    <StatNumber>-</StatNumber>
                    <StatHelpText>
                      <Icon as={FiBook} />
                      Matriculados
                    </StatHelpText>
                  </Stat>
                </GridItem>
                <GridItem>
                  <Stat>
                    <StatLabel>Tempo Total</StatLabel>
                    <StatNumber>-</StatNumber>
                    <StatHelpText>
                      <Icon as={FiClock} />
                      Horas de estudo
                    </StatHelpText>
                  </Stat>
                </GridItem>
              </Grid>
            </VStack>
          )}

          {activeTab === 'badges' && (
            <VStack spacing={4} align="stretch">
              {user?.badges && user.badges.length > 0 ? (
                <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={4}>
                  {user.badges.map(badge => (
                    <Card key={badge.id} bg="gray.50" borderWidth="1px" borderColor="gray.200">
                      <CardBody textAlign="center">
                        <VStack spacing={2}>
                          <Text fontSize="3xl">{badge.icon}</Text>
                          <Text fontWeight="bold">{badge.name}</Text>
                          <Text fontSize="sm" color="gray.500">{badge.description}</Text>
                          {badge.earnedAt && (
                            <Badge colorScheme="green" size="sm">
                              Conquistada em {new Date(badge.earnedAt).getFullYear()}
                            </Badge>
                          )}
                        </VStack>
                      </CardBody>
                    </Card>  
                  ))}
                </Grid>
              ) : (
                <Text color="gray.500" textAlign="center" py={10}>
                  Complete cursos para desbloquear badges!
                </Text>
              )}
            </VStack>
          )}

          {activeTab === 'certificates' && (
            <VStack spacing={4} align="stretch">
              {certificates.length > 0 ? (
                <List spacing={4}>
                  {certificates.map(cert => (
                    <ListItem key={cert.id}>
                      <Card bg="gray.50" borderWidth="1px" borderColor="gray.200">
                        <CardBody>
                          <Flex justify="space-between" align="center">
                            <VStack align="start" spacing={2}>
                              <Text fontWeight="bold">{cert.courseTitle}</Text>
                              <Text fontSize="sm" color="gray.600">
                                Emitido em: {new Date(cert.issueDate).toLocaleDateString('pt-BR')}
                              </Text>
                              <HStack spacing={4}>
                                <Badge colorScheme="brand">Nota: {cert.score}%</Badge>
                                <Badge colorScheme="purple">{cert.totalXP} XP</Badge>
                              </HStack>
                            </VStack>
                            <Button size="sm" colorScheme="brand">
                              Baixar PDF
                            </Button>
                          </Flex>
                        </CardBody>
                      </Card>
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Text color="gray.500" textAlign="center" py={10}>
                  Complete um curso para gerar seu certificado.
                </Text>
              )}
            </VStack>
          )}
        </CardBody>
      </Card>
    </VStack>
  );
};

export default ProfilePage;
