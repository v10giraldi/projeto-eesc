import React, { useEffect, useState } from 'react';
import {
  VStack,
  HStack,
  Heading,
  Text,
  Grid,
  GridItem,
  Card,
  CardBody,
  Progress,
  Badge,
  Flex,
  Icon,
  Button,
  useColorModeValue,
  Skeleton,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useToast,
  Image
} from '@chakra-ui/react';
import { FiAward, FiBook, FiClock, FiTrendingUp, FiChevronRight } from 'react-icons/fi';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { courseService, authService } from '../utils';
import { levelThresholds } from '../data/mockData';

export const DashboardPage: React.FC = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const bgCard = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        navigate('/login');
        return;
      }
      setUser(currentUser);
      const enrolledCourses = await courseService.getEnrolledCourses(currentUser.id);
      setCourses(enrolledCourses);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalModules = courses.reduce((acc, c) => acc + c.modules.length, 0);
  const completedModules = courses.reduce((acc, c) =>
    acc + c.progress.filter((p: any) => c.modules.some((m: any) => m.id === p.moduleId)).length, 0
  );
  const overallProgress = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;

  const currentLevelXP = levelThresholds[(user?.level || 1) - 1] || 0;
  const nextLevelXP = levelThresholds[user?.level || 1] || levelThresholds[levelThresholds.length - 1];
  const xpForNextLevel = nextLevelXP - (user?.xp || 0);
  const progressToNextLevel = ((user?.xp || 0) - currentLevelXP) / (nextLevelXP - currentLevelXP) * 100;

  const nextCourse = courses.find(c => (c.progress.length / c.modules.length) < 1);

  if (isLoading) {
    return (
      <VStack spacing={6} align="stretch">
        <Skeleton height="120px" borderRadius="lg" />
        <Grid templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }} gap={4}>
          {[1, 2, 3, 4].map(i => <Skeleton key={i} height="100px" borderRadius="lg" />)}
        </Grid>
        <Skeleton height="300px" borderRadius="lg" />
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <Flex justify="space-between" align="center">
        <VStack align="flex-start" spacing={1}>
          <Heading size="lg">Olá, {user?.name?.split(' ')[0]}! 👋</Heading>
          <Text color="gray.600">Continue sua jornada de aprendizado</Text>
        </VStack>
        <HStack spacing={3}>
          <Badge px={4} py={2} borderRadius="full" bg="purple.500" color="white">
            Nível {user?.level}
          </Badge>
          <Badge px={4} py={2} borderRadius="full" bg="orange.400" color="white">
            {user?.xp} XP
          </Badge>
        </HStack>
      </Flex>

      {/* Estatísticas */}
      <Grid templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }} gap={4}>
        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Cursos Ativos</StatLabel>
                <StatNumber color="brand.600">{courses.length}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Progresso</StatLabel>
                <StatNumber>{Math.round(overallProgress)}%</StatNumber>
                <StatHelpText>{completedModules}/{totalModules} módulos</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Conquistas</StatLabel>
                <StatNumber>{user?.badges?.length || 0}</StatNumber>
                <StatHelpText><Icon as={FiAward} color="yellow.500" /> badges</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Próximo Nível</StatLabel>
                <StatNumber>{xpForNextLevel > 0 ? xpForNextLevel : 0} XP</StatNumber>
                <StatHelpText>
                  <Progress size="xs" value={Math.min(100, progressToNextLevel)} colorScheme="purple" borderRadius="full" />
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
      </Grid>

      {/* Cursos */}
      <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
        <CardBody>
          <VStack spacing={4} align="stretch">
            <Flex justify="space-between" align="center">
              <Heading size="md">Meus Cursos</Heading>
              <Button size="sm" variant="ghost" as={RouterLink} to="/courses">Ver todos</Button>
            </Flex>

            {courses.length === 0 ? (
              <VStack py={10} color="gray.500">
                <Icon as={FiBook} boxSize={12} mb={4} />
                <Text>Nenhum curso iniciado</Text>
                <Button colorScheme="brand" as={RouterLink} to="/courses">Explorar Cursos</Button>
              </VStack>
            ) : (
              <VStack spacing={4}>
                {courses.map(course => {
                  const progress = course.modules.length > 0
                    ? (course.progress.length / course.modules.length) * 100
                    : 0;
                  return (
                    <Card
                      key={course.id}
                      _hover={{ shadow: 'md', transform: 'translateY(-2px)' }}
                      transition="all 0.2s"
                      cursor="pointer"
                      onClick={() => navigate(`/courses/${course.id}`)}
                    >
                      <CardBody>
                        <HStack spacing={4}>
                          <Image
                            src={course.thumbnail}
                            alt={course.title}
                            boxSize="80px"
                            borderRadius="md"
                            objectFit="cover"
                          />
                          <VStack align="start" flex={1} spacing={2}>
                            <Text fontWeight="bold" noOfLines={2}>{course.title}</Text>
                            <HStack fontSize="sm" color="gray.500">
                              <Icon as={FiClock} />
                              <Text>{course.totalModules} módulos</Text>
                            </HStack>
                            <Progress value={progress} size="sm" colorScheme="brand" borderRadius="full" w="full" />
                            <Text fontSize="xs" color={progress === 100 ? 'green.500' : 'brand.500'}>
                              {progress === 100 ? 'Concluído!' : `${Math.round(progress)}% completo`}
                            </Text>
                          </VStack>
                        </HStack>
                      </CardBody>
                    </Card>
                  );
                })}
              </VStack>
            )}
          </VStack>
        </CardBody>
      </Card>

      {/* Próxima ação */}
      {nextCourse && (
        <Card bg="brand.500" color="white">
          <CardBody>
            <VStack align="stretch" spacing={3}>
              <Heading size="md" display="flex" alignItems="center" gap={2}>
                <Icon as={FiTrendingUp} />
                Continue de onde parou
              </Heading>
              <Text>{nextCourse.title}</Text>
              <Progress
                value={(nextCourse.progress.length / nextCourse.modules.length) * 100}
                size="sm"
                bg="whiteAlpha.300"
                borderRadius="full"
              />
              <Button
                alignSelf="flex-start"
                colorScheme="whiteAlpha"
                leftIcon={<FiChevronRight />}
                onClick={() => navigate(`/courses/${nextCourse.id}`)}
              >
                Continuar
              </Button>
            </VStack>
          </CardBody>
        </Card>
      )}
    </VStack>
  );
};

export default DashboardPage;
