import React, { useEffect, useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Card,
  CardBody,
  CardFooter,
  Button,
  Progress,
  Badge,
  Grid,
  GridItem,
  Icon,
  useColorModeValue,
  Skeleton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  useDisclosure,
  Radio,
  RadioGroup,
  Stack,
  FormControl,
  FormLabel,
  Textarea,
  useToast,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Alert,
  AlertIcon,
  Image
} from '@chakra-ui/react';
import {
  FiCheckCircle,
  FiLock,
  FiPlay,
  FiFileText,
  FiHelpCircle,
  FiAward,
  FiArrowLeft,
  FiClock,
  FiBook
} from 'react-icons/fi';
import { useParams, useNavigate } from 'react-router-dom';
import { courseService, progressService, authService, certificateService } from '../utils';
import type { Course, Module, Progress as ProgressType, Certificate } from '../types';

export const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const toast = useToast();

  const [course, setCourse] = useState<Course | null>(null);
  const [userProgress, setUserProgress] = useState<ProgressType[]>([]);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [levelUp, setLevelUp] = useState(false);
  const [newBadges, setNewBadges] = useState<any[]>([]);
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  const { isOpen: isQuizModalOpen, onOpen: onQuizModalOpen, onClose: onQuizModalClose } = useDisclosure();

  const bgCard = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  useEffect(() => {
    loadData();
  }, [courseId]);

  const loadData = async () => {
    if (!courseId) return;
    setIsLoading(true);
    try {
      const [courseData, currentUser] = await Promise.all([
        courseService.getCourseById(courseId),
        authService.getCurrentUser()
      ]);

      if (!courseData) {
        toast({
          title: 'Curso não encontrado',
          status: 'error',
          duration: 3000,
        });
        navigate('/courses');
        return;
      }

      setCourse(courseData);
      setUser(currentUser);

      if (currentUser) {
        const progress = progressService.getProgress(currentUser.id, courseId);
        setUserProgress(progress);
      }
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getModuleStatus = (module: Module): 'completed' | 'in_progress' | 'locked' => {
    const completed = userProgress.some(p => p.moduleId === module.id);
    if (completed) return 'completed';
    if (!module.isUnlocked) return 'locked';
    return 'in_progress';
  };

  const handleStartModule = (module: Module) => {
    if (module.type === 'quiz') {
      setSelectedModule(module);
      setQuizAnswers({});
      setQuizScore(null);
      onQuizModalOpen();
    } else {
      // Para outros tipos de módulo, simular conclusão
      handleCompleteModule(module);
    }
  };

  const handleCompleteModule = async (module: Module, score?: number) => {
    if (!user || !courseId) return;

    try {
      const result = await progressService.completeModule(
        user.id,
        courseId,
        module.id,
        score
      );

      // Recarregar dados
      await loadData();

      if (result.levelUp) {
        setLevelUp(true);
        toast({
          title: '🎉 Subiu de nível!',
          description: `Você agora é nível ${result.newLevel}!`,
          status: 'success',
          duration: 5000,
        });
        setTimeout(() => setLevelUp(false), 3000);
      }

      if (result.badgesEarned.length > 0) {
        setNewBadges(result.badgesEarned);
        toast({
          title: '🏆 Nova conquista!',
          description: `Você desbloqueou: ${result.badgesEarned.map(b => b.name).join(', ')}`,
          status: 'success',
          duration: 5000,
        });
      }

      toast({
        title: 'Módulo concluído!',
        description: `Ganhou ${module.xpReward} XP`,
        status: 'success',
        duration: 3000,
      });
    } catch (error: any) {
      toast({
        title: 'Erro',
        description: error.message,
        status: 'error',
        duration: 3000,
      });
    }
  };

  const handleQuizSubmit = async () => {
    if (!selectedModule || !selectedModule.quiz) return;

    const totalQuestions = selectedModule.quiz.questions.length;
    const correctAnswers = selectedModule.quiz.questions.filter(
      q => quizAnswers[q.id] === q.correctOption
    ).length;
    const score = (correctAnswers / totalQuestions) * 100;

    setQuizScore(score);
    setIsSubmitting(true);

    setTimeout(async () => {
      if (score >= (selectedModule.quiz.passingScore || 70)) {
        await handleCompleteModule(selectedModule, score);
      } else {
        toast({
          title: 'Não atingiu a nota mínima',
          description: `Você obteve ${score.toFixed(0)}%. É necessário ${selectedModule.quiz.passingScore}% para passar.`,
          status: 'warning',
          duration: 5000,
        });
      }
      setIsSubmitting(false);
    }, 1000);
  };

  const handleGenerateCertificate = async () => {
    if (!course || !user) return;

    try {
      // Verificar se todos os módulos foram completados
      const totalModules = course.modules.length;
      const completedModules = userProgress.length;

      if (completedModules < totalModules) {
        toast({
          title: 'Curso incompleto',
          description: 'Complete todos os módulos para gerar o certificado.',
          status: 'warning',
          duration: 3000,
        });
        return;
      }

      const cert = await certificateService.generateCertificate(
        user.id,
        course.id,
        course.title,
        100, // calcular média real
        course.totalXP
      );

      setCertificate(cert);
      toast({
        title: 'Certificado gerado!',
        description: 'Seu certificado está disponível.',
        status: 'success',
        duration: 3000,
      });
    } catch (error: any) {
      toast({
        title: 'Erro',
        description: error.message,
        status: 'error',
        duration: 3000,
      });
    }
  };

  if (isLoading) {
    return (
      <VStack spacing={6} align="stretch">
        <Skeleton height="200px" borderRadius="lg" />
        <Skeleton height="400px" borderRadius="lg" />
      </VStack>
    );
  }

  if (!course) {
    return (
      <VStack spacing={6} align="stretch">
        <Alert status="error">
          <AlertIcon />
          Curso não encontrado.
        </Alert>
        <Button alignSelf="flex-start" onClick={() => navigate('/courses')}>
          Voltar para Cursos
        </Button>
      </VStack>
    );
  }

  const completedCount = userProgress.length;
  const totalModules = course.modules.length;
  const progressPercent = totalModules > 0 ? (completedCount / totalModules) * 100 : 0;
  const isCourseCompleted = completedCount === totalModules;

  return (
    <VStack spacing={6} align="stretch">
      {/* Header do Curso */}
      <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
        <CardBody>
          <Grid templateColumns={{ base: '1fr', md: '200px 1fr' }} gap={6}>
            <GridItem>
              <Image
                src={course.thumbnail}
                alt={course.title}
                borderRadius="lg"
                w="full"
                h="200px"
                objectFit="cover"
              />
            </GridItem>
            <GridItem>
              <VStack align="start" spacing={4}>
                <Heading size="lg">{course.title}</Heading>
                <Text color="gray.600">{course.description}</Text>
                <HStack spacing={4}>
                  <Badge colorScheme="brand" fontSize="md">
                    {course.totalModules} Módulos
                  </Badge>
                  <Badge colorScheme="purple" fontSize="md">
                    {course.totalXP} XP Total
                  </Badge>
                  {isCourseCompleted && (
                    <Badge colorScheme="green" fontSize="md">
                      Concluído
                    </Badge>
                  )}
                </HStack>
                <Progress
                  value={progressPercent}
                  size="lg"
                  colorScheme="brand"
                  borderRadius="full"
                  w="full"
                />
                <Text fontSize="sm" color="gray.500">
                  {completedCount} de {totalModules} módulos concluídos
                </Text>
                {isCourseCompleted && (
                  <Button
                    colorScheme="green"
                    leftIcon={<FiAward />}
                    onClick={handleGenerateCertificate}
                  >
                    Gerar Certificado
                  </Button>
                )}
              </VStack>
            </GridItem>
          </Grid>
        </CardBody>
      </Card>

      {/* Módulos do Curso */}
      <Card bg={bgCard} borderWidth="1px" borderColor={borderColor}>
        <CardBody>
          <VStack spacing={6} align="stretch">
            <Heading size="md">Conteúdo do Curso</Heading>

            <Accordion allowMultiple>
              {course.modules
                .sort((a, b) => a.order - b.order)
                .map((module, index) => {
                  const status = getModuleStatus(module);
                  const isCompleted = status === 'completed';
                  const isLocked = status === 'locked';

                  return (
                    <AccordionItem key={module.id} border="1px" borderColor={borderColor} borderRadius="md" mb={2}>
                      <h2>
                        <AccordionButton
                          _hover={{ bg: isLocked ? 'gray.100' : 'gray.50' }}
                          isDisabled={isLocked}
                          borderRadius="md"
                        >
                          <Box flex="1" textAlign="left">
                            <HStack spacing={3}>
                              <Icon
                                as={isCompleted ? FiCheckCircle : isLocked ? FiLock : FiPlay}
                                color={isCompleted ? 'green.500' : isLocked ? 'gray.400' : 'brand.500'}
                              />
                              <VStack align="start" spacing={1}>
                                <Text fontWeight="semibold">
                                  Módulo {index + 1}: {module.title}
                                </Text>
                                <HStack fontSize="sm" color="gray.500">
                                  <Icon as={FiClock} />
                                  <Text>{module.duration} min</Text>
                                  <Badge colorScheme="purple">{module.xpReward} XP</Badge>
                                </HStack>
                              </VStack>
                            </HStack>
                          </Box>
                          {isCompleted ? (
                            <Badge colorScheme="green">Concluído</Badge>
                          ) : isLocked ? (
                            <Badge colorScheme="gray">Bloqueado</Badge>
                          ) : (
                            <AccordionIcon />
                          )}
                        </AccordionButton>
                      </h2>
                      <AccordionPanel pb={4} pt={2}>
                        <VStack align="stretch" spacing={4}>
                          <Text>{module.description}</Text>

                          {/* Conteúdo do Quiz */}
                          {module.type === 'quiz' && module.quiz && (
                            <Box>
                              <Heading size="sm" mb={3}>Quiz</Heading>

                              {/* Se já respondeu, mostrar resultado */}
                              {quizScore !== null && selectedModule?.id === module.id ? (
                                <VStack>
                                  <Alert
                                    status={quizScore >= (module.quiz.passingScore || 70) ? 'success' : 'error'}
                                    borderRadius="md"
                                  >
                                    <AlertIcon />
                                    {quizScore >= (module.quiz.passingScore || 70)
                                      ? `Aprovado com ${quizScore.toFixed(0)}%!`
                                      : `Reprovado: ${quizScore.toFixed(0)}%. Mínimo: ${module.quiz.passingScore}%`
                                    }
                                  </Alert>
                                  {quizScore >= (module.quiz.passingScore || 70) && (
                                    <Button
                                      mt={4}
                                      colorScheme="brand"
                                      onClick={() => handleCompleteModule(module, quizScore)}
                                      isLoading={isSubmitting}
                                    >
                                      Finalizar Módulo
                                    </Button>
                                  )}
                                </VStack>
                              ) : (
                                /* Mostrar questões do quiz */
                                <RadioGroup onChange={(value) => setQuizAnswers({ ...quizAnswers, [module.quiz!.questions[0].id]: parseInt(value) })}>
                                  <VStack align="stretch" spacing={3}>
                                    {module.quiz.questions.map((question, qIdx) => (
                                      <Box key={question.id} p={4} borderWidth="1px" borderRadius="md">
                                        <Text fontWeight="semibold" mb={3}>
                                          {qIdx + 1}. {question.question}
                                        </Text>
                                        <Stack direction="column" spacing={2}>
                                          {question.options.map((option, optIdx) => (
                                            <Radio
                                              key={optIdx}
                                              value={optIdx.toString()}
                                              colorScheme="brand"
                                            >
                                              {option}
                                            </Radio>
                                          ))}
                                        </Stack>
                                      </Box>
                                    ))}
                                  </VStack>
                                </RadioGroup>
                              )}
                            </Box>
                          )}

                          {/* Conteúdo de outros tipos (video, reading, assignment) */}
                          {module.type !== 'quiz' && !isCompleted && status !== 'locked' && (
                            <Box>
                              <Text>{module.content || module.description}</Text>
                              <HStack mt={2} spacing={4} fontSize="sm" color="gray.500">
                                {module.type === 'video' && <Text>Tipo: Vídeo</Text>}
                                {module.type === 'reading' && <Text>Tipo: Leitura</Text>}
                                {module.type === 'assignment' && <Text>Tipo: Atividade</Text>}
                              </HStack>
                              <Button
                                mt={4}
                                colorScheme="brand"
                                onClick={() => handleStartModule(module)}
                                leftIcon={<FiCheckCircle />}
                              >
                                Marcar como Concluído
                              </Button>
                            </Box>
                          )}
                        </VStack>
                      </AccordionPanel>
                    </AccordionItem>
                  );
                })}
            </Accordion>
          </VStack>
        </CardBody>
      </Card>

      {/* Modal Quiz */}
      <Modal isOpen={isQuizModalOpen} onClose={onQuizModalClose} size="3xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Quiz - {selectedModule?.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedModule?.quiz && (
              <VStack spacing={6}>
                {selectedModule.quiz.questions.map((question, qIdx) => (
                  <Box key={question.id} w="full" p={4} borderWidth="1px" borderRadius="md">
                    <Text fontWeight="bold" mb={3}>
                      {qIdx + 1}. {question.question}
                    </Text>
                    <RadioGroup
                      onChange={(value) =>
                        setQuizAnswers({ ...quizAnswers, [question.id]: parseInt(value) })
                      }
                    >
                      <Stack direction="column" spacing={2}>
                        {question.options.map((option, optIdx) => (
                          <Radio key={optIdx} value={optIdx.toString()} colorScheme="brand">
                            {option}
                          </Radio>
                        ))}
                      </Stack>
                    </RadioGroup>
                  </Box>
                ))}
              </VStack>
            )}
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onQuizModalClose}>
              Cancelar
            </Button>
            <Button
              colorScheme="brand"
              onClick={handleQuizSubmit}
              isLoading={isSubmitting}
              loadingText="Enviando..."
            >
              Enviar Respostas
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default CourseDetailPage;
