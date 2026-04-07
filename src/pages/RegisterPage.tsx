import React, { useState } from 'react';
import {
  Box,
  VStack,
  Heading,
  Input,
  Button,
  Text,
  Link,
  FormControl,
  FormErrorMessage,
  FormLabel,
  InputGroup,
  InputRightElement,
  IconButton,
  Container,
  Center,
  Icon,
  Alert,
  AlertIcon,
  useToast
} from '@chakra-ui/react';
import { FiEye, FiEyeOff, FiLock, FiMail, FiUser } from 'react-icons/fi';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { authService } from '../utils';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    } else if (name.trim().length < 3) {
      newErrors.name = 'Nome deve ter pelo menos 3 caracteres';
    }

    if (!email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email inválido';
    }

    if (!password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirme sua senha';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'As senhas não coincidem';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    try {
      const user = await authService.register(name, email, password);

      toast({
        title: 'Cadastro realizado!',
        description: `Bem-vindo, ${user.name}!`,
        status: 'success',
        duration: 3000,
      });

      navigate('/dashboard');
    } catch (error: any) {
      toast({
        title: 'Erro no cadastro',
        description: error.message || 'Email já cadastrado',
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
            <Heading size="xl" color="brand.600">
              EduGamify
            </Heading>
            <Text color="gray.600">
              Crie sua conta e comece a aprender
            </Text>
          </VStack>

          {/* Card de Cadastro */}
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
              <Heading size="md">Criar conta</Heading>

              <FormControl isInvalid={!!errors.name} isRequired>
                <FormLabel>Nome completo</FormLabel>
                <InputGroup>
                  <InputRightElement children={<Icon as={FiUser} color="gray.400" />} />
                  <Input
                    type="text"
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    size="lg"
                  />
                </InputGroup>
                <FormErrorMessage>{errors.name}</FormErrorMessage>
              </FormControl>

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
                    placeholder="Mínimo de 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    size="lg"
                  />
                  <InputRightElement children={<Icon as={FiLock} color="gray.400" />} />
                  <InputRightElement
                    children={
                      <IconButton
                        aria-label="Mostrar senha"
                        icon={showPassword ? <FiEyeOff /> : <FiEye />}
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPassword(!showPassword)}
                      />
                    }
                  />
                </InputGroup>
                <FormErrorMessage>{errors.password}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.confirmPassword} isRequired>
                <FormLabel>Confirmar senha</FormLabel>
                <InputGroup>
                  <InputRightElement children={<Icon as={FiLock} color="gray.400" />} />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Digite a senha novamente"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    size="lg"
                  />
                </InputGroup>
                <FormErrorMessage>{errors.confirmPassword}</FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                w="full"
                size="lg"
                isLoading={isLoading}
                loadingText="Criando conta..."
                mt={4}
              >
                Criar conta
              </Button>
            </VStack>
          </Box>

          <Text fontSize="sm">
            Já tem uma conta?{' '}
            <Link as={RouterLink} to="/login" color="brand.500" fontWeight="semibold">
              Faça login
            </Link>
          </Text>
        </VStack>
      </Container>
    </Center>
  );
};

export default RegisterPage;
