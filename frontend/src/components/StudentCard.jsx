/**
 * StudentCard Component
 *
 * A card component that displays individual student information including name, NIM, scores, grade, and action buttons.
 * Features a glassmorphism design with hover effects and responsive layout for mobile and desktop.
 *
 * @param {Object} props - The component props
 * @param {Object} props.student - The student data object
 * @param {number} props.student.id - Unique identifier for the student
 * @param {string} props.student.nama - Student's full name
 * @param {string} props.student.nim - Student's NIM (Nomor Induk Mahasiswa)
 * @param {number} props.student.nilai_uts - UTS (Mid-term exam) score
 * @param {number} props.student.nilai_uas - UAS (Final exam) score
 * @param {number} props.student.nilai_tugas - Assignment score
 * @param {number} props.student.nilai_akhir - Final calculated score
 * @param {string} props.student.grade - Letter grade (A, B, C, D, E)
 * @param {Function} props.onEdit - Callback function to edit the student
 * @param {Function} props.onDelete - Callback function to delete the student
 * @returns {JSX.Element} A styled student card component
 */
import React from 'react';
import styled from 'styled-components';
import { Edit, Trash2, Award } from 'lucide-react';

const Card = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    padding: 15px;
    border-radius: 12px;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const StudentName = styled.h3`
  font-size: 18px;
  margin: 0;
`;

const StudentNIM = styled.p`
  font-size: 14px;
  opacity: 0.7;
  margin: 0;
`;

const GradeBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  background: ${props => {
    switch(props.grade) {
      case 'A': return 'rgba(76, 175, 80, 0.2)';
      case 'B': return 'rgba(33, 150, 243, 0.2)';
      case 'C': return 'rgba(255, 193, 7, 0.2)';
      case 'D': return 'rgba(255, 152, 0, 0.2)';
      case 'E': return 'rgba(244, 67, 54, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  border-radius: 20px;
  font-weight: bold;
  font-size: 14px;
`;

const ScoreContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 15px;
`;

const ScoreItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const ScoreLabel = styled.span`
  font-size: 12px;
  opacity: 0.7;
`;

const ScoreValue = styled.span`
  font-size: 16px;
  font-weight: bold;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const StudentCard = ({ student, onEdit, onDelete }) => {
  return (
    <Card>
      <CardHeader>
        <div>
          <StudentName>{student.nama}</StudentName>
          <StudentNIM>{student.nim}</StudentNIM>
        </div>
        <GradeBadge grade={student.grade}>
          <Award size={14} />
          {student.grade}
        </GradeBadge>
      </CardHeader>
      
      <ScoreContainer>
        <ScoreItem>
          <ScoreLabel>UTS</ScoreLabel>
          <ScoreValue>{student.nilai_uts}</ScoreValue>
        </ScoreItem>
        <ScoreItem>
          <ScoreLabel>UAS</ScoreLabel>
          <ScoreValue>{student.nilai_uas}</ScoreValue>
        </ScoreItem>
        <ScoreItem>
          <ScoreLabel>Tugas</ScoreLabel>
          <ScoreValue>{student.nilai_tugas}</ScoreValue>
        </ScoreItem>
        <ScoreItem>
          <ScoreLabel>Akhir</ScoreLabel>
          <ScoreValue>{student.nilai_akhir?.toFixed(2) || '0.00'}</ScoreValue>
        </ScoreItem>
      </ScoreContainer>
      
      <ActionButtons>
        <ActionButton onClick={() => onEdit(student)}>
          <Edit size={16} />
          Edit
        </ActionButton>
        <ActionButton onClick={() => onDelete(student.id)}>
          <Trash2 size={16} />
          Delete
        </ActionButton>
      </ActionButtons>
    </Card>
  );
};

export default StudentCard;