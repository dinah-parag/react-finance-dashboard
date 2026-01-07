import React from 'react';
import { ArrowUpCircle, ArrowDownCircle, DollarSign } from 'lucide-react';
import './Summary.css';

export function Summary({ transactions }) {
  
  // 1. Cálculo das Entradas (Income)
  const income = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((acc, transaction) => acc + transaction.price, 0);

  // 2. Cálculo das Saídas (Outcome)
  const outcome = transactions
    .filter(transaction => transaction.type === 'outcome')
    .reduce((acc, transaction) => acc + transaction.price, 0);

  // 3. Cálculo do Total
  const total = income - outcome;

  return (
    <div className="summary-container">
      {/* Card de Entradas */}
      <div className="summary-card">
        <header>
          <p>Entradas</p>
          <ArrowUpCircle size={32} color="#33cc95" />
        </header>
        <strong>
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(income)}
        </strong>
      </div>

      {/* Card de Saídas */}
      <div className="summary-card">
        <header>
          <p>Saídas</p>
          <ArrowDownCircle size={32} color="#e52e4d" />
        </header>
        <strong>
          - {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(outcome)}
        </strong>
      </div>

      {/* Card de Total */}
      <div className="summary-card highlight-background">
        <header>
          <p>Total</p>
          <DollarSign size={32} color="#fff" />
        </header>
        <strong>
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}
        </strong>
      </div>
    </div>
  );
}