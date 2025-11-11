// frontend/src/App.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { GoogleLogin } from '@react-oauth/google';
import { User, LogOut, Plus, Filter, BarChart3, Users, TrendingUp, TrendingDown, Award, BookOpen, Calculator, Database, Settings, UserPlus, Lock } from 'lucide-react';
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import GradeChart from './components/GradeChart';
import StatsCard from './components/StatsCard';
import Form from './components/LoginForm';
import SignupForm from './components/SignupForm';
import axios from 'axios';

const API_URL = 'http://localhost:6543/api';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%);
  color: #ffffff;
  font-family: 'Inter', sans-serif;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
    padding: 15px;
    margin-bottom: 25px;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-bottom: 25px;
  }
`;

const Section = styled.section`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px;
  position: relative;

  @media (max-width: 768px) {
    padding: 15px;
    border-radius: 15px;
  }
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 20px;
`;

const TabContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const Tab = styled.button`
  padding: 10px 15px;
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'};
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const FilterDropdown = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownContent = styled.div`
  display: ${props => props.$show ? 'block' : 'none'};
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  min-width: 120px;
  z-index: 1;
  top: 100%;
  right: 0;
`;

const DropdownItem = styled.div`
  padding: ${props => props.$isButton ? '5px 10px' : '10px 15px'};
  cursor: pointer;
  color: white;
  transition: background 0.3s ease;
  font-size: ${props => props.$isButton ? '18px' : '14px'};
  font-weight: ${props => props.$isButton ? 'bold' : 'normal'};
  background: ${props => props.$isButton ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  border: ${props => props.$isButton ? '1px solid rgba(255, 255, 255, 0.2)' : 'none'};
  border-radius: ${props => props.$isButton ? '5px' : '0'};
  display: ${props => props.$isButton ? 'inline-block' : 'block'};
  margin: ${props => props.$isButton ? '5px' : '0'};

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  &:first-child {
    border-radius: ${props => props.$isButton ? '5px' : '10px 10px 0 0'};
  }

  &:last-child {
    border-radius: ${props => props.$isButton ? '5px' : '0 0 10px 10px'};
  }

  &:only-child {
    border-radius: ${props => props.$isButton ? '5px' : '10px'};
  }
`;

const FullWidthSection = styled.section`
  grid-column: 1 / -1;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 20px;
    margin-bottom: 25px;
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
`;

const LoginContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 5px;
  padding: 10px;

  @media (max-width: 768px) {
    gap: 20px;
    padding: 10px;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 30px;
  max-width: 400px;
  width: 90%;
  color: white;
`;

const ModalTitle = styled.h2`
  margin-bottom: 20px;
  text-align: center;
  font-size: 24px;
`;

const ModalButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 15px;
  margin-bottom: 10px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 16px;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 10px;
`;

const InputField = styled.input`
  padding: 10px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 5px;
  color: white;
  font-size: 16px;

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const SaveButton = styled.button`
  padding: 10px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 5px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const DropdownContainer = styled.div`
  position: relative;
  width: 100%;
`;

const Footer = styled.footer`
  margin-top: 40px;
  padding: 20px;
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 768px) {
    margin-top: 25px;
    padding: 15px;
  }
`;

const SettingsModal = ({ onClose, onLogout }) => {
  const [showUsernameInput, setShowUsernameInput] = useState(false);
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSaveUsername = () => {
    alert(`Username changed to: ${username}`);
    setShowUsernameInput(false);
    setUsername('');
  };

  const handleSavePassword = () => {
    alert('Password changed');
    setShowPasswordInput(false);
    setPassword('');
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalTitle>Settings</ModalTitle>
        <ModalButton onClick={() => setShowUsernameInput(!showUsernameInput)}>
          <User size={18} /> Change Username
        </ModalButton>
        {showUsernameInput && (
          <InputContainer>
            <InputField
              type="text"
              placeholder="New Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <SaveButton onClick={handleSaveUsername}>Save</SaveButton>
          </InputContainer>
        )}
        <ModalButton onClick={() => setShowPasswordInput(!showPasswordInput)}>
          <Lock size={18} /> Change Password
        </ModalButton>
        {showPasswordInput && (
          <InputContainer>
            <InputField
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <SaveButton onClick={handleSavePassword}>Save</SaveButton>
          </InputContainer>
        )}
        <ModalButton onClick={onLogout}>
          <LogOut size={18} /> Sign Out
        </ModalButton>
      </ModalContent>
    </ModalOverlay>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('table');
  const [filterGrade, setFilterGrade] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    if (user) {
      fetchStudents();
      fetchStats();
    }
  }, [user]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}/students`, {
        headers: { 'User-Id': user?.id || 'demo-user' }
      });
      setStudents(response.data.students);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`, {
        headers: { 'User-Id': user?.id || 'demo-user' }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleLoginSuccess = async (credentialResponse) => {
    try {
      // Decode the JWT token to get user info
      const base64Url = credentialResponse.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      const userInfo = JSON.parse(jsonPayload);

      // Send user info to backend and get user ID
      const authResponse = await axios.post(`${API_URL}/auth`, {
        name: userInfo.name,
        email: userInfo.email,
        sub: userInfo.sub,
        picture: userInfo.picture
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      // Set user with the ID from backend
      setUser({
        ...userInfo,
        id: authResponse.data.id
      });
    } catch (error) {
      console.error('Error during authentication:', error);
      // Extract error message from backend response
      const errorMessage = error.response?.data?.error || 'Google login failed. Please check your Client ID and authorized origins.';
      alert(errorMessage);
    }
  };

  const handleEmailSignup = async (name, email, password) => {
    try {
      const response = await axios.post(`${API_URL}/register`, {
        name,
        email,
        password
      });
      // After successful signup, log the user in
      setUser({
        name: response.data.name,
        email: response.data.email,
        picture: response.data.picture || '',
        id: response.data.id
      });
    } catch (error) {
      console.error('Error during signup:', error);
      // Extract error message from backend response
      const errorMessage = error.response?.data?.error || 'Signup failed. Please try again.';
      throw new Error(errorMessage);
    }
  };

  const handleEmailLogin = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth`, {
        email,
        password
      });
      // After successful login, set user
      setUser({
        name: response.data.name,
        email: response.data.email,
        picture: response.data.picture || '',
        id: response.data.id
      });
    } catch (error) {
      console.error('Error during login:', error);
      // Extract error message from backend response
      const errorMessage = error.response?.data?.error || 'Login failed. Please check your credentials.';
      throw new Error(errorMessage);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setStudents([]);
    setStats(null);
    setFilterGrade('all');
    setActiveTab('table');
    setShowForm(false);
    setEditingStudent(null);
    setShowDropdown(false);
    setShowUserDropdown(false);
  };

  const handleAddStudent = async (studentData) => {
    try {
      await axios.post(`${API_URL}/students`, studentData, {
        headers: { 'User-Id': user?.id || 'demo-user' }
      });
      fetchStudents();
      fetchStats();
      setShowForm(false);
    } catch (error) {
      console.error('Error adding student:', error);
      alert('Error adding student. Please check if the backend is running and try again.');
    }
  };

  const handleUpdateStudent = async (id, studentData) => {
    try {
      await axios.put(`${API_URL}/students/${id}`, studentData, {
        headers: { 'User-Id': user?.id || 'demo-user' }
      });
      fetchStudents();
      fetchStats();
      setEditingStudent(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  const handleDeleteStudent = async (id) => {
    try {
      await axios.delete(`${API_URL}/students/${id}`, {
        headers: { 'User-Id': user?.id || 'demo-user' }
      });
      fetchStudents();
      fetchStats();
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const filteredStudents = filterGrade === 'all'
    ? students
    : students.filter(student => student.grade === filterGrade);

  if (!user) {
    return (
      <AppContainer>
        <LoginContainer>
          {isLogin ? (
            <Form onGoogleSuccess={handleLoginSuccess} onEmailLogin={handleEmailLogin} onSwitchToSignup={() => setIsLogin(false)} />
          ) : (
            <SignupForm onGoogleSuccess={handleLoginSuccess} onEmailSignup={handleEmailSignup} onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </LoginContainer>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <Header>
        <Logo>
          <BookOpen size={24} />
         Student Grade System
        </Logo>
        <UserSection>
          <UserInfo>
            <img src={user.picture} alt={user.name} style={{ borderRadius: '50%', width: '40px', height: '40px' }} />
            <span>{user.name}</span>
          </UserInfo>
          <Button onClick={() => setShowSettings(true)}>
            <Settings size={18} />
          </Button>
        </UserSection>
      </Header>

      <StatsGrid>
        <StatsCard
          icon={<Users size={24} />}
          title="Total Students"
          value={stats?.count || 0}
        />
        <StatsCard
          icon={<Calculator size={24} />}
          title="Class Average"
          value={stats?.average ? stats.average.toFixed(2) : '0.00'}
        />
        <StatsCard
          icon={<TrendingUp size={24} />}
          title="Highest Score"
          value={stats?.highest ? stats.highest.toFixed(2) : '0.00'}
        />
        <StatsCard
          icon={<TrendingDown size={24} />}
          title="Lowest Score"
          value={stats?.lowest ? stats.lowest.toFixed(2) : '0.00'}
        />
      </StatsGrid>

      <MainContent>
        <Section>
          <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', gap: '10px' }}>
            <Button onClick={() => setShowForm(true)} style={{ padding: '5px 10px' }}>
              <Plus size={18} />
            </Button>
            <FilterDropdown>
              <Button onClick={() => setShowDropdown(!showDropdown)} style={{ padding: '5px 10px' }}>
                <Filter size={18} />
              </Button>
              <DropdownContent $show={showDropdown}>
                <DropdownItem onClick={() => { setFilterGrade('all'); setShowDropdown(false); }}>All Grades</DropdownItem>
                <div style={{ display: 'flex', gap: '0', justifyContent: 'center', padding: '0' }}>
                  <DropdownItem $isButton onClick={() => { setFilterGrade('A'); setShowDropdown(false); }}>A</DropdownItem>
                  <DropdownItem $isButton onClick={() => { setFilterGrade('B'); setShowDropdown(false); }}>B</DropdownItem>
                  <DropdownItem $isButton onClick={() => { setFilterGrade('C'); setShowDropdown(false); }}>C</DropdownItem>
                  <DropdownItem $isButton onClick={() => { setFilterGrade('D'); setShowDropdown(false); }}>D</DropdownItem>
                  <DropdownItem $isButton onClick={() => { setFilterGrade('E'); setShowDropdown(false); }}>E</DropdownItem>
                </div>
              </DropdownContent>
            </FilterDropdown>
          </div>
          <SectionTitle>
            <Database size={20} />
            Student Data
          </SectionTitle>
          <TabContainer>
            <Tab $active={activeTab === 'table'} onClick={() => setActiveTab('table')}>
              Table
            </Tab>
            <Tab $active={activeTab === 'cards'} onClick={() => setActiveTab('cards')}>
              Card
            </Tab>
          </TabContainer>
          {activeTab === 'table' ? (
            <StudentTable
              students={filteredStudents}
              onEdit={handleEditStudent}
              onDelete={handleDeleteStudent}
            />
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
              {filteredStudents.map(student => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onEdit={handleEditStudent}
                  onDelete={handleDeleteStudent}
                />
              ))}
            </div>
          )}
          {filteredStudents.length === 0 && (
            <EmptyState>
              <Database size={48} />
              <p>No students found</p>
            </EmptyState>
          )}
        </Section>

        <Section>
          <SectionTitle>
            <BarChart3 size={20} />
            Grade Distribution
          </SectionTitle>
          {stats && <GradeChart data={stats.grade_distribution} />}
        </Section>
      </MainContent>

      {showForm && (
        <StudentForm
          onClose={() => {
            setShowForm(false);
            setEditingStudent(null);
          }}
          onSubmit={editingStudent ? (data) => handleUpdateStudent(editingStudent.id, data) : handleAddStudent}
          initialData={editingStudent}
        />
      )}

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          onLogout={handleLogout}
        />
      )}

      <Footer>
        Make By Febvn
      </Footer>
    </AppContainer>
  );
}

export default App;
