import api from './api';

export const eventService = {
  /**
   * Obtém todos os eventos
   * @returns {Promise} Promise com o resultado da requisição
   */
  getAllEvents: async () => {
    try {
      const response = await api.get('/evento/listar');
      console.log('Resposta da API (eventos):', response);
      // Se a resposta for HTML (redirecionamento para login), retorna array vazio
      if (typeof response.data === 'string' && response.data.includes('<!DOCTYPE html>')) {
        console.warn('Redirecionado para página de login. Usuário não autenticado.');
        return [];
      }
      return response.data;
    } catch (error) {
      console.error('Erro ao obter eventos:', error);
      // Em caso de erro de autenticação ou outro erro, retorna array vazio
      return [];
    }
  },

  /**
   * Obtém um evento específico pelo ID
   * @param {number} eventId - ID do evento
   * @returns {Promise} Promise com o resultado da requisição
   */
  getEventById: async (eventId) => {
    try {
      const response = await api.get(`/evento/${eventId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao obter evento ${eventId}:`, error);
      throw error;
    }
  },

  /**
   * Cria um novo evento (apenas para administradores)
   * @param {Object} eventData - Dados do evento
   * @param {string} eventData.nome - Nome do evento
   * @param {string} eventData.descricao - Descrição do evento
   * @param {string} eventData.data - Data do evento
   * @param {string} eventData.local - Local do evento
   * @param {string} eventData.imgUrl - URL da imagem do evento
   * @returns {Promise} Promise com o resultado da requisição
   */
  createEvent: async (eventData) => {
    try {
      // Adaptar os campos do front para o formato esperado pelo backend
      const eventoDTO = {
        nome: eventData.titulo,
        descricao: eventData.descricao,
        data: eventData.data,
        local: eventData.local,
        imgUrl: eventData.imagem
      };
      
      const response = await api.post('/evento/marcar', eventoDTO);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar evento:', error);
      throw error;
    }
  },

  /**
   * Atualiza um evento existente (apenas para administradores)
   * @param {number} eventId - ID do evento
   * @param {Object} eventData - Dados atualizados do evento
   * @returns {Promise} Promise com o resultado da requisição
   */
  updateEvent: async (eventId, eventData) => {
    try {
      // Adaptar os campos do front para o formato esperado pelo backend
      const eventoDTO = {
        nome: eventData.titulo,
        descricao: eventData.descricao,
        data: eventData.data,
        local: eventData.local,
        imgUrl: eventData.imagem
      };
      
      const response = await api.put(`/evento/atualizar/${eventId}`, eventoDTO);
      return response.data;
    } catch (error) {
      console.error(`Erro ao atualizar evento ${eventId}:`, error);
      throw error;
    }
  },

  /**
   * Exclui um evento (apenas para administradores)
   * @param {number} eventId - ID do evento
   * @returns {Promise} Promise com o resultado da requisição
   */
  deleteEvent: async (eventId) => {
    try {
      const response = await api.delete(`/evento/deletar/${eventId}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao excluir evento ${eventId}:`, error);
      throw error;
    }
  },

  /**
   * Obtém todas as campanhas
   * @returns {Promise} Promise com o resultado da requisição
   * 
   * Nota: Como o backend não tem um endpoint específico para campanhas,
   * vamos filtrar os eventos que são campanhas no front-end
   */
  getAllCampaigns: async () => {
    try {
      // Como não há endpoint específico para campanhas, usamos o mesmo endpoint de eventos
      // e filtramos no front-end
      const response = await api.get('/evento/listar');
      console.log('Resposta da API (campanhas):', response);
      // Se a resposta for HTML (redirecionamento para login), retorna array vazio
      if (typeof response.data === 'string' && response.data.includes('<!DOCTYPE html>')) {
        console.warn('Redirecionado para página de login. Usuário não autenticado.');
        return [];
      }
      // Filtrar apenas as campanhas (se houver um campo para isso no backend)
      // Por enquanto, retornamos todos os eventos
      return response.data;
    } catch (error) {
      console.error('Erro ao obter campanhas:', error);
      // Em caso de erro de autenticação ou outro erro, retorna array vazio
      return [];
    }
  }
};

export default eventService;