import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { donationService } from '../../../services/api';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import './style.css';

export default function AdminDoacoes() {
  const { hasPermission } = useAuth();
  const navigate = useNavigate();
  const [doacoes, setDoacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtro, setFiltro] = useState('todas');

  useEffect(() => {
    // Verificar se o usuário tem permissão de admin
    if (!hasPermission('admin')) {
      navigate('/');
      return;
    }

    // Carregar doações
    const fetchDoacoes = async () => {
      try {
        setLoading(true);
        const data = await donationService.getAllDonations();
        setDoacoes(data);
        setError(null);
      } catch (error) {
        console.error('Erro ao carregar doações:', error);
        setError('Falha ao carregar doações. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoacoes();
  }, [hasPermission, navigate]);

  const handleConfirmPayment = async (id) => {
    try {
      // Implementar a confirmação de pagamento quando o endpoint estiver disponível
      // await donationService.confirmPayment(id);
      // Por enquanto, apenas atualizar a lista local
      setDoacoes(doacoes.map(doacao => {
        if (doacao.id === id) {
          return { ...doacao, status: 'PAGO' };
        }
        return doacao;
      }));
    } catch (error) {
      console.error('Erro ao confirmar pagamento:', error);
      setError('Falha ao confirmar pagamento. Tente novamente.');
    }
  };

  const handleCancelDonation = async (id) => {
    if (window.confirm('Tem certeza que deseja cancelar esta doação?')) {
      try {
        // Implementar o cancelamento quando o endpoint estiver disponível
        // await donationService.cancelDonation(id);
        // Por enquanto, apenas atualizar a lista local
        setDoacoes(doacoes.map(doacao => {
          if (doacao.id === id) {
            return { ...doacao, status: 'CANCELADO' };
          }
          return doacao;
        }));
      } catch (error) {
        console.error('Erro ao cancelar doação:', error);
        setError('Falha ao cancelar doação. Tente novamente.');
      }
    }
  };

  const doacoesFiltradas = doacoes.filter(doacao => {
    if (filtro === 'todas') return true;
    return doacao.status === filtro;
  });

  const calcularTotalDoacoes = () => {
    return doacoes
      .filter(doacao => doacao.status === 'PAGO')
      .reduce((total, doacao) => total + doacao.valor, 0)
      .toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <>
      <Header />
      <div className="admin-doacoes-container">
        <h1>Gerenciamento de Doações</h1>
        
        <div className="admin-actions">
          <button onClick={() => navigate('/admin')}>Voltar ao Dashboard</button>
        </div>

        {error && <div className="error-message">{error}</div>}
        
        {loading ? (
          <div className="loading">Carregando doações...</div>
        ) : (
          <>
            <div className="doacoes-summary">
              <div className="summary-card">
                <h3>Total Arrecadado</h3>
                <p className="summary-value">{calcularTotalDoacoes()}</p>
              </div>
              <div className="summary-card">
                <h3>Doações Pendentes</h3>
                <p className="summary-value">
                  {doacoes.filter(doacao => doacao.status === 'PENDENTE').length}
                </p>
              </div>
              <div className="summary-card">
                <h3>Doações Confirmadas</h3>
                <p className="summary-value">
                  {doacoes.filter(doacao => doacao.status === 'PAGO').length}
                </p>
              </div>
              <div className="summary-card">
                <h3>Doações Canceladas</h3>
                <p className="summary-value">
                  {doacoes.filter(doacao => doacao.status === 'CANCELADO').length}
                </p>
              </div>
            </div>

            <div className="doacoes-filter">
              <label htmlFor="filtro">Filtrar por status:</label>
              <select 
                id="filtro" 
                value={filtro} 
                onChange={(e) => setFiltro(e.target.value)}
              >
                <option value="todas">Todas as doações</option>
                <option value="PENDENTE">Pendentes</option>
                <option value="PAGO">Confirmadas</option>
                <option value="CANCELADO">Canceladas</option>
              </select>
            </div>

            {doacoesFiltradas.length === 0 ? (
              <p className="no-data">Nenhuma doação encontrada</p>
            ) : (
              <div className="doacoes-table">
                <table>
                  <thead>
                    <tr>
                      <th>Doador</th>
                      <th>Email</th>
                      <th>Tipo</th>
                      <th>Valor</th>
                      <th>Data</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doacoesFiltradas.map(doacao => (
                      <tr key={doacao.id}>
                        <td>{doacao.usuario.nome}</td>
                        <td>{doacao.usuario.email}</td>
                        <td>{doacao.tipoDoacao}</td>
                        <td>
                          {doacao.valor.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </td>
                        <td>{new Date(doacao.dataCriacao).toLocaleDateString()}</td>
                        <td>
                          <span className={`status ${doacao.status.toLowerCase()}`}>
                            {doacao.status}
                          </span>
                        </td>
                        <td className="actions">
                          {doacao.status === 'PENDENTE' && (
                            <>
                              <button 
                                className="confirm-btn"
                                onClick={() => handleConfirmPayment(doacao.id)}
                              >
                                Confirmar
                              </button>
                              <button 
                                className="cancel-btn"
                                onClick={() => handleCancelDonation(doacao.id)}
                              >
                                Cancelar
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </>
  );
}