import type { User, Course, Badge, ForumPost, RankingEntry } from '../types';

// Usuários mockados
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'professor@teste.com',
    name: 'Professor Silva',
    role: 'student',
    xp: 2450,
    level: 8,
    totalCoursesCompleted: 3,
    badges: [
      { id: 'b1', name: 'Iniciante', description: 'Primeiro curso completo', icon: '🌟', criteria: { type: 'course_complete', target: 1 }, earnedAt: '2024-02-15' },
      { id: 'b2', name: 'Dedicado', description: '10 horas de estudo', icon: '📚', criteria: { type: 'xp_milestone', target: 10 }, earnedAt: '2024-03-01' },
      { id: 'b3', name: 'Quiz Master', description: '100% em 5 quizzes', icon: '🎯', criteria: { type: 'quiz_perfect', target: 5 }, earnedAt: '2024-03-10' }
    ],
    createdAt: '2024-01-10'
  },
  {
    id: '2',
    email: 'maria@teste.com',
    name: 'Maria Santos',
    role: 'student',
    xp: 1800,
    level: 6,
    totalCoursesCompleted: 2,
    badges: [
      { id: 'b1', name: 'Iniciante', description: 'Primeiro curso completo', icon: '🌟', criteria: { type: 'course_complete', target: 1 }, earnedAt: '2024-02-20' },
      { id: 'b4', name: 'Veloz', description: 'Completo curso em menos de 3 dias', icon: '⚡', criteria: { type: 'fast_completion', target: 72 }, earnedAt: '2024-03-05' }
    ],
    createdAt: '2024-01-15'
  },
  {
    id: '3',
    email: 'admin@edu.com',
    name: 'Admin',
    role: 'admin',
    xp: 9999,
    level: 99,
    totalCoursesCompleted: 0,
    badges: [],
    createdAt: '2024-01-01'
  }
];

