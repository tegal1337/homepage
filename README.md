# tegalsec.org

Situs utama TegalSec — HTML statis, di-hosting di GitHub Pages (custom domain `tegalsec.org`).

- Edit file `.html` atau `assets/` lalu push ke `main`; GitHub Pages langsung publish (tanpa build).
- `CNAME` berisi domain; `.nojekyll` supaya file apa adanya (termasuk `.well-known/`).
- URL tanpa `.html` (mis. `/about`) otomatis dilayani GitHub Pages, sama seperti aturan `.htaccess` di hosting lama.
- Widget "tulisan terbaru" di beranda mengambil data dari `blog.tegalsec.org/wp-json/wp/v2/posts` (disediakan repo [tegal1337/blog](https://github.com/tegal1337/blog)).
