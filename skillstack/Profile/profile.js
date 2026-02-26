// Profile Image Upload
const profileUpload = document.getElementById('profile-upload');
const profilePic = document.getElementById('profile-pic');

profileUpload.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            profilePic.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// Edit Code Profiles
function toggleEditProfiles() {
    const profileList = document.getElementById('profiles-list');
    const editBtn = document.querySelector('.edit-btn');
    const saveBtn = document.querySelector('.save-btn');
    
    // Switch Buttons
    editBtn.style.display = 'none';
    saveBtn.style.display = 'inline-block';

    // Convert links to inputs
    const links = profileList.querySelectorAll('a');
    let html = '';
    links.forEach(link => {
        const url = link.getAttribute('href');
        const text = link.querySelector('span').innerText;
        const iconClass = link.querySelector('i').className;
        
        html += `
            <div class="profile-input-group" style="margin-bottom: 10px; display: flex; gap: 5px;">
                <input type="text" class="profile-name-input" value="${text}" placeholder="Platform" style="width: 40%;">
                <input type="text" class="profile-url-input" value="${url}" placeholder="URL" style="width: 60%;">
                <input type="hidden" class="profile-icon-input" value="${iconClass}"> 
            </div>
        `;
    });
    // Add a simple "Add New" placeholder or button could go here, keeping it simple for now
    profileList.innerHTML = html;
}

function saveProfiles() {
    const profileList = document.getElementById('profiles-list');
    const editBtn = document.querySelector('.edit-btn');
    const saveBtn = document.querySelector('.save-btn');
    
    // Switch Buttons
    editBtn.style.display = 'inline-block';
    saveBtn.style.display = 'none';

    // Convert inputs back to links
    const inputGroups = profileList.querySelectorAll('.profile-input-group');
    let html = '';
    
    inputGroups.forEach(group => {
        const name = group.querySelector('.profile-name-input').value;
        const url = group.querySelector('.profile-url-input').value;
        let iconClass = group.querySelector('.profile-icon-input').value;

        // Simple auto-icon logic
        if(name.toLowerCase().includes('linkedin')) iconClass = 'fa-brands fa-linkedin';
        else if(name.toLowerCase().includes('github')) iconClass = 'fa-brands fa-github';
        else if(name.toLowerCase().includes('leetcode')) iconClass = 'fa-brands fa-leetcode';
        else if(name.toLowerCase().includes('hackerrank')) iconClass = 'fa-brands fa-hackerrank';
        else if(name.toLowerCase().includes('codeforces')) iconClass = 'fa-solid fa-code';
        
        html += `
            <a href="${url}">
                <i class="${iconClass}"></i>
                <span>${name}</span>
            </a>
        `;
    });

    profileList.innerHTML = html;
}

// Semester Chart Interaction
const semesterData = {
    1: { 
        gpa: '8.2', 
        status: 'Completed', 
        pass: true,
        tasks: [
            { name: 'NPTEL-Elite+Silver', points: 3 },
            { name: 'Workshop', points: 2 },
            { name: 'Cultural', points: 3 }
        ]
    },
    2: { 
        gpa: '8.5', 
        status: 'Completed', 
        pass: true,
        tasks: [
            { name: 'Hackathon-Participate', points: 3 },
            { name: 'Sports/Music', points: 3 }
        ]
    },
    3: { 
        gpa: '8.4', 
        status: 'Completed', 
        pass: true,
        tasks: [
            { name: 'Internship-Online', points: 4 },
            { name: 'Volunteer Activities', points: 3 }
        ]
    },
    4: { 
        gpa: '8.53', 
        status: 'Completed', 
        pass: true,
        tasks: [
            { name: 'Certification-Global', points: 6 },
            { name: 'Value Added Courses', points: 4 }
        ]
    },
    5: { 
        gpa: '--', 
        status: 'Ongoing', 
        pass: false,
        tasks: [
            { name: 'NPTEL-Pass', points: 2 }
        ]
    },
    6: { gpa: '--', status: 'Upcoming', pass: false, tasks: [] },
    7: { gpa: '--', status: 'Upcoming', pass: false, tasks: [] },
    8: { gpa: '--', status: 'Upcoming', pass: false, tasks: [] }
};


