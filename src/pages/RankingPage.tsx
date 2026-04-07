import React, { useEffect, useState } from 'react';
import {
  VStack,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Avatar,
  Badge,
  Icon,
  Flex,
  Text,
  useColorModeValue,
  Skeleton,
  Card,
  CardBody,
  Tooltip
} from '@chakra-ui/react';
import { FiAward, FiStar, FiTrendingUp } from 'react-icons/fi';
import { rankingService } from '../utils';
import { RankingEntry } from '../types';

export const RankingPage: React.FC = () => {
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const rowBg = useColorModeValue('gray.50', 'gray.700');
  const hoverBg = useColorModeValue('gray.100', 'gray.600');

  useEffect(() => {
    loadRanking();
  }, []);

  const loadRanking = async () => {
    setIsLoading(true);
    try {
      const data = await rankingService.getRanking();
      setRanking(data);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getMedalIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Text fontWeight="bold" color="yellow.500">🥇</Text>;
      case 2:
        return <Text fontWeight="bold" color="gray.400">🥈</Text>;
      case 3:
        return <Text fontWeight="bold" color="orange.400">🥉</Text>;
      default:
        return null;
    }
  };

  const getLevelBadgeColor = (level: number) => {
    if (level >= 20) return 'red';
    if (level >= 15) return 'purple';
    if (level >= 10) return 'blue';
    if (level >= 5) return 'green';
    return 'gray';
  };

  if (isLoading) {
    return (
      <VStack spacing={6} align="stretch">
        <Heading size="lg">Ranking de Engajamento</Heading>
        <Card>
          <CardBody>
            {[1, 2, 3, 4, 5].map(i => (
              <Flex key={i} p={4} borderBottom="1px" borderColor="gray.200">
                <Skeleton width="40px" height="40px" borderRadius="full" mr={4} />
                <VStack align="start" flex={1}>
                  <Skeleton height="20px" width="200px" mb={2} />
                  <Skeleton height="16px" width="100px" />
                </VStack>
                <Skeleton height="24px" width="60px" />
              </Flex>
            ))}
          </CardBody>
        </Card>
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <Heading size="lg">Ranking de Engajamento 📊</Heading>

      <Card>
        <CardBody p={0}>
          <Table variant="simple">
            <Thead bg="brand.500" color="white">
              <Tr>
                <Th color="white" px={6} py={4}>Posição</Th>
                <Th color="white" px={6} py={4}>Professor</Th>
                <Th color="white" px={6} py={4}>Nível</Th>
                <Th color="white" px={6} py={4} isNumeric>XP Total</Th>
              </Tr>
            </Thead>
            <Tbody>
              {ranking.map((entry, idx) => (
                <Tr
                  key={entry.userId}
                  bg={idx % 2 === 0 ? rowBg : 'transparent'}
                  _hover={{ bg: hoverBg }}
                  transition="background 0.2s"
                >
                  <Td px={6} py={4}>
                    <HStack spacing={3}>
                      {idx < 3 && getMedalIcon(entry.position)}
                      <Text fontWeight="bold">{entry.position}º</Text>
                    </HStack>
                  </Td>
                  <Td px={6} py={4}>
                    <HStack spacing={3}>
                      <Avatar
                        size="sm"
                        name={entry.name}
                        src={entry.avatar}
                        bg="brand.500"
                        color="white"
                      />
                      <VStack align="start" spacing={0}>
                        <Text fontWeight="semibold">{entry.name}</Text>
                        <Text fontSize="xs" color="gray.500">
                          Nível {entry.level}
                        </Text>
                      </VStack>
                    </HStack>
                  </Td>
                  <Td px={6} py={4}>
                    <Badge colorScheme={getLevelBadgeColor(entry.level)}>
                      Nível {entry.level}
                    </Badge>
                  </Td>
                  <Td px={6} py={4} isNumeric>
                    <Text fontWeight="bold" color="gamify.xp">
                      {entry.xp.toLocaleString()} XP
                    </Text>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardBody>
      </Card>

      <Card bg="brand.50" borderColor="brand.200">
        <CardBody>
          <VStack align="start" spacing={3}>
            <Flex align="center" gap={2}>
              <Icon as={FiTrendingUp} color="brand.500" />
              <Text fontWeight="bold">Como funciona o ranking?</Text>
            </Flex>
            <Text fontSize="sm" color="gray.600">
              O ranking é atualizado em tempo real com base nos pontos de experiência (XP) acumulados pelos professores.
              Complete cursos, módulos e quizzes para ganhar XP e subir de nível.
            </Text>
            <HStack spacing={4} flexWrap="wrap" mt={2}>
              <Badge colorScheme="yellow" variant="subtle">🥇 1º Lugar: +500 XP bônus</Badge>
              <Badge colorScheme="gray" variant="subtle">🥈 2º Lugar: +300 XP bônus</Badge>
              <Badge colorScheme="orange" variant="subtle">🥉 3º Lugar: +150 XP bônus</Badge>
            </HStack>
          </VStack>
        </CardBody>
      </Card>
    </VStack>
  );
};

export default RankingPage;