// Cursos mockados
export const mockCourses: Course[] = [
  {
    id: 'c1',
    title: 'Metodologias Ativas de Ensino',
    description: 'Aprenda a aplicar metodologias ativas em sala de aula, tornando o aprendizado mais engaging e eficaz.',
    thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0d?w=400',
    totalModules: 8,
    totalXP: 500,
    modules: [
      { id: 'm1', courseId: 'c1', title: 'Introdução às Metodologias Ativas', description: 'Conheça os fundamentos e importância', type: 'video', content: 'https://youtube.com/embed/xxxx', duration: 15, xpReward: 30, order: 1, isUnlocked: true, isCompleted: true },
      { id: 'm2', courseId: 'c1', title: 'Aprendizagem Baseada em Problemas (PBL)', description: 'Como implementar PBL em turmas grandes', type: 'reading', content: '<p>Texto sobre PBL...</p>', duration: 20, xpReward: 40, order: 2, isUnlocked: true, isCompleted: true },
      { id: 'm3', courseId: 'c1', title: 'Quiz: Conceitos Fundamentais', description: 'Teste seu conhecimento', type: 'quiz', content: 'quiz1', duration: 10, xpReward: 50, order: 3, isUnlocked: true, isCompleted: false,
        quiz: {
          questions: [
            { id: 'q1', question: 'Qual o principal objetivo das metodologias ativas?', options: ['Transferir conhecimento', 'Desenvolver autonomia', 'Avaliar alunos', 'Reduzir carga horária'], correctOption: 1, explanation: 'As metodologias ativas focam no protagonismo do aluno.' },
            { id: 'q2', question: 'O que significa PBL?', options: ['Problem Based Learning', 'Project Based Learning', 'A ou B', 'Nenhuma'], correctOption: 2, explanation: 'Ambos são corretos, mas PBL geralmente se refere a Problem-Based Learning.' }
          ],
          passingScore: 70
        }
      },
      { id: 'm4', courseId: 'c1', title: 'Sala de Aula invertida', description: 'Estratégias para inverter a dinâmica tradicional', type: 'video', content: 'https://youtube.com/embed/yyyy', duration: 18, xpReward: 35, order: 4, isUnlocked: false, isCompleted: false },
      { id: 'm5', courseId: 'c1', title: 'Estudos de Caso', description: 'Como usar casos reais para ilustrar conceitos', type: 'reading', content: '<p>Texto sobre estudos de caso...</p>', duration: 25, xpReward: 45, order: 5, isUnlocked: false, isCompleted: false },
      { id: 'm6', courseId: 'c1', title: 'Gamificação no Ensino', description: 'Use elementos de jogos para motivar alunos', type: 'video', content: 'https://youtube.com/embed/zzzz', duration: 20, xpReward: 40, order: 6, isUnlocked: false, isCompleted: false },
      { id: 'm7', courseId: 'c1', title: 'Quiz: Aplicação Prática', description: 'Avaliação final do módulo', type: 'quiz', content: 'quiz2', duration: 15, xpReward: 60, order: 7, isUnlocked: false, isCompleted: false,
        quiz: {
          questions: [
            { id: 'q3', question: 'Como estruturar uma sala de aula invertida?', options: ['Vídeos em casa, prática em sala', 'Teoria em sala, prática em casa', 'Tudo online', 'Não precisa estrutura'], correctOption: 0, explanation: 'Na sala invertida, os alunos estudam o conteúdo em casa e fazem atividades práticas em sala.' }
          ],
          passingScore: 70
        }
      },
      { id: 'm8', courseId: 'c1', title: 'Projeto Final e Certificação', description: 'Submeta seu projeto e ganhe seu certificado', type: 'assignment', content: '<p>Crie um plano de aula utilizando pelo menos 3 metodologias ativas...</p>', duration: 60, xpReward: 100, order: 8, isUnlocked: false, isCompleted: false }
    ],
    isActive: true
  },
  {
    id: 'c2',
    title: 'Inteligência Artificial na Educação',
    description: 'Explore como a IA pode transformar a prática docente e personalizar o aprendizado.',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
    totalModules: 6,
    totalXP: 400,
    modules: [
      { id: 'm9', courseId: 'c2', title: 'Introdução à IA Educacional', description: 'Visão geral das aplicações de IA', type: 'video', content: 'https://youtube.com/embed/aaaa', duration: 20, xpReward: 40, order: 1, isUnlocked: true, isCompleted: false },
      { id: 'm10', courseId: 'c2', title: 'Ferramentas de IA para Professores', description: 'Conheça as principais ferramentas', type: 'reading', content: '<p>Lista de ferramentas...</p>', duration: 25, xpReward: 50, order: 2, isUnlocked: false, isCompleted: false },
      { id: 'm11', courseId: 'c2', title: 'ChatGPT no Ensino', description: 'Como usar o ChatGPT como assistente pedagógico', type: 'video', content: 'https://youtube.com/embed/bbbb', duration: 22, xpReward: 45, order: 3, isUnlocked: false, isCompleted: false },
      { id: 'm12', courseId: 'c2', title: 'Quiz: IA Básica', description: 'Teste seus conhecimentos', type: 'quiz', content: 'quiz3', duration: 15, xpReward: 55, order: 4, isUnlocked: false, isCompleted: false,
        quiz: {
          questions: [
            { id: 'q4', question: 'Qual é uma aplicação ética da IA na educação?', options: ['Substituir professores', 'Personalizar aprendizado', 'Vigiar alunos', 'Tornar ensino impessoal'], correctOption: 1, explanation: 'A IA deve ser usada como ferramenta de suporte, não substituição.' }
          ],
          passingScore: 70
        }
      },
      { id: 'm13', courseId: 'c2', title: 'Design de Recursos com IA', description: 'Crie materiais didáticos com auxílio de IA', type: 'assignment', content: '<p>Use uma ferramenta de IA para criar um plano de aula...</p>', duration: 45, xpReward: 80, order: 5, isUnlocked: false, isCompleted: false },
      { id: 'm14', courseId: 'c2', title: 'Certificação Final', description: 'Projeto final e certificado', type: 'assignment', content: '<p>Submeta seu projeto final...</p>', duration: 30, xpReward: 100, order: 6, isUnlocked: false, isCompleted: false }
    ],
    isActive: true
  }
];

