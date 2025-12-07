// ==================== DATA MANAGEMENT ====================
class DataManager {
    constructor() {
        this.initializeData();
    }

    initializeData() {
        // Initialize admin if not exists
        if (!localStorage.getItem('admin')) {
            const admin = {
                id: '12136',
                password: '2006',
                mobile: '8639654365',
                email: 'pvrr@gmail.com',
                name: 'Admin'
            };
            localStorage.setItem('admin', JSON.stringify(admin));
        }

        // Initialize teachers array if not exists
        if (!localStorage.getItem('teachers')) {
            const teachers = [
                {
                    id: 'T1',
                    password: '1',
                    name: 'Dr. Priya Verma',
                    email: 'priya@srms.edu',
                    mobile: '9876543200',
                    subject: 'Computer Science',
                    department: 'CSE'
                }
            ];
            localStorage.setItem('teachers', JSON.stringify(teachers));
        }

        // Initialize sample students if not exists
        if (!localStorage.getItem('students')) {
            const students = [
                {
                    rollNo: 'CS2021001',
                    password: 'student123',
                    name: 'Raj Kumar',
                    dob: '2003-05-15',
                    mobile: '9876543210',
                    branch: 'Computer Science',
                    degreeType: 'B.Tech',
                    currentSemester: 6,
                    cgpa: 8.5,
                    club: 'Coding Club',
                    fatherName: 'Ramesh Kumar',
                    motherName: 'Sita Devi',
                    parentMobile: '9876543211',
                    feesPaid: true,
                    totalFees: 400000,
                    feesPaidAmount: 400000,
                    feesBalance: 0,
                    attendance: 82,
                    feeHistory: [
                        { date: '2024-08-10', amount: 200000, method: 'Bank Transfer', semester: 1, receiptNo: 'RCP001' },
                        { date: '2024-12-05', amount: 200000, method: 'Online Payment', semester: 2, receiptNo: 'RCP002' }
                    ],
                    marks: {
                        subjects: [
                            { name: 'Data Structures', code: 'CS301', midTerm: 35, semester: 68, total: 103, grade: 'A+' },
                            { name: 'DBMS', code: 'CS302', midTerm: 38, semester: 72, total: 110, grade: 'A+' },
                            { name: 'Operating Systems', code: 'CS303', midTerm: 32, semester: 65, total: 97, grade: 'A' }
                        ],
                        totalMarks: 310,
                        percentage: 86.1,
                        overallGrade: 'A'
                    }
                },
                {
                    rollNo: 'EC2021015',
                    password: 'student123',
                    name: 'Priya Sharma',
                    dob: '2003-08-22',
                    mobile: '9876543220',
                    branch: 'Electronics',
                    degreeType: 'B.Tech',
                    currentSemester: 6,
                    cgpa: 9.2,
                    club: 'Robotics Club',
                    fatherName: 'Suresh Sharma',
                    motherName: 'Anjali Sharma',
                    parentMobile: '9876543221',
                    feesPaid: false,
                    totalFees: 400000,
                    feesPaidAmount: 150000,
                    feesBalance: 250000,
                    attendance: 68,
                    feeHistory: [
                        { date: '2024-08-15', amount: 150000, method: 'Cash', semester: 1, receiptNo: 'RCP003' }
                    ],
                    marks: {
                        subjects: [
                            { name: 'Circuit Theory', code: 'EC301', midTerm: 37, semester: 70, total: 107, grade: 'A+' },
                            { name: 'Digital Electronics', code: 'EC302', midTerm: 30, semester: 58, total: 88, grade: 'A' }
                        ],
                        totalMarks: 195,
                        percentage: 81.3,
                        overallGrade: 'A'
                    }
                }
            ];
            localStorage.setItem('students', JSON.stringify(students));
        }

        // Initialize tickets if not exists
        if (!localStorage.getItem('tickets')) {
            localStorage.setItem('tickets', JSON.stringify([]));
        }

        // Initialize OTP store
        if (!localStorage.getItem('otpStore')) {
            localStorage.setItem('otpStore', JSON.stringify({}));
        }
    }

