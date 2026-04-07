import React, { useEffect, useState } from 'react';
import {
  VStack,
  HStack,
  Flex,
  Heading,
  Grid,
  GridItem,
  Card,
  CardBody,
  CardFooter,
  Button,
  Text,
  Image,
  Badge,
  Progress,
  Icon,
  useColorModeValue,
  Skeleton,
  Input,
  InputGroup,
  InputLeftElement,
  Select
} from '@chakra-ui/react';
import { FiSearch, FiClock, FiAward } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { courseService } from '../utils';
import type { Course } from '../types';

export const CoursesPage: React.FC = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  const bgCard = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [courses, searchTerm, statusFilter]);

  const loadCourses = async () => {
    setIsLoading(true);
    try {
      const allCourses = await courseService.getAllCourses();
      setCourses(allCourses);
      setFilteredCourses(allCourses);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterCourses = () => {
    let filtered = courses;

    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(c => c.isActive);
    }

    setFilteredCourses(filtered);
  };

  if (isLoading) {
    return (
      <VStack spacing={6}>
        <Heading size="lg">Cursos Disponíveis</Heading>
        <InputGroup>
          <InputLeftElement children={<FiSearch color="gray.400" />} />
          <Input placeholder="Buscar cursos..." />
        </InputGroup>
        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} height="250px" borderRadius="lg" />
          ))}
        </Grid>
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <VStack spacing={4} align="stretch">
        <Flex justify="space-between" align="center">
          <Heading size="lg">Cursos Disponíveis</Heading>
          <HStack>
            <Icon as={FiSearch} color="gray.400" />
            <Input
              placeholder="Buscar cursos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              maxW="300px"
            />
          </HStack>
        </Flex>

        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          maxW="200px"
        >
          <option value="all">Todos</option>
          <option value="active">Ativos</option>
        </Select>
      </VStack>

      {filteredCourses.length === 0 ? (
        <VStack py={10} color="gray.500">
          <Text>Nenhum curso encontrado com os filtros aplicados.</Text>
        </VStack>
      ) : (
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
          gap={6}
        >
          {filteredCourses.map(course => (
            <GridItem key={course.id}>
              <Card
                bg={bgCard}
                borderWidth="1px"
                borderColor={borderColor}
                h="full"
                display="flex"
                flexDirection="column"
                _hover={{ shadow: 'lg', transform: 'translateY(-4px)' }}
                transition="all 0.3s"
                cursor="pointer"
                onClick={() => navigate(`/courses/${course.id}`)}
              >
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  height="160px"
                  objectFit="cover"
                  borderTopRadius="lg"
                />
                <CardBody flex={1}>
                  <VStack align="stretch" spacing={3}>
                    <Heading size="md" noOfLines={2}>
                      {course.title}
                    </Heading>
                    <Text fontSize="sm" color="gray.500" noOfLines={2}>
                      {course.description}
                    </Text>
                    <HStack spacing={4} fontSize="sm" color="gray.500">
                      <HStack>
                        <Icon as={FiClock} />
                        <Text>{course.totalModules} módulos</Text>
                      </HStack>
                      <HStack>
                        <Icon as={FiAward} color="gamify.xp" />
                        <Text>{course.totalXP} XP</Text>
                      </HStack>
                    </HStack>
                    <Progress
                      value={0}
                      size="sm"
                      colorScheme="brand"
                      borderRadius="full"
                    />
                  </VStack>
                </CardBody>
                <CardFooter pt={0}>
                  <Button w="full" colorScheme="brand" size="sm">
                    Ver Curso
                  </Button>
                </CardFooter>
              </Card>
            </GridItem>
          ))}
        </Grid>
      )}
    </VStack>
  );
};

export default CoursesPage;
