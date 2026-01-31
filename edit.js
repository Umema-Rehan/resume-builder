// Edit Page JavaScript

let currentResumeId = null;
let experienceCounter = 0;
let educationCounter = 0;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  loadResumeOptions();
  setupFormListeners();
  
  // Load sample resume data if URL has ID parameter
  const urlParams = new URLSearchParams(window.location.search);
  const resumeId = urlParams.get('id');
  if (resumeId) {
    loadResumeById(resumeId);
  }
  
  // Initialize with one experience and education entry
  addExperience();
  addEducation();
});

// Load resume options into dropdown
function loadResumeOptions() {
  const resumeSelect = document.getElementById('resumeSelect');
  
  // Clear existing options except the first one
  while (resumeSelect.options.length > 1) {
    resumeSelect.remove(1);
  }
  
  // Get resumes from localStorage
  const resumes = getResumesFromStorage();
  
  if (resumes.length === 0) {
    resumeSelect.innerHTML = '<option value="">No resumes found. Create one first!</option>';
    return;
  }
  
  // Add resume options
  resumes.forEach(resume => {
    const option = document.createElement('option');
    option.value = resume.id;
    option.textContent = `${resume.name} - ${resume.jobTitle} (${resume.email})`;
    resumeSelect.appendChild(option);
  });
}

// Get resumes from localStorage
function getResumesFromStorage() {
  const resumesJSON = localStorage.getItem('resumes');
  return resumesJSON ? JSON.parse(resumesJSON) : [];
}

// Load resume data when selected from dropdown
function loadResumeData() {
  const resumeSelect = document.getElementById('resumeSelect');
  const resumeId = resumeSelect.value;
  
  if (!resumeId) return;
  
  loadResumeById(resumeId);
}

// Load specific resume by ID
function loadResumeById(resumeId) {
  const resumes = getResumesFromStorage();
  const resume = resumes.find(r => r.id === resumeId);
  
  if (!resume) {
    showToast('Resume not found!', 'error');
    return;
  }
  
  currentResumeId = resumeId;
  
  // Set form values
  document.getElementById('fullName').value = resume.name || '';
  document.getElementById('jobTitle').value = resume.jobTitle || '';
  document.getElementById('email').value = resume.email || '';
  document.getElementById('phone').value = resume.phone || '';
  document.getElementById('location').value = resume.location || '';
  document.getElementById('website').value = resume.website || '';
  document.getElementById('summary').value = resume.summary || '';
  
  // Set template
  const template = resume.template || 'professional';
  document.querySelector(`input[name="template"][value="${template}"]`).checked = true;
  
  // Load skills
  if (resume.skills && Array.isArray(resume.skills)) {
    document.getElementById('skills').value = resume.skills.join(', ');
  } else {
    document.getElementById('skills').value = resume.skills || '';
  }
  
  // Load experiences
  const experienceContainer = document.getElementById('experienceContainer');
  experienceContainer.innerHTML = '';
  if (resume.experience && resume.experience.length > 0) {
    resume.experience.forEach((exp, index) => {
      addExperience(exp);
    });
  } else {
    addExperience();
  }
  
  // Load education
  const educationContainer = document.getElementById('educationContainer');
  educationContainer.innerHTML = '';
  if (resume.education && resume.education.length > 0) {
    resume.education.forEach((edu, index) => {
      addEducation(edu);
    });
  } else {
    addEducation();
  }
  
  // Update dropdown selection
  document.getElementById('resumeSelect').value = resumeId;
  
  // Update preview
  updatePreview();
  showToast('Resume loaded successfully!');
}

// Setup form event listeners for real-time preview
function setupFormListeners() {
  const formInputs = document.querySelectorAll('.edit-form input, .edit-form textarea, .edit-form select');
  
  formInputs.forEach(input => {
    input.addEventListener('input', updatePreview);
    input.addEventListener('change', updatePreview);
  });
  
  // Template radio buttons
  const templateRadios = document.querySelectorAll('input[name="template"]');
  templateRadios.forEach(radio => {
    radio.addEventListener('change', updatePreview);
  });
  
  // Form submit handler
  document.getElementById('resumeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    saveResume();
  });
}

