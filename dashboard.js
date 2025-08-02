// Función para obtener datos del usuario desde localStorage
function getUserData() {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
}

// Función para mostrar datos del usuario
function displayUserData() {
    const userData = getUserData();
    if (userData) {
        document.getElementById('userName').textContent = userData.name || 'Usuario';
        document.getElementById('userEmail').textContent = userData.email || 'usuario@ejemplo.com';
    }
}

// Función de logout
function logout() {
    // Mostrar confirmación
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        // Limpiar datos del usuario
        localStorage.removeItem('userData');
        
        // Redirigir al login
        window.location.href = 'index.html';
    }
}

// Función para manejar la navegación del sidebar
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item a');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remover clase active de todos los items
            navItems.forEach(nav => nav.parentElement.classList.remove('active'));
            
            // Agregar clase active al item clickeado
            item.parentElement.classList.add('active');
            
            // Aquí puedes agregar lógica para cambiar el contenido
            const section = item.getAttribute('href').substring(1);
            showSection(section);
        });
    });
}

// Función para mostrar diferentes secciones
function showSection(section) {
    const mainContent = document.querySelector('.main-content');
    
    switch(section) {
        case 'dashboard':
            // Ya estamos en dashboard
            break;
        case 'profile':
            showProfileSection();
            break;
        case 'settings':
            showSettingsSection();
            break;
        case 'messages':
            showMessagesSection();
            break;
        case 'analytics':
            showAnalyticsSection();
            break;
    }
}

// Funciones para diferentes secciones
function showProfileSection() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="content-header">
            <h1>Mi Perfil</h1>
            <p>Gestiona tu información personal</p>
        </div>
        <div style="background: white; border-radius: 15px; padding: 25px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2>Información Personal</h2>
            <p>Aquí puedes editar tu perfil...</p>
        </div>
    `;
}

function showSettingsSection() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="content-header">
            <h1>Configuración</h1>
            <p>Personaliza tu experiencia</p>
        </div>
        <div style="background: white; border-radius: 15px; padding: 25px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2>Preferencias</h2>
            <p>Aquí puedes cambiar la configuración...</p>
        </div>
    `;
}

function showMessagesSection() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="content-header">
            <h1>Mensajes</h1>
            <p>Gestiona tus comunicaciones</p>
        </div>
        <div style="background: white; border-radius: 15px; padding: 25px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2>Bandeja de Entrada</h2>
            <p>Aquí puedes ver tus mensajes...</p>
        </div>
    `;
}

function showAnalyticsSection() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="content-header">
            <h1>Analíticas</h1>
            <p>Visualiza tus datos</p>
        </div>
        <div style="background: white; border-radius: 15px; padding: 25px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2>Gráficos y Estadísticas</h2>
            <p>Aquí puedes ver tus analíticas...</p>
        </div>
    `;
}

// Función para manejar las acciones rápidas
function setupQuickActions() {
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const action = button.querySelector('span').textContent;
            alert(`Acción: ${action}\nEsta funcionalidad está en desarrollo.`);
        });
    });
}

// Función para animar las tarjetas de estadísticas
function animateStats() {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 100);
    });
}

// Función para verificar si el usuario está autenticado
function checkAuth() {
    const userData = getUserData();
    if (!userData) {
        // Si no hay datos de usuario, redirigir al login
        window.location.href = 'index.html';
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Verificar autenticación
    checkAuth();
    
    // Mostrar datos del usuario
    displayUserData();
    
    // Configurar navegación
    setupNavigation();
    
    // Configurar acciones rápidas
    setupQuickActions();
    
    // Animar estadísticas
    setTimeout(() => {
        animateStats();
    }, 500);
    
    // Mostrar mensaje de bienvenida
    setTimeout(() => {
        const userData = getUserData();
        if (userData) {
            alert(`¡Bienvenido de vuelta, ${userData.name}!`);
        }
    }, 1000);
});

// Función para manejar el teclado (Escape para logout)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        logout();
    }
}); 