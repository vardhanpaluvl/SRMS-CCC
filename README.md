# 🎓 Student Report Management System (SRMS)

A modern, feature-rich Student Report Management System with a stunning glassmorphic UI design. Built entirely with vanilla HTML, CSS, and JavaScript, utilizing localStorage for data persistence.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🔐 Authentication System
- **OTP-based Login** - Secure 6-digit OTP authentication for all user roles
- **Role-based Access Control** - Separate portals for Admin, Teacher, Student, and Parent
- **Session Management** - Secure session handling with logout functionality

### 👨‍💼 Admin Portal (Blue Theme)
- **Dashboard** - Overview of all students, teachers, parents, and classes
- **Student Management** - Full CRUD operations for student records
- **Teacher Management** - Add, edit, and manage teacher accounts
- **Parent Management** - Manage parent accounts and student associations
- **Class Management** - Create and manage classes with student enrollments
- **Report Generation** - Comprehensive academic reports

### 👨‍🏫 Teacher Portal (Orange Theme)
- **My Classes** - View assigned classes and students
- **Attendance Tracking** - Mark and manage student attendance
- **Grade Management** - Enter and update student marks
- **Student Reports** - Generate individual student performance reports

### 👨‍🎓 Student Portal (Purple Theme)
- **Personal Dashboard** - View profile and academic information
- **Attendance History** - Track attendance records
- **Grades & Marks** - View marks across all subjects
- **Performance Analytics** - Visual representation of academic progress

### 👨‍👩‍👧 Parent Portal (Green Theme)
- **Child Monitoring** - View linked student's information
- **Attendance Overview** - Monitor child's attendance
- **Academic Performance** - Track child's grades and progress
- **Reports** - Access detailed performance reports

### 🎨 UI/UX Features
- **Glassmorphic Design** - Modern frosted glass effect with smooth gradients
- **Responsive Layout** - Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations** - Elegant transitions and micro-interactions
- **Dark/Light Themes** - Role-specific color schemes for better user experience
- **Interactive Charts** - Visual data representation (if applicable)

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No server required - runs entirely in the browser!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vardhanpaluvl/SRMS-CCC.git
   cd SRMS-CCC
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local development server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```

3. **Access the application**
   - Navigate to `http://localhost:8000` (if using a server)
   - Or directly open `index.html` in your browser

## 🔑 Default Login Credentials

### Admin
- **User ID**: `863965`
- **Password**: `2006`

### Teacher
- Create teacher accounts through the Admin portal
- Default OTP for demo: Check console or use the generated OTP

### Student
- Student IDs are auto-generated when created by Admin
- Default demo student credentials available in the system

### Parent
- Parent IDs are linked to student IDs
- Access granted through student association

## 📁 Project Structure

```
SRMS-CCC/
├── index.html          # Main login page
├── admin.html          # Admin portal interface
├── teacher.html        # Teacher portal interface
├── student.html        # Student portal interface
├── parent.html         # Parent portal interface
├── app.js              # Core application logic
├── styles.css          # Glassmorphic UI styles
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation
```

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: Browser localStorage
- **Design**: Custom Glassmorphic UI
- **Icons**: Unicode/Emoji (or your icon library)
- **Fonts**: System fonts / Google Fonts

## 💾 Data Management

All data is stored locally in the browser's localStorage:
- **Students Data** - Student profiles, academic records
- **Teachers Data** - Teacher profiles and assignments
- **Parents Data** - Parent profiles and child associations
- **Classes Data** - Class information and enrollments
- **Attendance Data** - Daily attendance records
- **Marks Data** - Subject-wise marks and grades
- **Sessions** - Active user sessions

> **Note**: Data persists in the browser. Clearing browser data will remove all records.

## 🎯 Usage

1. **First Time Setup**
   - Open the application
   - Login as Admin using default credentials
   - Add teachers, students, and parents through the Admin portal

2. **Admin Operations**
   - Create and manage all user accounts
   - Assign teachers to classes
   - Enroll students in classes
   - Link parents to students
   - Generate comprehensive reports

3. **Teacher Operations**
   - View assigned classes
   - Mark daily attendance
   - Enter student marks/grades
   - Generate student reports

4. **Student/Parent Access**
   - View attendance records
   - Check academic performance
   - Access reports and analytics

## 🌟 Key Highlights

- ✅ **100% Frontend** - No backend required
- ✅ **Zero Dependencies** - Pure vanilla JavaScript
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **Modern UI** - Glassmorphic design with smooth animations
- ✅ **Role-based Access** - Secure portal separation
- ✅ **Data Persistence** - localStorage integration
- ✅ **Easy Setup** - Just open and run

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Vardhan Paluvai**
- GitHub: [@vardhanpaluvl](https://github.com/vardhanpaluvl)
- Email: vardhana_paluvai@srmap.edu.in

## 🙏 Acknowledgments

- Inspired by modern education management systems
- Glassmorphic UI design trends
- Built as a project for educational purposes

## 📞 Support

For support, email vardhana_paluvai@srmap.edu.in or open an issue in the GitHub repository.

---

**Made with ❤️ by Vardhan Paluvai**
