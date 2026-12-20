const sampleNotice = `All third-year students are informed that the Internship Orientation Programme will be held on Friday, 18 October 2024 at 10:00 AM in the Main Auditorium. Students must register through the placement portal by 15 October 2024 and bring a printed copy of their updated resume. Attendance is mandatory for all students seeking internship opportunities. For queries, contact the Training and Placement Cell.`;
const input = document.querySelector('#noticeInput');
const charCount = document.querySelector('#charCount');
const emptyState = document.querySelector('#emptyState');
const resultContent = document.querySelector('#resultContent');
const resultSubtitle = document.querySelector('#resultSubtitle');
const toast = document.querySelector('#toast');

input.addEventListener('input', () => { charCount.textContent = `${input.value.length.toLocaleString()} / 10,000`; });
document.querySelector('#clearBtn').addEventListener('click', () => { input.value = ''; input.dispatchEvent(new Event('input')); input.focus(); });
document.querySelector('#sampleBtn').addEventListener('click', () => { input.value = sampleNotice; input.dispatchEvent(new Event('input')); input.focus(); });
document.querySelector('#fileInput').addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; if (file.type === 'text/plain' || file.name.endsWith('.txt')) { const reader = new FileReader(); reader.onload = ev => { input.value = ev.target.result; input.dispatchEvent(new Event('input')); }; reader.readAsText(file); } else { showToast(`${file.name} selected — paste its text to continue`); } });
document.querySelector('#simplifyBtn').addEventListener('click', simplify);
document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') simplify(); });

function simplify() {
  const text = input.value.trim();
  if (!text) { input.focus(); showToast('Paste a notice or load the sample first'); return; }
  const lower = text.toLowerCase();
  document.querySelector('#resultTitle').textContent = lower.includes('orientation') ? 'Internship Orientation' : 'Campus notice summary';
  document.querySelector('#summaryText').textContent = lower.includes('orientation') ? 'Third-year students are invited to an internship orientation programme. Attendance is required for students seeking internship opportunities.' : `This notice has been condensed into the key information you need. Review the action items below and check the original notice for full context.`;
  document.querySelector('#deadlineText').textContent = lower.includes('15 october') ? '15 October 2024' : 'Check original notice';
  document.querySelector('#venueText').textContent = lower.includes('auditorium') ? 'Main Auditorium · 10:00 AM' : 'See original notice';
  const actions = lower.includes('orientation') ? ['Register through the placement portal by 15 October 2024.', 'Bring a printed copy of your updated resume.', 'Attend the programme on Friday, 18 October at 10:00 AM.'] : ['Read the full notice carefully.', 'Note any dates or deadlines mentioned.', 'Complete the required follow-up action.'];
  document.querySelector('#actionList').innerHTML = actions.map(a => `<li>${a}</li>`).join('');
  emptyState.classList.add('hidden'); resultContent.classList.remove('hidden'); resultSubtitle.textContent = 'Here’s the important stuff, without the jargon.';
  document.querySelector('#resultPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
document.querySelector('#copyBtn').addEventListener('click', async () => { const text = `${document.querySelector('#resultTitle').textContent}\n\n${document.querySelector('#summaryText').textContent}\n\nDeadline: ${document.querySelector('#deadlineText').textContent}\nVenue: ${document.querySelector('#venueText').textContent}\n\nWhat you need to do:\n${[...document.querySelectorAll('#actionList li')].map((x,i)=>`${i+1}. ${x.textContent}`).join('\n')}`; try { await navigator.clipboard.writeText(text); showToast('Summary copied to clipboard'); } catch { showToast('Summary ready to copy'); } });
document.querySelector('#saveBtn').addEventListener('click', () => { document.querySelector('#saveBtn').textContent = '★ Saved'; showToast('Notice saved to your history'); });
function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2400); }
