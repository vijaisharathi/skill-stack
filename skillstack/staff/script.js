// Data
const students = [
  { initials: 'S', name: 'Sneha Rao', roll: 'CS21B0018', score: 94.2, cgpa: 9.3, certs: 12, attendance: 94 },
  { initials: 'V', name: 'Vikram Nair', roll: 'CS21B0022', score: 91.7, cgpa: 9.1, certs: 10, attendance: 89 },
  { initials: 'A', name: 'Arjun Mehta', roll: 'CS21B0034', score: 89.4, cgpa: 8.9, certs: 7, attendance: 88 },
  { initials: 'D', name: 'Dev Sharma', roll: 'CS21B0102', score: 95.8, cgpa: 9.6, certs: 15, attendance: 96 },
  { initials: 'M', name: 'Meera Pillai', roll: 'CS21B0056', score: 97.1, cgpa: 9.8, certs: 18, attendance: 98 },
];

const pendingRequests = [
  { initials: 'S', name: 'Sneha Rao', roll: 'CS21B0018', text: 'Re-evaluation for CS Math assignment', date: '2026-02-12' },
  { initials: 'V', name: 'Vikram Nair', roll: 'CS21B0022', text: 'Extension for project submission', date: '2026-02-15' },
  { initials: 'A', name: 'Arjun Mehta', roll: 'CS21B0034', text: 'Request for intern credit approval', date: '2026-02-17' },
];

// Render page based on ID
function renderPage(pageId) {
  const container = document.getElementById('mainContent');
  if (!container) return;

  // Update active class on nav
  document.querySelectorAll('.nav-item').forEach(link => link.classList.remove('active'));
  document.querySelector(`.nav-item[data-page="${pageId}"]`)?.classList.add('active');

  let html = '';

  if (pageId === 'students') {
    html = `
      <div class="page-header"><h1><i class="fas fa-user-graduate" style="margin-right:12px;"></i>My students</h1></div>
      <div class="card">
        <h3><i class="fas fa-id-card"></i> All students under guidance</h3>
        <div class="card-grid">
          ${students.map(s => `
            <article class="student-card">
              <div class="student-score">${s.score}</div>
              <div class="student-photo-wrap"><div class="student-circle">${s.initials}</div></div>
              <div class="student-name">${s.name}</div>
              <div class="student-roll">${s.roll}</div>
              <div class="student-meta">
                <div class="meta-item"><span class="meta-label">CGPA</span><span class="meta-value">${s.cgpa}</span></div>
                <div class="meta-item"><span class="meta-label">Certificates</span><span class="meta-value">${s.certs}</span></div>
                <div class="meta-item"><span class="meta-label">Attendance</span><span class="meta-value">${s.attendance}%</span></div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  } 
  else if (pageId === 'class') {
    const topThree = students.slice(0,3);
    html = `
      <div class="page-header"><h1><i class="fas fa-ranking-star"></i> Class leaderboard</h1></div>
      <div class="card">
        <h3><i class="fas fa-chart-line"></i> Top 3 — class A</h3>
        <div class="leaderboard-container">
          <div class="rank-card rank-2">
            <div class="rank-badge">2</div>
            <div class="rank-photo-wrap"><div class="rank-circle">${topThree[1].initials}</div></div>
            <div class="rank-name">${topThree[1].name}</div>
            <div class="rank-score">${topThree[1].score}</div>
          </div>
          <div class="rank-card rank-1">
            <div class="rank-badge">1</div>
            <div class="rank-photo-wrap"><div class="rank-circle">${topThree[0].initials}</div></div>
            <div class="rank-name">${topThree[0].name}</div>
            <div class="rank-score">${topThree[0].score}</div>
          </div>
          <div class="rank-card rank-3">
            <div class="rank-badge">3</div>
            <div class="rank-photo-wrap"><div class="rank-circle">${topThree[2].initials}</div></div>
            <div class="rank-name">${topThree[2].name}</div>
            <div class="rank-score">${topThree[2].score}</div>
          </div>
        </div>
      </div>
    `;
  } 
  else if (pageId === 'overall') {
    const overall = [students[4], students[3], students[0]];
    html = `
      <div class="page-header"><h1><i class="fas fa-globe"></i> Overall leaderboard</h1></div>
      <div class="card">
        <h3><i class="fas fa-crown"></i> Institute wide top 3</h3>
        <div class="leaderboard-container">
          <div class="rank-card rank-2">
            <div class="rank-badge">2</div>
            <div class="rank-photo-wrap"><div class="rank-circle">${overall[1].initials}</div></div>
            <div class="rank-name">${overall[1].name}</div>
            <div class="rank-score">${overall[1].score}</div>
          </div>
          <div class="rank-card rank-1">
            <div class="rank-badge">1</div>
            <div class="rank-photo-wrap"><div class="rank-circle">${overall[0].initials}</div></div>
            <div class="rank-name">${overall[0].name}</div>
            <div class="rank-score">${overall[0].score}</div>
          </div>
          <div class="rank-card rank-3">
            <div class="rank-badge">3</div>
            <div class="rank-photo-wrap"><div class="rank-circle">${overall[2].initials}</div></div>
            <div class="rank-name">${overall[2].name}</div>
            <div class="rank-score">${overall[2].score}</div>
          </div>
        </div>
      </div>
    `;
  } 
  else if (pageId === 'pending') {
    html = `
      <div class="page-header"><h1><i class="fas fa-bell"></i> Pending requests</h1></div>
      <div class="card">
        <h3><i class="fas fa-list-check"></i> Awaiting action</h3>
        <ul class="request-list">
          ${pendingRequests.map(req => `
            <li class="request-item">
              <div class="req-left">
                <div class="req-circle">${req.initials}</div>
                <div class="req-info">
                  <div class="req-name">${req.name}</div>
                  <div class="req-roll">${req.roll}</div>
                </div>
              </div>
              <div class="req-body">
                <div class="req-text">${req.text}</div>
                <div class="req-date"><i class="far fa-calendar-alt"></i> ${req.date}</div>
              </div>
              <div class="req-actions">
                <button class="btn-approve" onclick="alert('Approved (demo)')"><i class="fas fa-check"></i> Approve</button>
                <button class="btn-reject" onclick="alert('Rejected (demo)')"><i class="fas fa-times"></i> Reject</button>
              </div>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  container.innerHTML = html;
}

// Initialize navigation
document.addEventListener('DOMContentLoaded', function() {
  const path = window.location.pathname;
  let pageId = 'students'; // Default to students (dashboard)

  if (path.includes('class.html') || path.includes('overall.html') || path.includes('pending-requests.html')) {
    // These pages have static content, do not overwrite with renderPage
    return;
  }

  renderPage(pageId);
});