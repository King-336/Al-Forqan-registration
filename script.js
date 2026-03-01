// Multi-language Registration Queue Management System with Admin Authentication
class MultiLangRegistrationQueue {
    constructor() {
        this.queue = [];
        this.currentView = 'registration';
        this.apiBase = window.location.origin;
        this.isAdminAuthenticated = false;
        this.adminPassword = 'Forqan2024!'; // Change this to your desired password
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupLanguageSelector();
        this.showRegistrationForm();
        this.loadRegistrations();
        this.initializeLanguage();
    }

    setupLanguageSelector() {
        const selector = document.getElementById('languageSelector');
        if (selector) {
            selector.addEventListener('change', (e) => {
                languageManager.setLanguage(e.target.value);
            });
            
            // Set current language in selector
            selector.value = languageManager.getCurrentLanguage();
        }
    }

    initializeLanguage() {
        // Apply current language to page
        languageManager.updatePageLanguage();
        languageManager.updateDirection(languageManager.getCurrentLanguage());
        
        // Update language selector
        const selector = document.getElementById('languageSelector');
        if (selector) {
            selector.value = languageManager.getCurrentLanguage();
        }
    }

    setupEventListeners() {
        const form = document.getElementById('registrationFormElement');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Add real-time validation
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => this.clearFieldError(field));
        });
    }

    async loadRegistrations() {
        try {
            const response = await fetch(`${this.apiBase}/api/registrations`);
            if (response.ok) {
                this.queue = await response.json();
                this.updateAdminStats();
            }
        } catch (error) {
            console.error('Error loading registrations:', error);
            // Fallback to localStorage if server is not available
            this.queue = this.loadQueue();
        }
    }

    async saveRegistration(registration) {
        try {
            const response = await fetch(`${this.apiBase}/api/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registration)
            });
            
            if (response.ok) {
                const result = await response.json();
                return result;
            } else {
                throw new Error('Server error');
            }
        } catch (error) {
            console.error('Error saving registration:', error);
            // Fallback to localStorage
            this.addToQueue(registration);
            return { success: true, queue_position: this.queue.length };
        }
    }

    async updateRegistrationStatus(id, status) {
        try {
            const response = await fetch(`${this.apiBase}/api/update-status`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id, status })
            });
            
            if (response.ok) {
                return await response.json();
            } else {
                throw new Error('Server error');
            }
        } catch (error) {
            console.error('Error updating status:', error);
            // Fallback to localStorage
            const registration = this.queue.find(reg => reg.id === id);
            if (registration) {
                registration.status = status;
                this.saveQueue();
                return { success: true };
            }
            return { success: false };
        }
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error styling
        this.clearFieldError(field);

        if (!value && field.hasAttribute('required')) {
            isValid = false;
            errorMessage = languageManager.t('requiredField');
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = languageManager.t('validEmail');
            }
        } else if (field.type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(value) || value.length < 10) {
                isValid = false;
                errorMessage = languageManager.t('validPhone');
            }
        } else if (field.type === 'number' && value) {
            const age = parseInt(value);
            if (field.id === 'childAge' && (age < 3 || age > 18)) {
                isValid = false;
                errorMessage = languageManager.t('ageRange');
            }
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('input-error');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Add new error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }

    clearFieldError(field) {
        field.classList.remove('input-error');
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    async handleFormSubmit(e) {
        e.preventDefault();

        // Validate all required fields
        const form = e.target;
        const requiredFields = form.querySelectorAll('[required]');
        let isFormValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });

        // Check payment agreement
        const paymentAgreement = document.getElementById('paymentAgreement');
        if (!paymentAgreement.checked) {
            this.showFieldError(paymentAgreement, languageManager.t('paymentTerms'));
            isFormValid = false;
        }

        if (!isFormValid) {
            // Scroll to first error
            const firstError = form.querySelector('.input-error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i>${languageManager.t('loading')}...`;
        submitButton.disabled = true;

        // Collect form data
        const formData = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            childFullName: document.getElementById('childFullName').value.trim(),
            childAge: parseInt(document.getElementById('childAge').value),
            readingLevel: document.getElementById('readingLevel').value,
            parentName: document.getElementById('parentName').value.trim(),
            parentTel: document.getElementById('parentTel').value.trim(),
            parentEmail: document.getElementById('parentEmail').value.trim(),
            allergies: document.getElementById('allergies').value.trim(),
            teacherNotes: document.getElementById('teacherNotes').value.trim(),
            paymentAgreement: true,
            status: 'pending'
        };

        try {
            // Save to server
            const result = await this.saveRegistration(formData);
            
            if (result.success) {
                // Show success message
                this.showSuccessModal(result.queue_position);

                // Reset form
                form.reset();

                // Clear any remaining error states
                requiredFields.forEach(field => this.clearFieldError(field));

                // Reload registrations to update queue
                await this.loadRegistrations();
            } else {
                throw new Error(result.error || 'Registration failed');
            }
        } catch (error) {
            alert('Registration failed: ' + error.message);
        } finally {
            // Restore button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    }

    addToQueue(registration) {
        this.queue.push(registration);
        this.saveQueue();
        this.updateAdminStats();
    }

    saveQueue() {
        localStorage.setItem('schoolRegistrationQueue', JSON.stringify(this.queue));
    }

    loadQueue() {
        const saved = localStorage.getItem('schoolRegistrationQueue');
        return saved ? JSON.parse(saved) : [];
    }

    showSuccessModal(position) {
        const modal = document.getElementById('successModal');
        const positionSpan = document.getElementById('queuePosition');
        
        positionSpan.textContent = `#${position}`;
        modal.style.display = 'flex';
        modal.classList.add('modal-content');
    }

    closeModal() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'none';
    }

    showRegistrationForm() {
        this.hideAllSections();
        document.getElementById('registrationForm').classList.remove('hidden');
        this.updateNavigation('registration');
    }

    async showQueue() {
        this.hideAllSections();
        document.getElementById('queueDisplay').classList.remove('hidden');
        this.updateNavigation('queue');
        await this.loadRegistrations();
        this.renderQueue();
    }

    async showAdminPanel() {
        // Check if already authenticated
        if (this.isAdminAuthenticated) {
            this.showAdminPanelContent();
            return;
        }

        // Show password prompt
        const password = prompt(languageManager.t('enterAdminPassword'));
        if (password === this.adminPassword) {
            this.isAdminAuthenticated = true;
            this.showAdminPanelContent();
        } else if (password !== null) {
            alert(languageManager.t('incorrectPassword'));
        }
    }

    async showAdminPanelContent() {
        this.hideAllSections();
        document.getElementById('adminPanel').classList.remove('hidden');
        this.updateNavigation('admin');
        await this.loadRegistrations();
        this.renderAdminStats();
    }

    hideAllSections() {
        document.getElementById('registrationForm').classList.add('hidden');
        document.getElementById('queueDisplay').classList.add('hidden');
        document.getElementById('adminPanel').classList.add('hidden');
    }

    updateNavigation(active) {
        // Remove active classes from all nav buttons
        const navButtons = document.querySelectorAll('nav button');
        navButtons.forEach(btn => btn.classList.remove('nav-active'));
        
        // Add active class to current button
        if (active === 'registration') {
            navButtons[0].classList.add('nav-active');
        } else if (active === 'queue') {
            navButtons[1].classList.add('nav-active');
        } else if (active === 'admin') {
            navButtons[2].classList.add('nav-active');
        }
    }

    renderQueue() {
        const queueList = document.getElementById('queueList');
        
        if (this.queue.length === 0) {
            queueList.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <i class="fas fa-inbox text-4xl mb-4"></i>
                    <p class="text-lg">${languageManager.t('noRegistrations')}</p>
                </div>
            `;
            return;
        }

        const queueHTML = this.queue.map((registration, index) => {
            const date = new Date(registration.timestamp);
            const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
            
            return `
                <div class="queue-item bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <div class="flex justify-between items-start mb-4">
                        <div class="flex items-center">
                            <span class="badge badge-info mr-3">#${index + 1}</span>
                            <div>
                                <h3 class="font-semibold text-lg text-gray-800">${registration.childFullName}</h3>
                                <p class="text-sm text-gray-600">${languageManager.t('age')}: ${registration.childAge} | ${languageManager.t('quranReadingLevel')}: ${this.formatReadingLevel(registration.readingLevel)}</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <span class="badge badge-${registration.status === 'pending' ? 'warning' : 'success'}">
                                ${registration.status}
                            </span>
                            <p class="text-xs text-gray-500 mt-1">${formattedDate}</p>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p class="font-medium text-gray-700">${languageManager.t('parent')}: ${registration.parentName}</p>
                            <p class="text-gray-600">📞 ${registration.parentTel}</p>
                            <p class="text-gray-600">📧 ${registration.parentEmail}</p>
                        </div>
                        <div>
                            ${registration.allergies ? `<p class="text-gray-600"><strong>${languageManager.t('allergies')}:</strong> ${registration.allergies}</p>` : ''}
                            ${registration.teacherNotes ? `<p class="text-gray-600"><strong>${languageManager.t('teacherNotes')}:</strong> ${registration.teacherNotes}</p>` : ''}
                        </div>
                    </div>
                    
                    <div class="mt-4 flex space-x-2">
                        <button onclick="registrationSystem.approveRegistration('${registration.id}')" 
                            class="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition">
                            <i class="fas fa-check mr-1"></i>${languageManager.t('approve')}
                        </button>
                        <button onclick="registrationSystem.removeRegistration('${registration.id}')" 
                            class="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition">
                            <i class="fas fa-trash mr-1"></i>${languageManager.t('remove')}
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        queueList.innerHTML = queueHTML;
    }

    async approveRegistration(id) {
        const result = await this.updateRegistrationStatus(id, 'approved');
        if (result.success) {
            await this.loadRegistrations();
            this.renderQueue();
            this.updateAdminStats();
        } else {
            alert('Failed to approve registration');
        }
    }

    async removeRegistration(id) {
        if (confirm(languageManager.t('confirmRemove'))) {
            this.queue = this.queue.filter(reg => reg.id !== id);
            this.saveQueue();
            this.renderQueue();
            this.updateAdminStats();
        }
    }

    updateAdminStats() {
        const total = this.queue.length;
        const pending = this.queue.filter(reg => reg.status === 'pending').length;
        const approved = this.queue.filter(reg => reg.status === 'approved').length;

        const statsHTML = `
            <div class="bg-blue-50 rounded-lg p-4 text-center">
                <div class="text-3xl font-bold text-blue-600">${total}</div>
                <div class="text-sm text-gray-600">${languageManager.t('totalRegistrations')}</div>
            </div>
            <div class="bg-yellow-50 rounded-lg p-4 text-center">
                <div class="text-3xl font-bold text-yellow-600">${pending}</div>
                <div class="text-sm text-gray-600">${languageManager.t('pending')}</div>
            </div>
            <div class="bg-green-50 rounded-lg p-4 text-center">
                <div class="text-3xl font-bold text-green-600">${approved}</div>
                <div class="text-sm text-gray-600">${languageManager.t('approved')}</div>
            </div>
        `;

        const adminStats = document.getElementById('adminStats');
        if (adminStats) {
            adminStats.innerHTML = statsHTML;
        }
    }

    renderAdminStats() {
        this.updateAdminStats();
    }

    exportData() {
        const dataStr = JSON.stringify(this.queue, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `registrations_${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    clearQueue() {
        if (confirm(languageManager.t('confirmClearQueue'))) {
            this.queue = [];
            this.saveQueue();
            this.renderQueue();
            this.updateAdminStats();
        }
    }

    formatReadingLevel(level) {
        const levels = {
            'beginner': languageManager.t('levelBeginner'),
            'knows-little': languageManager.t('levelKnowsLittle'),
            'knows-bit-more': languageManager.t('levelKnowsBitMore'),
            'can-over-juz': languageManager.t('levelCanOverJuz'),
            'can-read-quran': languageManager.t('levelCanReadQuran')
        };
        return levels[level] || level;
    }

    logout() {
        this.isAdminAuthenticated = false;
        this.showRegistrationForm();
        alert(languageManager.t('loggedOut'));
    }
}

// Global functions for button onclick handlers
function showRegistrationForm() {
    registrationSystem.showRegistrationForm();
}

function showQueue() {
    registrationSystem.showQueue();
}

function showAdminPanel() {
    registrationSystem.showAdminPanel();
}

function closeModal() {
    registrationSystem.closeModal();
}

function exportData() {
    registrationSystem.exportData();
}

function clearQueue() {
    registrationSystem.clearQueue();
}

function logout() {
    registrationSystem.logout();
}

// Initialize the system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.registrationSystem = new MultiLangRegistrationQueue();
    
    // Handle URL hash for navigation
    const hash = window.location.hash.substring(1);
    if (hash === 'admin') {
        showAdminPanel();
    } else if (hash === 'queue') {
        showQueue();
    }
});

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (event.target === modal) {
        registrationSystem.closeModal();
    }
}
