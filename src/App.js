import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Páginas
import Inicial from './pages/Inicial';
import Eventos from './pages/Eventos';
import SobreNos from './pages/Sobre-nos';
import Blog from './pages/Blog';
import ComoAjudar from './pages/Como-ajudar';
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';
import SerVoluntario from './pages/Ser-voluntario';
import Tarefas from './pages/Tarefas';

// Páginas de administração
import AdminDashboard from './pages/Admin/Dashboard';
import AdminBlogs from './pages/Admin/Blogs';
import AdminEventos from './pages/Admin/Eventos';
import AdminVoluntarios from './pages/Admin/Voluntarios';
import AdminDoacoes from './pages/Admin/Doacoes';
import AdminCursos from './pages/Admin/Cursos';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rotas públicas */}
          <Route path="/" element={<Inicial />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/quem-somos" element={<SobreNos />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/como-ajudar" element={<ComoAjudar />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          
          {/* Rotas que requerem autenticação */}
          <Route element={<ProtectedRoute requiredRole="authenticated" />}>
            <Route path="/doacao/doar" element={<ComoAjudar />} />
            <Route path="/doacao/usuario/:id" element={<ComoAjudar />} />
            <Route path="/blog/criar" element={<Blog />} />
            <Route path="/blog/atualizar/:id" element={<Blog />} />
            <Route path="/blog/deletar/:id" element={<Blog />} />
            <Route path="/voluntario/tornar" element={<SerVoluntario />} />
            <Route path="/tarefas" element={<Tarefas />} />
          </Route>
          
          {/* Rotas que requerem papel de administrador */}
          <Route element={<ProtectedRoute requiredRole="admin" />}>
            {/* Dashboard Admin */}
            <Route path="/admin" element={<AdminDashboard />} />
            
            {/* Gerenciamento de Blogs */}
            <Route path="/admin/blogs" element={<AdminBlogs />} />
            <Route path="/blog/listar" element={<AdminBlogs />} />
            <Route path="/blog/aprovar/:id" element={<AdminBlogs />} />
            
            {/* Gerenciamento de Eventos */}
            <Route path="/admin/eventos" element={<AdminEventos />} />
            <Route path="/evento/marcar" element={<AdminEventos />} />
            
            {/* Gerenciamento de Voluntários */}
            <Route path="/admin/voluntarios" element={<AdminVoluntarios />} />
            <Route path="/voluntario/aprovar/:id" element={<AdminVoluntarios />} />
            
            {/* Gerenciamento de Doações */}
            <Route path="/admin/doacoes" element={<AdminDoacoes />} />
            <Route path="/doacao/doacoes" element={<AdminDoacoes />} />
            
            {/* Gerenciamento de Cursos */}
            <Route path="/admin/cursos" element={<AdminCursos />} />
            <Route path="/curso/cadastrar" element={<AdminCursos />} />
          </Route>
          
          {/* Rota para redirecionar URLs não encontradas */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;