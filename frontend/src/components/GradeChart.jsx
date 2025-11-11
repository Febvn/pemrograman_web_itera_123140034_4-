 
/**
 * GradeChart Component
 *
 * Displays a bar chart showing the distribution of student grades (A, B, C, D, E).
 * Uses Recharts library to render an interactive bar chart with responsive design.
 *
 * @param {Object} props - The component props
 * @param {Object} props.data - An object containing grade counts, e.g., { A: 10, B: 5, C: 3, D: 2, E: 1 }
 * @returns {JSX.Element} A responsive bar chart component
 */
import React from 'react';
import styled from 'styled-components';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ChartContainer = styled.div`
  height: 300px;
  width: 100%;

  @media (max-width: 768px) {
    height: 200px;
  }

  @media (max-width: 480px) {
    height: 180px;
  }
`;

const COLORS = {
  A: '#4CAF50',
  B: '#2196F3',
  C: '#FFC107',
  D: '#FF9800',
  E: '#F44336'
};

const GradeChart = ({ data }) => {
  const chartData = Object.entries(data).map(([grade, count]) => ({
    grade,
    count
  }));

  return (
    <ChartContainer>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis dataKey="grade" stroke="#ffffff" />
          <YAxis stroke="#ffffff" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(20, 20, 20, 0.9)', 
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px'
            }} 
          />
          <Bar dataKey="count" fill="#8884d8">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.grade]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default GradeChart;