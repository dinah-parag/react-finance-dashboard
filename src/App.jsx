import { useState } from 'react';
import { Summary } from './components/Summary';
import { transactionsList } from './data/transactions'; // Importamos os dados

function App() {
  // Por enquanto usamos os dados fixos, mas colocamos num estado para poder editar depois
  const [transactions, setTransactions] = useState(transactionsList);

  return (
    <div className="App">
      {/* Header simples */}
      <header style={{ background: '#53127dff', height: '10rem', padding: '2rem' }}>
        <h1 style={{ color: 'white', maxWidth: '1120px', margin: '0 auto' }}>
          dnh money 💰
        </h1>
      </header>

      {/* O Conteúdo Principal */}
      <main style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 2rem' }}>
        <Summary transactions={transactions} />
        
        {/* Espaço reservado para a tabela e gráfico que faremos depois */}
        <div style={{ marginTop: '2rem' }}>
          <p>Aqui entrará a Tabela de Transações...</p>
        </div>
      </main>
    </div>
  );
}

export default App;