import React, { useState, useEffect } from "react";
import '../../Styles/Tarefas/style.css'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { FaCalendar, FaTimes, FaBell, FaMapMarkerAlt, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import imgAula from '../../assets/Tarefas/img-aula.png'

export default function Tarefas(){
    const [tarefas, setTarefas] = useState([
        { id: 1, titulo: 'Limpeza da sede', dias: 'Segunda à Sexta' },
        { id: 2, titulo: 'Organização de doações', dias: 'Terça e Quinta' }
    ]);
    
    const [aulas, setAulas] = useState([
        { id: 1, local: 'São Mateus, Zona Leste, SP', dias: 'Segunda e Terça', imagem: imgAula },
        { id: 2, local: 'Itaquera, Zona Leste, SP', dias: 'Quarta e Quinta', imagem: imgAula },
        { id: 3, local: 'Tatuapé, Zona Leste, SP', dias: 'Sexta', imagem: imgAula }
    ]);
    
    const [showTarefaForm, setShowTarefaForm] = useState(false);
    const [showAulaForm, setShowAulaForm] = useState(false);
    const [currentTab, setCurrentTab] = useState('tarefas');
    const [novaTarefa, setNovaTarefa] = useState({ titulo: '', dias: '' });
    const [novaAula, setNovaAula] = useState({ local: '', dias: '' });
    const [editingId, setEditingId] = useState(null);
    
    const { currentUser, isAdmin } = useAuth();
    
    const handleTarefaSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            setTarefas(tarefas.map(tarefa => 
                tarefa.id === editingId ? { ...novaTarefa, id: editingId } : tarefa
            ));
            setEditingId(null);
        } else {
            setTarefas([...tarefas, { ...novaTarefa, id: Date.now() }]);
        }
        setNovaTarefa({ titulo: '', dias: '' });
        setShowTarefaForm(false);
    };
    
    const handleAulaSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            setAulas(aulas.map(aula => 
                aula.id === editingId ? { ...novaAula, id: editingId, imagem: imgAula } : aula
            ));
            setEditingId(null);
        } else {
            setAulas([...aulas, { ...novaAula, id: Date.now(), imagem: imgAula }]);
        }
        setNovaAula({ local: '', dias: '' });
        setShowAulaForm(false);
    };
    
    const editTarefa = (tarefa) => {
        setNovaTarefa({ titulo: tarefa.titulo, dias: tarefa.dias });
        setEditingId(tarefa.id);
        setShowTarefaForm(true);
    };
    
    const deleteTarefa = (id) => {
        setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
    };
    
    const editAula = (aula) => {
        setNovaAula({ local: aula.local, dias: aula.dias });
        setEditingId(aula.id);
        setShowAulaForm(true);
    };
    
    const deleteAula = (id) => {
        setAulas(aulas.filter(aula => aula.id !== id));
    };
    
    return (
        <>
        <Header />
        <div className="tarefas-container">
                <div className="overlay"></div>
            <div className="tarefas-header">
                <h2>Fazer o bem faz <br /> muito bem!</h2>
                <p>Seja bem vindo a área de voluntários, aqui você <br /> pode acessar suas aulas e suas tarefas agendadas.</p>
            </div>
        </div>
        <main className="tarefas">
            <h1>Tarefas</h1>
            <div className="linha"></div>
            <section className="lista-tarefas">
                {isAdmin && (
                    <div className="admin-actions">
                        <button className="btn-admin" onClick={() => setShowTarefaForm(true)}>
                            <FaPlus /> Adicionar Tarefa
                        </button>
                    </div>
                )}
                
                {showTarefaForm && (
                    <div className="form-overlay">
                        <div className="form-container">
                            <h3>{editingId ? 'Editar Tarefa' : 'Nova Tarefa'}</h3>
                            <form onSubmit={handleTarefaSubmit}>
                                <div className="form-group">
                                    <label>Título</label>
                                    <input 
                                        type="text" 
                                        value={novaTarefa.titulo} 
                                        onChange={(e) => setNovaTarefa({...novaTarefa, titulo: e.target.value})} 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Dias</label>
                                    <input 
                                        type="text" 
                                        value={novaTarefa.dias} 
                                        onChange={(e) => setNovaTarefa({...novaTarefa, dias: e.target.value})} 
                                        required 
                                    />
                                </div>
                                <div className="form-buttons">
                                    <button type="button" onClick={() => {
                                        setShowTarefaForm(false);
                                        setEditingId(null);
                                        setNovaTarefa({ titulo: '', dias: '' });
                                    }}>Cancelar</button>
                                    <button type="submit">{editingId ? 'Atualizar' : 'Adicionar'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {tarefas.map(tarefa => (
                    <article className="card-tarefa" key={tarefa.id}>
                        <div className="local-tarefa">
                            <h3>{tarefa.titulo}</h3>
                            <p><FaCalendar /> {tarefa.dias}</p>
                        </div>
                        <div className="tarefa-actions">
                            <button className="btn-disponiveis">Dias disponíveis</button>
                            {isAdmin && (
                                <div className="admin-buttons">
                                    <button className="btn-edit" onClick={() => editTarefa(tarefa)}>
                                        <FaEdit />
                                    </button>
                                    <button className="btn-delete" onClick={() => deleteTarefa(tarefa.id)}>
                                        <FaTrash />
                                    </button>
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </section>
        </main>
        <section className="agenda">
            <h1>Agenda</h1>
            <div className="linha"></div>
                <div className="selecao-aula">
                    <button 
                        className={currentTab === 'aulas' ? 'active' : ''}
                        onClick={() => setCurrentTab('aulas')}
                    >Minhas aulas</button>
                    <button 
                        className={currentTab === 'tarefas' ? 'active' : ''}
                        onClick={() => setCurrentTab('tarefas')}
                    >Minhas tarefas</button>
                </div>
                
                {isAdmin && (
                    <div className="admin-actions">
                        <button className="btn-admin" onClick={() => setShowAulaForm(true)}>
                            <FaPlus /> Adicionar Aula
                        </button>
                    </div>
                )}
                
                {showAulaForm && (
                    <div className="form-overlay">
                        <div className="form-container">
                            <h3>{editingId ? 'Editar Aula' : 'Nova Aula'}</h3>
                            <form onSubmit={handleAulaSubmit}>
                                <div className="form-group">
                                    <label>Local</label>
                                    <input 
                                        type="text" 
                                        value={novaAula.local} 
                                        onChange={(e) => setNovaAula({...novaAula, local: e.target.value})} 
                                        required 
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Dias</label>
                                    <input 
                                        type="text" 
                                        value={novaAula.dias} 
                                        onChange={(e) => setNovaAula({...novaAula, dias: e.target.value})} 
                                        required 
                                    />
                                </div>
                                <div className="form-buttons">
                                    <button type="button" onClick={() => {
                                        setShowAulaForm(false);
                                        setEditingId(null);
                                        setNovaAula({ local: '', dias: '' });
                                    }}>Cancelar</button>
                                    <button type="submit">{editingId ? 'Atualizar' : 'Adicionar'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            {aulas.map(aula => (
                <div className="card-agenda" key={aula.id}>
                    <img src={aula.imagem} alt="Imagem da aula" />
                    <div className="detalhes-aula">
                        <p><FaMapMarkerAlt /> {aula.local}</p>
                        <p><FaCalendar /> {aula.dias}</p>
                    </div>
                    <div className="detalhes-aula">
                        <p><FaBell /> Adicionar lembrete</p>
                        <p><FaTimes /> Cancelar aula</p>
                    </div>
                    {isAdmin && (
                        <div className="admin-buttons-aula">
                            <button className="btn-edit" onClick={() => editAula(aula)}>
                                <FaEdit />
                            </button>
                            <button className="btn-delete" onClick={() => deleteAula(aula.id)}>
                                <FaTrash />
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </section>
        <Footer />
        </>
    )
}
