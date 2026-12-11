const previewContent = document.getElementById('previewContent');

const previewDashboards = {
  student: {
    title: 'Student Portal',
    welcome: 'Welcome, Mary Wanjiku',
    cards: [
      ['My class', 'Form 2 · Stream A'],
      ['Admission number', 'ADM-001'],
      ['Attendance this term', 'Present 42 days · Absent 2 days'],
      ['Recent results', '<ul><li>English · B</li><li>Mathematics · B-</li><li>Biology · A-</li></ul>'],
      ['School notices', '<ul><li>Term closes on Friday</li><li>Science club meets Wednesday</li></ul>'],
      ['My report', 'Your latest term report is ready to view.']
    ]
  },
  teacher: {
    title: 'Teacher Portal',
    welcome: 'Welcome, Jane Mwangi',
    cards: [
      ['Staff ID', 'TCH-001'],
      ['Assigned classes', 'Form 2 · Stream A<br>Form 3 · Stream B'],
      ['Assigned subjects', 'Mathematics · Biology'],
      ['Today’s tasks', '<ul><li>Mark Form 2 attendance</li><li>Review assessment marks</li></ul>'],
      ['Teaching timetable', '09:00 · Mathematics<br>11:00 · Biology'],
      ['School notices', 'Staff meeting · Friday at 3:00 pm']
    ]
  },
  administrator: {
    title: 'Administrator Portal',
    welcome: 'Welcome, School Administrator',
    cards: [
      ['Students', '<span class="stat-number">428</span>'],
      ['Teachers', '<span class="stat-number">32</span>'],
      ['Active classes', '<span class="stat-number">18</span>'],
      ['School setup', '<ul><li>Manage students and teachers</li><li>Set up classes and subjects</li></ul>'],
      ['Academic records', '<ul><li>Review submitted marks</li><li>Monitor attendance</li></ul>'],
      ['Recent notice', 'Term closing date shared with students and teachers.']
    ]
  }
};

document.querySelectorAll('[data-preview-role]').forEach((button) => {
  button.addEventListener('click', () => showPreview(button.dataset.previewRole));
});

document.getElementById('previewBack').addEventListener('click', () => {
  document.getElementById('previewDashboard').hidden = true;
  document.getElementById('previewHome').hidden = false;
});

function showPreview(role) {
  const dashboard = previewDashboards[role];
  if (!dashboard) return;

  document.getElementById('previewTitle').textContent = dashboard.title;
  document.getElementById('previewWelcome').textContent = dashboard.welcome;
  previewContent.innerHTML = dashboard.cards.map(([title, body]) =>
    `<article class="panel"><h2>${title}</h2><div>${body}</div></article>`
  ).join('');
  document.getElementById('previewHome').hidden = true;
  document.getElementById('previewDashboard').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
