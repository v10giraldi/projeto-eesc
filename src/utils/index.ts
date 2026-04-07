import { User, Progress, Course, Badge, Certificate, RankingEntry } from '../types';
import { mockUsers, mockCourses, mockBadges, levelThresholds } from '../data/mockData';

// Chaves do localStorage
const STORAGE_KEYS = {
  CURRENT_USER: 'edu_gamify_current_user',
  USERS: 'edu_gamify_users',
  PROGRESS: 'edu_gamify_progress',
  CERTIFICATES: 'edu_gamify_certificates',
  NOTIFICATIONS: 'edu_gamify_notifications'
};

// === AUTH ===
export const authService = {
  // Login
  login: async (email: string, password: string): Promise<User | null> => {
    // Simular delay de rede
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || JSON.stringify(mockUsers));
    const user = users.find((u: User) => u.email === email && password === '123456'); // senha mockada

    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      return user;
    }
    return null;
  },

  // Registro
  register: async (name: string, email: string, password: string): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');

    // Verificar se email já existe
    if (users.some((u: User) => u.email === email)) {
      throw new Error('Email já cadastrado');
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role: 'student',
      xp: 0,
      level: 1,
      totalCoursesCompleted: 0,
      badges: [],
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));

    return newUser;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return stored ? JSON.parse(stored) : null;
  },

  updateUser: (user: User) => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));

    // Atualizar no array de usuários
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const index = users.findIndex((u: User) => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
  }
};

// === COURSES ===
export const courseService = {
  getAllCourses: async (): Promise<Course[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCourses;
  },

  getCourseById: async (courseId: string): Promise<Course | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCourses.find(c => c.id === courseId) || null;
  },

  getEnrolledCourses: async (userId: string): Promise<(Course & { progress: Progress[] })[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const progress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');
    const userProgress = progress.filter((p: Progress) => p.userId === userId);

    return mockCourses.map(course => ({
      ...course,
      progress: userProgress.filter((p: Progress) => p.courseId === course.id)
    }));
  }
};

// === PROGRESS ===
export const progressService = {
  getProgress: (userId: string, courseId: string): Progress[] => {
    const progress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');
    return progress.filter((p: Progress) => p.userId === userId && p.courseId === courseId);
  },

  completeModule: async (
    userId: string,
    courseId: string,
    moduleId: string,
    score?: number,
    timeSpent?: number
  ): Promise<{ newXP: number; newLevel: number; levelUp: boolean; badgesEarned: Badge[] }> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const progress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');

    // Verificar se já completou
    const existing = progress.find((p: Progress) =>
      p.userId === userId && p.moduleId === moduleId
    );

    if (existing) {
      throw new Error('Módulo já completado');
    }

    // Buscar curso e módulo para obter XP reward
    const course = mockCourses.find(c => c.id === courseId);
    if (!course) throw new Error('Curso não encontrado');

    const module = course.modules.find(m => m.id === moduleId);
    if (!module) throw new Error('Módulo não encontrado');

    // Registrar progresso
    const newProgress: Progress = {
      userId,
      courseId,
      moduleId,
      completedAt: new Date().toISOString(),
      score: score || undefined,
      timeSpent: timeSpent || 0
    };

    progress.push(newProgress);
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));

    // Atualizar XP do usuário
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const userIndex = users.findIndex((u: User) => u.id === userId);
    if (userIndex === -1) throw new Error('Usuário não encontrado');

    const user = users[userIndex];
    const totalXPBefore = user.xp;
    user.xp += module.xpReward;

    // Calcular novo nível
    let newLevel = user.level;
    for (let i = levelThresholds.length - 1; i >= 0; i--) {
      if (user.xp >= levelThresholds[i]) {
        newLevel = i + 1;
        break;
      }
    }

    const levelUp = newLevel > user.level;
    user.level = newLevel;

    // Verificar badges
    const badgesEarned = checkBadges(user, progress);

    // Atualizar estatísticas
    if (module.type === 'quiz' && score && score >= 70) {
      // Contar quizzes perfeitos
    }

    users[userIndex] = user;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

    // Atualizar current user
    if (authService.getCurrentUser()?.id === userId) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    }

    return {
      newXP: user.xp,
      newLevel,
      levelUp,
      badgesEarned
    };
  },

  getModuleStatus: (userId: string, courseId: string, moduleId: string): 'completed' | 'in_progress' | 'locked' => {
    const progress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');
    const moduleProgress = progress.find((p: Progress) =>
      p.userId === userId && p.moduleId === moduleId && p.courseId === courseId
    );

    if (moduleProgress) return 'completed';

    // Verificar se módulo está desbloqueado
    const course = mockCourses.find(c => c.id === courseId);
    if (!course) return 'locked';

    const module = course.modules.find(m => m.id === moduleId);
    if (!module) return 'locked';

    if (!module.isUnlocked) return 'locked';

    return 'in_progress';
  }
};

