import { useState } from 'react';
import { Summary } from './components/Summary';
import { TransactionsTable } from './components/TransactionsTable';
import { ExpensesChart } from './components/ExpensesChart'; // <--- Importamos o gráfico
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
        {/* 1. Resumo (Cards) */}
        <Summary transactions={transactions} />

        {/* 2. Gráfico de Gastos */}
             <div style={{ display: 'grid', gap: '2rem', marginBottom: '2rem' }}>
             <ExpensesChart transactions={transactions} />
        </div>
        
        {/* 3. Tabela de Lista */}
        <TransactionsTable transactions={transactions} />
      </main>
    </div>
  );
}

export default App;