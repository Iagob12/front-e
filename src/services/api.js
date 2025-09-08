// Serviço centralizado para chamadas à API

// URL base da API
const API_URL = 'http://localhost:8080';

// Função auxiliar para fazer requisições à API
async function fetchAPI(endpoint, options = {}) {
  // Obter token do localStorage
  const token = localStorage.getItem('token');
  
  // Configurar headers padrão
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  // Adicionar token de autenticação se disponível
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  // Configurar a requisição
  const config = {
    ...options,
    headers,
  };
  
  // Fazer a requisição
  const response = await fetch(`${API_URL}${endpoint}`, config);
  
  // Verificar se a resposta foi bem-sucedida
  if (!response.ok) {
    // Se o status for 401 (Não autorizado), limpar o token
    if (response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
    }
    
    // Tentar obter detalhes do erro da resposta
    let errorData;
    try {
      errorData = await response.json();
    } catch (e) {
      errorData = { message: response.statusText };
    }
    
    // Lançar erro com detalhes
    const error = new Error(errorData.message || 'Ocorreu um erro na requisição');
    error.status = response.status;
    error.data = errorData;
    throw error;
  }
  
  // Retornar dados da resposta
  return await response.json();
}

// Dados de usuários para teste local
const testUsers = [
  {
    id: 1,
    nome: 'Admin User',
    email: 'admin@ong.com',
    senha: '123456',
    role: 'admin'
  },
  {
    id: 2,
    nome: 'User Test',
    email: 'user@ong.com',
    senha: '123456',
    role: 'user'
  }
];

// Serviços de autenticação (modo local para teste)
export const authService = {
  // Cadastro tradicional
  register: async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Verificar se o email já existe
        const existingUser = testUsers.find(user => user.email === userData.email);
        if (existingUser) {
          reject(new Error('Email já está em uso'));
          return;
        }

        // Criar novo usuário
        const newUser = {
          id: testUsers.length + 1,
          nome: userData.nome,
          email: userData.email,
          senha: userData.senha,
          role: 'user'
        };
        
        testUsers.push(newUser);
        
        // Simular resposta do servidor
        const token = `fake-jwt-token-${newUser.id}`;
        resolve({
          token,
          user: {
            id: newUser.id,
            nome: newUser.nome,
            email: newUser.email,
            role: newUser.role
          }
        });
      }, 500); // Simular delay de rede
    });
  },
  
  // Login tradicional
  login: async (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Buscar usuário por email e senha
        const user = testUsers.find(u => 
          u.email === credentials.email && u.senha === credentials.senha
        );
        
        if (!user) {
          reject(new Error('Email ou senha inválidos'));
          return;
        }
        
        // Simular resposta do servidor
        const token = `fake-jwt-token-${user.id}`;
        resolve({
          token,
          user: {
            id: user.id,
            nome: user.nome,
            email: user.email,
            role: user.role
          }
        });
      }, 500); // Simular delay de rede
    });
  },
  
  // Login social (OAuth2)
  socialLogin: (provider) => {
    // Redireciona para o backend OAuth2
    window.location.href = `http://localhost:8080/oauth2/authorization/${provider}`;
  },
  
  // Obter informações do usuário atual
  getCurrentUser: async () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const token = localStorage.getItem('token');
        if (!token) {
          reject(new Error('Token não encontrado'));
          return;
        }
        
        // Extrair ID do token fake
        const userId = token.split('-').pop();
        const user = testUsers.find(u => u.id.toString() === userId);
        
        if (!user) {
          reject(new Error('Usuário não encontrado'));
          return;
        }
        
        resolve({
          id: user.id,
          nome: user.nome,
          email: user.email,
          role: user.role
        });
      }, 300);
    });
  },
};

