import React from 'react';
import './TransactionsTable.css';

export function TransactionsTable({ transactions }) {
  return (
    <table className="transactions-table">
      <thead>
        <tr>
          <th>Título</th>
          <th>Valor</th>
          <th>Categoria</th>
          <th>Data</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map(transaction => (
          <tr key={transaction.id}>
            <td>{transaction.description}</td>
            <td className={transaction.type === 'income' ? 'deposit' : 'withdraw'}>
              {/* Formatação de moeda (R$) */}
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              }).format(transaction.price)}
            </td>
            <td>{transaction.category}</td>
            <td>
              {/* Formatação de data (dia/mês/ano) */}
              {new Intl.DateTimeFormat('pt-BR').format(new Date(transaction.date))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}