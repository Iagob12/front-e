import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { volunteerService } from '../../../services/api';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import './style.css';

export default function AdminVoluntarios() {
  const { hasPermission } = useAuth();
  const navigate = useNavigate();
  const [voluntarios, setVoluntarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Verificar se o usuário tem permissão de admin
    if (!hasPermission('admin')) {
      navigate('/');
      return;
    }

    // Carregar voluntários
    const fetchVoluntarios = async () => {
      try {
        setLoading(true);
        const data = await volunteerService.getAllVolunteers();
        setVoluntarios(data);
        setError(null);
      } catch (error) {
        console.error('Erro ao carregar voluntários:', error);
        setError('Falha ao carregar voluntários. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchVoluntarios();
  }, [hasPermission, navigate]);

  const handleApprove = async (id) => {
    try {
      await volunteerService.approveVolunteer(id);
      // Atualizar a lista de voluntários
      setVoluntarios(voluntarios.map(vol => {
        if (vol.id === id) {
          return { ...vol, status: 'APROVADO' };
        }
        return vol;
      }));
    } catch (error) {
      console.error('Erro ao aprovar voluntário:', error);
      setError('Falha ao aprovar voluntário. Tente novamente.');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Tem certeza que deseja rejeitar este voluntário?')) {
      try {
        // Implementar a rejeição quando o endpoint estiver disponível
        // await volunteerService.rejectVolunteer(id);
        // Por enquanto, apenas atualizar a lista local
        setVoluntarios(voluntarios.map(vol => {
          if (vol.id === id) {
            return { ...vol, status: 'NEGADO' };
          }
          return vol;
        }));
      } catch (error) {
        console.error('Erro ao rejeitar voluntário:', error);
        setError('Falha ao rejeitar voluntário. Tente novamente.');
      }
    }
  };

  return (
    <>
      <Header />
      <div className="admin-voluntarios-container">
        <h1>Gerenciamento de Voluntários</h1>
        
        <div className="admin-actions">
          <button onClick={() => navigate('/admin')}>Voltar ao Dashboard</button>
        </div>

        {error && <div className="error-message">{error}</div>}
        
        {loading ? (
          <div className="loading">Carregando voluntários...</div>
        ) : (
          <>
            <div className="voluntarios-section">
              <h2>Solicitações Pendentes</h2>
              {voluntarios.filter(vol => vol.status === 'PENDENTE').length === 0 ? (
                <p className="no-data">Nenhuma solicitação pendente</p>
              ) : (
                <div className="voluntarios-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Telefone</th>
                        <th>CPF</th>
                        <th>Data de Nascimento</th>
                        <th>Endereço</th>
                        <th>Descrição</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {voluntarios
                        .filter(vol => vol.status === 'PENDENTE')
                        .map(vol => (
                          <tr key={vol.id}>
                            <td>{vol.usuario.nome}</td>
                            <td>{vol.usuario.email}</td>
                            <td>{vol.telefone}</td>
                            <td>{vol.cpf}</td>
                            <td>{new Date(vol.dataNascimento).toLocaleDateString()}</td>
                            <td>{vol.endereco}</td>
                            <td>{vol.descricao}</td>
                            <td className="actions">
                              <button 
                                className="approve-btn"
                                onClick={() => handleApprove(vol.id)}
                              >
                                Aprovar
                              </button>
                              <button 
                                className="reject-btn"
                                onClick={() => handleReject(vol.id)}
                              >
                                Rejeitar
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="voluntarios-section">
              <h2>Voluntários Aprovados</h2>
              {voluntarios.filter(vol => vol.status === 'APROVADO').length === 0 ? (
                <p className="no-data">Nenhum voluntário aprovado</p>
              ) : (
                <div className="voluntarios-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Telefone</th>
                        <th>CPF</th>
                        <th>Data de Nascimento</th>
                        <th>Endereço</th>
                        <th>Descrição</th>
                      </tr>
                    </thead>
                    <tbody>
                      {voluntarios
                        .filter(vol => vol.status === 'APROVADO')
                        .map(vol => (
                          <tr key={vol.id}>
                            <td>{vol.usuario.nome}</td>
                            <td>{vol.usuario.email}</td>
                            <td>{vol.telefone}</td>
                            <td>{vol.cpf}</td>
                            <td>{new Date(vol.dataNascimento).toLocaleDateString()}</td>
                            <td>{vol.endereco}</td>
                            <td>{vol.descricao}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="voluntarios-section">
              <h2>Solicitações Rejeitadas</h2>
              {voluntarios.filter(vol => vol.status === 'NEGADO').length === 0 ? (
                <p className="no-data">Nenhuma solicitação rejeitada</p>
              ) : (
                <div className="voluntarios-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Telefone</th>
                        <th>CPF</th>
                        <th>Data de Nascimento</th>
                        <th>Endereço</th>
                        <th>Descrição</th>
                      </tr>
                    </thead>
                    <tbody>
                      {voluntarios
                        .filter(vol => vol.status === 'NEGADO')
                        .map(vol => (
                          <tr key={vol.id}>
                            <td>{vol.usuario.nome}</td>
                            <td>{vol.usuario.email}</td>
                            <td>{vol.telefone}</td>
                            <td>{vol.cpf}</td>
                            <td>{new Date(vol.dataNascimento).toLocaleDateString()}</td>
                            <td>{vol.endereco}</td>
                            <td>{vol.descricao}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}