    // Student methods
    getStudents() {
        return JSON.parse(localStorage.getItem('students') || '[]');
    }

    getStudentByRollNo(rollNo) {
        const students = this.getStudents();
        return students.find(s => s.rollNo === rollNo);
    }

    getStudentByParentMobile(mobile) {
        const students = this.getStudents();
        return students.find(s => s.parentMobile === mobile);
    }

    addStudent(student) {
        const students = this.getStudents();
        students.push(student);
        localStorage.setItem('students', JSON.stringify(students));
    }

    updateStudent(rollNo, updatedData) {
        const students = this.getStudents();
        const index = students.findIndex(s => s.rollNo === rollNo);
        if (index !== -1) {
            students[index] = { ...students[index], ...updatedData };
            localStorage.setItem('students', JSON.stringify(students));
            return true;
        }
        return false;
    }

    deleteStudent(rollNo) {
        let students = this.getStudents();
        students = students.filter(s => s.rollNo !== rollNo);
        localStorage.setItem('students', JSON.stringify(students));
    }

    // Admin methods
    getAdmin() {
        return JSON.parse(localStorage.getItem('admin'));
    }

    // Teacher methods
    getTeachers() {
        return JSON.parse(localStorage.getItem('teachers') || '[]');
    }

    getTeacherById(id) {
        const teachers = this.getTeachers();
        return teachers.find(t => t.id === id);
    }

    addTeacher(teacher) {
        const teachers = this.getTeachers();
        teachers.push(teacher);
        localStorage.setItem('teachers', JSON.stringify(teachers));
    }

    updateTeacher(id, updatedData) {
        const teachers = this.getTeachers();
        const index = teachers.findIndex(t => t.id === id);
        if (index !== -1) {
            teachers[index] = { ...teachers[index], ...updatedData };
            localStorage.setItem('teachers', JSON.stringify(teachers));
            return true;
        }
        return false;
    }

    deleteTeacher(id) {
        let teachers = this.getTeachers();
        teachers = teachers.filter(t => t.id !== id);
        localStorage.setItem('teachers', JSON.stringify(teachers));
    }

    // Marks methods
    addMarks(rollNo, subject) {
        const student = this.getStudentByRollNo(rollNo);
        if (!student) return false;

        if (!student.marks) {
            student.marks = { subjects: [], totalMarks: 0, percentage: 0, overallGrade: 'F' };
        }

        // Add or update subject
        const existingIndex = student.marks.subjects.findIndex(s => s.code === subject.code);
        if (existingIndex !== -1) {
            student.marks.subjects[existingIndex] = subject;
        } else {
            student.marks.subjects.push(subject);
        }

        // Recalculate totals
        this.calculateStudentMarks(rollNo);
        return true;
    }

    calculateStudentMarks(rollNo) {
        const student = this.getStudentByRollNo(rollNo);
        if (!student || !student.marks) return;

        const totalMarks = student.marks.subjects.reduce((sum, s) => sum + s.total, 0);
        const maxMarks = student.marks.subjects.length * 120; // Each subject: 40 mid + 60 sem = 100 total (but we calculate on 120 for percentage)
        const percentage = maxMarks > 0 ? ((totalMarks / (student.marks.subjects.length * 120)) * 100).toFixed(1) : 0;

        student.marks.totalMarks = totalMarks;
        student.marks.percentage = parseFloat(percentage);
        student.marks.overallGrade = this.calculateGrade(percentage);

        this.updateStudent(rollNo, student);
    }

    calculateGrade(percentage) {
        if (percentage >= 90) return 'A+';
        if (percentage >= 80) return 'A';
        if (percentage >= 70) return 'B+';
        if (percentage >= 60) return 'B';
        if (percentage >= 50) return 'C';
        if (percentage >= 40) return 'D';
        return 'F';
    }

    calculateSubjectGrade(total) {
        if (total >= 108) return 'A+';  // 90% of 120
        if (total >= 96) return 'A';    // 80% of 120
        if (total >= 84) return 'B+';   // 70% of 120
        if (total >= 72) return 'B';    // 60% of 120
        if (total >= 60) return 'C';    // 50% of 120
        if (total >= 48) return 'D';    // 40% of 120
        return 'F';
    }

