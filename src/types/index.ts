// Usuário
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  avatar?: string;
  xp: number;
  level: number;
  totalCoursesCompleted: number;
  badges: Badge[];
  createdAt: string;
}

// Curso
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  totalModules: number;
  totalXP: number;
  modules: Module[];
  prerequisites?: string[]; // IDs de cursos que devem ser completados antes
  isActive: boolean;
}

// Módulo
export interface Module {
  id: string;
  courseId: string;
  title: string;
  description: string;
  type: 'video' | 'reading' | 'quiz' | 'assignment';
  content?: string; // URL do vídeo, texto, ou dados do quiz
  duration: number; // em minutos
  xpReward: number;
  order: number;
  isUnlocked: boolean;
  isCompleted: boolean;
  quiz?: Quiz;
}

// Quiz
export interface Quiz {
  questions: QuizQuestion[];
  passingScore: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOption: number;
  explanation?: string;
}

// Progresso do usuário
export interface Progress {
  userId: string;
  courseId: string;
  moduleId: string;
  completedAt: string;
  score?: number; // para quizzes
  timeSpent: number; // em segundos
}

// Badge/Conquista
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: string;
  criteria: {
    type: 'course_complete' | 'xp_milestone' | 'quiz_perfect' | 'fast_completion' | 'forum_help';
    target: number;
  };
}

// Ranking
export interface RankingEntry {
  userId: string;
  name: string;
  avatar?: string;
  xp: number;
  level: number;
  position: number;
}

// Fórum
export interface ForumPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  courseId?: string;
  moduleId?: string;
  title: string;
  content: string;
  replies: ForumReply[];
  likes: number;
  createdAt: string;
  updatedAt: string;
}

export interface ForumReply {
  id: string;
  userId: string;
  userName: string;
  content: string;
  likes: number;
  createdAt: string;
}

// Notificação
export interface Notification {
  id: string;
  userId: string;
  type: 'course_unlocked' | 'badge_earned' | 'reminder' | 'certificate' | 'forum_reply';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

// Certificado
export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseTitle: string;
  issueDate: string;
  score: number;
  totalXP: number;
}

// Dashboard metrics (admin)
export interface DashboardMetrics {
  totalUsers: number;
  activeUsers: number;
  completionRate: number;
  averageScore: number;
  averageTimeToComplete: number; // em horas
  courseMetrics: CourseMetric[];
  userGrowth: { date: string; count: number }[];
}

export interface CourseMetric {
  courseId: string;
  courseTitle: string;
  enrolledCount: number;
  completionCount: number;
  completionRate: number;
  abandonmentRate: number;
  averageScore: number;
  averageTimeSpent: number;
  moduleDifficulty: { moduleId: string; dropOffRate: number }[];
}
