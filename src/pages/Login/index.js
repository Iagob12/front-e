import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/api';
import '../../Styles/Cadastro/style.css';

// Importar as imagens
import logo from '../../assets/Cadastro/logo.png';
import facebook from '../../assets/Cadastro/facebook.png';
import google from '../../assets/Cadastro/google.png';
import apple from '../../assets/Cadastro/apple.png';

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, setUser, processOAuthToken } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Processar token de autenticação social se presente na URL
    useEffect(() => {
        const processOAuthLogin = async () => {
            // Verificar se há um token na URL (após redirecionamento do OAuth2)
            const params = new URLSearchParams(location.search);
            const token = params.get('token');
            
            if (token) {
                try {
                    setLoading(true);
                    // Usar a função do contexto de autenticação para processar o token
                    await processOAuthToken(token);
                    
                    // Redirecionar para a página inicial
                    navigate('/');
                } catch (error) {
                    console.error('Erro ao processar login social:', error);
                    setError('Falha na autenticação social. Tente novamente.');
                } finally {
                    setLoading(false);
                }
            }
        };
        
        processOAuthLogin();
    }, [location, navigate, processOAuthToken]);

    const handleSocialLogin = (provider) => {
        try {
            setError('');
            setLoading(true);
            
            // Redireciona para o backend OAuth2 do provedor
            window.location.href = `http://localhost:8080/oauth2/authorization/${provider}`;
            
        } catch (error) {
            console.error(`Erro no login com ${provider}:`, error);
            setError(`Falha ao iniciar autenticação com ${provider}`);
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!email || !senha) {
            setError('Por favor, preencha todos os campos');
            setLoading(false);
            return;
        }

        try {
            const userData = await authService.login({ email, senha });
            if (userData && userData.token) {
                localStorage.setItem('token', userData.token);
                localStorage.setItem('userRole', userData.user.role);
                setUser(userData.user);
                navigate('/');
            }
        } catch (err) {
            setError('Falha no login. Verifique suas credenciais.');
            console.error('Erro no login:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="container-cadastro">
                <div className="img-pessoas">
                    <div className="overlay"></div>
                    <div className="topo">
                        <img src={logo} alt="Logo" />
                        <p>Making a Difference<br />Together</p>
                    </div>
                    <h2>Join us in creating<br />a better tomorrow</h2>
                </div>
                <div className="cadastro">
                    <div className="inputs">
                        <h1>Login</h1>
                        {error && <div className="error-message">{error}</div>}
                        
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label>Email</label>
                                <input 
                                    type="email" 
                                    placeholder="Digite seu email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={loading}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label>Senha</label>
                                <input 
                                    type="password" 
                                    placeholder="Digite sua senha" 
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    disabled={loading}
                                    required
                                />
                            </div>
                            <button 
                                type="submit" 
                                className="btn-cadastro"
                                disabled={loading}
                            >
                                {loading ? 'Entrando...' : 'Entrar'}
                            </button>
                        </form>

                        <div className="opcoes-login">
                            <p>Ou entre com</p>
                            <div className="social-buttons">
                                <button 
                                    type="button" 
                                    className="social-btn"
                                    onClick={() => handleSocialLogin('facebook')}
                                    disabled={loading}
                                >
                                    <img src={facebook} alt="Facebook" />
                                </button>
                                <button 
                                    type="button" 
                                    className="social-btn"
                                    onClick={() => handleSocialLogin('google')}
                                    disabled={loading}
                                >
                                    <img src={google} alt="Google" />
                                </button>
                                <button 
                                    type="button" 
                                    className="social-btn"
                                    onClick={() => handleSocialLogin('apple')}
                                    disabled={loading}
                                >
                                    <img src={apple} alt="Apple" />
                                </button>
                            </div>
                        </div>
                        
                        <div className="cadastre-se-aqui">
                            <p>Não tem uma conta? <Link to="/cadastro"><span>Cadastre-se aqui</span></Link></p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
