  class LoginSystem {
            constructor() {
                this.form = document.getElementById('loginForm');
                this.loginBtn = document.getElementById('loginBtn');
                this.loginBtnText = document.getElementById('loginBtnText');
                this.alertMessage = document.getElementById('alertMessage');
                
                this.initializeEventListeners();
                this.loadRememberedCredentials();
            }

            initializeEventListeners() {
                this.form.addEventListener('submit', (e) => this.handleLogin(e));
                
                // Clear errors on input
                document.getElementById('usuario').addEventListener('input', () => {
                    this.clearError('usuario');
                });
                
                document.getElementById('password').addEventListener('input', () => {
                    this.clearError('password');
                });

                // Help links
                document.getElementById('forgotPassword').addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showAlert('Por favor contacta al administrador del sistema para restablecer tu contraseña.', 'error');
                });

                document.getElementById('registroLink').addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showAlert('El registro de nuevos usuarios debe realizarse a través del administrador del sistema.', 'error');
                });

                document.getElementById('soporteLink').addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showAlert('Para soporte técnico contacta a: soporte@se.gob.hn', 'success');
                });

                document.getElementById('manualLink').addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showAlert('El manual de usuario estará disponible próximamente.', 'error');
                });
            }

            async handleLogin(e) {
                e.preventDefault();
                
                const usuario = document.getElementById('usuario').value.trim();
                const password = document.getElementById('password').value;
                const remember = document.getElementById('remember').checked;

                // Validation
                let hasErrors = false;
                
                if (!usuario) {
                    this.showError('usuario', 'El número de identidad o usuario es requerido');
                    hasErrors = true;
                }

                if (!password) {
                    this.showError('password', 'La contraseña es requerida');
                    hasErrors = true;
                }

                if (hasErrors) {
                    return;
                }

                // Show loading state
                this.setLoading(true);

                try {
                    // Simulate API call
                    await this.simulateLogin(usuario, password);
                    
                    // Save credentials if remember is checked
                    if (remember) {
                        this.saveCredentials(usuario);
                    } else {
                        this.clearSavedCredentials();
                    }

                    this.showAlert('Inicio de sesión exitoso. Redirigiendo...', 'success');
                    
                    // Simulate redirect
                    setTimeout(() => {
                        this.showAlert('Redirigiendo al panel principal...', 'success');
                    }, 2000);
                    
                } catch (error) {
                    this.showAlert(error.message, 'error');
                } finally {
                    this.setLoading(false);
                }
            }

            async simulateLogin(usuario, password) {
                return new Promise((resolve, reject) => {
                    setTimeout(() => {
                        // Demo credentials
                        if (usuario === 'demo' && password === 'demo123') {
                            resolve({ success: true, message: 'Login exitoso' });
                        } else if (usuario === 'admin' && password === 'admin123') {
                            resolve({ success: true, message: 'Login exitoso' });
                        } else {
                            reject(new Error('Credenciales incorrectas. Intenta con usuario: "demo" y contraseña: "demo123"'));
                        }
                    }, 1500);
                });
            }

            showError(fieldName, message) {
                const field = document.getElementById(fieldName);
                const errorDiv = document.getElementById(fieldName + 'Error');
                
                field.parentElement.classList.add('error');
                errorDiv.textContent = message;
                errorDiv.style.display = 'block';
            }

            clearError(fieldName) {
                const field = document.getElementById(fieldName);
                const errorDiv = document.getElementById(fieldName + 'Error');
                
                field.parentElement.classList.remove('error');
                errorDiv.style.display = 'none';
            }

            showAlert(message, type) {
                this.alertMessage.textContent = message;
                this.alertMessage.className = `alert ${type}`;
                this.alertMessage.style.display = 'block';
                
                // Auto-hide after 5 seconds
                setTimeout(() => {
                    this.alertMessage.style.display = 'none';
                }, 5000);
            }

            setLoading(loading) {
                if (loading) {
                    this.loginBtn.classList.add('loading');
                    this.loginBtnText.textContent = 'Iniciando sesión...';
                    this.loginBtn.disabled = true;
                } else {
                    this.loginBtn.classList.remove('loading');
                    this.loginBtnText.textContent = 'Iniciar Sesión';
                    this.loginBtn.disabled = false;
                }
            }

            saveCredentials(usuario) {
                // Note: In a real application, you would never save passwords
                // This is just for demo purposes with username only
                const data = { usuario: usuario, timestamp: Date.now() };
                localStorage.setItem('rememberedUser', JSON.stringify(data));
            }

            loadRememberedCredentials() {
                try {
                    const saved = localStorage.getItem('rememberedUser');
                    if (saved) {
                        const data = JSON.parse(saved);
                        // Only load if saved within last 30 days
                        if (Date.now() - data.timestamp < 30 * 24 * 60 * 60 * 1000) {
                            document.getElementById('usuario').value = data.usuario;
                            document.getElementById('remember').checked = true;
                        }
                    }
                } catch (error) {
                    console.log('No remembered credentials found');
                }
            }

            clearSavedCredentials() {
                localStorage.removeItem('rememberedUser');
            }
        }

        // Initialize the login system when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            new LoginSystem();
        });