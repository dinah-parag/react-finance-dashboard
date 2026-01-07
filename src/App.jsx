import { useState } from 'react';
import { Summary } from './components/Summary';
import { TransactionsTable } from './components/TransactionsTable'; // <--- Importamos a tabela
import { transactionsList } from './data/transactions';

function App() {
  const [transactions, setTransactions] = useState(transactionsList);

  return (
    <div className="App">
      <header style={{ background: '#53127dff', height: '10rem', padding: '2rem' }}>
        <h1 style={{ color: 'white', maxWidth: '1120px', margin: '0 auto' }}>
          dnh money 💰
        </h1>
      </header>

      <main style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem' }}>
        {/* Componente de Resumo (Cards) */}
        <Summary transactions={transactions} />
        
        {/* Componente de Tabela (Lista) */}
        <TransactionsTable transactions={transactions} />
      </main>
    </div>
  );
}

export default App;