    // Fee management methods
    addFeePayment(rollNo, payment) {
        const student = this.getStudentByRollNo(rollNo);
        if (!student) return false;

        if (!student.feeHistory) {
            student.feeHistory = [];
        }

        // Add payment to history
        const paymentRecord = {
            date: payment.date || new Date().toISOString().split('T')[0],
            amount: payment.amount,
            method: payment.method,
            semester: payment.semester || student.currentSemester,
            receiptNo: payment.receiptNo || 'RCP' + Date.now()
        };

        student.feeHistory.push(paymentRecord);

        // Update totals
        student.feesPaidAmount = (student.feesPaidAmount || 0) + payment.amount;
        student.feesBalance = (student.totalFees || 400000) - student.feesPaidAmount;
        student.feesPaid = student.feesBalance <= 0;

        this.updateStudent(rollNo, student);
        return paymentRecord;
    }

    getAllFeeHistory() {
        const students = this.getStudents();
        const allHistory = [];

        students.forEach(student => {
            if (student.feeHistory && student.feeHistory.length > 0) {
                student.feeHistory.forEach(payment => {
                    allHistory.push({
                        ...payment,
                        studentName: student.name,
                        rollNo: student.rollNo,
                        branch: student.branch
                    });
                });
            }
        });

        // Sort by date descending
        return allHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // Ticket methods
    getTickets() {
        return JSON.parse(localStorage.getItem('tickets') || '[]');
    }

    addTicket(ticket) {
        const tickets = this.getTickets();
        tickets.push({
            ...ticket,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            status: 'open'
        });
        localStorage.setItem('tickets', JSON.stringify(tickets));
    }

    updateTicketStatus(ticketId, status) {
        const tickets = this.getTickets();
        const index = tickets.findIndex(t => t.id === ticketId);
        if (index !== -1) {
            tickets[index].status = status;
            localStorage.setItem('tickets', JSON.stringify(tickets));
        }
    }

    // OTP methods
    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    saveOTP(mobile, otp) {
        const otpStore = JSON.parse(localStorage.getItem('otpStore') || '{}');
        otpStore[mobile] = {
            code: otp,
            expiry: Date.now() + 5 * 60 * 1000 // 5 minutes
        };
        localStorage.setItem('otpStore', JSON.stringify(otpStore));
    }

    verifyOTP(mobile, otp) {
        const otpStore = JSON.parse(localStorage.getItem('otpStore') || '{}');
        const stored = otpStore[mobile];

        if (!stored) return false;
        if (Date.now() > stored.expiry) {
            delete otpStore[mobile];
            localStorage.setItem('otpStore', JSON.stringify(otpStore));
            return false;
        }

        if (stored.code === otp) {
            delete otpStore[mobile];
            localStorage.setItem('otpStore', JSON.stringify(otpStore));
            return true;
        }

        return false;
    }
}

// ==================== SESSION MANAGEMENT ====================
class SessionManager {
    static setSession(type, data) {
        sessionStorage.setItem('userType', type);
        sessionStorage.setItem('userData', JSON.stringify(data));
    }

    static getSession() {
        return {
            type: sessionStorage.getItem('userType'),
            data: JSON.parse(sessionStorage.getItem('userData') || 'null')
        };
    }

    static clearSession() {
        sessionStorage.removeItem('userType');
        sessionStorage.removeItem('userData');
    }

    static isLoggedIn() {
        return sessionStorage.getItem('userType') !== null;
    }
}

// ==================== UI UTILITIES ====================
class UIUtils {
    static showAlert(message, type = 'info') {
        const alert = document.getElementById('alert');
        if (!alert) return;

        alert.className = `alert alert-${type} active`;
        alert.textContent = message;

        setTimeout(() => {
            alert.classList.remove('active');
        }, 4000);
    }

    static showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    }

    static hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }

    static formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    }

    static formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    }
}

// ==================== GLOBAL INSTANCE ====================
const dataManager = new DataManager();

