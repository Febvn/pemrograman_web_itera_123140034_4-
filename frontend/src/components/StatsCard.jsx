 
/**
 * StatsCard Component
 *
 * A reusable card component for displaying statistical information with an icon, title, and value.
 * Features a glassmorphism design with backdrop blur and responsive layout.
 *
 * @param {Object} props - The component props
 * @param {JSX.Element} props.icon - The icon element to display (e.g., from lucide-react)
 * @param {string} props.title - The title text for the statistic
 * @param {string|number} props.value - The value to display
 * @returns {JSX.Element} A styled statistics card component
 */
import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (max-width: 768px) {
    padding: 15px;
    border-radius: 12px;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
`;

const CardValue = styled.div`
  font-size: 28px;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const StatsCard = ({ icon, title, value }) => {
  return (
    <Card>
      <CardHeader>
        {icon}
        {title}
      </CardHeader>
      <CardValue>{value}</CardValue>
    </Card>
  );
};

export default StatsCard;