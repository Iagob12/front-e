import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Componente para proteger rotas que requerem autenticação ou permissões específicas
 * @param {Object} props - Propriedades do componente
 * @param {string} [props.requiredRole] - Nível de acesso necessário (undefined = público, 'authenticated' = qualquer usuário logado, 'user' = usuário comum, 'admin' = administrador)
 * @param {React.ReactNode} [props.fallback] - Componente a ser exibido durante o carregamento
 */
export default function ProtectedRoute({ 
  requiredRole, 
  fallback = (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '60vh'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #3498db',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '1rem'
      }} />
      <h6 style={{ margin: '8px 0 0 0', color: '#666' }}>
        Verificando permissões...
      </h6>
      <style>{
        `@keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }`
      }</style>
    </div>
  )
}) {
  const { currentUser, hasPermission, loading } = useAuth();
  const location = useLocation();

  // Se ainda estiver carregando, exibe o fallback
  if (loading) {
    return fallback;
  }

  // Verifica se o usuário tem permissão para acessar a rota
  if (!hasPermission(requiredRole)) {
    // Se não tiver permissão, redireciona com estado para voltar após o login
    const redirectTo = location.pathname + location.search;
    
    // Redireciona para a página de login se não estiver autenticado
    if (!currentUser) {
      return <Navigate to="/login" state={{ from: redirectTo }} replace />;
    }
    
    // Redireciona para a página inicial ou dashboard se estiver autenticado mas não tiver permissão
    const redirectPath = currentUser ? (currentUser.role === 'admin' ? '/admin' : '/') : '/';
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  // Se tiver permissão, renderiza o conteúdo da rota
  return <Outlet />;
}