// Verificar badges conquistadas
function checkBadges(user: User, allProgress: Progress[]): Badge[] {
  const earnedBadges = user.badges.map(b => b.id);
  const newBadges: Badge[] = [];

  mockBadges.forEach(badge => {
    if (earnedBadges.includes(badge.id)) return;

    const userBadgeProgress = {
      ...badge,
      earnedAt: undefined
    };

    switch (badge.criteria.type) {
      case 'course_complete':
        const completedCourses = new Set(
          allProgress
            .filter(p => p.userId === user.id)
            .map(p => {
              const course = mockCourses.find(c => c.id === p.courseId);
              return course?.id;
            })
            .filter(Boolean)
        ).size;
        if (completedCourses >= badge.criteria.target) {
          newBadges.push({ ...userBadgeProgress, earnedAt: new Date().toISOString() });
        }
        break;

      case 'xp_milestone':
        if (user.xp >= badge.criteria.target) {
          newBadges.push({ ...userBadgeProgress, earnedAt: new Date().toISOString() });
        }
        break;

      case 'quiz_perfect':
        const perfectQuizzes = allProgress.filter(
          p => p.userId === user.id && p.score === 100
        ).length;
        if (perfectQuizzes >= badge.criteria.target) {
          newBadges.push({ ...userBadgeProgress, earnedAt: new Date().toISOString() });
        }
        break;

      case 'forum_help':
        // Simplificado - seria contado por posts/replies no fórum
        break;
    }
  });

  // Adicionar badges ao usuário
  if (newBadges.length > 0) {
    user.badges.push(...newBadges);
    // Salvar notificação
    const notifications = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
    newBadges.forEach(badge => {
      notifications.push({
        id: Date.now().toString() + Math.random(),
        userId: user.id,
        type: 'badge_earned',
        title: 'Nova Conquista!',
        message: `Você desbloqueou a badge: ${badge.name}`,
        isRead: false,
        createdAt: new Date().toISOString()
      });
    });
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }

  return newBadges;
}

// === RANKING ===
export const rankingService = {
  getRanking: async (): Promise<RankingEntry[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || JSON.stringify(mockUsers));
    const progress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');

    // Calcular XP total e nível de cada usuário
    const usersWithStats = users.map((user: User) => {
      const userProgress = progress.filter((p: Progress) => p.userId === user.id);
      let totalXP = user.xp;

      // Verificar se precisa recalcular (se houver progresso não contabilizado)
      if (userProgress.length > 0) {
        // Usar xp do usuário (já inclui)
      }

      // Calcular nível baseado no XP
      let level = 1;
      for (let i = levelThresholds.length - 1; i >= 0; i--) {
        if (totalXP >= levelThresholds[i]) {
          level = i + 1;
          break;
        }
      }

      return {
        userId: user.id,
        name: user.name,
        avatar: user.avatar,
        xp: totalXP,
        level
      };
    })
      .filter(u => u.xp > 0)
      .sort((a, b) => b.xp - a.xp)
      .map((entry, index) => ({ ...entry, position: index + 1 }));

    return usersWithStats;
  }
};

// === CERTIFICATES ===
export const certificateService = {
  generateCertificate: async (
    userId: string,
    courseId: string,
    courseTitle: string,
    score: number,
    totalXP: number
  ): Promise<Certificate> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = authService.getCurrentUser();
    if (!user) throw new Error('Usuário não autenticado');

    const certificate: Certificate = {
      id: `cert_${Date.now()}`,
      userId,
      userName: user.name,
      courseId,
      courseTitle,
      issueDate: new Date().toISOString(),
      score,
      totalXP
    };

    const certificates = JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES) || '[]');
    certificates.push(certificate);
    localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certificates));

    // Notificação
    const notifications = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
    notifications.push({
      id: Date.now().toString(),
      userId,
      type: 'certificate',
      title: 'Certificado Disponível!',
      message: `Parabéns! Você completou "${courseTitle}" e seu certificado está pronto.`,
      isRead: false,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));

    return certificate;
  },

  getCertificates: (userId: string): Certificate[] => {
    const certificates = JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES) || '[]');
    return certificates.filter((c: Certificate) => c.userId === userId);
  }
};

