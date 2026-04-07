const fs = require('fs');

console.log('Iniciando correção de erros de sintaxe...\n');

// 1. Corrigir AdminPage.tsx
const adminPath = 'src/pages/AdminPage.tsx';
let adminContent = fs.readFileSync(adminPath, 'utf8');
adminContent = adminContent.replace(
  "templateColumns={{ base: '1fr', md: 'repeat(2, lg: 'repeat(4, 1fr)' }}",
  "templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}"
);
fs.writeFileSync(adminPath, adminContent);
console.log('✓ AdminPage.tsx corrigido');

// 2. Corrigir LoginPage.tsx
const loginPath = 'src/pages/LoginPage.tsx';
let loginContent = fs.readFileSync(loginPath, 'utf8');
loginContent = loginContent.replace(
  `              <FormControl isInvalid={!!errors.password} isRequired>
                <FormLabel>Senha</FormLabel>
                <InputGroup>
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
                  >
                    <InputRightElement children={<Icon as={FiLock} color="gray.400" />} />
                  </InputGroup>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    size="lg"
                  />
                </InputGroup>
                <FormErrorMessage>{errors.password}</FormErrorMessage>
              </FormControl>`,
  `              <FormControl isInvalid={!!errors.password} isRequired>
                <FormLabel>Senha</FormLabel>
                <InputGroup>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Digite sua senha"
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
              </FormControl>`
);
fs.writeFileSync(loginPath, loginContent);
console.log('✓ LoginPage.tsx corrigido');

// 3. Corrigir RegisterPage.tsx
const registerPath = 'src/pages/RegisterPage.tsx';
let registerContent = fs.readFileSync(registerPath, 'utf8');
registerContent = registerContent.replace(
  `              <FormControl isInvalid={!!errors.password} isRequired>
                <FormLabel>Senha</FormLabel>
                <InputGroup>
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
                  >
                    <InputRightElement children={<Icon as={FiLock} color="gray.400" />} />
                  </InputGroup>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Mínimo de 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    size="lg"
                  />
                </InputGroup>
                <FormErrorMessage>{errors.password}</FormErrorMessage>
              </FormControl>`,
  `              <FormControl isInvalid={!!errors.password} isRequired>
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
              </FormControl>`
);
fs.writeFileSync(registerPath, registerContent);
console.log('✓ RegisterPage.tsx corrigido');

// 4. Corrigir ProfilePage.tsx
const profilePath = 'src/pages/ProfilePage.tsx';
let profileContent = fs.readFileSync(profilePath, 'utf8');
profileContent = profileContent.replace(
  `                    </Card>
                      </CardBody>
                    </Grid>`,
  `                    </Card>
                      </CardBody>
                    </Card>`
);
fs.writeFileSync(profilePath, profileContent);
console.log('✓ ProfilePage.tsx corrigido');

console.log('\n✅ Todos os erros foram corrigidos com sucesso!');
console.log('Agora execute: npm run dev');
