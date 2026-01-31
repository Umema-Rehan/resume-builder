// Save Resume
function saveResume() {
  const resume = {
    name: document.getElementById("name").value,
    skills: document.getElementById("skills").value,
    summary: document.getElementById("summary").value
  };

  localStorage.setItem("resume", JSON.stringify(resume));
  alert("Resume Saved!");
}

// View Resume
function loadResume() {
  const resume = JSON.parse(localStorage.getItem("resume"));
  if (!resume) return;

  document.getElementById("rName").innerText = resume.name;
  document.getElementById("rSkills").innerText = resume.skills;
  document.getElementById("rSummary").innerText = resume.summary;
}

// Delete Resume
function deleteResume() {
  localStorage.removeItem("resume");
  alert("Resume Deleted!");
}

// Download PDF (basic)
function downloadPDF() {
  window.print();
}




 <div class="resume-card" data-id="${resume.id}">
                    <div class="resume-preview">
                        <i class="fas fa-file-alt" style="font-size: 60px; color: #667eea;"></i>
                        <div class="template-badge">${resume.template || 'Professional'}</div>
                    </div>
                    <div class="resume-info">
                        <h3 class="resume-title">${resume.title || 'Untitled Resume'}</h3>
                        <div class="resume-meta">
                            <div class="resume-date">
                                <i class="far fa-calendar-alt"></i>
                                <span>Created: ${formatDate(resume.created_at)}</span>
                            </div>
                            <div class="resume-date">
                                <i class="far fa-clock"></i>
                                <span>Updated: ${formatDate(resume.updated_at)}</span>
                            </div>
                        </div>
                        <div class="resume-actions">
                            <button class="action-btn view-btn" onclick="viewResume('${resume.id}')">
                                <i class="fas fa-eye"></i> Preview
                            </button>
                            <button class="action-btn edit-btn" onclick="editResume('${resume.id}')">
                                <i class="fas fa-edit"></i> Edit
                            </button>
                            <button class="action-btn delete-btn" onclick="showDeleteModal('${resume.id}', '${resume.title || 'Untitled Resume'}')">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                            <button class="action-btn download-btn" onclick="downloadResume('${resume.id}')">
                                <i class="fas fa-download"></i> Download PDF
                            </button>
                        </div>
                    </div>
                </div>
            





            // Supabase Configuration
const SUPABASE_URL = 'https://banshodadalbwyebnzmv.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_pgk3xS4bS_9bhILoAZn4kA_9A5Ec6WM';

// Initialize with better error handling
let supabase;
try {
  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
} catch (error) {
  console.error('Supabase initialization failed:', error);
}

// Check auth on page load
document.addEventListener('DOMContentLoaded', async () => {
  if (!supabase) {
    console.error('Supabase client not initialized');
    return;
  }
  
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      console.log('User logged in:', session.user.email);
    }
  } catch (error) {
    console.error('Auth check failed:', error);
  }
});





// Supabase Configuration
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Initialize with better error handling
let supabase;
try {
  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
} catch (error) {
  console.error('Supabase initialization failed:', error);
}

