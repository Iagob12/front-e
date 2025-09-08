import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { eventService } from '../../services/api';
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "../../Styles/Eventos/style.css"
import alimento from "../../assets/Eventos/alimento.png";
import { FaMapMarkerAlt, FaCalendar, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

export default function Eventos() {
    const { currentUser, userRole, hasPermission } = useAuth();
    const navigate = useNavigate();
    const [eventos, setEventos] = useState([]);
    const [campanhas, setCampanhas] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        titulo: '',
        descricao: '',
        data: '',
        local: '',
        imagem: ''
    });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const isAdmin = hasPermission('admin');

    useEffect(() => {
        fetchEventos();
    }, []);

    const fetchEventos = async () => {
        try {
            setLoading(true);
            setError(null);
            const eventosData = await eventService.getAllEvents();
            
            // Como o backend não tem o campo isCampanha, vamos considerar todos como eventos normais por enquanto
            // Posteriormente, podemos implementar uma lógica para diferenciar eventos e campanhas
            setEventos(eventosData || []);
            setCampanhas([]);
            
            console.log('Eventos carregados:', eventosData);
            
            // Se não há eventos, pode ser devido à falta de autenticação
            if (Array.isArray(eventosData) && eventosData.length === 0) {
                console.log('Nenhum evento encontrado ou usuário não autenticado');
            }
        } catch (error) {
            console.error('Erro ao buscar eventos:', error);
            setError('Não foi possível carregar os eventos. Tente novamente mais tarde.');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAdmin) {
            alert('Você não tem permissão para criar eventos.');
            return;
        }

        try {
            setLoading(true);
            
            if (editingId) {
                // Atualizar evento existente
                await eventService.updateEvent(editingId, formData);
            } else {
                // Criar novo evento
                await eventService.createEvent(formData);
            }
            
            // Limpar formulário e recarregar eventos
            setFormData({
                titulo: '',
                descricao: '',
                data: '',
                local: '',
                imagem: ''
            });
            setShowForm(false);
            setEditingId(null);
            fetchEventos();
        } catch (error) {
            console.error('Erro ao salvar evento:', error);
            setError('Ocorreu um erro ao salvar o evento. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (evento) => {
        if (!isAdmin) {
            alert('Você não tem permissão para editar eventos.');
            return;
        }

        setFormData({
            titulo: evento.nome,
            descricao: evento.descricao || '',
            data: evento.data,
            local: evento.local,
            imagem: evento.imgUrl || ''
        });
        setEditingId(evento.id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!isAdmin) {
            alert('Você não tem permissão para excluir eventos.');
            return;
        }

        if (window.confirm('Tem certeza que deseja excluir este evento?')) {
            try {
                setLoading(true);
                await eventService.deleteEvent(id);
                
                // Atualizar estado local para refletir a exclusão
                setEventos(eventos.filter(evento => evento.id !== id));
                setCampanhas(campanhas.filter(campanha => campanha.id !== id));
            } catch (error) {
                console.error('Erro ao excluir evento:', error);
                setError('Ocorreu um erro ao excluir o evento. Tente novamente.');
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <>
            <Header />
            <div className="img-eventos"></div>
            <main className="container">
                <h1>Eventos</h1>
                <div className="linha"></div>

                {isAdmin && (
                    <div className="admin-controls">
                        <button 
                            className="add-button"
                            onClick={() => {
                                setFormData({
                                    titulo: '',
                                    descricao: '',
                                    data: '',
                                    local: '',
                                    imagem: ''
                                });
                                setEditingId(null);
                                setShowForm(!showForm);
                            }}
                        >
                            {showForm ? 'Cancelar' : <><FaPlus /> Novo Evento</>}
                        </button>
                    </div>
                )}

                {error && <div className="error-message">{error}</div>}
                
                {!loading && eventos.length === 0 && !error && (
                    <div className="info-message">
                        <p>Nenhum evento encontrado. Isso pode ocorrer pelos seguintes motivos:</p>
                        <ul>
                            <li>Não há eventos cadastrados no sistema</li>
                            <li>Você não está autenticado para visualizar os eventos</li>
                        </ul>
                    </div>
                )}

                {showForm && (
                    <div className="evento-form">
                        <h2>{editingId ? 'Editar Evento' : 'Novo Evento'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="titulo">Título</label>
                                <input 
                                    type="text" 
                                    id="titulo" 
                                    name="titulo" 
                                    value={formData.titulo}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="descricao">Descrição</label>
                                <textarea 
                                    id="descricao" 
                                    name="descricao" 
                                    value={formData.descricao}
                                    onChange={handleInputChange}
                                    rows="4"
                                ></textarea>
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="data">Data</label>
                                    <input 
                                        type="text" 
                                        id="data" 
                                        name="data" 
                                        placeholder="Ex: 25 de Dezembro" 
                                        value={formData.data}
                                        onChange={handleInputChange}
                                        required 
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="local">Local</label>
                                    <input 
                                        type="text" 
                                        id="local" 
                                        name="local" 
                                        value={formData.local}
                                        onChange={handleInputChange}
                                        required 
                                    />
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="imagem">URL da Imagem</label>
                                <input 
                                    type="text" 
                                    id="imagem" 
                                    name="imagem" 
                                    value={formData.imagem}
                                    onChange={handleInputChange}
                                    placeholder="Deixe em branco para usar a imagem padrão"
                                />
                            </div>
                            
                            <div className="form-group checkbox-group">
                                <input 
                                    type="checkbox" 
                                    id="isCampanha" 
                                    name="isCampanha" 
                                    checked={formData.isCampanha}
                                    onChange={handleInputChange}
                                />
                                <label htmlFor="isCampanha">É uma campanha?</label>
                            </div>
                            
                            <div className="form-actions">
                                <button type="submit" disabled={loading}>
                                    {loading ? 'Salvando...' : editingId ? 'Atualizar' : 'Criar'}
                                </button>
                                <button type="button" onClick={() => setShowForm(false)}>
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading && !showForm ? (
                    <div className="loading">Carregando eventos...</div>
                ) : (
                    <div className="lista-eventos">
                        {eventos.length === 0 ? (
                            <div className="no-events">Nenhum evento encontrado.</div>
                        ) : (
                            eventos.map((evento) => (
                                <div className="card-evento" key={evento.id}>
                                    <div className="card-img">
                                        <img src={evento.imgUrl || alimento} alt={evento.nome} />
                                    </div>
                                    <div className="card-content">
                                        <h3>{evento.nome}</h3>
                                        <div className="event-details">
                                            <p><FaMapMarkerAlt /> {evento.local}</p>
                                            <p><FaCalendar /> {new Date(evento.data).toLocaleDateString()}</p>
                                        </div>
                                        <div className="event-description">
                                            <p>{evento.descricao && evento.descricao.length > 100 
                                                ? `${evento.descricao.substring(0, 100)}...` 
                                                : evento.descricao}
                                            </p>
                                        </div>
                                        <div className="card-actions">
                                            <button 
                                                className="saiba-mais"
                                                onClick={() => {
                                                    setSelectedEvent(evento);
                                                    setShowModal(true);
                                                }}
                                            >
                                                Saiba mais
                                            </button>
                                            
                                            {isAdmin && (
                                                <div className="admin-actions">
                                                    <button 
                                                        className="edit-button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleEdit(evento);
                                                        }}
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button 
                                                        className="delete-button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDelete(evento.id);
                                                        }}
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </main>
            
            <section className="campanhas">
                <h1>Campanhas</h1>
                <div className="linha"></div>

                {loading ? (
                    <div className="loading">Carregando campanhas...</div>
                ) : (
                    <div className="lista-campanhas">
                        {campanhas.length === 0 ? (
                            <div className="no-events">Nenhuma campanha encontrada.</div>
                        ) : (
                            campanhas.map((campanha) => (
                                <div className="card-campanha" key={campanha.id}>
                                    <img src={campanha.imagem || alimento} alt={campanha.titulo} />
                                    <div className="info-campanha">
                                        <h2>{campanha.titulo}</h2>
                                        <span> <FaCalendar />{campanha.data}</span>
                                        {campanha.descricao && (
                                            <p className="campanha-descricao">{campanha.descricao.length > 100 ? `${campanha.descricao.substring(0, 100)}...` : campanha.descricao}</p>
                                        )}
                                    </div>
                                    <button 
                                        className="saiba-mais"
                                        onClick={() => {
                                            setSelectedEvent(campanha);
                                            setShowModal(true);
                                        }}
                                    >
                                        Saiba mais
                                    </button>
                                    
                                    {isAdmin && (
                                        <div className="admin-actions">
                                            <button 
                                                className="edit-button"
                                                onClick={() => handleEdit(campanha)}
                                            >
                                                <FaEdit /> Editar
                                            </button>
                                            <button 
                                                className="delete-button"
                                                onClick={() => handleDelete(campanha.id)}
                                            >
                                                <FaTrash /> Excluir
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                )}
            </section>

            <Footer />

            {/* Modal de detalhes do evento */}
            {showModal && selectedEvent && (
                <div className="event-modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="event-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-button" onClick={() => setShowModal(false)}>×</button>
                        
                        <div className="event-modal-header">
                            <h2>{selectedEvent.nome}</h2>
                            <div className="event-modal-details">
                                <p><FaMapMarkerAlt /> {selectedEvent.local}</p>
                                <p><FaCalendar /> {new Date(selectedEvent.data).toLocaleDateString()}</p>
                            </div>
                        </div>
                        
                        <div className="event-modal-body">
                            <div className="event-modal-image">
                                <img src={selectedEvent.imgUrl || alimento} alt={selectedEvent.nome} />
                            </div>
                            <div className="event-modal-description">
                                <p>{selectedEvent.descricao}</p>
                            </div>
                        </div>
                        
                        <div className="event-modal-footer">
                            <p className="event-type">Evento</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}