# Student Grade System Frontend Documentation

This document provides comprehensive documentation for all files in the `/src` directory, including line-by-line explanations and commands.

## Tech Stack

### Frontend
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![styled-components](https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=for-the-badge&logo=recharts&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide%20React-000000?style=for-the-badge&logo=lucide&logoColor=white)

### Backend
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)

### Development Tools
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

## File Structure

```
src/
├── main.jsx                    # Entry point for React application
├── App.jsx                     # Main application component (original)
├── App_new.jsx                 # Updated main application component with enhanced features
├── index.css                   # Global styles
├── App.css                     # App-specific styles
├── assets/
│   └── react.svg               # React logo SVG
└── components/
    ├── LoginForm.jsx           # Original login form component
    ├── LoginForm_updated.jsx   # Updated login form with Google OAuth and improved styling
    ├── SignupForm.jsx          # Signup form component
    ├── StudentCard.jsx         # Student card display component
    ├── StudentForm.jsx         # Student data form component
    ├── StudentTable.jsx        # Table component for displaying student data
    ├── StatsCard.jsx           # Statistics card component for grade summaries
    └── GradeChart.jsx          # Chart component for visualizing student grades
```

## Detailed File Documentation

### Main Files

#### main.jsx
- **Purpose**: Entry point for the React application
- **Key Features**:
  - Renders the root React component into the DOM using ReactDOM.createRoot
  - Wraps the app with React.StrictMode for development warnings
  - Integrates Google OAuth provider for authentication
  - Targets the HTML element with id 'root'
  - Imports global styles from index.css
- **Dependencies**: React, ReactDOM, @react-oauth/google
- **Configuration**: Requires GOOGLE_CLIENT_ID for Google OAuth (currently set to a specific client ID)

#### App.jsx (Original)
- **Purpose**: Main application component with full student grade management functionality
- **Key Features**:
  - User authentication with Google OAuth and email/password login
  - Student data management (CRUD operations)
  - Statistics dashboard with grade distribution charts
  - Responsive design with glassmorphism UI
  - Tabbed interface for table and card views
  - Grade filtering functionality
  - Settings modal for user management
  - Integration with Flask backend API
  - State management for students, stats, and UI components
  - Modal forms for adding/editing students
  - Error handling and loading states
  - Uses Axios for API communication
  - Styled with styled-components

#### App_new.jsx
- **Purpose**: Updated main application component with enhanced features
- **Features**: Improved UI/UX, additional functionality

