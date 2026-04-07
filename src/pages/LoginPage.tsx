import React, { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Input,
  Button,
  Text,
  Link,
  Icon,
  FormControl,
  FormErrorMessage,
  FormLabel,
  InputGroup,
  InputRightElement,
  IconButton,
  Container,
  Center,
  Image,
  useToast
} from '@chakra-ui/react';
import { FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { authService } from '../utils';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email inválido';
    }

    if (!password) {
      newErrors.password = 'Senha é obrigatória';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    try {
      const user = await authService.login(email, password);

      if (user) {
        toast({
          title: 'Login bem-sucedido!',
          description: `Bem-vindo de volta, ${user.name}!`,
          status: 'success',
          duration: 3000,
        });

        if (user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        toast({
          title: 'Erro no login',
          description: 'Email ou senha incorretos.',
          status: 'error',
          duration: 3000,
        });
      }
    } catch (error) {
      toast({
        title: 'Erro no login',
        description: 'Ocorreu um erro. Tente novamente.',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Center minH="100vh" bg="gray.50">
      <Container maxW="md" py={10}>
        <VStack spacing={8}>
          {/* Logo e título */}
          <VStack spacing={4} textAlign="center">
            <Image
              src="https://via.placeholder.com/80x80?logo"
              alt="Logo"
              boxSize="80px"
              borderRadius="xl"
            />
            <Heading size="xl" color="brand.600">
              EduGamify
            </Heading>
            <Text color="gray.600">
              Plataforma de Formação Docente Gamificada
            </Text>
          </VStack>

          {/* Card de Login */}
          <Box
            as="form"
            onSubmit={handleSubmit}
            w="full"
            bg="white"
            p={8}
            borderRadius="xl"
            boxShadow="lg"
          >
            <VStack spacing={4}>
              <Heading size="md">Entrar na sua conta</Heading>

              <FormControl isInvalid={!!errors.email} isRequired>
                <FormLabel>Email</FormLabel>
                <InputGroup>
                  <InputRightElement children={<Icon as={FiMail} color="gray.400" />} />
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    size="lg"
                  />
                </InputGroup>
                <FormErrorMessage>{errors.email}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.password} isRequired>
                <FormLabel>Senha</FormLabel>
                <InputGroup>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    size="lg"
                  />
                  <InputRightElement>
                    <HStack spacing={1}>
                      <Icon as={FiLock} color="gray.400" />
                      <IconButton
                        aria-label="Mostrar senha"
                        icon={showPassword ? <FiEyeOff /> : <FiEye />}
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPassword(!showPassword)}
                      />
                    </HStack>
                  </InputRightElement>
                </InputGroup>
                <FormErrorMessage>{errors.password}</FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                w="full"
                size="lg"
                isLoading={isLoading}
                loadingText="Entrando..."
                mt={4}
              >
                Entrar
              </Button>

              <Text fontSize="sm" color="gray.500">
                Demonstração: Use qualquer email com senha <Text as="strong">123456</Text>
              </Text>
            </VStack>
          </Box>

          <Text fontSize="sm">
            Ainda não tem conta?{' '}
            <Link as={RouterLink} to="/register" color="brand.500" fontWeight="semibold">
              Cadastre-se grátis
            </Link>
          </Text>
        </VStack>
      </Container>
    </Center>
  );
};

export default LoginPage;
