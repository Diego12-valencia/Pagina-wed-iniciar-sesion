// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegisterBtn = document.getElementById('showRegister');
const showLoginBtn = document.getElementById('showLogin');
const notification = document.getElementById('notification');

// Función para mostrar notificaciones
function showNotification(message, type = 'success') {
    const notificationEl = document.getElementById('notification');
    const messageEl = notificationEl.querySelector('.notification-message');
    
    notificationEl.className = `notification ${type}`;
    messageEl.textContent = message;
    
    notificationEl.classList.add('show');
    
    setTimeout(() => {
        notificationEl.classList.remove('show');
    }, 4000);
}

// Función para alternar entre formularios
function toggleForms() {
    loginForm.classList.toggle('hidden');
    registerForm.classList.toggle('hidden');
}

// Event listeners para alternar formularios
showRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleForms();
});

showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleForms();
});

// Función para mostrar/ocultar contraseñas
function setupPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const input = button.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            
            // Cambiar el ícono
            button.classList.toggle('fa-eye');
            button.classList.toggle('fa-eye-slash');
        });
    });
}

// Validación de formularios
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    // Mínimo 8 caracteres, al menos una letra y un número
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
}

function validateName(name) {
    return name.trim().length >= 2;
}

// Manejo del formulario de login
document.getElementById('login').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validaciones
    if (!email || !password) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Por favor, ingresa un email válido', 'error');
        return;
    }
    
    if (!validatePassword(password)) {
        showNotification('La contraseña debe tener al menos 8 caracteres, una letra y un número', 'error');
        return;
    }
    
    // Simular proceso de login
    showNotification('Iniciando sesión...', 'success');
    
    // Aquí normalmente harías una petición al servidor
    setTimeout(() => {
        showNotification('¡Inicio de sesión exitoso!', 'success');
        
        // Guardar datos del usuario en localStorage
        const userData = {
            name: email.split('@')[0], // Usar parte del email como nombre
            email: email,
            loginTime: new Date().toISOString()
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Limpiar formulario
        document.getElementById('login').reset();
        
        // Redirigir al dashboard
        setTimeout(() => {
            showNotification('Redirigiendo al dashboard...', 'success');
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 1500);
});

// Manejo del formulario de registro
document.getElementById('register').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validaciones
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    if (!validateName(name)) {
        showNotification('El nombre debe tener al menos 2 caracteres', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Por favor, ingresa un email válido', 'error');
        return;
    }
    
    if (!validatePassword(password)) {
        showNotification('La contraseña debe tener al menos 8 caracteres, una letra y un número', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showNotification('Debes aceptar los términos y condiciones', 'error');
        return;
    }
    
    // Simular proceso de registro
    showNotification('Creando cuenta...', 'success');
    
    // Aquí normalmente harías una petición al servidor
    setTimeout(() => {
        showNotification('¡Cuenta creada exitosamente!', 'success');
        
        // Guardar datos del usuario en localStorage
        const userData = {
            name: name,
            email: email,
            registerTime: new Date().toISOString()
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Limpiar formulario
        document.getElementById('register').reset();
        
        // Redirigir al dashboard
        setTimeout(() => {
            showNotification('Redirigiendo al dashboard...', 'success');
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 1500);
});

// Manejo de botones sociales
document.querySelectorAll('.social-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const provider = button.classList.contains('google') ? 'Google' : 'Facebook';
        showNotification(`Iniciando sesión con ${provider}...`, 'success');
        
        // Simular proceso de autenticación social
        setTimeout(() => {
            showNotification(`¡Inicio de sesión con ${provider} exitoso!`, 'success');
            
            // Guardar datos del usuario social
            const userData = {
                name: `Usuario ${provider}`,
                email: `usuario@${provider.toLowerCase()}.com`,
                provider: provider,
                loginTime: new Date().toISOString()
            };
            localStorage.setItem('userData', JSON.stringify(userData));
            
            // Redirigir al dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }, 2000);
    });
});

// Manejo del enlace "Olvidé mi contraseña"
document.querySelector('.forgot-password').addEventListener('click', (e) => {
    e.preventDefault();
    showNotification('Enviando enlace de recuperación...', 'success');
    
    setTimeout(() => {
        showNotification('Se ha enviado un enlace de recuperación a tu email', 'success');
    }, 1500);
});

// Función para animar los campos de entrada
function setupInputAnimations() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'scale(1)';
        });
    });
}

// Función para agregar efectos de carga a los botones
function setupButtonEffects() {
    const submitButtons = document.querySelectorAll('.btn-submit');
    
    submitButtons.forEach(button => {
        button.addEventListener('click', () => {
            const originalText = button.textContent;
            button.textContent = 'Procesando...';
            button.disabled = true;
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 2000);
        });
    });
}

// Función para validación en tiempo real
function setupRealTimeValidation() {
    const inputs = document.querySelectorAll('input[type="email"], input[type="password"]');
    
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const field = input.parentElement;
            
            if (input.type === 'email' && input.value) {
                if (validateEmail(input.value)) {
                    field.style.borderColor = '#28a745';
                } else {
                    field.style.borderColor = '#dc3545';
                }
            } else if (input.type === 'password' && input.value) {
                if (validatePassword(input.value)) {
                    field.style.borderColor = '#28a745';
                } else {
                    field.style.borderColor = '#dc3545';
                }
            } else {
                field.style.borderColor = 'transparent';
            }
        });
    });
}

// Función para confirmar contraseña en tiempo real
function setupPasswordConfirmation() {
    const passwordInput = document.getElementById('registerPassword');
    const confirmInput = document.getElementById('confirmPassword');
    
    confirmInput.addEventListener('input', () => {
        const confirmField = confirmInput.parentElement;
        
        if (confirmInput.value && passwordInput.value) {
            if (confirmInput.value === passwordInput.value) {
                confirmField.style.borderColor = '#28a745';
            } else {
                confirmField.style.borderColor = '#dc3545';
            }
        } else {
            confirmField.style.borderColor = 'transparent';
        }
    });
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    setupPasswordToggles();
    setupInputAnimations();
    setupButtonEffects();
    setupRealTimeValidation();
    setupPasswordConfirmation();
    
    // Mostrar mensaje de bienvenida
    setTimeout(() => {
        showNotification('¡Bienvenido! Completa el formulario para continuar', 'success');
    }, 1000);
});

// Función para manejar el teclado (Enter para enviar formularios)
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        const form = activeElement.closest('form');
        
        if (form) {
            e.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
    }
});

// Función para limpiar notificaciones al hacer clic
notification.addEventListener('click', () => {
    notification.classList.remove('show');
});

// Función para agregar efectos de hover a los checkboxes
function setupCheckboxEffects() {
    const checkboxes = document.querySelectorAll('.checkbox-container');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('mouseenter', () => {
            const checkmark = checkbox.querySelector('.checkmark');
            checkmark.style.transform = 'scale(1.1)';
        });
        
        checkbox.addEventListener('mouseleave', () => {
            const checkmark = checkbox.querySelector('.checkmark');
            checkmark.style.transform = 'scale(1)';
        });
    });
}

// Inicializar efectos de checkbox
document.addEventListener('DOMContentLoaded', () => {
    setupCheckboxEffects();
}); 