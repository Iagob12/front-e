import api from './api';

const volunteerService = {
  /**
   * Cadastra um novo voluntário
   * @param {Object} volunteerData - Dados do voluntário
   * @returns {Promise} Promise com o resultado da requisição
   */
  becomeVolunteer: async (volunteerData) => {
    try {
      const response = await api.post('/voluntarios', volunteerData);
      return response.data;
    } catch (error) {
      console.error('Erro ao cadastrar voluntário:', error);
      throw error;
    }
  },

  /**
   * Obtém todos os voluntários (apenas para administradores)
   * @returns {Promise} Promise com o resultado da requisição
   */
  getAllVolunteers: async () => {
    try {
      const response = await api.get('/voluntarios');
      return response.data;
    } catch (error) {
      console.error('Erro ao obter voluntários:', error);
      throw error;
    }
  },

  /**
   * Obtém um voluntário específico pelo ID
   * @param {number} volunteerId - ID do voluntário
   * @returns {Promise} Promise com o resultado da requisição
   */
  getVolunteerById: async (volunteerId) => {
    try {
      const response = await api.get(`/voluntarios/${volunteerId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao obter voluntário ${volunteerId}:`, error);
      throw error;
    }
  },

  /**
   * Aprova um voluntário (apenas para administradores)
   * @param {number} volunteerId - ID do voluntário
   * @returns {Promise} Promise com o resultado da requisição
   */
  approveVolunteer: async (volunteerId) => {
    try {
      const response = await api.put(`/voluntarios/${volunteerId}/aprovar`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao aprovar voluntário ${volunteerId}:`, error);
      throw error;
    }
  },

  /**
   * Rejeita um voluntário (apenas para administradores)
   * @param {number} volunteerId - ID do voluntário
   * @param {string} reason - Motivo da rejeição
   * @returns {Promise} Promise com o resultado da requisição
   */
  rejectVolunteer: async (volunteerId, reason) => {
    try {
      const response = await api.put(`/voluntarios/${volunteerId}/rejeitar`, { reason });
      return response.data;
    } catch (error) {
      console.error(`Erro ao rejeitar voluntário ${volunteerId}:`, error);
      throw error;
    }
  }
};

export default volunteerService;