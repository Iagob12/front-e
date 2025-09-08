import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { eventService } from '../../../services/api';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import './style.css';

export default function AdminEventos() {
  const { hasPermission } = useAuth();
  const navigate = useNavigate();
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [novoEvento, setNovoEvento] = useState({
    nome: '',
    descricao: '',
    imgUrl: '',
    data: '',
    local: ''
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    // Verificar se o usuário tem permissão de admin
    if (!hasPermission('admin')) {
      navigate('/');
      return;
    }

    // Carregar eventos
    const fetchEventos = async () => {
      try {
        setLoading(true);
        const data = await eventService.getAllEvents();
        setEventos(data);
        setError(null);
      } catch (error) {
        console.error('Erro ao carregar eventos:', error);
        setError('Falha ao carregar eventos. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchEventos();
  }, [hasPermission, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNovoEvento(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await eventService.createEvent(novoEvento);
      setEventos([...eventos, data]);
      setNovoEvento({
        nome: '',
        descricao: '',
        imgUrl: '',
        data: '',
        local: ''
      });
      setShowForm(false);
      setError(null);
    } catch (error) {
      console.error('Erro ao criar evento:', error);
      setError('Falha ao criar evento. Verifique os dados e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este evento?')) {
      try {
        // Implementar a exclusão quando o endpoint estiver disponível
        // await eventService.deleteEvent(id);
        // Por enquanto, apenas remover da lista local
        setEventos(eventos.filter(evento => evento.id !== id));
      } catch (error) {
        console.error('Erro ao excluir evento:', error);
        setError('Falha ao excluir evento. Tente novamente.');
      }
    }
  };

  return (
    <>
      <Header />
      <div className="admin-eventos-container">
        <h1>Gerenciamento de Eventos</h1>
        
        <div className="admin-actions">
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancelar' : 'Criar Novo Evento'}
          </button>
          <button onClick={() => navigate('/admin')}>Voltar ao Dashboard</button>
        </div>

        {error && <div className="error-message">{error}</div>}
        
        {showForm && (
          <div className="evento-form">
            <h2>Novo Evento</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nome">Nome do Evento</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={novoEvento.nome}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="descricao">Descrição</label>
                <textarea
                  id="descricao"
                  name="descricao"
                  value={novoEvento.descricao}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              
              <div className="form-group">
                <label htmlFor="imgUrl">URL da Imagem</label>
                <input
                  type="url"
                  id="imgUrl"
                  name="imgUrl"
                  value={novoEvento.imgUrl}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="data">Data e Hora</label>
                  <input
                    type="datetime-local"
                    id="data"
                    name="data"
                    value={novoEvento.data}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="local">Local</label>
                  <input
                    type="text"
                    id="local"
                    name="local"
                    value={novoEvento.local}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading ? 'Salvando...' : 'Salvar Evento'}
                </button>
                <button type="button" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}
        
        {loading && !showForm ? (
          <div className="loading">Carregando eventos...</div>
        ) : (
          <div className="eventos-list">
            <h2>Eventos Cadastrados</h2>
            {eventos.length === 0 ? (
              <p className="no-data">Nenhum evento cadastrado</p>
            ) : (
              <div className="eventos-grid">
                {eventos.map(evento => (
                  <div className="evento-card" key={evento.id}>
                    <div className="evento-image">
                      <img src={evento.imgUrl} alt={evento.nome} />
                    </div>
                    <div className="evento-content">
                      <h3>{evento.nome}</h3>
                      <p className="evento-local">{evento.local}</p>
                      <p className="evento-data">
                        {new Date(evento.data).toLocaleString()}
                      </p>
                      <div className="evento-actions">
                        <button 
                          className="edit-btn"
                          onClick={() => {
                            setNovoEvento(evento);
                            setShowForm(true);
                          }}
                        >
                          Editar
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(evento.id)}
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}