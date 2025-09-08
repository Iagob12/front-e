import api from './api';

const commentService = {
  /**
   * Obtém todos os comentários de um post
   * @param {number} postId - ID do post
   * @returns {Promise} Promise com o resultado da requisição
   */
  getCommentsByPost: async (postId) => {
    try {
      const response = await api.get(`/blog/${postId}/comments`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao obter comentários do post ${postId}:`, error);
      throw error;
    }
  },

  /**
   * Adiciona um comentário a um post
   * @param {number} postId - ID do post
   * @param {Object} commentData - Dados do comentário
   * @returns {Promise} Promise com o resultado da requisição
   */
  addComment: async (postId, commentData) => {
    try {
      const response = await api.post(`/blog/${postId}/comments`, commentData);
      return response.data;
    } catch (error) {
      console.error(`Erro ao adicionar comentário ao post ${postId}:`, error);
      throw error;
    }
  },

  /**
   * Exclui um comentário (apenas para administradores ou autor do comentário)
   * @param {number} commentId - ID do comentário
   * @returns {Promise} Promise com o resultado da requisição
   */
  deleteComment: async (commentId) => {
    try {
      const response = await api.delete(`/comments/${commentId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao excluir comentário ${commentId}:`, error);
      throw error;
    }
  }
};

export default commentService;