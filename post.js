// Contents list, minimap of sections and reading time for a post page.
(() => {
  const post = document.getElementById('post'); if (!post) return;
  const hs = [...post.querySelectorAll('h2, h3')];
  const mins = Math.max(1, Math.round(post.textContent.trim().split(/\s+/).length / 230));
  const by = document.querySelector('.by'); if (by) by.append(' · ' + mins + ' min read');
  if (hs.length < 3) return;
  const cls = h => h.tagName === 'H3' ? 's' : '';
  const map = document.createElement('div'); map.id = 'minimap'; map.setAttribute('aria-label', 'Sections');
  map.innerHTML = hs.map(h => `<a class="${cls(h)}" href="#${h.id}"><span>${h.textContent}</span><i></i></a>`).join('');
  document.body.append(map);
  const toc = document.createElement('details'); toc.className = 'toc';
  toc.innerHTML = `<summary>Contents · ${mins} min read</summary><ol>` + hs.map(h => `<li class="${cls(h)}"><a href="#${h.id}">${h.textContent}</a></li>`).join('') + '</ol>';
  post.firstElementChild.after(toc);
  const links = [...map.children];
  const mark = () => {
    let cur = -1; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    links.forEach((a, i) => { a.classList.toggle('on', i === cur); a.classList.toggle('read', i < cur); });
  };
  addEventListener('scroll', mark, { passive: true }); mark();
})();
