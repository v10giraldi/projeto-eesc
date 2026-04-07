import React, { useEffect, useState } from 'react';
import {
  VStack,
  HStack,
  Heading,
  Grid,
  GridItem,
  Card,
  CardBody,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Progress,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Icon,
  useColorModeValue,
  Skeleton,
  Flex,
  Text,
  Button,
  Tooltip,
  Box,
  useToast
} from '@chakra-ui/react';
import { FiAlertCircle, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';
import { dashboardService } from '../utils';
import type { DashboardMetrics, CourseMetric } from '../types';

export const AdminPage: React.FC = () => {
  const toast = useToast();
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const bgCard = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    setIsLoading(true);
    try {
      const data = await dashboardService.getMetrics();
      setMetrics(data);
    } catch (error) {
      toast({
        title: 'Erro ao carregar métricas',
        description: 'Tente novamente mais tarde.',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !metrics) {
    return (
      <VStack spacing={6} align="stretch">
        <Heading size="lg">Painel Administrativo</Heading>
        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} height="120px" borderRadius="lg" />
          ))}
        </Grid>
        <Skeleton height="400px" borderRadius="lg" />
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <Flex justify="space-between" align="center">
        <VStack align="flex-start" spacing={1}>
          <Heading size="lg">Painel Administrativo</Heading>
          <Text color="gray.500">Métricas e desempenho da plataforma</Text>
        </VStack>
        <Button size="sm" variant="outline" onClick={loadMetrics}>
          Atualizar
        </Button>
      </Flex>

      {/* Cards de Métricas Gerais */}
      <Grid
        templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
        gap={4}
      >
        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Total de Usuários</StatLabel>
                <StatNumber color="brand.600">{metrics.totalUsers}</StatNumber>
                <StatHelpText>
                  <StatArrow type="increase" />
                  {metrics.activeUsers} ativos
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>

        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Taxa de Conclusão</StatLabel>
                <StatNumber>{metrics.completionRate.toFixed(1)}%</StatNumber>
                <StatHelpText>
                  <Icon as={FiCheckCircle} color="green.500" />
                  Média de conclusão
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>

        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Nota Média</StatLabel>
                <StatNumber>{metrics.averageScore.toFixed(1)}%</StatNumber>
                <StatHelpText>
                  <Icon as={FiTrendingUp} color="gamify.xp" />
                  Nos quizzes
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>

        <GridItem>
          <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <Stat>
                <StatLabel color="gray.500">Crescimento</StatLabel>
                <StatNumber>
                  {metrics.userGrowth[metrics.userGrowth.length - 1].count - metrics.userGrowth[0].count}
                </StatNumber>
                <StatHelpText>
                  <StatArrow type="increase" />
                  novos usuários
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </GridItem>
      </Grid>

      {/* Gráfico de Crescimento */}
      <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <Heading size="md">Crescimento de Usuários</Heading>
            <Flex justify="space-around" align="flex-end" h="200px" py={6} px={2}>
              {metrics.userGrowth.map((item) => {
                const maxCount = Math.max(...metrics.userGrowth.map(u => u.count));
                const height = (item.count / maxCount) * 180;
                return (
                  <VStack key={item.date} spacing={2} align="center">
                    <Text fontWeight="bold" fontSize="lg">
                      {item.count}
                    </Text>
                    <Box
                      bg="brand.500"
                      w="40px"
                      borderRadius="md"
                      transition="height 0.3s"
                      style={{ height: `${height}px` }}
                    />
                    <Text fontSize="sm" color="gray.500">{item.date}</Text>
                  </VStack>
                );
              })}
            </Flex>
          </VStack>
        </CardBody>
      </Card>

      {/* Tabela de Métricas por Curso */}
      <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <Heading size="md">Desempenho por Curso</Heading>
            <Box overflowX="auto">
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>Curso</Th>
                    <Th isNumeric>Matriculados</Th>
                    <Th isNumeric>Conclusões</Th>
                    <Th isNumeric>Taxa %</Th>
                    <Th isNumeric>Nota Média</Th>
                    <Th>Status</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {metrics.courseMetrics.map((courseMetric: CourseMetric) => (
                    <Tr key={courseMetric.courseId}>
                      <Td>
                        <VStack align="start" spacing={0}>
                          <Text fontWeight="semibold">{courseMetric.courseTitle}</Text>
                          <Text fontSize="xs" color="gray.500">
                            {courseMetric.abandonmentRate.toFixed(1)}% de abandono
                          </Text>
                        </VStack>
                      </Td>
                      <Td isNumeric>{courseMetric.enrolledCount}</Td>
                      <Td isNumeric>{courseMetric.completionCount}</Td>
                      <Td isNumeric>
                        <Badge
                          colorScheme={courseMetric.completionRate > 50 ? 'green' : 'red'}
                          variant="subtle"
                        >
                          {courseMetric.completionRate.toFixed(1)}%
                        </Badge>
                      </Td>
                      <Td isNumeric>
                        <Text fontWeight="bold">{courseMetric.averageScore.toFixed(1)}%</Text>
                      </Td>
                      <Td>
                        <HStack>
                          {courseMetric.abandonmentRate > 30 && (
                            <Tooltip label="Alta taxa de abandono">
                              <Icon as={FiAlertCircle} color="red.500" />
                            </Tooltip>
                          )}
                          {courseMetric.averageScore < 70 && (
                            <Tooltip label="Nota abaixo da média">
                              <Icon as={FiTrendingUp} color="orange.500" />
                            </Tooltip>
                          )}
                        </HStack>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </Box>
          </VStack>
        </CardBody>
      </Card>

      {/* Recomendações */}
      <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
        <GridItem>
          <Card bg="orange.50" borderColor="orange.200">
            <CardBody>
              <VStack align="start" spacing={3}>
                <Flex align="center" gap={2}>
                  <Icon as={FiAlertCircle} color="orange.500" />
                  <Heading size="md" color="orange.700">Atenção Necessária</Heading>
                </Flex>
                <Text fontSize="sm">
                  {metrics.courseMetrics.filter((c: CourseMetric) => c.abandonmentRate > 30).length} cursos com alta taxa de abandono.
                </Text>
                <Button size="sm" colorScheme="orange" variant="ghost">
                  Ver detalhes
                </Button>
              </VStack>
            </CardBody>
          </Card>
        </GridItem>

        <GridItem>
          <Card bg="green.50" borderColor="green.200">
            <CardBody>
              <VStack align="start" spacing={3}>
                <Flex align="center" gap={2}>
                  <Icon as={FiTrendingUp} color="green.500" />
                  <Heading size="md" color="green.700">Destaques</Heading>
                </Flex>
                <Text fontSize="sm">
                  {metrics.completionRate.toFixed(0)}% de taxa de conclusão média.
                  {metrics.activeUsers} usuários ativos.
                </Text>
                <Button size="sm" colorScheme="green" variant="ghost">
                  Exportar relatório
                </Button>
              </VStack>
            </CardBody>
          </Card>
        </GridItem>
      </Grid>
    </VStack>
  );
};

export default AdminPage;
