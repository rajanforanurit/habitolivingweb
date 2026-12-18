const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) setMenu(false);
});

// The phone shows illustrative records only. It never contacts a live society.
const examples = {
  visitors: {
    icon: 'person', time: '9:41', title: 'Visitor approved',
    text: 'Aarav can now enter through the main gate.',
    rows: [['Visitor', 'Aarav Shah'], ['Visiting', 'Flat B-402'], ['Approved at', '9:41 am']]
  },
  calling: {
    icon: 'call', time: '10:05', title: 'Main gate',
    text: 'Voice call in Habito Living',
    rows: [['Calling from', 'Flat B-402'], ['Connected to', 'Security'], ['Duration', '00:24']]
  },
  scanning: {
    icon: 'scan', time: '10:30', title: 'QR pass verified',
    text: 'The guest pass matches this invitation.',
    rows: [['Guest', 'Diya Patel'], ['Visiting', 'Flat B-402'], ['Verified at', '10:30 am']]
  },
  deliveries: {
    icon: 'parcel', time: '11:20', title: 'Parcel at the gate',
    text: 'The resident has asked you to hold this delivery for collection.',
    rows: [['Courier', 'Blue Dart'], ['Deliver to', 'Flat B-402'], ['Received at', '11:20 am']]
  },
  billing: {
    icon: 'bill', time: '2:15', title: 'June maintenance',
    text: 'Flat B-402 · Due 10 June',
    rows: [['Maintenance', '₹2,000'], ['Water charges', '₹350'], ['Total due', '₹2,350']]
  },
  notices: {
    icon: 'notice', time: '5:30', title: 'Water supply update',
    text: 'Please store water before 10 am tomorrow while we repair the pump in Block B.',
    rows: [['Date', '6 June'], ['Work hours', '10 am – 12 pm'], ['Posted by', 'Society office']]
  }
};
const features = [...document.querySelectorAll('.choices details')];
function preview(id) {
  const {icon, time, title, text, rows} = examples[id];
  document.querySelector('.status time').textContent = time;
  document.querySelector('#screen').innerHTML = `
    <div class="sheet">
      <i><svg><use href="#${icon}"/></svg></i>
      <h4>${title}</h4>
      <p>${text}</p>
      <dl>${rows.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </div>`;
}
function selectFeature(item) {
  for (const feature of features) feature.open = feature === item;
  preview(item.id);
}
for (const feature of features) {
  feature.querySelector('summary').onclick = event => {
    event.preventDefault();
    if (feature.open) feature.open = false;
    else selectFeature(feature);
  };
}
preview('visitors');

const modal = document.querySelector('dialog');
const story = document.querySelector('#story');
const scenes = {
  gate: ['guard', 'Guard app · Main gate', 'A guest arrives', 'Aarav Shah is here to visit flat B-402 without a pass. As the guard, send his details to the resident.', ['Request approval', 'request']],
  request: ['resident', 'Resident app · Flat B-402', 'Someone’s at the gate', 'Aarav Shah is waiting at the main gate. As the resident, would you like to let him in?', ['Decline', 'declined'], ['Approve', 'approved']],
  approved: ['guard', 'Guard app · Main gate', 'Visitor approved', 'Flat B-402 approved Aarav’s visit. Record his entry as he walks through the gate.', ['Record entry', 'entered']],
  entered: ['guard', 'Guard app · Entry log', 'Checked in', 'Aarav is now on the list of visitors inside the society. The guard can record his exit when he leaves.', ['Try again', 'gate'], ['Finish', 'close']],
  declined: ['guard', 'Guard app · Main gate', 'Entry declined', 'The guard sees the decision from flat B-402. Aarav hasn’t been checked in.', ['Try again', 'gate'], ['Finish', 'close']]
};
function showScene(id) {
  if (id === 'close') return modal.close();
  const [role, label, title, text, ...actions] = scenes[id];
  story.innerHTML = `
    <div class="portrait ${role}"></div>
    <small>Demo · ${label}</small>
    <h2 id="demo-title" tabindex="-1">${title}</h2>
    <p>${text}</p>
    <div class="actions">${actions.map(([name, next], index) =>
      `<button class="${index === actions.length - 1 ? 'pill' : 'outline'}" data-next="${next}">${name}</button>`
    ).join('')}</div>`;
  if (!modal.open) modal.showModal();
  story.querySelector('h2').focus({preventScroll:true});
  modal.scrollTop = 0;
}
document.querySelectorAll('[data-demo]').forEach(button => {
  button.onclick = () => showScene('gate');
});
story.onclick = event => {
  const next = event.target.dataset.next;
  if (next) showScene(next);
};
modal.querySelector('.close').onclick = () => modal.close();
modal.onclick = event => {
  if (event.target !== modal) return;
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
};

