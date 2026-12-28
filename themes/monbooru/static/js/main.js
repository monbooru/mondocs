addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.lightbox-state:checked, #sidebar-state:checked').forEach(function (c) { c.checked = false; });
});

function selectAndCopy(text) {
  var field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
  document.body.appendChild(field);
  field.select();
  var copied = false;
  try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
  document.body.removeChild(field);
  return copied ? Promise.resolve() : Promise.reject();
}

function copy(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(function () { return selectAndCopy(text); });
  }
  return selectAndCopy(text);
}

addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a.anchor');
  if (!link) return;
  e.preventDefault();
  copy(link.href).then(function () {
    link.classList.add('copied');
    setTimeout(function () { link.classList.remove('copied'); }, 1200);
  }, function () {});
  try { history.replaceState(null, '', link.getAttribute('href')); } catch (e) {}
});

var themeIcon = document.querySelector('link[rel="icon"]');
var darkIcon = themeIcon && themeIcon.getAttribute('href');
function applyTheme(pick) {
  var light = pick === 'light';
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  document.querySelectorAll('.theme-switch button').forEach(function (b) {
    b.setAttribute('aria-pressed', String((b.dataset.pick === 'light') === light));
  });
  if (themeIcon) themeIcon.setAttribute('href', light ? darkIcon.replace(/favicon\.png$/, 'light/favicon.png') : darkIcon);
}
var storedTheme = null;
try { storedTheme = localStorage.getItem('mondocs-theme'); } catch (e) {}
applyTheme(storedTheme);
addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.theme-switch button');
  if (!b) return;
  try { localStorage.setItem('mondocs-theme', b.dataset.pick); } catch (err) {}
  applyTheme(b.dataset.pick);
});

var siteRoot = new URL('../', document.currentScript.src).href;
var searchInput = document.getElementById('search-input');
var searchResults = document.getElementById('search-results');
var searchSelected = -1;
var searchLoading = false;

function loadSearchIndex() {
  if (window.searchIndex || searchLoading) return;
  searchLoading = true;
  var script = document.createElement('script');
  script.src = siteRoot + 'search-index.js';
  script.onload = function () { showSearchResults(); };
  script.onerror = function () { searchLoading = false; };
  document.head.appendChild(script);
}

