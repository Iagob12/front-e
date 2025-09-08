import api from './api';

const courseService = {
  /**
   * Obtém todos os cursos
   * @returns {Promise} Promise com o resultado da requisição
   */
  getAllCourses: async () => {
    try {
      const response = await api.get('/cursos');
      return response.data;
    } catch (error) {
      console.error('Erro ao obter cursos:', error);
      throw error;
    }
  },

  /**
   * Obtém um curso específico pelo ID
   * @param {number} courseId - ID do curso
   * @returns {Promise} Promise com o resultado da requisição
   */
  getCourseById: async (courseId) => {
    try {
      const response = await api.get(`/cursos/${courseId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao obter curso ${courseId}:`, error);
      throw error;
    }
  },

  /**
   * Cria um novo curso (apenas para administradores)
   * @param {Object} courseData - Dados do curso
   * @returns {Promise} Promise com o resultado da requisição
   */
  createCourse: async (courseData) => {
    try {
      const response = await api.post('/cursos', courseData);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar curso:', error);
      throw error;
    }
  },

  /**
   * Atualiza um curso existente (apenas para administradores)
   * @param {number} courseId - ID do curso
   * @param {Object} courseData - Dados atualizados do curso
   * @returns {Promise} Promise com o resultado da requisição
   */
  updateCourse: async (courseId, courseData) => {
    try {
      const response = await api.put(`/cursos/${courseId}`, courseData);
      return response.data;
    } catch (error) {
      console.error(`Erro ao atualizar curso ${courseId}:`, error);
      throw error;
    }
  },

  /**
   * Exclui um curso (apenas para administradores)
   * @param {number} courseId - ID do curso
   * @returns {Promise} Promise com o resultado da requisição
   */
  deleteCourse: async (courseId) => {
    try {
      const response = await api.delete(`/cursos/${courseId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao excluir curso ${courseId}:`, error);
      throw error;
    }
  },

  /**
   * Inscreve um usuário em um curso
   * @param {number} courseId - ID do curso
   * @returns {Promise} Promise com o resultado da requisição
   */
  enrollInCourse: async (courseId) => {
    try {
      const response = await api.post(`/cursos/${courseId}/inscricao`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao inscrever no curso ${courseId}:`, error);
      throw error;
    }
  }
};

export default courseService;