const slices = document.querySelectorAll('.slice');
const detailsCard = document.getElementById('sem-details');

// Helper to update details card
function updateDetailsCard(sem, color) {
    const data = semesterData[sem];
    const statusClass = data.pass ? 'status-pass' : 'status-ongoing';
    
    // Generate Task List HTML
    let tasksHtml = '';
    let totalPoints = 0;
    
    if(data.tasks && data.tasks.length > 0) {
        tasksHtml = '<div class="tasks-container" style="margin-top: 15px; border-top: 1px solid #eee; padding-top: 10px;">';
        tasksHtml += '<h4 style="font-size: 0.9rem; color: #888; margin-bottom: 8px;">Completed Tasks</h4>';
        data.tasks.forEach(task => {
            totalPoints += task.points;
            tasksHtml += `
                <div class="sem-task-row" style="display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 0.9rem;">
                    <span style="color: #444;">${task.name}</span>
                    <span style="font-weight: 600;">${task.points}</span>
                </div>
            `;
        });
        tasksHtml += '</div>';
    } else {
        tasksHtml = '<div style="margin-top: 15px; color: #999; font-size: 0.9rem;">No tasks recorded</div>';
    }

    detailsCard.style.borderColor = color;
    detailsCard.innerHTML = `
        <div class="sem-detail-content">
            <div class="sem-detail-header">
                <h3>Semester ${sem}</h3>
                <span class="status-badge ${statusClass}">${data.status}</span>
            </div>
            <div class="sem-info-row">
                <span class="sem-info-label">CGPA</span>
                <span class="sem-info-val">${data.gpa}</span>
            </div>
            
            ${tasksHtml}

            <div class="sem-info-row" style="margin-top: 15px; border-top: 2px solid #eee; padding-top: 10px;">
                <span class="sem-info-label" style="font-weight: 700; color: #333;">Total Points</span>
                <span class="sem-info-val" style="font-weight: 700; color: var(--primary-color);">${totalPoints} / 16</span>
            </div>
        </div>
    `;
}

// Helper to reset details card (to empty or active slice)
function resetDetailsCard() {
    const activeSlice = document.querySelector('.chart-slice.active');
    if (activeSlice) {
        const sem = activeSlice.getAttribute('data-sem');
        const color = activeSlice.getAttribute('fill'); // or style fill
        updateDetailsCard(sem, color);
    } else {
        detailsCard.style.borderColor = "#eee";
        detailsCard.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-arrow-pointer"></i>
                <p>Click a semester to see details</p>
            </div>
        `;
    }
}

// SVG Chart Generation
function createSVGChart() {
    const container = document.getElementById('chart-container');
    const radius = 150; 
    const centerX = 175; 
    const centerY = 175;
    const numSlices = 8;
    const sliceAngle = 360 / numSlices;
    
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("viewBox", "0 0 350 350");
    svg.style.transform = "rotate(-90deg)"; 
    svg.style.overflow = "visible";

    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF', '#FF6384'];

    for (let i = 0; i < numSlices; i++) {
        const startAngle = i * sliceAngle;
        const endAngle = (i + 1) * sliceAngle;
        const startRad = (startAngle * Math.PI) / 180;
        const endRad = (endAngle * Math.PI) / 180;
        const x1 = centerX + radius * Math.cos(startRad);
        const y1 = centerY + radius * Math.sin(startRad);
        const x2 = centerX + radius * Math.cos(endRad);
        const y2 = centerY + radius * Math.sin(endRad);

        const d = `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;

        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", d);
        path.setAttribute("fill", colors[i]);
        path.setAttribute("stroke", "#fff");
        path.setAttribute("stroke-width", "2");
        path.setAttribute("class", "chart-slice");
        path.setAttribute("data-sem", i + 1);

        // Click Interaction
        path.addEventListener('click', function(e) {
            e.stopPropagation(); 
            // Reset all
            document.querySelectorAll('.chart-slice').forEach(el => {
                el.classList.remove('active');
                el.style.transform = "scale(1)";
                el.style.opacity = "0.8";
            });
            // Activate this
            this.classList.add('active');
            this.style.transform = "scale(1.1)";
            this.style.opacity = "1";
            
            updateDetailsCard(i + 1, colors[i]);
        });

        // Hover Interaction (Now updates details too)
        path.addEventListener('mouseenter', function() {
            // Visual scale if not active
            if (!this.classList.contains('active')) {
                this.style.transform = "scale(1.05)";
                this.style.opacity = "1";
            }
            // Always show details on hover
            updateDetailsCard(i + 1, colors[i]);
        });

        path.addEventListener('mouseleave', function() {
            // Revert visual if not active
            if (!this.classList.contains('active')) {
                this.style.transform = "scale(1)";
                this.style.opacity = "0.8";
            }
            // Revert details to active state or empty
            resetDetailsCard();
        });

        svg.appendChild(path);

        // Add Text Label
        const midAngle = startAngle + (sliceAngle / 2);
        const midRad = (midAngle * Math.PI) / 180;
        const textRadius = radius * 0.75; 
        const textX = centerX + textRadius * Math.cos(midRad);
        const textY = centerY + textRadius * Math.sin(midRad);

        const text = document.createElementNS(ns, "text");
        text.setAttribute("x", textX);
        text.setAttribute("y", textY);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "central");
        text.setAttribute("fill", "#fff");
        text.setAttribute("font-size", "1.2rem");
        text.setAttribute("font-weight", "bold");
        text.setAttribute("pointer-events", "none"); 
        text.setAttribute("transform", `rotate(90, ${textX}, ${textY})`);
        text.textContent = i + 1;

        svg.appendChild(text);
    }

    container.insertBefore(svg, container.querySelector('.inner-circle'));
}

