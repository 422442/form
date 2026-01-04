// Form Validation Script with Enhanced Features

// Get form elements
const form = document.getElementById('registrationForm');
const username = document.getElementById('username');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const dob = document.getElementById('dob');
const terms = document.getElementById('terms');
const successMessage = document.getElementById('successMessage');

// Progress tracking
const progressFill = document.getElementById('progressFill');
const progressPercentage = document.getElementById('progressPercentage');
const totalFields = 9; // Total number of required fields

// Profile Picture Upload
const profilePicture = document.getElementById('profilePicture');
const uploadBtn = document.getElementById('uploadBtn');
const removeBtn = document.getElementById('removeBtn');
const profileImage = document.getElementById('profileImage');
const profilePreview = document.getElementById('profilePreview');

uploadBtn.addEventListener('click', () => profilePicture.click());

profilePicture.addEventListener('change', function(e) {
    const file = e.target.files[0];
    const errorElement = document.getElementById('profilePictureError');
    
    if (file) {
        // Validate file size (2MB max)
        if (file.size > 2 * 1024 * 1024) {
            errorElement.textContent = 'File size must be less than 2MB';
            errorElement.classList.add('show');
            return;
        }
        
        // Validate file type
        if (!file.type.match('image.*')) {
            errorElement.textContent = 'Please select an image file';
            errorElement.classList.add('show');
            return;
        }
        
        errorElement.classList.remove('show');
        
        const reader = new FileReader();
        reader.onload = function(e) {
            profileImage.src = e.target.result;
            profileImage.classList.remove('d-none');
            profilePreview.querySelector('i').style.display = 'none';
            removeBtn.classList.remove('d-none');
        };
        reader.readAsDataURL(file);
    }
});

removeBtn.addEventListener('click', function() {
    profilePicture.value = '';
    profileImage.classList.add('d-none');
    profilePreview.querySelector('i').style.display = 'block';
    this.classList.add('d-none');
});

// Username availability checker
let usernameTimeout;
const availabilityIcon = document.getElementById('availabilityIcon');
const takenUsernames = ['admin', 'user', 'test', 'demo', 'john', 'jane']; // Simulated taken usernames

username.addEventListener('input', function() {
    clearTimeout(usernameTimeout);
    const value = this.value.trim();
    
    availabilityIcon.className = 'availability-icon';
    
    if (value.length >= 3) {
        availabilityIcon.classList.add('checking');
        
        usernameTimeout = setTimeout(() => {
            availabilityIcon.classList.remove('checking');
            if (takenUsernames.includes(value.toLowerCase())) {
                availabilityIcon.classList.add('taken');
            } else {
                availabilityIcon.classList.add('available');
            }
        }, 500);
    }
});

// Password Generator
const generatePasswordBtn = document.getElementById('generatePassword');

generatePasswordBtn.addEventListener('click', function() {
    const length = 16;
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$@#&!';
    let newPassword = '';
    
    // Ensure at least one of each required character type
    newPassword += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
    newPassword += 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)];
    newPassword += '0123456789'[Math.floor(Math.random() * 10)];
    newPassword += '$@#&!'[Math.floor(Math.random() * 5)];
    
    // Fill the rest randomly
    for (let i = newPassword.length; i < length; i++) {
        newPassword += charset[Math.floor(Math.random() * charset.length)];
    }
    
    // Shuffle the password
    newPassword = newPassword.split('').sort(() => Math.random() - 0.5).join('');
    
    password.value = newPassword;
    confirmPassword.value = newPassword;
    
    // Show passwords temporarily
    password.type = 'text';
    confirmPassword.type = 'text';
    
    checkPasswordStrength(newPassword);
    validatePassword();
    validateConfirmPassword();
    
    // Hide passwords after 2 seconds
    setTimeout(() => {
        if (password.type === 'text') password.type = 'password';
        if (confirmPassword.type === 'text') confirmPassword.type = 'password';
    }, 2000);
    
    // Animation effect
    this.style.transform = 'scale(1.1)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 200);
});

