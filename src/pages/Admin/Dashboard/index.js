import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import './style.css';

export default function AdminDashboard() {
  const { currentUser, hasPermission } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    blogs: 0,
    eventos: 0,
    voluntarios: 0,
    doacoes: 0,
    cursos: 0
  });

  useEffect(() => {
    // Verificar se o usuário tem permissão de admin
    if (!hasPermission('admin')) {
      navigate('/');
      return;
    }

    // Carregar estatísticas do dashboard
    const fetchStats = async () => {
      try {
        // Aqui você pode implementar chamadas à API para obter estatísticas reais
        // Por enquanto, vamos usar dados fictícios
        setStats({
          blogs: 12,
          eventos: 5,
          voluntarios: 24,
          doacoes: 45,
          cursos: 8
        });
      } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
      }
    };

    fetchStats();
  }, [hasPermission, navigate]);

  return (
    <>
      <Header />
      <div className="admin-container">
        <h1>Painel Administrativo</h1>
        <div className="admin-stats">
          <div className="stat-card" onClick={() => navigate('/admin/blogs')}>
            <h2>Blogs</h2>
            <p className="stat-number">{stats.blogs}</p>
            <p>Gerenciar blogs</p>
          </div>
          <div className="stat-card" onClick={() => navigate('/admin/eventos')}>
            <h2>Eventos</h2>
            <p className="stat-number">{stats.eventos}</p>
            <p>Gerenciar eventos</p>
          </div>
          <div className="stat-card" onClick={() => navigate('/admin/voluntarios')}>
            <h2>Voluntários</h2>
            <p className="stat-number">{stats.voluntarios}</p>
            <p>Gerenciar voluntários</p>
          </div>
          <div className="stat-card" onClick={() => navigate('/admin/doacoes')}>
            <h2>Doações</h2>
            <p className="stat-number">{stats.doacoes}</p>
            <p>Gerenciar doações</p>
          </div>
          <div className="stat-card" onClick={() => navigate('/admin/cursos')}>
            <h2>Cursos</h2>
            <p className="stat-number">{stats.cursos}</p>
            <p>Gerenciar cursos</p>
          </div>
        </div>
        <div className="admin-actions">
          <button onClick={() => navigate('/blog/criar')}>Criar Novo Blog</button>
          <button onClick={() => navigate('/evento/marcar')}>Criar Novo Evento</button>
          <button onClick={() => navigate('/curso/cadastrar')}>Criar Novo Curso</button>
        </div>
      </div>
      <Footer />
    </>
  );
}