// Initialize Chart
createSVGChart();

// Global Click to Reset
document.addEventListener('click', function(e) {
    const isSlice = e.target.classList.contains('chart-slice');
    if(!isSlice) {
        // Deactivate all
        document.querySelectorAll('.chart-slice').forEach(el => {
            el.classList.remove('active');
            el.style.transform = "scale(1)";
            el.style.opacity = "0.8";
        });
        resetDetailsCard();
    }
});

// ===== Tab Switching =====
document.querySelectorAll('.progress-tabs a[data-tab]').forEach(tab => {
    tab.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active from all tabs
        document.querySelectorAll('.progress-tabs a').forEach(t => t.classList.remove('active'));
        // Add active to clicked tab
        this.classList.add('active');
        
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Show target tab content
        const tabName = this.getAttribute('data-tab');
        const targetContent = document.getElementById('tab-' + tabName);
        if(targetContent) {
            targetContent.classList.add('active');
        }
    });
});

// ===== Add Certificate =====
const certGradients = [
    '', // default purple-blue
    'cert-card-gold',
    'cert-card-teal',
    'cert-card-orange',
    'cert-card-purple',
    'cert-card-pink',
    'cert-card-green'
];

function addCertificate(category) {
    const title = prompt('Certificate Title:');
    if(!title) return;
    
    const issuer = prompt('Issuer / Organization:');
    if(!issuer) return;
    
    const date = prompt('Date (e.g., Jan 2024):');
    if(!date) return;
    
    const credits = prompt('Credits:');
    if(!credits) return;
    
    const grid = document.getElementById('cert-' + category);
    if(!grid) return;
    
    // Pick a random gradient variant
    const randomClass = certGradients[Math.floor(Math.random() * certGradients.length)];
    
    const card = document.createElement('div');
    card.className = 'cert-card ' + randomClass;
    card.innerHTML = `
        <div class="cert-card-icon"><i class="fa-solid fa-award"></i></div>
        <h4>${title}</h4>
        <p class="cert-issuer">${issuer}</p>
        <p class="cert-date">${date}</p>
        <span class="cert-credit-badge">${credits} Credits</span>
    `;
    
    // Animate in
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    grid.appendChild(card);
    
    requestAnimationFrame(() => {
        card.style.transition = 'all 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });
}

// ===== Certificate Detail Modal =====
const certModal = document.getElementById('cert-modal');
const certModalClose = document.getElementById('cert-modal-close');
const certFileInput = document.getElementById('cert-file-input');
const certPreviewImg = document.getElementById('cert-preview-img');
const certPreviewPdf = document.getElementById('cert-preview-pdf');
const certPreviewEmpty = document.getElementById('cert-preview-empty');
const certUploadArea = document.getElementById('cert-upload-area');

let currentOpenCard = null;

// Open modal on card click
function openCertModal(card) {
    currentOpenCard = card;
    
    // Fill details from data attributes
    document.getElementById('modal-title').textContent = card.dataset.title || card.querySelector('h4').textContent;
    document.getElementById('modal-issuer').textContent = card.dataset.issuer || card.querySelector('.cert-issuer').textContent;
    document.getElementById('modal-date').textContent = card.dataset.date || card.querySelector('.cert-date').textContent;
    document.getElementById('modal-credits').textContent = (card.dataset.credits || '0') + ' Credits';
    document.getElementById('modal-desc').textContent = card.dataset.desc || 'No description available.';
    
    // Copy the card's icon to modal
    const cardIcon = card.querySelector('.cert-card-icon i');
    if (cardIcon) {
        document.querySelector('#modal-icon i').className = cardIcon.className;
    }
    
    // Reset preview
    certPreviewImg.style.display = 'none';
    certPreviewPdf.style.display = 'none';
    certPreviewEmpty.style.display = 'flex';
    
    // Check if card has a stored file
    const storedFile = card.dataset.fileUrl;
    const storedType = card.dataset.fileType;
    if (storedFile) {
        showPreview(storedFile, storedType);
        showUploadSuccess(card.dataset.fileName || 'Uploaded file');
    } else {
        // Reset upload area
        certUploadArea.innerHTML = `
            <input type="file" id="cert-file-input" accept="image/*,.pdf" hidden>
            <label for="cert-file-input" class="cert-upload-label" id="cert-upload-label">
                <i class="fa-solid fa-cloud-arrow-up"></i>
                <span>Click to upload certificate</span>
                <small>Supports: Images, PDF</small>
            </label>
        `;
        // Re-bind the new file input
        const newInput = document.getElementById('cert-file-input');
        newInput.addEventListener('change', handleFileUpload);
    }
    
    // Show modal
    certModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function showPreview(url, type) {
    certPreviewEmpty.style.display = 'none';
    if (type && type.includes('pdf')) {
        certPreviewPdf.src = url;
        certPreviewPdf.style.display = 'block';
        certPreviewImg.style.display = 'none';
    } else {
        certPreviewImg.src = url;
        certPreviewImg.style.display = 'block';
        certPreviewPdf.style.display = 'none';
    }
}

function showUploadSuccess(fileName) {
    certUploadArea.innerHTML = `
        <div class="cert-upload-success">
            <i class="fa-solid fa-circle-check"></i>
            <span>${fileName}</span>
        </div>
    `;
}

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(ev) {
        const url = ev.target.result;
        const type = file.type;
        
        // Show preview
        showPreview(url, type);
        
        // Store on the card for persistence in session
        if (currentOpenCard) {
            currentOpenCard.dataset.fileUrl = url;
            currentOpenCard.dataset.fileType = type;
            currentOpenCard.dataset.fileName = file.name;
        }
        
        // Show success state
        showUploadSuccess(file.name);
    };
    reader.readAsDataURL(file);
}

// Bind file input
if (certFileInput) {
    certFileInput.addEventListener('change', handleFileUpload);
}

// Close modal
function closeCertModal() {
    certModal.classList.remove('active');
    document.body.style.overflow = '';
    currentOpenCard = null;
    
    // Clear preview
    certPreviewImg.style.display = 'none';
    certPreviewImg.src = '';
    certPreviewPdf.style.display = 'none';
    certPreviewPdf.src = '';
}

certModalClose.addEventListener('click', closeCertModal);

// Close on overlay click
certModal.addEventListener('click', function(e) {
    if (e.target === certModal) {
        closeCertModal();
    }
});

// Close on ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && certModal.classList.contains('active')) {
        closeCertModal();
    }
});

// Attach click to all cert cards (existing + future via delegation)
document.addEventListener('click', function(e) {
    const card = e.target.closest('.cert-card');
    if (card && !e.target.closest('.cert-add-btn')) {
        openCertModal(card);
    }
});
