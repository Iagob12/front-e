import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { courseService } from '../../../services/api';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import './style.css';

export default function AdminCursos() {
  const { hasPermission } = useAuth();
  const navigate = useNavigate();
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [novoCurso, setNovoCurso] = useState({
    titulo: '',
    descricao: '',
    imgUrl: '',
    local: '',
    valor: 0
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    // Verificar se o usuário tem permissão de admin
    if (!hasPermission('admin')) {
      navigate('/');
      return;
    }

    // Carregar cursos
    const fetchCursos = async () => {
      try {
        setLoading(true);
        const data = await courseService.getAllCourses();
        setCursos(data);
        setError(null);
      } catch (error) {
        console.error('Erro ao carregar cursos:', error);
        setError('Falha ao carregar cursos. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchCursos();
  }, [hasPermission, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNovoCurso(prev => ({
      ...prev,
      [name]: name === 'valor' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await courseService.createCourse(novoCurso);
      setCursos([...cursos, data]);
      setNovoCurso({
        titulo: '',
        descricao: '',
        imgUrl: '',
        local: '',
        valor: 0
      });
      setShowForm(false);
      setError(null);
    } catch (error) {
      console.error('Erro ao criar curso:', error);
      setError('Falha ao criar curso. Verifique os dados e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este curso?')) {
      try {
        // Implementar a exclusão quando o endpoint estiver disponível
        // await courseService.deleteCourse(id);
        // Por enquanto, apenas remover da lista local
        setCursos(cursos.filter(curso => curso.id !== id));
      } catch (error) {
        console.error('Erro ao excluir curso:', error);
        setError('Falha ao excluir curso. Tente novamente.');
      }
    }
  };

  return (
    <>
      <Header />
      <div className="admin-cursos-container">
        <h1>Gerenciamento de Cursos</h1>
        
        <div className="admin-actions">
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancelar' : 'Criar Novo Curso'}
          </button>
          <button onClick={() => navigate('/admin')}>Voltar ao Dashboard</button>
        </div>

        {error && <div className="error-message">{error}</div>}
        
        {showForm && (
          <div className="curso-form">
            <h2>Novo Curso</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="titulo">Título do Curso</label>
                <input
                  type="text"
                  id="titulo"
                  name="titulo"
                  value={novoCurso.titulo}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="descricao">Descrição</label>
                <textarea
                  id="descricao"
                  name="descricao"
                  value={novoCurso.descricao}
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
                  value={novoCurso.imgUrl}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="local">Local</label>
                  <input
                    type="text"
                    id="local"
                    name="local"
                    value={novoCurso.local}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="valor">Valor (R$)</label>
                  <input
                    type="number"
                    id="valor"
                    name="valor"
                    min="0"
                    step="0.01"
                    value={novoCurso.valor}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading ? 'Salvando...' : 'Salvar Curso'}
                </button>
                <button type="button" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}
        
        {loading && !showForm ? (
          <div className="loading">Carregando cursos...</div>
        ) : (
          <div className="cursos-list">
            <h2>Cursos Cadastrados</h2>
            {cursos.length === 0 ? (
              <p className="no-data">Nenhum curso cadastrado</p>
            ) : (
              <div className="cursos-grid">
                {cursos.map(curso => (
                  <div className="curso-card" key={curso.id}>
                    <div className="curso-image">
                      <img src={curso.imgUrl} alt={curso.titulo} />
                    </div>
                    <div className="curso-content">
                      <h3>{curso.titulo}</h3>
                      <p className="curso-local">{curso.local}</p>
                      <p className="curso-valor">
                        {curso.valor.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </p>
                      <div className="curso-actions">
                        <button 
                          className="edit-btn"
                          onClick={() => {
                            setNovoCurso(curso);
                            setShowForm(true);
                          }}
                        >
                          Editar
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(curso.id)}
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