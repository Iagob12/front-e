import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { volunteerService } from '../../services/api';
import '../../Styles/Ser-voluntario/style.css'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export default function SerVoluntario(){
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        cpf: '',
        telefone: '',
        dataNascimento: '',
        endereco: '',
        descricao: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            navigate('/login', { state: { from: '/voluntario/tornar' } });
            return;
        }

        try {
            setLoading(true);
            setError(null);
            
            // Formatar CPF (remover pontos e traços)
            const cpfFormatado = formData.cpf.replace(/\D/g, '');
            
            const voluntarioData = {
                idUsuario: user.id,
                cpf: cpfFormatado,
                telefone: formData.telefone,
                dataNascimento: formData.dataNascimento,
                endereco: formData.endereco,
                descricao: formData.descricao
            };

            await volunteerService.becomeVolunteer(voluntarioData);
            setSuccess(true);
            setShowForm(false);
        } catch (error) {
            console.error('Erro ao cadastrar voluntário:', error);
            setError('Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleButtonClick = () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: '/voluntario/tornar' } });
            return;
        }
        setShowForm(true);
    };

    return (
        <>
        <Header />
        <div className="mudancas-container">
            <div className="overlay"></div>
            <div className="mudanca-mundo">
                <h2>A mudança <br />  que o mundo <br /> precisa começa com <br /> sua atitude!</h2>
            </div>
            <div className="fazer-parte">
                <h2>Venha fazer <br /> parte!</h2>
                {success ? (
                    <div className="success-message">
                        <h3>Solicitação enviada com sucesso!</h3>
                        <p>Sua solicitação para ser voluntário foi recebida e está em análise. Entraremos em contato em breve.</p>
                    </div>
                ) : showForm ? (
                    <div className="voluntario-form">
                        <h3>Formulário de Cadastro</h3>
                        {error && <div className="error-message">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="cpf">CPF</label>
                                <input 
                                    type="text" 
                                    id="cpf" 
                                    name="cpf" 
                                    placeholder="000.000.000-00" 
                                    value={formData.cpf}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="telefone">Telefone</label>
                                <input 
                                    type="tel" 
                                    id="telefone" 
                                    name="telefone" 
                                    placeholder="(00) 00000-0000" 
                                    value={formData.telefone}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="dataNascimento">Data de Nascimento</label>
                                <input 
                                    type="date" 
                                    id="dataNascimento" 
                                    name="dataNascimento" 
                                    value={formData.dataNascimento}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="endereco">Endereço Completo</label>
                                <input 
                                    type="text" 
                                    id="endereco" 
                                    name="endereco" 
                                    placeholder="Rua, número, bairro, cidade, estado" 
                                    value={formData.endereco}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="descricao">Por que você quer ser voluntário?</label>
                                <textarea 
                                    id="descricao" 
                                    name="descricao" 
                                    rows="4" 
                                    placeholder="Conte-nos sua motivação para ser voluntário..." 
                                    value={formData.descricao}
                                    onChange={handleInputChange}
                                    required
                                ></textarea>
                            </div>
                            
                            <div className="form-actions">
                                <button type="submit" disabled={loading}>
                                    {loading ? 'Enviando...' : 'Enviar Solicitação'}
                                </button>
                                <button type="button" onClick={() => setShowForm(false)}>
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <button onClick={handleButtonClick}>Quero ser um voluntário</button>
                )}
            </div>
        </div>
        <Footer />
        </>
    )
}