// Badges disponíveis
export const mockBadges: Badge[] = [
  { id: 'b1', name: 'Iniciante', description: 'Complete seu primeiro curso', icon: '🌟', criteria: { type: 'course_complete', target: 1 } },
  { id: 'b2', name: 'Dedicado', description: 'Acumule 10 horas de estudo', icon: '📚', criteria: { type: 'xp_milestone', target: 10 } },
  { id: 'b3', name: 'Quiz Master', description: 'Acerte 100% em 5 quizzes', icon: '🎯', criteria: { type: 'quiz_perfect', target: 5 } },
  { id: 'b4', name: 'Veloz', description: 'Complete um curso em menos de 3 dias', icon: '⚡', criteria: { type: 'fast_completion', target: 72 } },
  { id: 'b5', name: 'Colaborador', description: 'Responda 10 dúvidas no fórum', icon: '🤝', criteria: { type: 'forum_help', target: 10 } },
  { id: 'b6', name: 'Expert', description: 'Complete 5 cursos', icon: '🏆', criteria: { type: 'course_complete', target: 5 } },
  { id: 'b7', name: 'Mil XP', description: 'Alcance 1.000 pontos de XP', icon: '💎', criteria: { type: 'xp_milestone', target: 1000 } },
  { id: 'b8', name: 'Lenda', description: 'Alcance 5.000 pontos de XP', icon: '👑', criteria: { type: 'xp_milestone', target: 5000 } }
];

// Posts do fórum mockados
export const mockForumPosts: ForumPost[] = [
  {
    id: 'fp1',
    userId: '1',
    userName: 'Professor Silva',
    userAvatar: 'https://i.pravatar.cc/150?img=1',
    courseId: 'c1',
    moduleId: 'm2',
    title: 'Como aplicar PBL em turmas de 40 alunos?',
    content: 'Estou com dificuldades para gerenciar grupos em turmas grandes. Alguém tem dicas?',
    replies: [
      { id: 'r1', userId: '2', userName: 'Maria Santos', content: 'Olá! Uso a técnica de grupos rotativos e funciona bem.', likes: 5, createdAt: '2024-03-15T10:30:00' },
      { id: 'r2', userId: '1', userName: 'Professor Silva', content: 'Vou testar, obrigado!', likes: 2, createdAt: '2024-03-15T11:00:00' }
    ],
    likes: 12,
    createdAt: '2024-03-15T09:00:00',
    updatedAt: '2024-03-15T11:00:00'
  },
  {
    id: 'fp2',
    userId: '2',
    userName: 'Maria Santos',
    userAvatar: 'https://i.pravatar.cc/150?img=5',
    courseId: 'c1',
    moduleId: 'm6',
    title: 'Gamificação funcionou!',
    content: 'Implementei um sistema de badges na minha turma e o engajamento aumentou muito.',
    replies: [],
    likes: 8,
    createdAt: '2024-03-14T14:20:00',
    updatedAt: '2024-03-14T14:20:00'
  }
];

// Ranking mockado
export const mockRanking: RankingEntry[] = [
  { userId: '1', name: 'Professor Silva', avatar: 'https://i.pravatar.cc/150?img=1', xp: 2450, level: 8, position: 1 },
  { userId: '2', name: 'Maria Santos', avatar: 'https://i.pravatar.cc/150?img=5', xp: 1800, level: 6, position: 2 },
  { userId: 'other1', name: 'João Lima', xp: 1650, level: 6, position: 3 },
  { userId: 'other2', name: 'Ana Costa', xp: 1420, level: 5, position: 4 },
  { userId: 'other3', name: 'Carlos Dias', xp: 1200, level: 5, position: 5 }
];

// Níveis de XP necessários
export const levelThresholds: number[] = [
  0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 3800, 4700, 5700, 6800, 8000, 9300, 10700, 12200, 13800, 15500, 17300, 19200
];

// Módulos organizados por curso para facilitar acesso
export const modulesByCourse: Record<string, any[]> = {
  c1: mockCourses[0].modules,
  c2: mockCourses[1].modules
};
