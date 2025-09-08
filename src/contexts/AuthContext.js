import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(localStorage.getItem('userRole') || 'public');
  const [error, setError] = useState(null);

  // Inicializa o contexto verificando o token
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          await fetchUserInfo(storedToken);
        } catch (err) {
          console.error('Erro ao inicializar autenticação:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Verifica permissões do usuário
  const hasPermission = useCallback((requiredRole) => {
    if (requiredRole === 'authenticated') {
      return !!currentUser;
    }
    if (requiredRole === 'admin') {
      return userRole === 'admin';
    }
    if (requiredRole === 'user') {
      return ['user', 'admin'].includes(userRole);
    }
    return true; // Rotas públicas
  }, [currentUser, userRole]);

  // Função para login tradicional
  const login = async (email, senha) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await authService.login({ email, senha });
      
      if (data.token && data.user) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userRole', data.user.role);
        setToken(data.token);
        setCurrentUser(data.user);
        setUserRole(data.user.role);
      }
      
      return data;
    } catch (error) {
      console.error('Erro no login:', error);
      setError(error.message || 'Falha no login. Verifique suas credenciais.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Login social (OAuth2)
  const socialLogin = (provider) => {
    // Redireciona para o backend OAuth2
    window.location.href = `http://localhost:8080/oauth2/authorization/${provider}`;
  };

  // Função para cadastro tradicional
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await authService.register({
        nome: userData.nome,
        email: userData.email,
        senha: userData.password
      });
      
      // Após o cadastro, faz login automaticamente
      if (data.token) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
        await fetchUserInfo(data.token);
      }
      
      return data;
    } catch (error) {
      console.error('Erro no cadastro:', error);
      setError(error.message || 'Falha no cadastro. Tente novamente.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    setToken(null);
    setCurrentUser(null);
    setUserRole('public');
    // Redirecionamento deve ser tratado no componente que chama o logout
  };

  // Busca informações do usuário
  const fetchUserInfo = async (userToken) => {
    try {
      const userData = await authService.getCurrentUser();
      setCurrentUser(userData);
      return userData;
    } catch (error) {
      console.error('Erro ao buscar informações do usuário:', error);
      logout();
      throw error;
    }
  };

  // Verifica se o usuário está autenticado
  const isAuthenticated = useCallback(() => {
    return !!token && !!currentUser;
  }, [token, currentUser]);

  // Processa o token OAuth2 após redirecionamento
  const processOAuthToken = async (token) => {
    try {
      // Armazenar o token
      setToken(token);
      localStorage.setItem('token', token);
      
      // Buscar informações do usuário
      const userData = await fetchUserInfo(token);
      
      // Definir o papel do usuário
      const role = userData.role || 'user';
      setUserRole(role);
      localStorage.setItem('userRole', role);
      
      return userData;
    } catch (error) {
      console.error('Erro ao processar token OAuth:', error);
      logout(); // Limpar dados em caso de erro
      throw error;
    }
  };

  // Função para atualizar o usuário (usada pelo login social)
  const setUser = useCallback((userData) => {
    setCurrentUser(userData);
    if (userData && userData.role) {
      setUserRole(userData.role);
      localStorage.setItem('userRole', userData.role);
    }
  }, []);

  // Valor do contexto
  const value = {
    currentUser,
    token,
    userRole,
    error,
    loading,
    login,
    logout,
    register,
    setUser, // Expor setUser no contexto
    isAuthenticated: !!token,
    isAdmin: userRole === 'admin',
    hasPermission,
    processOAuthToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}