// Serviços de blog
export const blogService = {
  // Listar blogs aprovados (público)
  getApprovedBlogs: () => fetchAPI('/blog/blogs'),
  
  // Buscar blogs (público)
  searchBlogs: (query) => fetchAPI(`/blog/buscar?q=${encodeURIComponent(query)}`),
  
  // Criar um novo blog (autenticado)
  createBlog: (blogData) => fetchAPI('/blog/criar', {
    method: 'POST',
    body: JSON.stringify(blogData),
  }),
  
  // Atualizar um blog (autenticado)
  updateBlog: (id, blogData) => fetchAPI(`/blog/atualizar/${id}`, {
    method: 'PUT',
    body: JSON.stringify(blogData),
  }),
  
  // Deletar um blog (autenticado)
  deleteBlog: (id) => fetchAPI(`/blog/deletar/${id}`, {
    method: 'DELETE',
  }),
  
  // Listar todos os blogs (admin)
  getAllBlogs: () => fetchAPI('/blog/listar'),
  
  // Aprovar um blog (admin)
  approveBlog: (id) => fetchAPI(`/blog/aprovar/${id}`, {
    method: 'PUT',
  }),
};

// Serviços de comentários
export const commentService = {
  // Postar um comentário (público)
  postComment: (commentData) => fetchAPI('/comentario/postar', {
    method: 'POST',
    body: JSON.stringify(commentData),
  }),
  
  // Listar comentários de um blog (público)
  getBlogComments: (blogId) => fetchAPI(`/comentario/blog/${blogId}`),
  
  // Editar um comentário (autenticado)
  updateComment: (id, commentData) => fetchAPI(`/comentario/${id}`, {
    method: 'PUT',
    body: JSON.stringify(commentData),
  }),
  
  // Deletar um comentário (autenticado)
  deleteComment: (id) => fetchAPI(`/comentario/${id}`, {
    method: 'DELETE',
  }),
};

// Serviços de cursos
export const courseService = {
  // Listar todos os cursos (público)
  getAllCourses: () => fetchAPI('/curso/listar'),
  
  // Buscar cursos (público)
  searchCourses: (query) => fetchAPI(`/curso/buscar?q=${encodeURIComponent(query)}`),
  
  // Cadastrar um novo curso (admin)
  createCourse: (courseData) => fetchAPI('/curso/cadastrar', {
    method: 'POST',
    body: JSON.stringify(courseData),
  }),
};

// Serviços de doações
export const donationService = {
  // Fazer uma doação (autenticado)
  makeDonation: (donationData) => fetchAPI('/doacao/doar', {
    method: 'POST',
    body: JSON.stringify(donationData),
  }),
  
  // Ver doações do usuário (autenticado)
  getUserDonations: (userId) => fetchAPI(`/doacao/usuario/${userId}`),
  
  // Listar todas as doações (admin)
  getAllDonations: () => fetchAPI('/doacao/doacoes'),
};

// Serviços de eventos
export const eventService = {
  // Listar eventos (público)
  getAllEvents: () => fetchAPI('/evento/eventos'),
  
  // Buscar eventos (público)
  searchEvents: (query) => fetchAPI(`/evento/buscar?q=${encodeURIComponent(query)}`),
  
  // Criar um novo evento (admin)
  createEvent: (eventData) => fetchAPI('/evento/marcar', {
    method: 'POST',
    body: JSON.stringify(eventData),
  }),
};

// Serviços de voluntários
export const volunteerService = {
  // Tornar-se voluntário (usuário/admin)
  becomeVolunteer: (volunteerData) => fetchAPI('/voluntario/tornar', {
    method: 'POST',
    body: JSON.stringify(volunteerData),
  }),
  
  // Listar voluntários aprovados (público)
  getApprovedVolunteers: () => fetchAPI('/voluntario/listar/aprovados'),
  
  // Aprovar um voluntário (admin)
  approveVolunteer: (id) => fetchAPI(`/voluntario/aprovar/${id}`, {
    method: 'PUT',
  }),
};