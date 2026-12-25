// Enquiry form: fills itself in from the link you came from, then checks each answer.
const form = document.querySelector('#enquiry');
const params = new URLSearchParams(location.search);
form.home.innerHTML = '<option value="">I’m not sure yet</option>' + HOMES.map(h => `<option value="${h.id}">${h.name}, ${money(h.price)}</option>`).join('');
if ([...form.about.options].some(o => o.value === params.get('about'))) form.about.value = params.get('about');
if (HOMES.some(h => h.id === params.get('home'))) form.home.value = params.get('home');

const showHome = () => { document.querySelector('#homeField').hidden = form.about.value !== 'viewing'; };
form.about.addEventListener('change', showHome);
showHome();

const rules = {
  name: v => v.trim() ? '' : 'Add your name so we know who to ask for.',
  email: v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Add an email address like name@example.com.',
  message: v => v.trim().length >= 10 ? '' : 'Tell us a little more, at least ten characters.',
};
form.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#done').textContent = '';
  const bad = Object.keys(rules).filter(name => {
    const input = form.elements[name], text = rules[name](input.value);
    document.getElementById(`${name}-e`).textContent = text;
    input.setAttribute('aria-invalid', Boolean(text));
    input.setAttribute('aria-describedby', `${name}-e`);
    return text;
  });
  if (bad.length) return form.elements[bad[0]].focus();
  // Connect a form service here for a live business.
  document.querySelector('#done').textContent = 'All filled in correctly. Fennimore Row is a concept brand, so no enquiry was sent.';
});