// Each group contains the icon, heading and actions available in that app.
const catalogue = {
  Residents: [
    ['scan', 'Guests & deliveries',
      'Invite visitors with a QR pass', 'Share a one-time entry code (OTP)', 'Approve or decline visitors instantly', 'Review past visits', 'Approve courier entry', 'Ask security to hold a parcel', 'Track delivery updates'],
    ['call', 'Calls & messages',
      'Make app-to-app calls to security', 'Call the society office', 'Check recent calls', 'Find neighbours in the directory', 'Chat with neighbours or the office', 'Search across the app'],
    ['notice', 'Safety & support',
      'Raise an emergency alarm', 'Find emergency contacts', 'Test gate alerts', 'Choose notification preferences', 'Report a repair with photos', 'Track complaints and replies'],
    ['person', 'Your household',
      'Request access to a flat', 'Track membership approval', 'Add family members and flag minors', 'Manage tenant details', 'Register vehicles', 'Request or withdraw a move', 'Find domestic help and check attendance'],
    ['bill', 'Bills & bookings',
      'Check outstanding dues', 'Review itemised invoices', 'Look up payment history', 'Browse society amenities', 'Reserve or cancel a booking', 'Upload personal documents', 'Read shared society files'],
    ['parcel', 'Community life',
      'Read notices and community posts', 'Submit a post for review', 'Comment on community posts', 'Track the status of your posts', 'Check lost and found', 'Buy or sell in the marketplace', 'List a flat for rent or sale']
  ],
  Guards: [
    ['scan', 'Pass verification',
      'Scan guest QR codes', 'Verify an OTP manually', 'Look up returning visitors', 'Check expected guests'],
    ['person', 'Gate register',
      'Choose the tower and flat', 'Register walk-in visitors', 'Capture a visitor photo', 'Send an instant approval request', 'Check who’s waiting', 'Record entry and exit', 'Review the gate log'],
    ['parcel', 'Courier desk',
      'Register a delivery', 'Request courier access', 'Check the resident’s decision', 'Hold parcels at the gate', 'Look up delivery records'],
    ['notice', 'Emergency response',
      'View active panic alarms', 'Acknowledge resident alerts', 'Raise a security alert', 'Record emergency entry', 'Report a shift incident'],
    ['check', 'Daily help',
      'Check the domestic help roster', 'Record staff attendance', 'Flag an unauthorised visit'],
    ['call', 'Gate communication',
      'Make app-to-app calls', 'Look up helpdesk contacts', 'Check lost and found', 'Read notifications', 'Adjust notification settings']
  ],
  Admins: [
    ['person', 'Society setup',
      'Edit society information', 'Set up towers and flats', 'Manage entrance gates', 'Assign administrator roles', 'Manage societies with super admin access', 'Review the audit log'],
    ['check', 'People & access',
      'Review resident applications', 'Look up flat occupants', 'Review move requests', 'Manage guard accounts', 'Maintain staff records', 'Add or suspend domestic help', 'Manage society vendors'],
    ['bill', 'Society operations',
      'Generate maintenance invoices', 'Record offline payments', 'Manage amenities', 'Publish society documents', 'Maintain the helpdesk directory', 'Track resident complaints'],
    ['call', 'Safety & security',
      'Make app-to-app calls', 'Update emergency contacts', 'Review emergency alarms', 'Investigate reported incidents', 'Review gate activity'],
    ['notice', 'Community updates',
      'Publish notices', 'Create resident polls', 'Open or close voting', 'Review community posts', 'Remove inappropriate posts'],
    ['parcel', 'Listings & reports',
      'Manage marketplace categories', 'Review reported items', 'Remove marketplace listings', 'Review property listing reports', 'Remove property listings', 'Check lost and found']
  ]
};
const filters = document.querySelectorAll('.filters button');
const search = document.querySelector('.search input');
const results = document.querySelector('#results');
let currentRole = 'Residents';

function renderDirectory() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  filters.forEach(button => {
    button.setAttribute('aria-pressed', !terms.length && button.textContent === currentRole);
  });
  // Render only catalogue content. Search text is used solely to filter it.
  results.innerHTML = Object.entries(catalogue).map(([role, groups]) => {
    if (!terms.length && role !== currentRole) return '';
    const sections = groups.map(([icon, title, ...actions]) => {
      const matches = actions.filter(action => {
        const text = [role, title, action].join(' ').toLowerCase();
        return terms.every(term => text.includes(term));
      });
      if (!matches.length) return '';
      return `<div><h3><svg aria-hidden="true"><use href="#${icon}"/></svg>${title}</h3>
        <ul>${matches.map(action => `<li><svg aria-hidden="true"><use href="#check"/></svg>${action}</li>`).join('')}</ul></div>`;
    }).join('');
    if (!sections) return '';
    return `${terms.length ? `<p class="result-role">${role}</p>` : ''}<div class="groups">${sections}</div>`;
  }).join('') || '<p>No matching features. Try “QR”, “calls” or “invoices”.</p>';
}
function browseRole(role) {
  currentRole = role;
  search.value = '';
  renderDirectory();
}
filters.forEach(button => {
  button.onclick = () => browseRole(button.textContent);
});
document.querySelectorAll('[data-role]').forEach(link => {
  link.onclick = () => browseRole(link.dataset.role);
});
search.addEventListener('input', renderDirectory);
renderDirectory();