// ==================== AUTHENTICATION ====================
function handleLogin(event) {
    event.preventDefault();

    const userType = document.querySelector('.role-btn.active')?.dataset.role;
    if (!userType) {
        UIUtils.showAlert('Please select a user type', 'error');
        return;
    }

    if (userType === 'student') {
        loginStudent();
    } else if (userType === 'parent') {
        loginParent();
    } else if (userType === 'admin') {
        loginAdmin();
    } else if (userType === 'teacher') {
        loginTeacher();
    }
}

function loginStudent() {
    const rollNo = document.getElementById('rollNo')?.value;
    const password = document.getElementById('password')?.value;

    if (!rollNo || !password) {
        UIUtils.showAlert('Please enter roll number and password', 'error');
        return;
    }

    const student = dataManager.getStudentByRollNo(rollNo);

    if (!student) {
        UIUtils.showAlert('Invalid roll number', 'error');
        return;
    }

    if (student.password !== password) {
        UIUtils.showAlert('Incorrect password', 'error');
        return;
    }

    SessionManager.setSession('student', student);
    window.location.href = 'student.html';
}

function loginParent() {
    const mobile = document.getElementById('mobile')?.value;

    if (!mobile) {
        UIUtils.showAlert('Please enter mobile number', 'error');
        return;
    }

    const student = dataManager.getStudentByParentMobile(mobile);

    if (!student) {
        UIUtils.showAlert('Mobile number not found in records', 'error');
        return;
    }

    // Generate and save OTP
    const otp = dataManager.generateOTP();
    dataManager.saveOTP(mobile, otp);

    // Store mobile in session for resend
    sessionStorage.setItem('parentMobile', mobile);

    // Show OTP (in real app, this would be sent via SMS)
    console.log('OTP for', mobile, ':', otp);
    alert(`OTP sent to ${mobile}\n\nFor demo: Your OTP is ${otp}`);

    // Show OTP input
    document.getElementById('otpSection').style.display = 'block';
    document.getElementById('sendOtpBtn').style.display = 'none';
}

function resendParentOTP() {
    const mobile = sessionStorage.getItem('parentMobile');

    if (!mobile) {
        UIUtils.showAlert('Please enter mobile number first', 'error');
        return;
    }

    // Generate and save new OTP
    const otp = dataManager.generateOTP();
    dataManager.saveOTP(mobile, otp);

    console.log('Resent OTP for', mobile, ':', otp);
    alert(`OTP resent to ${mobile}\n\nFor demo: Your OTP is ${otp}`);
    UIUtils.showAlert('OTP has been resent to your mobile number', 'success');
}

function requestStudentAccess() {
    const rollNo = document.getElementById('rollNo')?.value;
    const name = prompt('Please enter your full name:');

    if (!name) {
        UIUtils.showAlert('Name is required to request access', 'error');
        return;
    }

    const mobile = prompt('Please enter your mobile number:');
    if (!mobile || mobile.length !== 10) {
        UIUtils.showAlert('Please enter a valid 10-digit mobile number', 'error');
        return;
    }

    // Create access request ticket
    dataManager.addTicket({
        type: 'access-request',
        rollNo: rollNo || 'N/A',
        name: name,
        mobile: mobile,
        subject: 'New Student Access Request',
        message: `New student requesting access to portal.\n\nName: ${name}\nRoll No: ${rollNo || 'Not provided'}\nMobile: ${mobile}`
    });

    UIUtils.showAlert('Access request submitted successfully! Admin will review and contact you soon.', 'success');

    // Clear form
    if (document.getElementById('rollNo')) {
        document.getElementById('rollNo').value = '';
    }
    if (document.getElementById('password')) {
        document.getElementById('password').value = '';
    }
}

function verifyParentOTP() {
    const mobile = document.getElementById('mobile')?.value;
    const otp = document.getElementById('otp')?.value;

    if (!otp) {
        UIUtils.showAlert('Please enter OTP', 'error');
        return;
    }

    if (dataManager.verifyOTP(mobile, otp)) {
        const student = dataManager.getStudentByParentMobile(mobile);
        SessionManager.setSession('parent', { mobile, student });
        window.location.href = 'parent.html';
    } else {
        UIUtils.showAlert('Invalid or expired OTP', 'error');
    }
}

