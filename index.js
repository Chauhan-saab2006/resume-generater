// Resume data structure
let resumeData = {
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        summary: ''
    },
    skills: [],
    experiences: [],
    education: [],
    projects: [],
    certifications: [],
    languages: [],
    references: [],
    socialMedia: {
        github: '',
        twitter: '',
        portfolio: ''
    }
};

// Save data to local storage
function saveToLocalStorage() {
    try {
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
    } catch (error) {
        console.error('Error saving to local storage:', error);
        showNotification('Error saving data. Some browsers restrict local storage.', 'error');
    }
}

// Load data from local storage
function loadFromLocalStorage() {
    try {
        const savedData = localStorage.getItem('resumeData');
        if (savedData) {
            resumeData = JSON.parse(savedData);
            populateFormFromData();
        }
    } catch (error) {
        console.error('Error loading from local storage:', error);
        showNotification('Error loading saved data.', 'error');
    }
}

// Populate form from loaded data
function populateFormFromData() {
    // Personal info
    document.getElementById('fullName').value = resumeData.personalInfo.fullName || '';
    document.getElementById('email').value = resumeData.personalInfo.email || '';
    document.getElementById('phone').value = resumeData.personalInfo.phone || '';
    document.getElementById('location').value = resumeData.personalInfo.location || '';
    document.getElementById('linkedin').value = resumeData.personalInfo.linkedin || '';
    document.getElementById('summary').value = resumeData.personalInfo.summary || '';
    
    // Social media
    document.getElementById('github').value = resumeData.socialMedia.github || '';
    document.getElementById('twitter').value = resumeData.socialMedia.twitter || '';
    document.getElementById('portfolio').value = resumeData.socialMedia.portfolio || '';
    
    // Skills
    const skillsContainer = document.getElementById('skillsContainer');
    skillsContainer.innerHTML = '';
    resumeData.skills.forEach(skill => {
        addSkill(skill);
    });
    
    // Experiences
    const experienceContainer = document.getElementById('experienceContainer');
    experienceContainer.innerHTML = '';
    resumeData.experiences.forEach(exp => {
        addExperience(exp);
    });
    
    // Education
    const educationContainer = document.getElementById('educationContainer');
    educationContainer.innerHTML = '';
    resumeData.education.forEach(edu => {
        addEducation(edu);
    });
    
    updatePreview();
}

