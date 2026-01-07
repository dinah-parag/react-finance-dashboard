import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Cores que usaremos nas fatias do gráfico
const COLORS = ['#578cbbff', '#00C49F', '#ac935eff', '#a14e24ff', '#541774ff'];

export function ExpensesChart({ transactions }) {

  // 1. Filtrar apenas as saídas (gastos)
  const outcomes = transactions.filter(t => t.type === 'outcome');

  // 2. Matemática: Agrupar por categoria e somar os valores
  // Exemplo: Junta todos os gastos de "Alimentação" em um só número
  const data = outcomes.reduce((acc, transaction) => {
    // Procura se essa categoria já existe na lista acumulada
    const existingCategory = acc.find(item => item.name === transaction.category);

    if (existingCategory) {
      existingCategory.value += transaction.price;
    } else {
      acc.push({ name: transaction.category, value: transaction.price });
    }
    
    return acc;
  }, []);

  // Se não tiver gastos, não mostra nada
  if (data.length === 0) {
    return null;
  }

  return (
    <div style={{ background: 'white', borderRadius: '5px', padding: '2rem', marginTop: '2rem' }}>
      <h2 style={{ color: '#363f5f', marginBottom: '1rem' }}>Gastos por Categoria</h2>
      
      {/* Container Responsivo (se ajusta ao tamanho da tela) */}
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data} // Os dados processados acima
              cx="50%"    // Posição X (centro)
              cy="50%"    // Posição Y (centro)
              innerRadius={60} // Raio interno (cria o buraco da rosca)
              outerRadius={80} // Raio externo
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value" // Qual campo do objeto é o número?
            >
              {/* Mapeia as cores para cada fatia */}
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip /> {/* Mostra o valor ao passar o mouse */}
            <Legend />  {/* Mostra as legendas abaixo */}
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}