#### index.css
- **Purpose**: Global styles for the application
- **Key Features**:
  - Imports Inter font from Google Fonts
  - CSS reset using universal selector (*)
  - Sets box-sizing to border-box for all elements
  - Dark theme background (#0f0f0f) and white text
  - Sets Inter as the primary font family
  - Ensures root element takes full viewport height

#### App.css
- **Purpose**: App-specific styles (Vite template defaults)
- **Key Features**:
  - Centers content with max-width container
  - Logo animations and hover effects
  - Card styling
  - Read-the-docs text styling
  - Responsive design considerations

### Components

#### LoginForm.jsx (Original)
- **Purpose**: Login form component with Google OAuth integration
- **Key Features**:
  - Email/password login with async handling and error management
  - Google OAuth integration using @react-oauth/google with specific client ID
  - Styled with styled-components using CSS variables for theming and glassmorphism effects
  - Loading states with disabled button during submission
  - Responsive design with animated spinning gradient background using keyframes
  - Form validation with required fields and proper form handling
  - Links to signup and forgot password functionality
  - Error message display with styled error boxes
  - Uses specific Google Client ID for OAuth authentication
  - Error handling with try/catch and custom error messages

#### LoginForm_updated.jsx
- **Purpose**: Enhanced login form component with Google OAuth integration
- **Key Features**:
  - Email/password login with async handling and error management
  - Google OAuth integration using @react-oauth/google with success/error callbacks
  - Styled with styled-components using CSS variables for theming
  - Loading states with disabled button during submission
  - Responsive design with glassmorphism effects and backdrop blur
  - Animated spinning gradient background using CSS keyframes
  - Form validation with required fields
  - Links to signup and forgot password functionality
  - Error message display with styled error boxes
  - Uses specific Google Client ID for OAuth authentication

#### SignupForm.jsx
- **Purpose**: User registration form component with Google OAuth integration
- **Key Features**:
  - Email/password signup with confirmation and password matching validation
  - Google OAuth integration using @react-oauth/google with specific client ID
  - Password confirmation validation with client-side checking
  - Styled with styled-components using CSS variables for theming and glassmorphism effects
  - Error handling and loading states with disabled button during submission
  - Responsive design with animated spinning gradient background using keyframes
  - Form validation for required fields and proper form handling
  - Links to switch to login form with onSwitchToLogin callback
  - Error message display with styled error boxes
  - Uses specific Google Client ID for OAuth authentication
  - Form fields for name, email, password, and confirm password

#### StudentCard.jsx
- **Purpose**: Display individual student information in card format
- **Key Features**:
  - Glassmorphism design with backdrop blur and hover effects (translateY on hover)
  - Displays student name, NIM, and grade badge with Award icon from Lucide React
  - Shows UTS, UAS, assignment, and final scores in a responsive grid layout (2x2)
  - Action buttons for edit and delete operations with Edit and Trash2 icons
  - Responsive design for mobile devices with adjusted padding and layout
  - Color-coded grade badges (A-E) using conditional styling based on grade prop
  - Styled with styled-components using CSS-in-JS approach
  - Hover animations and smooth transitions for interactive elements

#### StudentForm.jsx
- **Purpose**: Modal form for adding/editing student data
- **Key Features**:
  - Modal overlay with backdrop blur and click-outside-to-close functionality
  - Form fields for name, NIM, UTS, UAS, and assignment scores with proper labeling
  - Input validation with number constraints (0-100) and step values (0.01)
  - Responsive design for mobile devices with adjusted padding and max-width
  - Pre-populates data when editing existing students using useEffect and initialData prop
  - Form submission with data type conversion (parseFloat for scores)
  - Close button with X icon from Lucide React and Save button with Save icon
  - Styled with glassmorphism effects using styled-components
  - Form validation with required fields and proper form handling
  - Dynamic title based on edit/add mode

#### StudentTable.jsx
- **Purpose**: Table component for displaying student data
- **Key Features**:
  - Responsive table with mobile optimization using CSS media queries
  - Displays student name, NIM, UTS, UAS, assignment scores, final score, and grade
  - Action buttons for edit and delete operations with Edit and Trash2 icons from Lucide React
  - Grade badges with color coding (A-E) using conditional styling
  - Mobile-specific layout showing scores in a grid format for better readability
  - Hover effects and smooth transitions on table rows
  - Uses styled-components for CSS-in-JS styling
  - Desktop-only columns that hide on mobile devices
  - Additional mobile row for displaying scores in a compact grid
  - Proper table structure with thead and tbody

#### StatsCard.jsx
- **Purpose**: Statistics card component for grade summaries
- **Key Features**:
  - Glassmorphism design with backdrop blur and border effects
  - Displays icon, title, and value in a vertical flex layout
  - Responsive padding and font sizes with mobile adjustments
  - Flexible layout for various statistics using props (icon, title, value)
  - Styled with styled-components using CSS-in-JS approach
  - Header section with icon and title, value displayed prominently below
  - Color styling with semi-transparent white text for title

#### GradeChart.jsx
- **Purpose**: Chart component for visualizing student grades
- **Key Features**:
  - Bar chart using Recharts library (BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer)
  - Displays grade distribution (A-E) with color-coded bars using Cell components
  - Responsive container that adapts to screen size with height adjustments for mobile
  - Custom tooltip with dark theme styling and backdrop blur effects
  - Cartesian grid with subtle opacity for better readability in dark theme
  - Transforms grade distribution data from object to array format using Object.entries
  - Uses predefined color scheme for each grade (A-E) defined in COLORS object
  - Styled with styled-components for responsive height adjustments
  - White stroke colors for axes to match dark theme


