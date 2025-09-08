import api from './api';

export const doacaoService = {
  /**
   * Realiza uma doação
   * @param {Object} doacaoData - Dados da doação
   * @param {number} doacaoData.idUsuario - ID do usuário
   * @param {string} doacaoData.tipoDoacao - Tipo da doação (Dinheiro, Alimentos, Roupas, Outros)
   * @param {number} doacaoData.valor - Valor da doação
   * @returns {Promise} Promise com o resultado da requisição
   */
  makeDonation: async (doacaoData) => {
    try {
      const response = await api.post('/doacao/doar', doacaoData);
      return response.data;
    } catch (error) {
      console.error('Erro ao fazer doação:', error);
      throw error;
    }
  },

  /**
   * Obtém todas as doações do usuário
   * @param {number} userId - ID do usuário
   * @returns {Promise} Promise com o resultado da requisição
   */
  getUserDonations: async (userId) => {
    try {
      const response = await api.get(`/doacao/usuario/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao obter doações do usuário:', error);
      throw error;
    }
  },

  /**
   * Obtém todas as doações (apenas para administradores)
   * @returns {Promise} Promise com o resultado da requisição
   */
  getAllDonations: async () => {
    try {
      const response = await api.get('/doacao/todas');
      return response.data;
    } catch (error) {
      console.error('Erro ao obter todas as doações:', error);
      throw error;
    }
  },

  /**
   * Confirma uma doação (apenas para administradores)
   * @param {number} doacaoId - ID da doação
   * @returns {Promise} Promise com o resultado da requisição
   */
  confirmDonation: async (doacaoId) => {
    try {
      const response = await api.put(`/doacao/confirmar/${doacaoId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao confirmar doação:', error);
      throw error;
    }
  },

  /**
   * Cancela uma doação (apenas para administradores)
   * @param {number} doacaoId - ID da doação
   * @returns {Promise} Promise com o resultado da requisição
   */
  cancelDonation: async (doacaoId) => {
    try {
      const response = await api.put(`/doacao/cancelar/${doacaoId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao cancelar doação:', error);
      throw error;
    }
  }
};

export default doacaoService;