function loginAdmin() {
    const adminId = document.getElementById('adminId')?.value;
    const password = document.getElementById('adminPassword')?.value;

    if (!adminId || !password) {
        UIUtils.showAlert('Please enter admin ID and password', 'error');
        return;
    }

    const admin = dataManager.getAdmin();

    if (admin.id !== adminId || admin.password !== password) {
        UIUtils.showAlert('Invalid admin credentials', 'error');
        return;
    }

    SessionManager.setSession('admin', admin);
    window.location.href = 'admin.html';
}

function loginTeacher() {
    const teacherId = document.getElementById('teacherId')?.value;
    const password = document.getElementById('teacherPassword')?.value;

    if (!teacherId || !password) {
        UIUtils.showAlert('Please enter teacher ID and password', 'error');
        return;
    }

    const teacher = dataManager.getTeacherById(teacherId);

    if (!teacher || teacher.password !== password) {
        UIUtils.showAlert('Invalid teacher credentials', 'error');
        return;
    }

    SessionManager.setSession('teacher', teacher);
    window.location.href = 'teacher.html';
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        SessionManager.clearSession();
        window.location.href = 'index.html';
    }
}

// ==================== ROLE SELECTION ====================
function selectRole(role) {
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    event.target.closest('.role-btn').classList.add('active');

    // Show appropriate form fields
    const formContainer = document.getElementById('loginFormContainer');

    if (role === 'student') {
        formContainer.innerHTML = `
            <div class="form-group">
                <label>Roll Number</label>
                <input type="text" id="rollNo" placeholder="Enter your roll number" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" id="password" placeholder="Enter your password" required>
            </div>
            <button type="submit" class="btn btn-primary">
                <span>Login as Student</span>
            </button>
            <div style="margin-top: 15px; text-align: center;">
                <a href="#" onclick="event.preventDefault(); requestStudentAccess();" style="color: var(--student-primary); text-decoration: none; font-size: 0.9rem; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.7'" onmouseout="this.style.opacity='1'">
                    🆕 New Student? Request Access
                </a>
            </div>
        `;
    } else if (role === 'parent') {
        formContainer.innerHTML = `
            <div class="form-group">
                <label>Parent Mobile Number</label>
                <input type="tel" id="mobile" placeholder="Enter mobile number" required>
            </div>
            <button type="button" id="sendOtpBtn" class="btn btn-primary" onclick="loginParent()">
                <span>Send OTP</span>
            </button>
            <div id="otpSection" style="display: none;">
                <div class="form-group">
                    <label>Enter OTP</label>
                    <input type="text" id="otp" placeholder="Enter 6-digit OTP" maxlength="6" required>
                </div>
                <button type="button" class="btn btn-primary" onclick="verifyParentOTP()">
                    <span>Verify & Login</span>
                </button>
                <div style="margin-top: 15px; text-align: center;">
                    <a href="#" onclick="event.preventDefault(); resendParentOTP();" style="color: var(--parent-primary); text-decoration: none; font-size: 0.9rem; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.7'" onmouseout="this.style.opacity='1'">
                        🔄 Resend OTP
                    </a>
                </div>
            </div>
        `;
    } else if (role === 'admin') {
        formContainer.innerHTML = `
            <div class="form-group">
                <label>Admin ID</label>
                <input type="text" id="adminId" placeholder="Enter admin ID" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" id="adminPassword" placeholder="Enter password" required>
            </div>
            <button type="submit" class="btn btn-primary">
                <span>Login as Admin</span>
            </button>
        `;
    } else if (role === 'teacher') {
        formContainer.innerHTML = `
            <div class="form-group">
                <label>Teacher ID</label>
                <input type="text" id="teacherId" placeholder="Enter teacher ID" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" id="teacherPassword" placeholder="Enter password" required>
            </div>
            <button type="submit" class="btn btn-primary">
                <span>Login as Teacher</span>
            </button>
        `;
    }
}
