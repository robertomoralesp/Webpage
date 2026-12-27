/* The HTML is the source of the publication list. No server or build step is needed. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const header = $('header');
  const menu = $('#nav');
  const toggle = $('.toggle');
  const links = all('#nav a');
  const sections = links.map(a => $(a.hash));
  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => {
    const next = !menu.classList.contains('open');
    setOpen(next);
    if (next) links[0].focus();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener('focusin', e => {
    if (!header.contains(e.target)) setOpen(false);
  });
  window.matchMedia('(max-width: 1020px)').addEventListener('change', () => setOpen(false));
  let current = -1;
  function highlight() {
    const line = header.offsetHeight + Math.min(140, window.innerHeight * .24);
    let next = 0;
    sections.forEach((s,i) => {if (s.getBoundingClientRect().top <= line) next = i;});
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 3) next = links.length - 1;
    if (next === current) return;
    current = next;
    links.forEach((a,i) => {
      if (i === next) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', highlight, {passive:true});
  addEventListener('resize',highlight);
  addEventListener('load',highlight);
  const papers = all('.paper');
  const tabs = all('.tabs button');
  const search = $('.search input');
  const more = $('#more');
  const scope = $('.scope');
  const names = {control:'Control of PDEs',inverse:'Inverse problems',learning:'Machine learning'};
  const tidy = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const data = papers.map(p => ({
    row:p, type:p.dataset.type,
    topics:p.dataset.topics.split(' '),
    code:!!p.querySelector('.github'),
    content:tidy([p.innerText || p.textContent,p.querySelector('a').href,...p.dataset.topics.split(' ').map(k => names[k])].join(' '))
  }));
  let type = 'all', topic = '', expanded = false;
  const limit = 5;
  function render() {
    const words = tidy(search.value).split(' ');
    let count = 0;
    const compact = !topic && type === 'all' && !search.value.trim();
    for (const p of data) {
      const match = (!topic || p.topics.includes(topic))
        && (type === 'all' || type === p.type || (type === 'code' && p.code))
        && words.every(w => p.content.includes(w));
      if (match) count++;
      p.row.hidden = !match || (compact && !expanded && count > limit);
    }
    tabs.forEach(b => b.setAttribute('aria-pressed',String(type === b.dataset.type)));
    scope.hidden = !topic;
    $('.scope span').textContent = names[topic] || '';
    more.hidden = !compact || count <= limit;
    more.firstChild.textContent = expanded ? 'Show fewer papers ' : 'Show all ' + count + ' papers ';
    more.setAttribute('aria-expanded', String(expanded));
    $('#no-papers').hidden = count !== 0;
    $('#match-count').textContent = (compact && !expanded ? Math.min(count,limit) : count) + ' of ' + count + ' matching papers shown';
    highlight();
  }
  function reset(newTopic='') {
    type='all';
    topic=newTopic;
    search.value='';
    expanded=false;
    render();
  }
  tabs.forEach(b => b.addEventListener('click',() => {
    type=b.dataset.type;
    expanded=false;
    render();
  }));
  search.addEventListener('input',render);
  $('.scope button').addEventListener('click',() => {topic='';render();search.focus()});
  $('#no-papers button').addEventListener('click',() => {reset();search.focus()});
  all('a[href="#publications"]').forEach(a => a.addEventListener('click',() => reset(a.dataset.topic)));
  more.addEventListener('click',() => {
    expanded=!expanded;
    render();
    if (!expanded) $('#publications').scrollIntoView();
    else papers[limit].querySelector('a').focus({preventScroll:true});
  });
  document.documentElement.classList.add('js');
  render();
})();
