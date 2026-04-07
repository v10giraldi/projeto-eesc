# EduGamify - Plataforma de Cursos Gamificada

Plataforma web educacional voltada à formação docente com experiência imersiva, gamificação e engajamento social.

## 🚀 Sobre o Projeto

Esta plataforma transforma o aprendizado tradicional em uma experiência lúdica e motivadora, utilizando elementos de jogos para:

- Aumentar o engajamento e conclusão de cursos
- Proporcionar senso de progresso e conquista
- Fomentar a colaboração entre docentes
- Fornecer métricas para gestores

## 📋 Características

### Para o Aluno (Docente):

- **Jornada Gamificada**: Interface estilo tabuleiro de jogos, módulos como "fases" desbloqueáveis
- **Sistema de XP e Níveis**: Pontos por completar vídeos, leituras e quizzes
- **Ranking de Engajamento**: Competição saudável entre colegas
- **Badges/Conquistas**: Medalhas por marcos especiais
- **Certificados Automáticos**: PDF personalizado ao completar cursos
- **Fórum de Discussões**: Compartilhamento de experiências e dúvidas

### Para o Administrador:

- **Dashboard com Métricas**: Taxa de abandono, notas médias, tempo de conclusão
- **Notificações**: Alertas por email e WhatsApp (simulado)
- **Gestão de Cursos e Usuários**: Visão completa da plataforma

## 🛠️ Tecnologias

- **Frontend**: React 18 + TypeScript
- **UI/Design System**: Chakra UI v2
- **Roteamento**: React Router v6
- **Estado/Persistência**: localStorage (simulação de backend)
- **Ícones**: React Icons

## 📦 Instalação e Execução

### Pré-requisitos

- Node.js 16+ (recomendado 18+)
- npm ou yarn

### Passos

1. **Navegue até o diretório do projeto**
   ```bash
   cd edu-gamify-frontend
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador**
   Abra http://localhost:5173

## 🗂️ Estrutura do Projeto

```
edu-gamify-frontend/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   └── common/
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── CoursesPage.tsx
│   │   ├── CourseDetailPage.tsx
│   │   ├── RankingPage.tsx
│   │   ├── ForumPage.tsx
│   │   ├── AdminPage.tsx
│   │   └── ProfilePage.tsx
│   ├── services/
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── index.ts
│   ├── data/
│   │   └── mockData.ts
│   ├── theme/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🔐 Credenciais de Demonstração

Para testar o sistema:

- **Login**: Qualquer email cadastrado com senha `123456`
- **Email sugerido**: `professor@teste.com` (já existe nos dados mock)
- **Admin**: `admin@edu.com` / `123456`

O sistema usa localStorage para persistir dados entre recarregamentos.

## 📱 Funcionalidades Detalhadas

### 1. Autenticação
- Login e cadastro simples
- Dados validados no frontend
- Persistência via localStorage

### 2. Sistema de Gamificação
- **XP**: Cada módulo completo concede XP (definido por módulo)
- **Níveis**: Baseado em XP acumulado (níveis 1-20)
- **Badges**: Conquistadas automaticamente por critérios (ex: primeiro curso, 1.000 XP, quizzes perfeitos)
- **Progresso Visual**: Barras de progresso em cursos e nível

### 3. Cursos e Módulos
- **Tipos de módulo**:
  - `video`: Vídeos (simulado)
  - `reading`: Materiais de leitura (HTML)
  - `quiz`: Questionários com múltipla escolha
  - `assignment`: Tarefas/atividades
- **Desbloqueio progressivo**: Módulos sequenciais
- **Certificado**: Gerado ao completar 100% do curso

### 4. Ranking
- Ordenado por XP total
- Medalhas para top 3
- Atualizado em tempo real

### 5. Fórum
- Posts e respostas
- Likes
- Associação com cursos (opcional)

### 6. Dashboard Admin
- Total de usuários e ativos
- Taxa de conclusão por curso
- Nota média
- Identificação de problemas (alta taxa de abandono)

## 🎨 Design System (Chakra UI)

### Cores Principais
- **Brand**: Azul (#1677ff)
- **XP**: Laranja (#f6ad55)
- **Nível**: Roxo (#9f7aea)
- **Conquista/Progresso**: Verde (#48bb78)

### Componentes Utilizados
- Card, Flex, Grid, VStack, HStack
- Button, Badge, Progress, Avatar
- Modal, Accordion, Form, Table
- Icons do React Icons

## 🧪 Testes

Para testar a gamificação:

1. Faça login como `professor@teste.com` (senha: `123456`)
2. Acesse um curso e complete módulos
3. Observe:
   - XP aumentando
   - Barra de nível no dashboard
   - Badges sendo desbloqueadas
   - Progresso do curso
4. Complete todos os módulos para gerar certificado
5. Veja sua posição no ranking

## 📊 Dados Mockados

Os dados são carregados de `src/data/mockData.ts` e persistem no localStorage:

- **Usuários**: 3 pré-cadastrados
- **Cursos**: 2 cursos completos com 6-8 módulos cada
- **Badges**: 8 tipos diferentes
- **Fórum**: Posts de exemplo

## 🚧 Funcionalidades Futuras

- Upload de vídeos reais
- Editor de conteúdo WYSIWYG
- Sistema de notificações por email/WhatsApp real
- Pagamentos e assinaturas
- Relatórios detalhados exportáveis (PDF/Excel)
- Chat em tempo real entre professores
- API REST completa

## 🛠️ Desenvolvimento

### Comandos Úteis

```bash
# Dev server
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

### Build para Produção

```bash
npm run build
```

Os arquivos gerados estarão na pasta `dist/`.

## 📝 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Projeto desenvolvido para formação docente com foco em gamificação e engajamento digital.

---

**Observação**: Este é um frontend **autônomo** que simula backend com localStorage. Para produção, você precisará implementar um backend Node.js com banco de dados SQL (PostgreSQL/MySQL) conforme especificado.

## 🔗 Integração com Backend SQL

Para conectar a um backend real:

1. Crie um backend Node.js + Express + TypeScript
2. Configure conexão com PostgreSQL/MySQL
3. Implemente endpoints REST:
   - `POST /api/auth/login`
   - `GET /api/courses`
   - `POST /api/progress`
   - `GET /api/ranking`
   - etc.
4. Substitua as funções em `src/utils/index.ts` por chamadas `fetch()`/`axios()` para sua API

---

**Dúvidas?** Consulte os comentários nos arquivos fonte para entender a implementação específica de cada componente.
