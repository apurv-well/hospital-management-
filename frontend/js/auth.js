// Check authentication state and update UI
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    
    const authLinksDiv = document.getElementById('auth-links');
    
    if (token && user && authLinksDiv) {
        // User is logged in
        let dashboardUrl = 'dashboard-patient.html';
        if (user.role === 'admin') dashboardUrl = 'dashboard-admin.html';
        if (user.role === 'doctor') dashboardUrl = 'dashboard-doctor.html';
        
        authLinksDiv.innerHTML = `
            <span style="color: white; margin-right: 15px;">Welcome, ${user.name}</span>
            <a href="${dashboardUrl}">Dashboard</a>
            <a href="#" id="logoutBtn" style="background: rgba(255,255,255,0.2);">Logout</a>
        `;
        
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        });
    }
});

// Protect dashboard routes
function protectRoute(allowedRoles) {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!token || !user) {
        window.location.href = 'login.html';
        return;
    }
    
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        alert('Unauthorized access');
        window.location.href = 'index.html';
    }
}
