const check = document.querySelector('#security-check');
const result = document.querySelector('#check-result');
const subjects = {
  inventory: { label: 'Overzicht', action: 'Maak een lijst van apparaten, software, accounts en belangrijke gegevens. Wijs per onderdeel een eigenaar aan.' },
  mfa: { label: 'Meervoudige verificatie', action: 'Schakel MFA eerst in voor e-mail, administratie en accounts met beheerdersrechten.' },
  updates: { label: 'Updates', action: 'Leg vast wie updates uitvoert en controleert, inclusief apparaten en software van leveranciers.' },
  backup: { label: 'Back-up en herstel', action: 'Maak een back-up van kritieke gegevens en test of je een bestand of systeem echt kunt herstellen.' },
  access: { label: 'Toegangsbeheer', action: 'Maak een vast proces voor het geven, wijzigen en intrekken van toegang.' },
  incident: { label: 'Incidentplan', action: 'Leg contactpersonen en de eerste stappen bij uitval, fraude of een mogelijk datalek vast.' }
};

check?.addEventListener('submit', event => {
  event.preventDefault();
  const answers = new FormData(check);
  const ordered = Object.entries(subjects).map(([key, subject]) => ({ ...subject, value: answers.get(key) }));
  if (ordered.some(item => !item.value)) {
    result.hidden = false;
    result.replaceChildren();
    const message = document.createElement('p');
    message.textContent = 'Beantwoord eerst alle zes vragen.';
    result.append(message);
    return;
  }
  const gaps = ordered.filter(item => item.value !== 'yes').sort((a, b) => (a.value === 'no' ? 0 : 1) - (b.value === 'no' ? 0 : 1));
  const title = document.createElement('h3');
  title.textContent = gaps.length === 0 ? 'Een sterke start' : `${gaps.length} aandachtspunt${gaps.length === 1 ? '' : 'en'} voor je digitale basis`;
  const intro = document.createElement('p');
  intro.textContent = gaps.length === 0 ? 'Je hebt alle zes basisvragen met ja beantwoord. Blijf de maatregelen regelmatig testen en aanpassen aan veranderingen in je bedrijf.' : 'Begin met de onderdelen hieronder. Bespreek de uitvoering en de risico’s met je IT-verantwoordelijke of adviseur.';
  result.replaceChildren(title, intro);
  if (gaps.length) {
    const list = document.createElement('ul');
    gaps.forEach(item => { const li = document.createElement('li'); const strong = document.createElement('strong'); strong.textContent = `${item.label}: `; li.append(strong, document.createTextNode(item.action)); list.append(li); });
    result.append(list);
  }
  const note = document.createElement('p');
  note.className = 'result-note';
  note.textContent = 'Dit is een eerste oriëntatie, geen audit. Je antwoorden blijven alleen in deze browserpagina zolang die open is.';
  result.append(note);
  result.hidden = false;
  result.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
});

document.querySelector('#year').textContent = String(new Date().getFullYear());