// === NOTIFICATIONS ===
export const notificationService = {
  getNotifications: (userId: string) => {
    const notifications = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
    return notifications
      .filter((n: any) => n.userId === userId)
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  markAsRead: (notificationId: string) => {
    const notifications = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
    const index = notifications.findIndex((n: any) => n.id === notificationId);
    if (index !== -1) {
      notifications[index].isRead = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    }
  },

  getUnreadCount: (userId: string): number => {
    const notifications = notificationService.getNotifications(userId);
    return notifications.filter((n: any) => !n.isRead).length;
  }
};

// === FORUM ===
export const forumService = {
  getPosts: async (courseId?: string): Promise<ForumPost[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    let posts = [...mockForumPosts];

    // Se houver posts no localStorage, mesclar
    const storedPosts = JSON.parse(localStorage.getItem('edu_gamify_forum') || '[]');
    posts = [...posts, ...storedPosts];

    if (courseId) {
      posts = posts.filter(p => p.courseId === courseId);
    }

    return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  getPostById: async (postId: string): Promise<ForumPost | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const allPosts = await forumService.getPosts();
    return allPosts.find(p => p.id === postId) || null;
  },

  createPost: async (post: Omit<ForumPost, 'id' | 'replies' | 'likes' | 'createdAt' | 'updatedAt'>): Promise<ForumPost> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const newPost: ForumPost = {
      ...post,
      id: `post_${Date.now()}`,
      replies: [],
      likes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const storedPosts = JSON.parse(localStorage.getItem('edu_gamify_forum') || '[]');
    storedPosts.push(newPost);
    localStorage.setItem('edu_gamify_forum', JSON.stringify(storedPosts));

    return newPost;
  },

  addReply: async (postId: string, userId: string, userName: string, content: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 200));

    const storedPosts = JSON.parse(localStorage.getItem('edu_gamify_forum') || '[]');
    const postIndex = storedPosts.findIndex((p: ForumPost) => p.id === postId);

    if (postIndex === -1) throw new Error('Post não encontrado');

    const reply = {
      id: `reply_${Date.now()}`,
      userId,
      userName,
      content,
      likes: 0,
      createdAt: new Date().toISOString()
    };

    storedPosts[postIndex].replies.push(reply);
    storedPosts[postIndex].updatedAt = new Date().toISOString();
    localStorage.setItem('edu_gamify_forum', JSON.stringify(storedPosts));
  },

  likePost: (postId: string) => {
    const storedPosts = JSON.parse(localStorage.getItem('edu_gamify_forum') || '[]');
    const postIndex = storedPosts.findIndex((p: ForumPost) => p.id === postId);

    if (postIndex !== -1) {
      storedPosts[postIndex].likes += 1;
      localStorage.setItem('edu_gamify_forum', JSON.stringify(storedPosts));
    }
  }
};

// === DASHBOARD METRICS (Admin) ===
export const dashboardService = {
  getMetrics: async (): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || JSON.stringify(mockUsers));
    const progress = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');

    const totalUsers = users.length;
    const activeUsers = users.filter((u: User) => u.xp > 0).length;

    // Taxa de conclusão média
    const courseIds = mockCourses.map(c => c.id);
    const completions = courseIds.map(courseId => {
      const courseUsers = users.filter(u => u.id !== '3'); // excluir admin
      const completedCount = courseUsers.filter(u => {
        const userProgress = progress.filter(p => p.userId === u.id && p.courseId === courseId);
        const course = mockCourses.find(c => c.id === courseId);
        const totalModules = course?.modules.length || 0;
        return userProgress.length === totalModules;
      }).length;
      const enrolledCount = courseUsers.length;
      return {
        courseId,
        completionCount: completedCount,
        enrolledCount,
        completionRate: enrolledCount > 0 ? (completedCount / enrolledCount) * 100 : 0
      };
    });

    const avgCompletionRate = completions.reduce((acc, c) => acc + c.completionRate, 0) / completions.length;

    // Média de notas
    const scores = progress
      .filter(p => p.score !== undefined)
      .map((p: Progress) => p.score as number);
    const avgScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;

    return {
      totalUsers,
      activeUsers,
      completionRate: avgCompletionRate,
      averageScore: avgScore,
      courseCompletion: completions,
      userGrowth: [
        { date: '2024-01', count: 10 },
        { date: '2024-02', count: 25 },
        { date: '2024-03', count: 40 },
        { date: '2024-04', count: 52 }
      ]
    };
  }
};
