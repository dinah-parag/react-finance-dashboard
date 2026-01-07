import { useState } from 'react';
import { Summary } from './components/Summary';
import { TransactionsTable } from './components/TransactionsTable';
import { ExpensesChart } from './components/ExpensesChart';
import { NewTransactionModal } from './components/NewTransactionModal';
import { transactionsList } from './data/transactions';

function App() {
  const [transactions, setTransactions] = useState(transactionsList);
  
  // Estado para controlar se o modal está aberto ou fechado
  const [isNewTransactionModalOpen, setIsNewTransactionModalOpen] = useState(false);

  function handleOpenNewTransactionModal() {
    setIsNewTransactionModalOpen(true);
  }

  function handleCloseNewTransactionModal() {
    setIsNewTransactionModalOpen(false);
  }

  function handleCreateNewTransaction(transactionInput) {
    // Cria um ID novo (pega o tamanho da lista + 1)
    const newTransaction = {
      ...transactionInput,
      id: transactions.length + 1,
    };

    // Adiciona a nova transação à lista antiga
    setTransactions([
      ...transactions,
      newTransaction,
    ]);
  }

  return (
    <div className="App">
      <header style={{ background: '#53127dff', height: '10rem', padding: '2rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ color: 'white' }}>dnh money 💰</h1>
          
          {/* Botão Nova Transação */}
          <button 
            type="button" 
            onClick={handleOpenNewTransactionModal}
            style={{ 
              fontSize: '1rem', 
              color: '#fff', 
              background: '#ff33c2ff', 
              border: 0, 
              padding: '0 1rem', 
              borderRadius: '0.5rem', 
              height: '3rem' 
            }}
          >
            Nova transação
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem' }}>
        <Summary transactions={transactions} />

        <div style={{ display: 'grid', gap: '2rem', marginBottom: '2rem' }}>
             <ExpensesChart transactions={transactions} />
        </div>
        
        <TransactionsTable transactions={transactions} />
      </main>

      {/* O Modal fica aqui, mas só aparece se isOpen for true */}
      <NewTransactionModal 
        isOpen={isNewTransactionModalOpen}
        onRequestClose={handleCloseNewTransactionModal}
        onCreateNewTransaction={handleCreateNewTransaction}
      />
    </div>
  );
}

export default App;