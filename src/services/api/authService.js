import api from './api';

const authService = {
  /**
   * Realiza o login do usuário
   * @param {string} email - Email do usuário
   * @param {string} password - Senha do usuário
   * @returns {Promise} Promise com o resultado da requisição
   */
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, senha: password });
      return response.data;
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      throw error;
    }
  },

  /**
   * Realiza o cadastro do usuário
   * @param {Object} userData - Dados do usuário
   * @returns {Promise} Promise com o resultado da requisição
   */
  register: async (userData) => {
    try {
      // Converte o campo password para senha que é o esperado pelo backend
      const formattedData = {
        nome: userData.nome,
        email: userData.email,
        senha: userData.password
      };
      
      const response = await api.post('/auth/register', formattedData);
      return response.data;
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error);
      throw error;
    }
  },

  /**
   * Verifica se o token do usuário é válido
   * @returns {Promise} Promise com o resultado da requisição
   */
  validateToken: async () => {
    try {
      const response = await api.get('/auth/validate');
      return response.data;
    } catch (error) {
      console.error('Erro ao validar token:', error);
      throw error;
    }
  },

  /**
   * Inicia o processo de login com Google
   * @returns {string} URL para redirecionamento
   */
  loginWithGoogle: () => {
    return `${api.defaults.baseURL}/oauth2/authorization/google`;
  },

  /**
   * Inicia o processo de login com Facebook
   * @returns {string} URL para redirecionamento
   */
  loginWithFacebook: () => {
    return `${api.defaults.baseURL}/oauth2/authorization/facebook`;
  },



  /**
   * Realiza o logout do usuário
   * @returns {Promise} Promise com o resultado da requisição
   */
  logout: async () => {
    try {
      const response = await api.post('/auth/logout');
      return response.data;
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
      throw error;
    }
  }
};

export default authService;