function searchTerms() {
  return searchInput.value.toLowerCase().replace(/[‘’]/g, "'").split(/\s+/)
    .map(function (t) { return t.replace(/^["'(]+|["'),?!]+$/g, ''); }).filter(Boolean);
}

function searchable(text) {
  return text.toLowerCase().replace(/[‘’]/g, "'").replace(/[a-z0-9]+(-[a-z0-9]+)+/g, function (m) { return m + ' ' + m.replace(/-/g, ''); });
}

function wordStem(term) {
  if (!/^[a-z-]+$/.test(term) || /ss$/.test(term)) return term;
  var stem = term.replace(/(ies|ing|es|ed|s|y)$/, '');
  return stem.length >= 4 ? stem : term;
}

function prepareSearch() {
  var sections = [], vocabulary = {};
  window.searchIndex.forEach(function (page) {
    var title = searchable(page.t);
    page.s.forEach(function (section) {
      var text = searchable(section.x);
      var entry = { page: page, section: section, title: title, heading: searchable(section.h), text: text, words: searchable(section.k || '') };
      sections.push(entry);
      (title + ' ' + entry.heading + ' ' + entry.words + ' ' + text).split(/[^a-z0-9]+/).forEach(function (w) {
        if (w.length > 3) vocabulary[w] = (vocabulary[w] || 0) + 1;
      });
    });
  });
  return { sections: sections, vocabulary: vocabulary };
}

function termScore(text, term, stem) {
  var from = 0, at, inside = false;
  while ((at = text.indexOf(term, from)) >= 0) {
    if (at === 0 || !/[a-z0-9]/.test(text.charAt(at - 1))) return 2;
    inside = true;
    from = at + 1;
  }
  if (stem !== term && termScore(text, stem, stem) === 2) return 1.6;
  return inside && term.length > 3 ? 1 : 0;
}

function editDistance(a, b) {
  var d = [];
  for (var i = 0; i <= a.length; i++) {
    d[i] = [i];
    for (var j = 1; j <= b.length; j++) {
      d[i][j] = i === 0 ? j : Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

function closestWord(term, vocabulary) {
  if (term.length < 5 || !/^[a-z]+$/.test(term)) return null;
  var limit = term.length > 7 ? 2 : 1, best = null, bestScore = 0;
  Object.keys(vocabulary).forEach(function (word) {
    if (Math.abs(word.length - term.length) > limit) return;
    var distance = editDistance(term, word);
    var score = distance > limit ? 0 : vocabulary[word] / Math.pow(20, distance);
    if (score > bestScore) { best = word; bestScore = score; }
  });
  return best;
}

var searchData = null;

function runSearch(terms) {
  searchData = searchData || prepareSearch();
  var sections = searchData.sections;
  var used = terms.map(function (term) {
    function find(t) {
      var stem = wordStem(t);
      var scores = sections.map(function (s) {
        return [termScore(s.title, t, stem), Math.max(termScore(s.heading, t, stem), termScore(s.words, t, stem)), termScore(s.text, t, stem)];
      });
      var count = scores.filter(function (s) { return s[0] || s[1] || s[2]; }).length;
      return { term: t, stem: stem, scores: scores, weight: count ? Math.log(1 + sections.length / count) : 0, count: count };
    }
    var found = find(term);
    if (!found.count) {
      var close = closestWord(term, searchData.vocabulary);
      if (close) { found = find(close); found.instead = term; }
    }
    return found;
  });
  var total = used.reduce(function (sum, t) { return sum + (t.weight || 3); }, 0);
  var hits = sections.map(function (entry, i) {
    var score = 0, covered = 0, missing = 0;
    used.forEach(function (t) {
      var s = t.scores[i];
      if (s[0] || s[1] || s[2]) covered += t.weight; else missing++;
      score += t.weight * (s[0] * 5 + s[1] * 4 + s[2] / (/[_.]/.test(t.term) ? 1 : 1 + entry.text.length / 2500));
    });
    if (!entry.section.i) score *= used.length === 1 && entry.page.t.toLowerCase().replace(/-/g, '') === used[0].term.replace(/-/g, '') ? 2 : 1.1;
    if (/^addons\/mon/.test(entry.page.u)) score *= 0.95;
    return { page: entry.page, section: entry.section, score: score * Math.pow(covered / total, 2), missing: missing };
  }).filter(function (h) { return h.score > 0; });
  hits.sort(function (a, b) { return b.score - a.score; });
  var perPage = {};
  hits = hits.filter(function (h) {
    perPage[h.page.u] = (perPage[h.page.u] || 0) + 1;
    return perPage[h.page.u] <= 2 && h.score > hits[0].score / 8;
  }).slice(0, 8);
  hits.used = used;
  return hits;
}

function markPattern(used) {
  var parts = [];
  used.forEach(function (t) {
    [t.term, t.stem].forEach(function (w) { parts.push(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]")); });
  });
  return new RegExp('((?:^|[^a-z0-9])(?:' + parts.join('|') + '))', 'gi');
}

function appendMarked(parent, text, used) {
  text.split(markPattern(used)).forEach(function (part, i) {
    if (i % 2) {
      var lead = /^[^a-z0-9]?/i.exec(part)[0];
      if (lead) parent.appendChild(document.createTextNode(lead));
      var mark = document.createElement('mark');
      mark.textContent = part.slice(lead.length);
      parent.appendChild(mark);
    } else if (part) {
      parent.appendChild(document.createTextNode(part));
    }
  });
}

function searchSnippet(text, used) {
  var pattern = markPattern(used), found = [], m;
  while ((m = pattern.exec(text)) && found.length < 200) found.push({ at: m.index, word: m[0].slice(1).toLowerCase() });
  var at = 0, most = 0;
  found.forEach(function (f, i) {
    var seen = {}, n = 0;
    for (var j = i; j < found.length && found[j].at < f.at + 100; j++) if (!seen[found[j].word]) { seen[found[j].word] = true; n++; }
    if (n > most) { most = n; at = f.at; }
  });
  var start = Math.max(0, at - 40);
  if (start > 0) start = text.indexOf(' ', start) + 1;
  var end = start + 140;
  return (start > 0 ? '...' : '') + text.slice(start, end) + (end < text.length ? '...' : '');
}

function textTarget(hit, used) {
  if (!('fragmentDirective' in document)) return '';
  var target = '';
  used.forEach(function (t) {
    if (target || t.term.length < 4) return;
    var word = new RegExp('(^|[^a-z0-9_])' + t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z0-9_])', 'i');
    var at = hit.section.x.search(word);
    if (at < 600 || window.searchIndex.some(function (p) { return word.test(p.t); })) return;
    var before = hit.page.s.slice(0, hit.page.s.indexOf(hit.section) + 1);
    if (before.some(function (s) { return word.test(s.h) || (s !== hit.section && word.test(s.x)); })) return;
    target = ':~:text=' + encodeURIComponent(t.term).replace(/-/g, '%2D');
  });
  return target && (hit.section.i ? target : '#' + target);
}

function searchNote(text) {
  var note = document.createElement('div');
  note.className = 'search-note';
  note.textContent = text;
  return note;
}

function searchSpan(className, text, used) {
  var span = document.createElement('span');
  span.className = className;
  if (used) appendMarked(span, text, used);
  else span.textContent = text;
  return span;
}

function closeSearch() {
  searchResults.hidden = true;
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.removeAttribute('aria-activedescendant');
  searchSelected = -1;
}

function showSearchResults() {
  var terms = searchTerms();
  if (!terms.length || !window.searchIndex) return closeSearch();
  searchResults.textContent = '';
  searchSelected = -1;
  searchInput.removeAttribute('aria-activedescendant');
  var hits = runSearch(terms);
  var used = hits.used;
  var swapped = used.filter(function (t) { return t.instead && t.count; });
  if (swapped.length) {
    searchResults.appendChild(searchNote('nothing for ' + swapped.map(function (t) { return t.instead; }).join(', ') + ', showing ' + swapped.map(function (t) { return t.term; }).join(', ')));
  } else if (hits.length && hits[0].missing) {
    searchResults.appendChild(searchNote('no section has all these words, the closest:'));
  }
  hits.forEach(function (hit, i) {
    var link = document.createElement('a');
    link.className = 'search-hit';
    link.id = 'search-hit-' + i;
    link.setAttribute('role', 'option');
    link.setAttribute('aria-selected', 'false');
    link.href = siteRoot + hit.page.u + (hit.section.i ? '#' + hit.section.i : '') + textTarget(hit, used);
    var title = hit.page.t + (hit.section.h ? ' > ' + hit.section.h : '');
    link.appendChild(searchSpan('search-hit-title', title, used));
    if (hit.page.p && hit.page.p.length) link.appendChild(searchSpan('search-hit-path', hit.page.p.join(' > ')));
    if (hit.section.x) link.appendChild(searchSpan('search-hit-text', searchSnippet(hit.section.x, used), used));
    searchResults.appendChild(link);
  });
  if (!hits.length) {
    var empty = searchNote('nothing found. Try fewer words, or see ');
    [['Troubleshooting', siteRoot + 'advanced/troubleshooting.html'], ['the issues on GitHub', document.querySelector('.topbar-links a[title*="GitHub"]').href + '/issues']].forEach(function (to, i) {
      var link = document.createElement('a');
      link.textContent = to[0];
      link.href = to[1];
      if (i) empty.appendChild(document.createTextNode(' and '));
      empty.appendChild(link);
    });
    searchResults.appendChild(empty);
  }
  searchResults.hidden = false;
  searchInput.setAttribute('aria-expanded', 'true');
}

function selectSearchHit(step) {
  var hits = searchResults.querySelectorAll('.search-hit');
  if (!hits.length) return;
  if (searchSelected >= 0) hits[searchSelected].setAttribute('aria-selected', 'false');
  searchSelected = searchSelected < 0 && step < 0 ? hits.length - 1 : (searchSelected + step + hits.length) % hits.length;
  var hit = hits[searchSelected];
  hit.setAttribute('aria-selected', 'true');
  hit.scrollIntoView({ block: 'nearest' });
  searchInput.setAttribute('aria-activedescendant', hit.id);
}

searchInput.addEventListener('focus', function () {
  loadSearchIndex();
  showSearchResults();
});
searchInput.addEventListener('input', showSearchResults);
searchInput.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (searchResults.hidden) showSearchResults();
    selectSearchHit(e.key === 'ArrowDown' ? 1 : -1);
  } else if (e.key === 'Enter') {
    var hit = searchResults.querySelectorAll('.search-hit')[Math.max(searchSelected, 0)];
    if (hit && !searchResults.hidden) {
      closeSearch();
      location.href = hit.href;
    }
  } else if (e.key === 'Escape') {
    if (searchResults.hidden) searchInput.blur();
    closeSearch();
  }
});
searchResults.addEventListener('click', function () { closeSearch(); });
addEventListener('click', function (e) {
  if (!e.target.closest('#search')) closeSearch();
});
addEventListener('keydown', function (e) {
  if ((e.key !== 's' && e.key !== '/') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  e.preventDefault();
  searchInput.focus();
  searchInput.select();
});

var sidebar = document.querySelector('#sidebar > nav');
var currentLink = sidebar.querySelector('a.active');
function showCurrentPage() {
  if (!currentLink) return;
  var box = sidebar.getBoundingClientRect();
  var at = currentLink.getBoundingClientRect();
  if (at.top < box.top || at.bottom > box.bottom) sidebar.scrollTop += at.top - box.top - box.height / 3;
}
try { sidebar.scrollTop = Number(sessionStorage.getItem('mondocs-sidebar')) || 0; } catch (e) {}
showCurrentPage();
var menu = document.getElementById('sidebar-state');
menu.addEventListener('change', function () { if (menu.checked) showCurrentPage(); });
addEventListener('pagehide', function () {
  menu.checked = false;
  try { sessionStorage.setItem('mondocs-sidebar', sidebar.scrollTop); } catch (e) {}
});

var outline = Array.from(sidebar.querySelectorAll('.outline a'));
function markSection() {
  var here = null;
  var atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  outline.forEach(function (a) {
    var heading = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (heading && (atEnd || heading.getBoundingClientRect().top < 130)) here = a;
  });
  outline.forEach(function (a) { a.classList.toggle('here', a === here); });
}
if (outline.length) {
  addEventListener('scroll', markSection, { passive: true });
  markSection();
}

document.querySelectorAll('.doc pre').forEach(function (pre) {
  var box = document.createElement('div');
  box.className = 'code';
  pre.parentNode.insertBefore(box, pre);
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'code-copy';
  button.textContent = 'copy';
  button.addEventListener('click', function () {
    copy(pre.textContent.replace(/\n$/, '')).then(function () {
      button.textContent = 'copied';
      setTimeout(function () { button.textContent = 'copy'; }, 1200);
    }, function () {});
  });
  box.append(pre, button);
});