// Add experience section
function addExperience(experienceData = {}) {
  experienceCounter++;
  const experienceId = `experience-${experienceCounter}`;
  
  const experienceHTML = `
    <div class="dynamic-item" id="${experienceId}">
      <div class="item-header">
        <h4>Work Experience #${experienceCounter}</h4>
        <button type="button" class="btn danger small" onclick="removeItem('${experienceId}')">
          <i class="fas fa-times"></i> Remove
        </button>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="${experienceId}-title">Job Title</label>
          <input type="text" id="${experienceId}-title" class="form-input" 
                 placeholder="Senior Developer" value="${experienceData.title || ''}"
                 oninput="updatePreview()">
        </div>
        <div class="form-group">
          <label for="${experienceId}-company">Company</label>
          <input type="text" id="${experienceId}-company" class="form-input" 
                 placeholder="Tech Corp Inc." value="${experienceData.company || ''}"
                 oninput="updatePreview()">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="${experienceId}-startDate">Start Date</label>
          <input type="text" id="${experienceId}-startDate" class="form-input" 
                 placeholder="Jan 2020" value="${experienceData.startDate || ''}"
                 oninput="updatePreview()">
        </div>
        <div class="form-group">
          <label for="${experienceId}-endDate">End Date</label>
          <input type="text" id="${experienceId}-endDate" class="form-input" 
                 placeholder="Present" value="${experienceData.endDate || ''}"
                 oninput="updatePreview()">
        </div>
      </div>
      <div class="form-group">
        <label for="${experienceId}-description">Description</label>
        <textarea id="${experienceId}-description" class="form-textarea" rows="3" 
                  placeholder="Describe your responsibilities and achievements..." 
                  oninput="updatePreview()">${experienceData.description || ''}</textarea>
      </div>
    </div>
  `;
  
  document.getElementById('experienceContainer').insertAdjacentHTML('beforeend', experienceHTML);
  updatePreview();
}

// Add education section
function addEducation(educationData = {}) {
  educationCounter++;
  const educationId = `education-${educationCounter}`;
  
  const educationHTML = `
    <div class="dynamic-item" id="${educationId}">
      <div class="item-header">
        <h4>Education #${educationCounter}</h4>
        <button type="button" class="btn danger small" onclick="removeItem('${educationId}')">
          <i class="fas fa-times"></i> Remove
        </button>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="${educationId}-degree">Degree</label>
          <input type="text" id="${educationId}-degree" class="form-input" 
                 placeholder="Bachelor of Science in Computer Science" 
                 value="${educationData.degree || ''}" oninput="updatePreview()">
        </div>
        <div class="form-group">
          <label for="${educationId}-institution">Institution</label>
          <input type="text" id="${educationId}-institution" class="form-input" 
                 placeholder="University of Technology" 
                 value="${educationData.institution || ''}" oninput="updatePreview()">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="${educationId}-graduationYear">Graduation Year</label>
          <input type="text" id="${educationId}-graduationYear" class="form-input" 
                 placeholder="2020" value="${educationData.graduationYear || ''}"
                 oninput="updatePreview()">
        </div>
        <div class="form-group">
          <label for="${educationId}-gpa">GPA/Score</label>
          <input type="text" id="${educationId}-gpa" class="form-input" 
                 placeholder="3.8/4.0" value="${educationData.gpa || ''}"
                 oninput="updatePreview()">
        </div>
      </div>
      <div class="form-group">
        <label for="${educationId}-achievements">Achievements/Details</label>
        <textarea id="${educationId}-achievements" class="form-textarea" rows="2" 
                  placeholder="Honors, awards, or additional information..." 
                  oninput="updatePreview()">${educationData.achievements || ''}</textarea>
      </div>
    </div>
  `;
  
  document.getElementById('educationContainer').insertAdjacentHTML('beforeend', educationHTML);
  updatePreview();
}

// Add skill (not implemented in this simplified version)
function addSkill() {
  showToast('Add skills in the textarea. Use commas to separate.', 'info');
}

// Remove dynamic item
function removeItem(itemId) {
  const item = document.getElementById(itemId);
  if (item) {
    item.remove();
    updatePreview();
  }
}

// Update resume preview
function updatePreview() {
  const resumeData = getFormData();
  const previewElement = document.getElementById('resumePreview');
  
  // Clear previous preview
  previewElement.innerHTML = '';
  
  // Create preview HTML based on selected template
  let previewHTML = '';
  
  switch(resumeData.template) {
    case 'modern':
      previewHTML = generateModernPreview(resumeData);
      break;
    case 'creative':
      previewHTML = generateCreativePreview(resumeData);
      break;
    default:
      previewHTML = generateProfessionalPreview(resumeData);
  }
  
  previewElement.innerHTML = previewHTML;
}

