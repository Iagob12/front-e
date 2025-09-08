import React, { useState } from 'react';
import '../../Styles/Inicial/conteudo-inicial/style.css';
import '../../Styles/Inicial/atividades/style.css';
import '../../Styles/Inicial/transformando/style.css';
import '../../Styles/Inicial/notificacoes/style.css';
import '../../Styles/Inicial/notificacoes/subscribe-button.css';

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/Header';
import integrantes from '../../assets/Inicial/integrantes.png';
import kickbox from '../../assets/Inicial/kickbox.png';
import formasAjuda from '../../assets/Inicial/formas-ajuda.png';
import Footer from '../../components/Footer';

export default function Inicial() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    return (
        <>
            <Header />
            <main className="container">
                <div className="conteudo-inicial">
                    <article className='voluntario'>
                        <h1>Fazer o bem <br /> faz muito <br /> bem!</h1>
                        <p>A ONG Voluntários Torcendo para o Bem atua há anos fazendo o bem para a comunidade local, promovendo eventos e campanhas em prol da população. Venha fazer parte desse movimento!</p>
                        <button onClick={() => navigate('/voluntario/tornar')}>Quero ser um voluntário</button>
                    </article>
                    <div className='img-integrantes'>
                        <img src={integrantes} alt="Integrantes da ONG" />
                    </div>
                </div>
                <section className="atividades">
                    <h1>Conheça nossas atividades</h1>
                    <div className='linha'></div>
                    <div className='atividades-container'>
                        <div className='card'>
                            <img src={kickbox} alt="Imagem da atividade" />
                            <h3>Nome da atividade</h3>
                        </div>
                        <div className='card'>
                            <img src={kickbox} alt="Imagem da atividade" />
                            <h3>Nome da atividade</h3>
                        </div>
                        <div className='card'>
                            <img src={kickbox} alt="Imagem da atividade" />
                            <h3>Nome da atividade</h3>
                        </div>
                    </div>
                </section>
                <section className='transformando-vidas'>
                    <div className='img-transformando'></div>
                    <h1>Transformando Vidas</h1>
                    <div className='linha'></div>
                    <div className='formas-ajuda'>
                        <img src={formasAjuda} alt="Transformando Vidas" />
                    </div>
                    <button onClick={() => navigate('/quem-somos')}>Conheça nossa história!</button>
                </section>
                <section className='notificacoes'>
                    <div className='informacoes'>
                        <h1>Fique por dentro!</h1>
                        <p>receba a notificação dos nosso eventos e fique <br /> por dentro!</p>
                    </div>
                    {!subscribed ? (
                        <>
                            <input 
                                type="email" 
                                placeholder='Seu e-mail aqui' 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button 
                                className="subscribe-button"
                                onClick={() => {
                                    if (email) {
                                        // Aqui você pode implementar a lógica para enviar o e-mail para a API
                                        // Por enquanto, apenas simulamos o sucesso
                                        setSubscribed(true);
                                    }
                                }}
                            >
                                Inscrever-se
                            </button>
                        </>
                    ) : (
                        <p className="success-message">Obrigado por se inscrever! Você receberá nossas notificações.</p>
                    )}
                </section>
            </main>
            <Footer />
        </>
    );
}