// Phone number auto-formatting
phone.addEventListener('input', function(e) {
    let value = this.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 3) {
            value = '(' + value;
        } else if (value.length <= 6) {
            value = '(' + value.slice(0, 3) + ') ' + value.slice(3);
        } else {
            value = '(' + value.slice(0, 3) + ') ' + value.slice(3, 6) + '-' + value.slice(6, 10);
        }
    }
    
    this.value = value;
});

// Auto-save form data to localStorage
const formFields = [username, fullName, email, phone, dob];
formFields.forEach(field => {
    // Load saved data
    const savedValue = localStorage.getItem('form_' + field.id);
    if (savedValue) {
        field.value = savedValue;
    }
    
    // Save on input
    field.addEventListener('input', function() {
        localStorage.setItem('form_' + this.id, this.value);
    });
});

// Progress calculation
function updateProgress() {
    let completedFields = 0;
    
    if (username.value.trim() && username.classList.contains('is-valid')) completedFields++;
    if (fullName.value.trim() && fullName.classList.contains('is-valid')) completedFields++;
    if (email.value.trim() && email.classList.contains('is-valid')) completedFields++;
    if (phone.value.trim() && phone.classList.contains('is-valid')) completedFields++;
    if (password.value && password.classList.contains('is-valid')) completedFields++;
    if (confirmPassword.value && confirmPassword.classList.contains('is-valid')) completedFields++;
    if (dob.value && dob.classList.contains('is-valid')) completedFields++;
    if (document.querySelector('input[name="gender"]:checked')) completedFields++;
    if (terms.checked) completedFields++;
    
    const percentage = Math.round((completedFields / totalFields) * 100);
    progressFill.style.width = percentage + '%';
    progressPercentage.textContent = percentage + '%';
}

// Call updateProgress on any field change
const allInputs = form.querySelectorAll('input, select, textarea');
allInputs.forEach(input => {
    input.addEventListener('input', updateProgress);
    input.addEventListener('change', updateProgress);
});

