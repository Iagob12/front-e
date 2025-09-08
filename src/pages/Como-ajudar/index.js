import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { donationService } from '../../services/api';
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import "../../Styles/ComoAjudar/style.css"
import imgAjudar from "../../assets/Como-ajudar/img-ajudar.png"

export default function ComoAjudar() {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [doacaoTipo, setDoacaoTipo] = useState('');
    const [formData, setFormData] = useState({
        valor: '',
        tipoDoacao: 'Dinheiro'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'valor' ? parseFloat(value) || '' : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            navigate('/login', { state: { from: '/como-ajudar' } });
            return;
        }

        try {
            setLoading(true);
            setError(null);
            
            const doacaoData = {
                idUsuario: user.id,
                tipoDoacao: formData.tipoDoacao,
                valor: parseFloat(formData.valor)
            };

            await donationService.makeDonation(doacaoData);
            setSuccess(true);
            setShowForm(false);
        } catch (error) {
            console.error('Erro ao processar doação:', error);
            setError('Ocorreu um erro ao processar sua doação. Por favor, tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleDoacaoClick = (tipo) => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: '/como-ajudar' } });
            return;
        }
        setDoacaoTipo(tipo);
        setFormData({
            ...formData,
            valor: tipo === 'mensal' ? 50 : ''
        });
        setShowForm(true);
    };

    const handleVoluntarioClick = () => {
        navigate('/voluntario/tornar');
    };

    return (
        <>
            <Header />
            <div className="img-comoAjudar">
                <div className="overlay"></div>
                <h1>Como ajudar?</h1>
            </div>
            <main>
                <h1>Faça a diferença</h1>
                <div className="linha"></div>
                {success ? (
                    <div className="success-message">
                        <h2>Doação realizada com sucesso!</h2>
                        <p>Agradecemos sua contribuição. Sua doação fará a diferença na vida de muitas pessoas.</p>
                        <button onClick={() => setSuccess(false)}>Fazer nova doação</button>
                    </div>
                ) : showForm ? (
                    <div className="doacao-form-container">
                        <h2>Formulário de Doação {doacaoTipo === 'mensal' ? 'Mensal' : 'Única'}</h2>
                        {error && <div className="error-message">{error}</div>}
                        <form onSubmit={handleSubmit} className="doacao-form">
                            <div className="form-group">
                                <label htmlFor="valor">Valor da Doação (R$)</label>
                                <input 
                                    type="number" 
                                    id="valor" 
                                    name="valor" 
                                    min="1" 
                                    step="0.01" 
                                    placeholder="Digite o valor da doação" 
                                    value={formData.valor}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="tipoDoacao">Tipo de Doação</label>
                                <select 
                                    id="tipoDoacao" 
                                    name="tipoDoacao" 
                                    value={formData.tipoDoacao}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="Dinheiro">Dinheiro</option>
                                    <option value="Alimentos">Alimentos</option>
                                    <option value="Roupas">Roupas</option>
                                    <option value="Outros">Outros</option>
                                </select>
                            </div>
                            
                            <div className="form-actions">
                                <button type="submit" disabled={loading}>
                                    {loading ? 'Processando...' : 'Confirmar Doação'}
                                </button>
                                <button type="button" onClick={() => setShowForm(false)}>
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <>
                        <section className="doe-agora-container">
                            <div className="img-ajuda">
                                <img src={imgAjudar} alt="Imagem de ajuda" />
                            </div>
                            <div className="doe-agora">
                                <p>A ONG <span> Voluntários Pro Bem </span> sobrevive graças às doações recebidas. Todas as nossas ações, eventos e campanhas são realizadas por meio dos recursos doados, para que esses projetos possam continuar acontecendo e, assim, tanto a comunidade quanto o bairro possam ser transformados. <br /> Por isso, contamos com a sua ajuda. Colabore para um mundo melhor. <br /> Faça a diferença, doe!</p>
                                <button onClick={() => handleDoacaoClick('unica')}>Doe agora</button>
                            </div>
                        </section>
                        <section className="area-voluntario">
                            <h2>Fazer o Bem Faz Muito bem</h2>
                            <div className="opcoes-voluntario">
                                <div className="ser-voluntario">
                                    <p>Seja um voluntário e nos <br /> ajude em nossas <br /> atividades</p>
                                    <button onClick={handleVoluntarioClick}>Quero ser um voluntário</button>
                                </div>
                                <div className="mensal">
                                    <p>Mensal</p>
                                    <h3>Escolha um valor <br /> fixo para doar <br /> mensalmente</h3>
                                    <button onClick={() => handleDoacaoClick('mensal')}>Continue</button>
                                </div>
                                <div className="doe">
                                    <p>Doe agora</p>
                                    <h3>Faça sua doação <br /> agora mesmo</h3>
                                    <button onClick={() => handleDoacaoClick('unica')}>Continue</button>
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </main>
            <Footer />
        </>
    )
}