# 🚀 QUICK START - EduGamify Frontend

## Instalação Rápida (3 passos)

### 1. Instalar dependências
```bash
cd edu-gamify-frontend
npm install
```

### 2. Executar em desenvolvimento
```bash
npm run dev
```

### 3. Abrir no navegador
```
http://localhost:5173
```

---

## 👤 Login de Demonstração

### Aluno (Docente):
- **Email**: `professor@teste.com`
- **Senha**: `123456`

### Admin:
- **Email**: `admin@edu.com`
- **Senha**: `123456`

---

## 📱 O que Testar

### 1. Dashboard
- Verifique seu nível e XP
- Veja cursos em andamento
- Clique em "Continuar" para seguir no curso

### 2. Cursos
- Navegue até `/courses`
- Clique em um curso para ver detalhes
- Clique em um módulo para abrir o modal
- Complete módulos:
  - **Video**: Clique "Marcar como Concluído"
  - **Leitura**: Clique "Marcar como Concluído"
  - **Quiz**: Responda e submeta (nota mínima 70%)
  - **Tarefa**: Submeta e complete

### 3. Gamificação
- Após completar módulos, observe:
  - XP aumentar (canto superior direito)
  - Barra de nível no Dashboard
  - Badges novas desbloqueadas
  - Mensagem de Level Up

### 4. Certificado
- Complete **todos** os módulos de um curso
- Um modal de certificado aparecerá automaticamente

### 5. Ranking
- Acesse `/ranking`
- Veja a classificação por XP
- Medalhas para top 3

### 6. Fórum
- Acesse `/forum`
- Crie novo post
- Veja posts existentes

### 7. Admin
- Faça login como `admin@edu.com`
- Acesse `/admin`
- Veja métricas e estatísticas

---

## 🎯 Funcionalidades Principais

| Feature | Rota | Descrição |
|---------|------|-----------|
| Login | `/login` | Autenticação simples |
| Cadastro | `/register` | Registro de novos usuários |
| Dashboard | `/dashboard` | Visão geral e próximos passos |
| Cursos | `/courses` | Lista de cursos disponíveis |
| Curso Detalhe | `/courses/:id` | Módulos, progresso, quizzes |
| Ranking | `/ranking` | Classificação por XP |
| Fórum | `/forum` | Discussões entre professores |
| Perfil | `/profile` | Badges, certificados, stats |
| Admin | `/admin` | Métricas da plataforma |

---

## 💾 Dados (localStorage)

Os dados são persistidos no localStorage do navegador:
- `edu_gamify_current_user`: Usuário logado
- `edu_gamify_users`: Lista de usuários
- `edu_gamify_progress`: Progresso nos cursos
- `edu_gamify_certificates`: Certificados gerados
- `edu_gamify_forum`: Posts do fórum
- `edu_gamify_notifications`: Notificações

Para resetar: abra DevTools → Application → Storage → Clear localStorage

---

## 🛠️ Comandos Úteis

```bash
# Servidor de desenvolvimento (porta 5173)
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

---

## 📖 Arquivos Importantes

| Arquivo | Descrição |
|---------|-----------|
| `src/App.tsx` | Roteamento principal |
| `src/utils/index.ts` | Serviços (auth, courses, progress, etc.) |
| `src/types/index.ts` | Tipos TypeScript |
| `src/data/mockData.ts` | Dados de exemplo |
| `src/theme/index.ts` | Configuração Chakra UI |
| `src/pages/` | Todas as páginas |

---

## 🔧 Customização

### Cores
Edite `src/theme/index.ts`:
```ts
colors: {
  brand: { ... },
  gamify: {
    xp: '#f6ad55',    // Cor do XP
    level: '#9f7aea', // Cor do Nível
    badge: '#48bb78', // Cor das badges
  }
}
```

### Cursos
Edite `src/data/mockData.ts` e adicione novos objetos na array `mockCourses`.

### Badges
Edite `src/data/mockData.ts` na array `mockBadges`.

### Níveis (XP thresholds)
Edite a array `levelThresholds` em `src/utils/index.ts`.

---

## 🐛 Troubleshooting

### Erro: "Module not found"
Execute: `npm install` novamente

### Erro de CORS
O frontend usa localStorage, não precisa de backend configurado

### Dados não aparecem
Limpe o localStorage e faça login novamente

---

## 📞 Suporte

Consulte o README.md para informações detalhadas sobre a arquitetura e integração com backend SQL.
