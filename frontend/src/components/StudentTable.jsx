 
/**
 * StudentTable Component
 *
 * A responsive table component that displays student data in a tabular format with columns for name, NIM, scores, grade, and actions.
 * Features mobile-responsive design with collapsible score details and action buttons for editing and deleting students.
 *
 * @param {Object} props - The component props
 * @param {Array} props.students - Array of student objects to display
 * @param {Object} props.students[].student - Individual student data
 * @param {number} props.students[].id - Unique identifier for the student
 * @param {string} props.students[].nama - Student's full name
 * @param {string} props.students[].nim - Student's NIM (Nomor Induk Mahasiswa)
 * @param {number} props.students[].nilai_uts - UTS (Mid-term exam) score
 * @param {number} props.students[].nilai_uas - UAS (Final exam) score
 * @param {number} props.students[].nilai_tugas - Assignment score
 * @param {number} props.students[].nilai_akhir - Final calculated score
 * @param {string} props.students[].grade - Letter grade (A, B, C, D, E)
 * @param {Function} props.onEdit - Callback function to edit a student
 * @param {Function} props.onDelete - Callback function to delete a student
 * @returns {JSX.Element} A responsive table component displaying student data
 */
import React from 'react';
import styled from 'styled-components';
import { Edit, Trash2 } from 'lucide-react';

const TableContainer = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  @media (max-width: 768px) {
    font-size: 14px;
  }

  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-weight: 600;
  white-space: nowrap;

  @media (max-width: 768px) {
    padding: 8px;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    padding: 6px;
    font-size: 11px;
  }

  &.desktop-only {
    @media (max-width: 480px) {
      display: none;
    }
  }
`;

const TableCell = styled.td`
  padding: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  white-space: nowrap;

  @media (max-width: 768px) {
    padding: 8px;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    padding: 6px;
    font-size: 11px;
  }

  &.desktop-only {
    @media (max-width: 480px) {
      display: none;
    }
  }
`;

const TableRow = styled.tr`
  transition: background 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  &.mobile-only {
    @media (min-width: 481px) {
      display: none;
    }
  }

  &.mobile-scores {
    @media (min-width: 481px) {
      display: none;
    }
  }
`;

const GradeBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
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

  @media (max-width: 480px) {
    font-size: 12px;
    padding: 2px 6px;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 480px) {
    width: 24px;
    height: 24px;
  }
`;

const StudentTable = ({ students, onEdit, onDelete }) => {
  return (
    <TableContainer>
      <Table>
        <thead>
          <tr>
            <TableHeader>Name</TableHeader>
            <TableHeader>NIM</TableHeader>
            <TableHeader className="desktop-only">UTS</TableHeader>
            <TableHeader className="desktop-only">UAS</TableHeader>
            <TableHeader className="desktop-only">Assignment</TableHeader>
            <TableHeader className="desktop-only">Final Score</TableHeader>
            <TableHeader>Grade</TableHeader>
            <TableHeader>Actions</TableHeader>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <>
              <TableRow key={student.id}>
                <TableCell>{student.nama}</TableCell>
                <TableCell>{student.nim}</TableCell>
                <TableCell className="desktop-only">{student.nilai_uts}</TableCell>
                <TableCell className="desktop-only">{student.nilai_uas}</TableCell>
                <TableCell className="desktop-only">{student.nilai_tugas}</TableCell>
                <TableCell className="desktop-only">{student.nilai_akhir?.toFixed(2) || '0.00'}</TableCell>
                <TableCell>
                  <GradeBadge grade={student.grade}>
                    {student.grade}
                  </GradeBadge>
                </TableCell>
                <TableCell>
                  <ActionButtons>
                    <ActionButton onClick={() => onEdit(student)}>
                      <Edit size={16} />
                    </ActionButton>
                    <ActionButton onClick={() => onDelete(student.id)}>
                      <Trash2 size={16} />
                    </ActionButton>
                  </ActionButtons>
                </TableCell>
              </TableRow>
              <TableRow key={`${student.id}-scores`} className="mobile-scores">
                <TableCell colSpan={4} style={{ padding: '8px 12px', background: 'rgba(255, 255, 255, 0.02)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', fontSize: '11px' }}>
                    <div><strong>UTS:</strong> {student.nilai_uts}</div>
                    <div><strong>UAS:</strong> {student.nilai_uas}</div>
                    <div><strong>Assignment:</strong> {student.nilai_tugas}</div>
                    <div><strong>Final:</strong> {student.nilai_akhir?.toFixed(2) || '0.00'}</div>
                  </div>
                </TableCell>
              </TableRow>
            </>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
};

export default StudentTable;