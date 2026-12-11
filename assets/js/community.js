// TegalSec — data live untuk widget komunitas
(function () {
  'use strict';
  var nf = function (n) { return Number(n).toLocaleString('id-ID'); };

  document.querySelectorAll('.w-discord').forEach(function (dc) {
    var k = function (n) { return dc.querySelector('[data-k="' + n + '"]'); };
    fetch('https://discord.com/api/v10/invites/' + dc.dataset.invite + '?with_counts=true')
      .then(function (r) { return r.json(); }).then(function (d) {
        if (d.approximate_member_count) k('members').textContent = nf(d.approximate_member_count);
        if (d.approximate_presence_count) k('online').textContent = nf(d.approximate_presence_count);
        if (d.guild && d.guild.name) k('name').textContent = d.guild.name;
        if (d.guild && d.guild.icon) {
          var ic = dc.querySelector('.w-icon'), im = document.createElement('img');
          im.src = 'https://cdn.discordapp.com/icons/' + d.guild.id + '/' + d.guild.icon + '.png?size=80'; im.alt = '';
          ic.innerHTML = ''; ic.appendChild(im);
        }
      }).catch(function () {});
    fetch('https://discord.com/api/guilds/' + dc.dataset.guild + '/widget.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); }).then(function (w) {
        var box = k('avatars'); box.innerHTML = '';
        var ms = w.members || [], max = 14;
        ms.slice(0, max).forEach(function (m) {
          var im = document.createElement('img');
          im.src = m.avatar_url; im.alt = ''; im.title = m.username; im.loading = 'lazy';
          box.appendChild(im);
        });
        if (ms.length > max) { var s = document.createElement('span'); s.className = 'more'; s.textContent = '+' + (ms.length - max); box.appendChild(s); }
        var ch = (w.channels || []).sort(function (a, b) { return a.position - b.position; });
        if (ch.length) {
          var out = k('channels'); out.innerHTML = '';
          ch.forEach(function (c) { var sp = document.createElement('span'); sp.textContent = c.name.replace(/^[^a-z0-9]+/i, ''); out.appendChild(sp); out.appendChild(document.createTextNode(' ')); });
        }
      }).catch(function () { var b = k('avatars'); if (b) b.innerHTML = ''; });
  });

  document.querySelectorAll('.w-github').forEach(function (gh) {
    var org = gh.dataset.org;
    fetch('https://api.github.com/orgs/' + org).then(function (r) { return r.json(); }).then(function (o) {
      if (o.public_repos) gh.querySelector('[data-k="repos"]').textContent = o.public_repos;
    }).catch(function () {});
    fetch('https://api.github.com/orgs/' + org + '/repos?sort=pushed&per_page=12&type=sources')
      .then(function (r) { return r.json(); }).then(function (rs) {
        if (!Array.isArray(rs) || !rs.length) return;
        var ul = gh.querySelector('[data-k="list"]'); ul.innerHTML = '';
        rs.filter(function (r) { return !r.fork && !r.archived && ['.github', 'homepage', 'blog'].indexOf(r.name) < 0; }).slice(0, 4).forEach(function (r) {
          var li = document.createElement('li'), a = document.createElement('a'), st = document.createElement('span');
          a.href = r.html_url; a.textContent = r.name; a.target = '_blank'; a.rel = 'noopener';
          if (r.description) a.title = r.description;
          st.className = 'st'; st.textContent = '★ ' + r.stargazers_count;
          li.appendChild(a); li.appendChild(st); ul.appendChild(li);
        });
      }).catch(function () {});
  });
})();