// Update resume data from form
function updateResumeData() {
    // Personal info
    resumeData.personalInfo = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        linkedin: document.getElementById('linkedin').value,
        summary: document.getElementById('summary').value
    };
    
    // Social media
    resumeData.socialMedia = {
        github: document.getElementById('github').value,
        twitter: document.getElementById('twitter').value,
        portfolio: document.getElementById('portfolio').value
    };
    
    // Skills
    resumeData.skills = [];
    document.querySelectorAll('#skillsContainer input').forEach(input => {
        if (input.value.trim()) {
            resumeData.skills.push(input.value.trim());
        }
    });
    
    // Experiences
    resumeData.experiences = [];
    document.querySelectorAll('.experience-item').forEach(item => {
        const inputs = item.querySelectorAll('input, textarea');
        resumeData.experiences.push({
            title: inputs[0].value,
            company: inputs[1].value,
            location: inputs[2].value,
            duration: inputs[3].value,
            description: inputs[4].value
        });
    });
    
    // Education
    resumeData.education = [];
    document.querySelectorAll('.education-item').forEach(item => {
        const inputs = item.querySelectorAll('input, textarea');
        resumeData.education.push({
            degree: inputs[0].value,
            institution: inputs[1].value,
            location: inputs[2].value,
            graduation: inputs[3].value,
            details: inputs[4].value
        });
    });
    
    saveToLocalStorage();
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    if (type === 'error') {
        notification.style.background = '#dc3545';
    } else if (type === 'success') {
        notification.style.background = '#28a745';
    } else {
        notification.style.background = '#007bff';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
@keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}
`;
document.head.appendChild(style);

// Add skill input
function addSkill(presetValue = '') {
    const container = document.getElementById('skillsContainer');
    const skillDiv = document.createElement('div');
    skillDiv.className = 'skill-item';
    skillDiv.innerHTML = `
        <input type="text" placeholder="Skill name" value="${presetValue}" oninput="updateResumeData(); updatePreview();">
        <button type="button" class="remove-btn" onclick="removeItem(this)">Remove</button>
    `;
    container.appendChild(skillDiv);
}

// Add experience input
function addExperience(presetData = {}) {
    const container = document.getElementById('experienceContainer');
    const expDiv = document.createElement('div');
    expDiv.className = 'experience-item';
    expDiv.innerHTML = `
        <input type="text" placeholder="Job Title" value="${presetData.title || ''}" oninput="updateResumeData(); updatePreview();">
        <input type="text" placeholder="Company" value="${presetData.company || ''}" oninput="updateResumeData(); updatePreview();">
        <input type="text" placeholder="Location" value="${presetData.location || ''}" oninput="updateResumeData(); updatePreview();">
        <input type="text" placeholder="Duration (e.g., Jan 2020 - Present)" value="${presetData.duration || ''}" oninput="updateResumeData(); updatePreview();">
        <textarea placeholder="Job description and achievements..." oninput="updateResumeData(); updatePreview();">${presetData.description || ''}</textarea>
        <button type="button" class="remove-btn" onclick="removeItem(this)">Remove</button>
    `;
    container.appendChild(expDiv);
}

// Add education input
function addEducation(presetData = {}) {
    const container = document.getElementById('educationContainer');
    const eduDiv = document.createElement('div');
    eduDiv.className = 'education-item';
    eduDiv.innerHTML = `
        <input type="text" placeholder="Degree" value="${presetData.degree || ''}" oninput="updateResumeData(); updatePreview();">
        <input type="text" placeholder="Institution" value="${presetData.institution || ''}" oninput="updateResumeData(); updatePreview();">
        <input type="text" placeholder="Location" value="${presetData.location || ''}" oninput="updateResumeData(); updatePreview();">
        <input type="text" placeholder="Graduation Date" value="${presetData.graduation || ''}" oninput="updateResumeData(); updatePreview();">
        <textarea placeholder="Relevant coursework, achievements..." oninput="updateResumeData(); updatePreview();">${presetData.details || ''}</textarea>
        <button type="button" class="remove-btn" onclick="removeItem(this)">Remove</button>
    `;
    container.appendChild(eduDiv);
}

// Remove item
function removeItem(button) {
    button.parentElement.remove();
    updateResumeData();
    updatePreview();
}

        // Generate markdown from form data
        function generateMarkdown() {
            const fullName = document.getElementById('fullName').value || 'Your Name';
            const email = document.getElementById('email').value || 'email@example.com';
            const phone = document.getElementById('phone').value || '+1 (555) 123-4567';
            const location = document.getElementById('location').value || 'City, State';
            const linkedin = document.getElementById('linkedin').value;
            const summary = document.getElementById('summary').value;

            let markdown = `# ${fullName}\n\n`;
            markdown += `📧 ${email} | 📞 ${phone}`;
            if (location) markdown += ` | 📍 ${location}`;
            if (linkedin) markdown += ` | 🔗 [LinkedIn](${linkedin})`;
            markdown += '\n\n';

            if (summary) {
                markdown += `## Professional Summary\n${summary}\n\n`;
            }

            // Skills
            const skillInputs = document.querySelectorAll('#skillsContainer input');
            if (skillInputs.length > 0) {
                markdown += `## Skills\n`;
                skillInputs.forEach(input => {
                    if (input.value) {
                        markdown += `- ${input.value}\n`;
                    }
                });
                markdown += '\n';
            }

            // Experience
            const experienceItems = document.querySelectorAll('.experience-item');
            if (experienceItems.length > 0) {
                markdown += `## Experience\n`;
                experienceItems.forEach(item => {
                    const inputs = item.querySelectorAll('input, textarea');
                    const title = inputs[0].value || 'Job Title';
                    const company = inputs[1].value || 'Company';
                    const location = inputs[2].value || 'Location';
                    const duration = inputs[3].value || 'Duration';
                    const description = inputs[4].value || '';

                    markdown += `### ${title} at ${company}\n`;
                    markdown += `**${location}** | ${duration}\n\n`;
                    if (description) {
                        markdown += `${description}\n\n`;
                    }
                });
            }

            // Education
            const educationItems = document.querySelectorAll('.education-item');
            if (educationItems.length > 0) {
                markdown += `## Education\n`;
                educationItems.forEach(item => {
                    const inputs = item.querySelectorAll('input, textarea');
                    const degree = inputs[0].value || 'Degree';
                    const institution = inputs[1].value || 'Institution';
                    const location = inputs[2].value || 'Location';
                    const graduation = inputs[3].value || 'Graduation Date';
                    const details = inputs[4].value || '';

                    markdown += `### ${degree}\n`;
                    markdown += `**${institution}** | ${location}\n`;
                    markdown += `${graduation}\n`;
                    if (details) {
                        markdown += `${details}\n`;
                    }
                    markdown += '\n';
                });
            }

            return markdown;
        }

        // Update preview
        function updatePreview() {
            const markdown = generateMarkdown();
            const preview = document.getElementById('preview');
            
            // Convert markdown-like syntax to HTML
            let html = markdown
                .replace(/^# (.+)$/gm, '<h1>$1</h1>')
                .replace(/^## (.+)$/gm, '<h2>$1</h2>')
                .replace(/^### (.+)$/gm, '<h3>$1</h3>')
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
                .replace(/^- (.+)$/gm, '<li>$1</li>')
                .replace(/\n\n/g, '</p><p>')
                .replace(/^/, '<p>')
                .replace(/$/, '</p>');
            
            // Wrap lists
            html = html.replace(/<li>.*<\/li>/gs, match => `<ul>${match}</ul>`);
            
            preview.innerHTML = html;
        }

        // Export to PDF
        function exportToPDF() {
            const element = document.getElementById('preview');
            const opt = {
                margin: 1,
                filename: 'resume.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
            };
            
            html2pdf().set(opt).from(element).save();
        }

        // Export to Markdown
        function exportToMD() {
            const markdown = generateMarkdown();
            const blob = new Blob([markdown], { type: 'text/markdown' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'resume.md';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        // Add event listeners
        document.querySelectorAll('input, textarea').forEach(element => {
            element.addEventListener('input', updatePreview);
        });

// Initialize with sample data
window.onload = function() {
    loadFromLocalStorage();
    if (resumeData.skills.length === 0) addSkill();
    if (resumeData.experiences.length === 0) addExperience();
    if (resumeData.education.length === 0) addEducation();
    updatePreview();
};
