import React, { useState } from 'react';
import { X, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import './NewTransactionModal.css';

export function NewTransactionModal({ isOpen, onRequestClose, onCreateNewTransaction }) {
  // Estados para guardar o que o usuário digita
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('');
  const [type, setType] = useState('income'); // 'income' ou 'outcome'

  // Função disparada ao clicar em "Cadastrar"
  function handleCreateNewTransaction(event) {
    event.preventDefault(); // Evita recarregar a página

    // Chama a função do App.jsx enviando os dados novos
    onCreateNewTransaction({
      description,
      price: Number(price), // Garante que é número
      category,
      type,
      date: new Date().toISOString() // Data de hoje
    });

    // Limpa os campos
    setDescription('');
    setPrice(0);
    setCategory('');
    setType('income');
    
    // Fecha a janela
    onRequestClose();
  }

  // Se não estiver aberto, não retorna nada (não aparece na tela)
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button type="button" onClick={onRequestClose} className="close-button">
          <X size={24} />
        </button>

        <h2>Cadastrar Transação</h2>

        <form onSubmit={handleCreateNewTransaction}>
          <input 
            placeholder="Título" 
            value={description}
            onChange={event => setDescription(event.target.value)}
          />

          <input 
            type="number" 
            placeholder="Valor" 
            value={price}
            onChange={event => setPrice(event.target.value)}
          />

          <div className="transaction-type-container">
            {/* Botão de Entrada */}
            <button
              type="button"
              onClick={() => setType('income')}
              className={`radio-box ${type === 'income' ? 'active-green' : ''}`}
            >
              <ArrowUpCircle color="#33cc95" size={20} style={{ marginRight: '10px'}} />
              <span>Entrada</span>
            </button>

            {/* Botão de Saída */}
            <button
              type="button"
              onClick={() => setType('outcome')}
              className={`radio-box ${type === 'outcome' ? 'active-red' : ''}`}
            >
              <ArrowDownCircle color="#e52e4d" size={20} style={{ marginRight: '10px'}} />
              <span>Saída</span>
            </button>
          </div>

          <input 
            placeholder="Categoria" 
            value={category}
            onChange={event => setCategory(event.target.value)}
          />

          <button type="submit">Cadastrar</button>
        </form>
      </div>
    </div>
  );
}