// Password toggle functionality
const togglePassword = document.getElementById('togglePassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

togglePassword.addEventListener('click', function() {
    togglePasswordVisibility(password, this);
});

toggleConfirmPassword.addEventListener('click', function() {
    togglePasswordVisibility(confirmPassword, this);
});

function togglePasswordVisibility(input, button) {
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
    
    const icon = button.querySelector('i');
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
}

// Real-time password strength checker
password.addEventListener('input', function() {
    checkPasswordStrength(this.value);
});

function checkPasswordStrength(password) {
    const strengthMeter = document.getElementById('strengthMeterFill');
    const strengthText = document.getElementById('strengthText');
    
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]+/)) strength++;
    if (password.match(/[A-Z]+/)) strength++;
    if (password.match(/[0-9]+/)) strength++;
    if (password.match(/[$@#&!]+/)) strength++;
    
    // Remove all classes
    strengthMeter.className = 'strength-meter-fill';
    strengthText.className = 'strength-text';
    
    if (password.length === 0) {
        strengthText.textContent = 'Password strength';
    } else if (strength <= 2) {
        strengthMeter.classList.add('weak');
        strengthText.classList.add('weak');
        strengthText.textContent = 'Weak password';
    } else if (strength <= 4) {
        strengthMeter.classList.add('medium');
        strengthText.classList.add('medium');
        strengthText.textContent = 'Medium password';
    } else {
        strengthMeter.classList.add('strong');
        strengthText.classList.add('strong');
        strengthText.textContent = 'Strong password';
    }
}

// Validation functions
function validateUsername() {
    const value = username.value.trim();
    const errorElement = document.getElementById('usernameError');
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    
    if (value === '') {
        showError(username, errorElement, 'Username is required');
        return false;
    } else if (!usernameRegex.test(value)) {
        showError(username, errorElement, 'Username must be 3-20 characters (letters, numbers, underscores)');
        return false;
    } else if (takenUsernames.includes(value.toLowerCase())) {
        showError(username, errorElement, 'This username is already taken');
        return false;
    } else {
        showSuccess(username, errorElement);
        return true;
    }
}

function validateFullName() {
    const value = fullName.value.trim();
    const errorElement = document.getElementById('fullNameError');
    
    if (value === '') {
        showError(fullName, errorElement, 'Full name is required');
        return false;
    } else if (value.length < 3) {
        showError(fullName, errorElement, 'Name must be at least 3 characters');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(value)) {
        showError(fullName, errorElement, 'Name can only contain letters and spaces');
        return false;
    } else {
        showSuccess(fullName, errorElement);
        return true;
    }
}

function validateEmail() {
    const value = email.value.trim();
    const errorElement = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (value === '') {
        showError(email, errorElement, 'Email is required');
        return false;
    } else if (!emailRegex.test(value)) {
        showError(email, errorElement, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(email, errorElement);
        return true;
    }
}

function validatePhone() {
    const value = phone.value.trim();
    const errorElement = document.getElementById('phoneError');
    const phoneRegex = /^[\d\s\-\(\)\+]+$/;
    
    if (value === '') {
        showError(phone, errorElement, 'Phone number is required');
        return false;
    } else if (!phoneRegex.test(value) || value.replace(/\D/g, '').length < 10) {
        showError(phone, errorElement, 'Please enter a valid phone number (at least 10 digits)');
        return false;
    } else {
        showSuccess(phone, errorElement);
        return true;
    }
}

function validatePassword() {
    const value = password.value;
    const errorElement = document.getElementById('passwordError');
    
    if (value === '') {
        showError(password, errorElement, 'Password is required');
        return false;
    } else if (value.length < 8) {
        showError(password, errorElement, 'Password must be at least 8 characters');
        return false;
    } else if (!/(?=.*[a-z])/.test(value)) {
        showError(password, errorElement, 'Password must contain at least one lowercase letter');
        return false;
    } else if (!/(?=.*[A-Z])/.test(value)) {
        showError(password, errorElement, 'Password must contain at least one uppercase letter');
        return false;
    } else if (!/(?=.*\d)/.test(value)) {
        showError(password, errorElement, 'Password must contain at least one number');
        return false;
    } else if (!/(?=.*[$@#&!])/.test(value)) {
        showError(password, errorElement, 'Password must contain at least one special character ($@#&!)');
        return false;
    } else {
        showSuccess(password, errorElement);
        return true;
    }
}

function validateConfirmPassword() {
    const value = confirmPassword.value;
    const errorElement = document.getElementById('confirmPasswordError');
    
    if (value === '') {
        showError(confirmPassword, errorElement, 'Please confirm your password');
        return false;
    } else if (value !== password.value) {
        showError(confirmPassword, errorElement, 'Passwords do not match');
        return false;
    } else {
        showSuccess(confirmPassword, errorElement);
        return true;
    }
}

function validateDOB() {
    const value = dob.value;
    const errorElement = document.getElementById('dobError');
    
    if (value === '') {
        showError(dob, errorElement, 'Date of birth is required');
        return false;
    }
    
    const birthDate = new Date(value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    if (age < 18) {
        showError(dob, errorElement, 'You must be at least 18 years old');
        return false;
    } else if (age > 120) {
        showError(dob, errorElement, 'Please enter a valid date of birth');
        return false;
    } else {
        showSuccess(dob, errorElement);
        return true;
    }
}

function validateGender() {
    const errorElement = document.getElementById('genderError');
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    let isChecked = false;
    
    genderInputs.forEach(input => {
        if (input.checked) {
            isChecked = true;
        }
    });
    
    if (!isChecked) {
        errorElement.textContent = 'Please select your gender';
        errorElement.classList.add('show');
        return false;
    } else {
        errorElement.classList.remove('show');
        return true;
    }
}

function validateTerms() {
    const errorElement = document.getElementById('termsError');
    
    if (!terms.checked) {
        errorElement.textContent = 'You must agree to the terms and conditions';
        errorElement.classList.add('show');
        terms.parentElement.classList.add('text-danger');
        return false;
    } else {
        errorElement.classList.remove('show');
        terms.parentElement.classList.remove('text-danger');
        return true;
    }
}

// Helper functions to show errors and success
function showError(input, errorElement, message) {
    input.classList.remove('is-valid');
    input.classList.add('is-invalid');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function showSuccess(input, errorElement) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    errorElement.classList.remove('show');
}

// Real-time validation on blur
username.addEventListener('blur', validateUsername);
fullName.addEventListener('blur', validateFullName);
email.addEventListener('blur', validateEmail);
phone.addEventListener('blur', validatePhone);
password.addEventListener('blur', validatePassword);
confirmPassword.addEventListener('blur', validateConfirmPassword);
dob.addEventListener('blur', validateDOB);

// Real-time validation for confirm password on input
confirmPassword.addEventListener('input', function() {
    if (this.value !== '') {
        validateConfirmPassword();
    }
});

// Gender radio buttons validation
const genderInputs = document.querySelectorAll('input[name="gender"]');
genderInputs.forEach(input => {
    input.addEventListener('change', validateGender);
});

// Terms checkbox validation
terms.addEventListener('change', validateTerms);

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate all fields
    const isUsernameValid = validateUsername();
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isDOBValid = validateDOB();
    const isGenderValid = validateGender();
    const isTermsValid = validateTerms();
    
    // Check if all validations pass
    if (isUsernameValid && isFullNameValid && isEmailValid && isPhoneValid && isPasswordValid && 
        isConfirmPasswordValid && isDOBValid && isGenderValid && isTermsValid) {
        
        // Trigger confetti animation
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        setTimeout(() => {
            confetti({
                particleCount: 50,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 50,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });
        }, 200);
        
        // Show success message
        successMessage.classList.remove('d-none');
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Log form data (in production, this would be sent to a server)
        console.log('Form submitted successfully!');
        console.log({
            username: username.value,
            fullName: fullName.value,
            email: email.value,
            phone: phone.value,
            dob: dob.value,
            gender: document.querySelector('input[name="gender"]:checked').value,
            hasProfilePicture: !profileImage.classList.contains('d-none')
        });
        
        // Clear localStorage
        formFields.forEach(field => {
            localStorage.removeItem('form_' + field.id);
        });
        
        // Reset form after 3 seconds
        setTimeout(() => {
            form.reset();
            successMessage.classList.add('d-none');
            
            // Remove all validation classes
            const inputs = form.querySelectorAll('.form-control');
            inputs.forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });
            
            // Reset password strength indicator
            const strengthMeter = document.getElementById('strengthMeterFill');
            const strengthText = document.getElementById('strengthText');
            strengthMeter.className = 'strength-meter-fill';
            strengthText.className = 'strength-text';
            strengthText.textContent = 'Password strength';
            
            // Reset profile picture
            profileImage.classList.add('d-none');
            profilePreview.querySelector('i').style.display = 'block';
            removeBtn.classList.add('d-none');
            
            // Reset availability icon
            availabilityIcon.className = 'availability-icon';
            
            // Reset progress
            progressFill.style.width = '0%';
            progressPercentage.textContent = '0%';
        }, 3000);
    } else {
        // Scroll to first error
        const firstError = form.querySelector('.is-invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// Social login buttons (demo functionality)
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const provider = this.textContent.trim();
        alert(`${provider} login is not implemented in this demo. This would typically redirect to ${provider}'s OAuth flow.`);
    });
});

// Prevent form submission on Enter key (except for submit button)
form.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
    }
});

// Set max date for DOB (today)
const today = new Date();
const maxDate = today.toISOString().split('T')[0];
dob.setAttribute('max', maxDate);

// Set min date for DOB (120 years ago)
const minDate = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());
dob.setAttribute('min', minDate.toISOString().split('T')[0]);