// Generate professional template preview
function generateProfessionalPreview(data) {
  return `
    <div class="preview-template professional">
      <div class="preview-header">
        <h1>${data.name || 'Your Name'}</h1>
        <h2>${data.jobTitle || 'Job Title'}</h2>
        <div class="contact-info">
          ${data.email ? `<div><i class="fas fa-envelope"></i> ${data.email}</div>` : ''}
          ${data.phone ? `<div><i class="fas fa-phone"></i> ${data.phone}</div>` : ''}
          ${data.location ? `<div><i class="fas fa-map-marker-alt"></i> ${data.location}</div>` : ''}
          ${data.website ? `<div><i class="fas fa-globe"></i> ${data.website}</div>` : ''}
        </div>
      </div>
      
      ${data.summary ? `
        <div class="preview-section">
          <h3><i class="fas fa-user"></i> Professional Summary</h3>
          <p>${data.summary}</p>
        </div>
      ` : ''}
      
      ${data.experience && data.experience.length > 0 ? `
        <div class="preview-section">
          <h3><i class="fas fa-briefcase"></i> Work Experience</h3>
          ${data.experience.map(exp => `
            <div class="preview-item">
              <h4>${exp.title || 'Job Title'} - ${exp.company || 'Company'}</h4>
              <div class="preview-meta">${exp.startDate || 'Start'} - ${exp.endDate || 'Present'}</div>
              ${exp.description ? `<p>${exp.description}</p>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${data.education && data.education.length > 0 ? `
        <div class="preview-section">
          <h3><i class="fas fa-graduation-cap"></i> Education</h3>
          ${data.education.map(edu => `
            <div class="preview-item">
              <h4>${edu.degree || 'Degree'} - ${edu.institution || 'Institution'}</h4>
              <div class="preview-meta">${edu.graduationYear || 'Year'} ${edu.gpa ? `| GPA: ${edu.gpa}` : ''}</div>
              ${edu.achievements ? `<p>${edu.achievements}</p>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${data.skills && data.skills.length > 0 ? `
        <div class="preview-section">
          <h3><i class="fas fa-code"></i> Skills</h3>
          <div class="skills-list">
            ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

// Generate modern template preview (simplified)
function generateModernPreview(data) {
  return `
    <div class="preview-template modern">
      <div class="preview-header">
        <h1>${data.name || 'Your Name'}</h1>
        <div class="contact-info">
          ${data.jobTitle ? `<div><i class="fas fa-briefcase"></i> ${data.jobTitle}</div>` : ''}
          ${data.email ? `<div><i class="fas fa-envelope"></i> ${data.email}</div>` : ''}
        </div>
      </div>
      
      ${data.summary ? `
        <div class="preview-section">
          <h3>SUMMARY</h3>
          <p>${data.summary}</p>
        </div>
      ` : ''}
      
      ${data.experience && data.experience.length > 0 ? `
        <div class="preview-section">
          <h3>EXPERIENCE</h3>
          ${data.experience.map(exp => `
            <div class="preview-item">
              <h4>${exp.title || 'Job Title'}</h4>
              <div class="preview-meta">${exp.company || 'Company'} | ${exp.startDate || 'Start'} - ${exp.endDate || 'Present'}</div>
              ${exp.description ? `<p>${exp.description}</p>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

// Generate creative template preview (simplified)
function generateCreativePreview(data) {
  return `
    <div class="preview-template creative">
      <div class="preview-header creative">
        <h1>${data.name || 'Your Name'}</h1>
        <h2>${data.jobTitle || 'Job Title'}</h2>
      </div>
      
      ${data.contactInfo ? `
        <div class="contact-info creative">
          ${data.email ? `<div><strong>Email:</strong> ${data.email}</div>` : ''}
          ${data.phone ? `<div><strong>Phone:</strong> ${data.phone}</div>` : ''}
          ${data.location ? `<div><strong>Location:</strong> ${data.location}</div>` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

// Get form data
function getFormData() {
  const formData = {
    name: document.getElementById('fullName').value,
    jobTitle: document.getElementById('jobTitle').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    location: document.getElementById('location').value,
    website: document.getElementById('website').value,
    summary: document.getElementById('summary').value,
    template: document.querySelector('input[name="template"]:checked').value,
    skills: []
  };
  
  // Parse skills
  const skillsText = document.getElementById('skills').value;
  if (skillsText) {
    formData.skills = skillsText.split(/[,|\n]/)
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);
  }
  
  // Get experiences
  formData.experience = [];
  const experienceItems = document.querySelectorAll('#experienceContainer .dynamic-item');
  experienceItems.forEach(item => {
    const id = item.id;
    const experience = {
      title: document.getElementById(`${id}-title`)?.value || '',
      company: document.getElementById(`${id}-company`)?.value || '',
      startDate: document.getElementById(`${id}-startDate`)?.value || '',
      endDate: document.getElementById(`${id}-endDate`)?.value || '',
      description: document.getElementById(`${id}-description`)?.value || ''
    };
    if (experience.title || experience.company) {
      formData.experience.push(experience);
    }
  });
  
  // Get education
  formData.education = [];
  const educationItems = document.querySelectorAll('#educationContainer .dynamic-item');
  educationItems.forEach(item => {
    const id = item.id;
    const education = {
      degree: document.getElementById(`${id}-degree`)?.value || '',
      institution: document.getElementById(`${id}-institution`)?.value || '',
      graduationYear: document.getElementById(`${id}-graduationYear`)?.value || '',
      gpa: document.getElementById(`${id}-gpa`)?.value || '',
      achievements: document.getElementById(`${id}-achievements`)?.value || ''
    };
    if (education.degree || education.institution) {
      formData.education.push(education);
    }
  });
  
  return formData;
}

// Save resume
function saveResume() {
  const formData = getFormData();
  
  // Validate required fields
  if (!formData.name || !formData.jobTitle || !formData.email) {
    showToast('Please fill in all required fields (Name, Job Title, Email)', 'error');
    return;
  }
  
  // Get existing resumes
  let resumes = getResumesFromStorage();
  
  if (currentResumeId) {
    // Update existing resume
    const index = resumes.findIndex(r => r.id === currentResumeId);
    if (index !== -1) {
      resumes[index] = {
        ...resumes[index],
        ...formData,
        id: currentResumeId,
        lastModified: new Date().toISOString().split('T')[0]
      };
    }
  } else {
    // Create new resume
    const newResume = {
      ...formData,
      id: generateId(),
      createdDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0]
    };
    resumes.push(newResume);
    currentResumeId = newResume.id;
  }
  
  // Save to localStorage
  localStorage.setItem('resumes', JSON.stringify(resumes));
  
  // Update resume options dropdown
  loadResumeOptions();
  
  // Select the saved resume
  document.getElementById('resumeSelect').value = currentResumeId;
  
  showToast(currentResumeId ? 'Resume updated successfully!' : 'Resume saved successfully!');
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Preview resume in modal
function previewResume() {
  const formData = getFormData();
  
  // Validate
  if (!formData.name) {
    showToast('Please enter your name to preview', 'error');
    return;
  }
  
  // Generate full preview
  let previewHTML = generateProfessionalPreview(formData);
  
  // Display in modal
  document.getElementById('fullPreview').innerHTML = previewHTML;
  document.getElementById('previewModal').style.display = 'block';
}

// Close preview modal
function closePreviewModal() {
  document.getElementById('previewModal').style.display = 'none';
}

// Refresh preview
function refreshPreview() {
  updatePreview();
  showToast('Preview refreshed!', 'info');
}

// Toggle fullscreen preview
function toggleFullscreen() {
  const previewElement = document.getElementById('resumePreview');
  if (previewElement.requestFullscreen) {
    previewElement.requestFullscreen();
  } else if (previewElement.mozRequestFullScreen) { // Firefox
    previewElement.mozRequestFullScreen();
  } else if (previewElement.webkitRequestFullscreen) { // Chrome, Safari, Opera
    previewElement.webkitRequestFullscreen();
  } else if (previewElement.msRequestFullscreen) { // IE/Edge
    previewElement.msRequestFullscreen();
  }
}

// Reset form
function resetForm() {
  if (confirm('Are you sure you want to reset the form? All unsaved changes will be lost.')) {
    document.getElementById('resumeForm').reset();
    document.getElementById('experienceContainer').innerHTML = '';
    document.getElementById('educationContainer').innerHTML = '';
    experienceCounter = 0;
    educationCounter = 0;
    addExperience();
    addEducation();
    currentResumeId = null;
    updatePreview();
    showToast('Form reset successfully!', 'info');
  }
}

// Show toast notification
function showToast(message, type = 'success') {
  const toast = document.getElementById('successToast');
  const toastMessage = document.getElementById('toastMessage');
  
  toastMessage.textContent = message;
  
  // Set color based on type
  if (type === 'warning') {
    toast.style.backgroundColor = '#ff9800';
  } else if (type === 'error') {
    toast.style.backgroundColor = '#f44336';
  } else if (type === 'info') {
    toast.style.backgroundColor = '#2196f3';
  } else {
    toast.style.backgroundColor = '#4CAF50';
  }
  
  toast.classList.add('show');
  
  // Auto hide after 5 seconds
  setTimeout(hideToast, 5000);
}

// Hide toast
function hideToast() {
  document.getElementById('successToast').classList.remove('show');
}

// Close modal if clicked outside
window.onclick = function(event) {
  const modal = document.getElementById('previewModal');
  if (event.target === modal) {
    closePreviewModal();
  }
};

// Download PDF (placeholder function)
function downloadPDF() {
  showToast('PDF download functionality would be implemented here.', 'info');
  // In a real application, you would generate and download a PDF
}