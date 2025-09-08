import api from './api';

const blogService = {
  /**
   * Obtém todos os posts do blog
   * @returns {Promise} Promise com o resultado da requisição
   */
  getAllPosts: async () => {
    try {
      const response = await api.get('/blog');
      return response.data;
    } catch (error) {
      console.error('Erro ao obter posts do blog:', error);
      throw error;
    }
  },

  /**
   * Obtém um post específico pelo ID
   * @param {number} postId - ID do post
   * @returns {Promise} Promise com o resultado da requisição
   */
  getPostById: async (postId) => {
    try {
      const response = await api.get(`/blog/${postId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao obter post ${postId}:`, error);
      throw error;
    }
  },

  /**
   * Cria um novo post (apenas para administradores)
   * @param {Object} postData - Dados do post
   * @returns {Promise} Promise com o resultado da requisição
   */
  createPost: async (postData) => {
    try {
      const response = await api.post('/blog', postData);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar post:', error);
      throw error;
    }
  },

  /**
   * Atualiza um post existente (apenas para administradores)
   * @param {number} postId - ID do post
   * @param {Object} postData - Dados atualizados do post
   * @returns {Promise} Promise com o resultado da requisição
   */
  updatePost: async (postId, postData) => {
    try {
      const response = await api.put(`/blog/${postId}`, postData);
      return response.data;
    } catch (error) {
      console.error(`Erro ao atualizar post ${postId}:`, error);
      throw error;
    }
  },

  /**
   * Exclui um post (apenas para administradores)
   * @param {number} postId - ID do post
   * @returns {Promise} Promise com o resultado da requisição
   */
  deletePost: async (postId) => {
    try {
      const response = await api.delete(`/blog/${postId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao excluir post ${postId}:`, error);
      throw error;
    }
  }
};

export default blogService;