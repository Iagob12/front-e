import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { blogService } from '../../../services/api';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import './style.css';

export default function AdminBlogs() {
  const { hasPermission } = useAuth();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Verificar se o usuário tem permissão de admin
    if (!hasPermission('admin')) {
      navigate('/');
      return;
    }

    // Carregar todos os blogs (incluindo pendentes)
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const data = await blogService.getAllBlogs();
        setBlogs(data);
        setError(null);
      } catch (error) {
        console.error('Erro ao carregar blogs:', error);
        setError('Falha ao carregar blogs. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [hasPermission, navigate]);

  const handleApprove = async (id) => {
    try {
      await blogService.approveBlog(id);
      // Atualizar a lista de blogs após aprovação
      setBlogs(blogs.map(blog => 
        blog.id === id ? { ...blog, status: 'APROVADO' } : blog
      ));
    } catch (error) {
      console.error('Erro ao aprovar blog:', error);
      setError('Falha ao aprovar blog. Tente novamente.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este blog?')) {
      try {
        await blogService.deleteBlog(id);
        // Remover o blog da lista após exclusão
        setBlogs(blogs.filter(blog => blog.id !== id));
      } catch (error) {
        console.error('Erro ao excluir blog:', error);
        setError('Falha ao excluir blog. Tente novamente.');
      }
    }
  };

  return (
    <>
      <Header />
      <div className="admin-blogs-container">
        <h1>Gerenciamento de Blogs</h1>
        
        <div className="admin-actions">
          <button onClick={() => navigate('/blog/criar')}>Criar Novo Blog</button>
          <button onClick={() => navigate('/admin')}>Voltar ao Dashboard</button>
        </div>

        {error && <div className="error-message">{error}</div>}
        
        {loading ? (
          <div className="loading">Carregando blogs...</div>
        ) : (
          <div className="blogs-list">
            <h2>Blogs Pendentes</h2>
            <div className="blogs-table">
              <table>
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Autor</th>
                    <th>Data</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.filter(blog => blog.status === 'PENDENTE').map(blog => (
                    <tr key={blog.id}>
                      <td>{blog.titulo}</td>
                      <td>{blog.autor}</td>
                      <td>{new Date(blog.dataCriacao).toLocaleDateString()}</td>
                      <td><span className="status pending">{blog.status}</span></td>
                      <td className="actions">
                        <button 
                          className="approve-btn"
                          onClick={() => handleApprove(blog.id)}
                        >
                          Aprovar
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(blog.id)}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                  {blogs.filter(blog => blog.status === 'PENDENTE').length === 0 && (
                    <tr>
                      <td colSpan="5">Nenhum blog pendente encontrado</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <h2>Blogs Aprovados</h2>
            <div className="blogs-table">
              <table>
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Autor</th>
                    <th>Data</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.filter(blog => blog.status === 'APROVADO').map(blog => (
                    <tr key={blog.id}>
                      <td>{blog.titulo}</td>
                      <td>{blog.autor}</td>
                      <td>{new Date(blog.dataCriacao).toLocaleDateString()}</td>
                      <td><span className="status approved">{blog.status}</span></td>
                      <td className="actions">
                        <button 
                          className="edit-btn"
                          onClick={() => navigate(`/blog/atualizar/${blog.id}`)}
                        >
                          Editar
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(blog.id)}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                  {blogs.filter(blog => blog.status === 'APROVADO').length === 0 && (
                    <tr>
                      <td colSpan="5">Nenhum blog aprovado encontrado</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}