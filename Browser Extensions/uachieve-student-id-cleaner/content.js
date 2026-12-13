(() => {
  'use strict';

  if (location.origin !== 'https://uachieve.miamioh.edu' ||
      location.pathname !== '/selfservice/student/search.html') return;

  const DOMAIN = /@miamioh\.edu$/i;
  const editable = 'input:not([type]), input[type="text" i], input[type="search" i], input[type="email" i], input[type="tel" i]';
  const normalized = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const labelMatches = value => /^(?:enter)?studentid(?:required|optional|number)?$/.test(normalized(value));
  const identifierMatches = value => /^(?:(?:txt|input|field|search|studentsearch|searchcriteria|student|criteria|form|txtsearch)?studentid(?:input|field|text|search|number|value|textbox)?|stuid|stuidinput|stuidfield)$/.test(normalized(value));

  function isStudentIdField(field) {
    if (!(field instanceof HTMLInputElement) || !field.matches(editable) || field.readOnly || field.disabled) return false;
    if ([field.id, field.name].some(identifierMatches)) return true;
    if ([field.getAttribute('aria-label'), field.placeholder, field.title].some(labelMatches)) return true;
    if (Array.from(field.labels || []).some(label => labelMatches(label.textContent))) return true;
    const labelledBy = (field.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
    if (labelledBy.some(id => labelMatches(document.getElementById(id)?.textContent))) return true;

    // Legacy forms sometimes use a visual label without a label/for association.
    const cell = field.closest('td, th');
    const row = field.closest('tr');
    if (cell && row && row.querySelectorAll(editable).length === 1 &&
        labelMatches(cell.previousElementSibling?.textContent)) return true;
    let wrapper = field.parentElement;
    for (let depth = 0; wrapper && depth < 2; depth++, wrapper = wrapper.parentElement) {
      if (wrapper.querySelectorAll(editable).length !== 1) break;
      const labels = wrapper.querySelectorAll('label');
      if (Array.from(labels).some(label => labelMatches(label.textContent) &&
          (!label.htmlFor || label.htmlFor === field.id))) return true;
      const previous = field.previousElementSibling || wrapper.previousElementSibling;
      if (previous && labelMatches(previous.textContent)) return true;
    }
    return false;
  }

  document.addEventListener('paste', event => {
    const field = event.target;
    if (!isStudentIdField(field) || !event.clipboardData) return;
    const pasted = event.clipboardData.getData('text/plain');
    const trimmed = pasted.trim();
    if (!DOMAIN.test(trimmed)) return;

    // No access to the system clipboard beyond this user's actual paste event.
    let replacement = trimmed.replace(DOMAIN, '');
    const value = field.value;
    const start = field.selectionStart ?? 0;
    const end = field.selectionEnd ?? value.length;
    if (field.maxLength >= 0) {
      const available = Math.max(0, field.maxLength - (value.length - (end - start)));
      replacement = replacement.slice(0, available);
    }

    event.preventDefault();
    try {
      field.setRangeText(replacement, start, end, 'end');
    } catch (_) {
      // Some input types (such as email) do not support selection ranges.
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(field, value.slice(0, start) + replacement + value.slice(end));
    }
    // Notify the page's existing form logic, without triggering submission.
    field.dispatchEvent(new InputEvent('input', {
      bubbles: true, composed: true, inputType: 'insertFromPaste', data: replacement
    }));
  }, true);
})();
