import React, { useEffect, useState } from 'react';
import {
  VStack,
  HStack,
  Heading,
  Card,
  CardBody,
  CardFooter,
  Button,
  Text,
  Flex,
  Avatar,
  Badge,
  Icon,
  useColorModeValue,
  Skeleton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Textarea,
  useDisclosure,
  Divider,
  Box,
  useToast
} from '@chakra-ui/react';
import { FiMessageSquare, FiThumbsUp, FiSend, FiPlus, FiClock } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { forumService, authService } from '../utils';
import type { ForumPost } from '../types';

export const ForumPage: React.FC = () => {
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bgCard = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const data = await forumService.getPosts();
      setPosts(data);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    setIsSubmitting(true);
    try {
      const user = authService.getCurrentUser();
      if (!user) {
        navigate('/login');
        return;
      }

      const post = await forumService.createPost({
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        title: newPostTitle,
        content: newPostContent
      });

      setPosts([post, ...posts]);
      setNewPostTitle('');
      setNewPostContent('');
      onClose();

      toast({
        title: 'Post criado!',
        description: 'Sua mensagem foi publicada no fórum.',
        status: 'success',
        duration: 3000,
      });

    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Não foi possível criar o post.',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <VStack spacing={6} align="stretch">
        <Flex justify="space-between" align="center">
          <Heading size="lg">Fórum</Heading>
          <Skeleton height="40px" width="150px" />
        </Flex>
        {[1, 2, 3].map(i => (
          <Card key={i}>
            <CardBody>
              <Skeleton height="50px" mb={4} />
              <Skeleton height="20px" w="70%" mb={2} />
              <Skeleton height="16px" w="50%" />
            </CardBody>
          </Card>
        ))}
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <Flex justify="space-between" align="center">
        <Heading size="lg">Fórum da Comunidade</Heading>
        <Button
          colorScheme="brand"
          leftIcon={<FiPlus />}
          onClick={onOpen}
        >
          Nova Discussão
        </Button>
      </Flex>

      {posts.length === 0 ? (
        <Card>
          <CardBody textAlign="center" py={10}>
            <Icon as={FiMessageSquare} boxSize={16} color="gray.300" mb={4} />
            <Text color="gray.500">Nenhuma discussão ainda.</Text>
            <Text fontSize="sm" color="gray.400" mt={2}>
              Seja o primeiro a criar um tópico!
            </Text>
          </CardBody>
        </Card>
      ) : (
        <VStack spacing={4} align="stretch">
          {posts.map(post => (
            <Card key={post.id} bg={bgCard} borderWidth="1px" borderColor={borderColor}>
              <CardBody>
                <VStack align="stretch" spacing={3}>
                  <Flex justify="space-between" align="flex-start">
                    <HStack spacing={3}>
                      <Avatar
                        size="sm"
                        name={post.userName}
                        src={post.userAvatar}
                        bg="brand.500"
                      />
                      <VStack align="start" spacing={0}>
                        <Text fontWeight="semibold">{post.userName}</Text>
                        <HStack fontSize="xs" color="gray.500">
                          <Icon as={FiClock} boxSize={3} />
                          <Text>{formatDate(post.createdAt)}</Text>
                        </HStack>
                      </VStack>
                    </HStack>
                    {post.courseId && (
                      <Badge colorScheme="brand" variant="subtle">
                        Curso
                      </Badge>
                    )}
                  </Flex>

                  <VStack align="stretch" spacing={2}>
                    <Heading size="md">{post.title}</Heading>
                    <Text color="gray.600">{post.content}</Text>
                  </VStack>

                  <Divider />

                  <HStack spacing={6}>
                    <HStack spacing={2}>
                      <Icon as={FiMessageSquare} color="gray.400" />
                      <Text fontSize="sm" color="gray.600">
                        {post.replies.length} respostas
                      </Text>
                    </HStack>
                    <HStack spacing={2}>
                      <Icon as={FiThumbsUp} color="gray.400" />
                      <Text fontSize="sm" color="gray.600">
                        {post.likes} curtidas
                      </Text>
                    </HStack>
                  </HStack>
                </VStack>
              </CardBody>
              <CardFooter pt={0}>
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<FiSend />}
                  onClick={() => alert(`Funcionalidade de resposta será implementada. Post ID: ${post.id}`)}
                >
                  Responder
                </Button>
              </CardFooter>
            </Card>
          ))}
        </VStack>
      )}

      {/* Modal Criar Post */}
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Nova Discussão</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Box w="full">
                <Text as="label" display="block" mb={2} fontWeight="semibold">
                  Título
                </Text>
                <Textarea
                  placeholder="Digite um título claro e objetivo..."
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  rows={2}
                />
              </Box>
              <Box w="full">
                <Text as="label" display="block" mb={2} fontWeight="semibold">
                  Conteúdo
                </Text>
                <Textarea
                  placeholder="Compartilhe sua dúvida, experiência ou reflexão..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  rows={6}
                />
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancelar
            </Button>
            <Button
              colorScheme="brand"
              onClick={handleCreatePost}
              isLoading={isSubmitting}
              loadingText="Publicando..."
            >
              Publicar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default ForumPage;
