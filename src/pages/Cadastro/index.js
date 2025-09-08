import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/api';
import '../../Styles/Cadastro/style.css'
import logo from '../../assets/Cadastro/logo.png';
import facebook from '../../assets/Cadastro/facebook.png'
import google from '../../assets/Cadastro/google.png'
import apple from '../../assets/Cadastro/apple.png'

export default function Cadastro() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register, login, processOAuthToken } = useAuth();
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
    return (
        <>
            <div className="container-cadastro">
                <div className="img-pessoas">
                    <div className="overlay"></div>
                    <div className="topo">
                        <img src={logo} alt="Logo da ONG" />
                        <p>Fazer o Bem <br /> Faz Muito Bem</p>
                    </div>
                    <h2>Quem ajuda <br /> transforma <br /> vidas.</h2>
                </div>
                <div className="cadastro">
                    <h1>Cadastrar-se</h1>
                    <div className="inputs">
                        <div className="input">
                            <label>Nome Completo</label>
                            <input 
                                value={nome} 
                                onChange={(e) => setNome(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input">
                            <label>E-mail</label>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input">
                            <label>Senha</label>
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        {error && <p className="error-message">{error}</p>}
                        <button 
                            onClick={async (e) => {
                                e.preventDefault();
                                try {
                                    setError('');
                                    setLoading(true);
                                    await register({ nome, email, password });
                                    // Após o cadastro, fazer login automaticamente
                                    await login(email, password);
                                    navigate('/');
                                } catch (error) {
                                    setError('Falha no cadastro. Verifique os dados informados.');
                                } finally {
                                    setLoading(false);
                                }
                            }}
                            disabled={loading}
                        >
                            {loading ? 'Cadastrando...' : 'Cadastrar-se'}
                        </button>
                        <p>ou faça login com</p>
                        <div className="opcoes-login">
                            <img 
                                src={facebook} 
                                alt="Cadastrar com Facebook" 
                                onClick={() => window.location.href = authService.loginWithFacebook()}
                                style={{ cursor: 'pointer' }}
                            />
                            <img 
                                src={google} 
                                alt="Cadastrar com Google" 
                                onClick={() => window.location.href = authService.loginWithGoogle()}
                                style={{ cursor: 'pointer' }}
                            />
                            <img src={apple} alt="Cadastrar com Apple" />
                        </div>
                        <div className="login-aqui">
                            <p>Já tem uma conta? <Link to="/login">Faça login aqui</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}