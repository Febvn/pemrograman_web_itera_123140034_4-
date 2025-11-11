 
/**
 * StudentForm Component
 *
 * A modal form component for adding or editing student information including name, NIM, and scores.
 * Features form validation, responsive design, and handles both create and update operations.
 *
 * @param {Object} props - The component props
 * @param {Function} props.onClose - Callback function to close the modal
 * @param {Function} props.onSubmit - Callback function called when form is submitted
 * @param {Object} [props.initialData] - Initial data for editing an existing student (optional)
 * @param {string} props.initialData.nama - Student's name
 * @param {string} props.initialData.nim - Student's NIM
 * @param {number} props.initialData.nilai_uts - UTS score
 * @param {number} props.initialData.nilai_uas - UAS score
 * @param {number} props.initialData.nilai_tugas - Assignment score
 * @returns {JSX.Element} A modal form component for student data entry
 */
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { X, Save } from 'lucide-react';

const FormOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const FormContainer = styled.div`
  background: rgba(20, 20, 20, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 30px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 20px;
    border-radius: 15px;
    max-width: 95%;
  }
`;

const FormHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const FormTitle = styled.h2`
  margin: 0;
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
`;

const FormInput = styled.input`
  width: 100%;
  padding: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: white;
  font-size: 16px;
  
  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

const FormButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: rgba(76, 175, 80, 0.2);
  border: 1px solid rgba(76, 175, 80, 0.3);
  border-radius: 10px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(76, 175, 80, 0.3);
  }
`;

const StudentForm = ({ onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    nama: '',
    nim: '',
    nilai_uts: '',
    nilai_uas: '',
    nilai_tugas: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nama: initialData.nama || '',
        nim: initialData.nim || '',
        nilai_uts: initialData.nilai_uts || '',
        nilai_uas: initialData.nilai_uas || '',
        nilai_tugas: initialData.nilai_tugas || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      nilai_uts: parseFloat(formData.nilai_uts),
      nilai_uas: parseFloat(formData.nilai_uas),
      nilai_tugas: parseFloat(formData.nilai_tugas)
    });
  };

  return (
    <FormOverlay onClick={onClose}>
      <FormContainer onClick={(e) => e.stopPropagation()}>
        <FormHeader>
          <FormTitle>{initialData ? 'Edit Student' : 'Add New Student'}</FormTitle>
          <CloseButton onClick={onClose}>
            <X size={18} />
          </CloseButton>
        </FormHeader>
        
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <FormLabel htmlFor="nama">Name</FormLabel>
            <FormInput
              type="text"
              id="nama"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <FormLabel htmlFor="nim">NIM</FormLabel>
            <FormInput
              type="text"
              id="nim"
              name="nim"
              value={formData.nim}
              onChange={handleChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <FormLabel htmlFor="nilai_uts">UTS Score</FormLabel>
            <FormInput
              type="number"
              id="nilai_uts"
              name="nilai_uts"
              value={formData.nilai_uts}
              onChange={handleChange}
              min="0"
              max="100"
              step="0.01"
              required
            />
          </FormGroup>
          
          <FormGroup>
            <FormLabel htmlFor="nilai_uas">UAS Score</FormLabel>
            <FormInput
              type="number"
              id="nilai_uas"
              name="nilai_uas"
              value={formData.nilai_uas}
              onChange={handleChange}
              min="0"
              max="100"
              step="0.01"
              required
            />
          </FormGroup>
          
          <FormGroup>
            <FormLabel htmlFor="nilai_tugas">Assignment Score</FormLabel>
            <FormInput
              type="number"
              id="nilai_tugas"
              name="nilai_tugas"
              value={formData.nilai_tugas}
              onChange={handleChange}
              min="0"
              max="100"
              step="0.01"
              required
            />
          </FormGroup>
          
          <FormButton type="submit">
            <Save size={18} />
            {initialData ? 'Update' : 'Save'}
          </FormButton>
        </form>
      </FormContainer>
    </FormOverlay>
  );
};

export default StudentForm;