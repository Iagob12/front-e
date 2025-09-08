import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/Header/logo.png';
import '../../Styles/Header/style.css';
import { useAuth } from '../../contexts/AuthContext';

export default function Header() {
    const { currentUser, logout, userRole } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleDonateClick = () => {
        if (currentUser) {
            navigate('/doacao/doar');
        } else {
            navigate('/login');
        }
    };

    return (
        <header className="header">
            <Link to="/">
                <img src={logo} className="logo" alt="Logo da ONG" />
            </Link>
            <nav className="navegacao">
                <ul>
                    <li><Link to="/eventos">Eventos</Link></li>
                    <li><Link to="/quem-somos">Quem Somos?</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                    <li><Link to="/como-ajudar">Como ajudar</Link></li>
                    {userRole === 'admin' && (
                        <li><Link to="/blog/listar">Admin</Link></li>
                    )}
                </ul>
            </nav>
            <div className="botoes">
                <button className='doar' onClick={handleDonateClick}>Doe agora</button>
                {!currentUser ? (
                    <button className='cadastrar' onClick={() => navigate('/cadastro')}>Cadastrar-se →</button>
                ) : (
                    <button className='cadastrar' onClick={handleLogout}>Sair</button>
                )}
            </div>
        </header>
    );
}