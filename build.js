// 產生網站所有 HTML 頁面：node build.js
// 頁首、頁尾、<head> 都只寫在這裡；內容資料在 src/content.js、src/pages/、src/novels/。
// docs/ 是要上線的網站；docs/*.html 都是產生出來的，請不要直接修改。
const fs = require('fs');
const path = require('path');
const { nav, videos, artFilters, gallery, novelSeries } = require('./src/content');

const root = __dirname;
const outDir = path.join(root, 'docs');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// ---------- 共用版面 ----------

function head(title, css) {
    const links = ['bootstrap-4.4.1', 'site', ...css]
        .map((name) => `<link href="css/${name}.css" rel="stylesheet">`)
        .join('\n');
    return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
${links}
<link rel="icon" type="image/png" href="image/tab_icon.png">
</head>`;
}

// current：目前頁面的檔名。指向自己的連結改成頁內連結。
function header(current) {
    const link = (href) => (href === current ? '#' : href.replace(`${current}#`, '#'));
    const logo = '<img src="image/913Logo_78x78.png" alt="" width="36" height="70"';
    const menu = nav.map((n) => `      <a class="dropdown-item" href="${link(n.href)}">${n.label}</a>`).join('\n');
    const buttons = nav.map((n, i) => {
        const button = `<button type="button" class="btn btn-lg header-word-color PCheaderMargin">${n.label}</button>`;
        const item = link(n.href) === '#' ? `    ${button}` : `    <a href="${link(n.href)}">${button}</a>`;
        return i === 2 ? `${item}\n    ${logo} class="PCheaderMargin"/>` : item;
    }).join('\n');
    return `<div class="container-fluid headerAlwayOnTop">
<div class="row">
<div class="col-xl-12 bgcolor">
  <div class="header-mobile" id="header">${logo} class="nav-left"/>
    <nav class="nav-right">
      <div class="hamburger-view"><a class="nav-link" href="#" id="navbarDropdown1" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><img src="image/hamburger_menu02.png" width="36" height="38" alt=""/></a>
        <div class="dropdown-menu" aria-labelledby="navbarDropdown1">
${menu}
        </div>
      </div>
      <div class="header-mobile-view-button">home</div>
    </nav>
    <h2 class="header-mobile-913studio">913Studio</h2>
  </div>
  <div class="header-PC headerMoveRight" id="header2">
${buttons}
  </div>
</div>
</div>
</div>`;
}

const footer = `<div class="container-fluid footerAlwaysatDown">
<div class="row">
<div class="col-xl-12 bgcolor">
  <div class="footer-mobile" id="header5"><img src="image/913Logo_78x78.png" alt="" width="36" height="70"/>
    <div class="copyright" id="copyright2"> Copyright © 2024 913Studio. All rights reserved.</div>
  </div>
</div>
</div>
</div>
<script src="js/jquery-3.4.1.min.js"></script>
<script src="js/popper.min.js"></script>
<script src="js/bootstrap-4.4.1.js"></script>
<script src="js/main.js"></script>
</body>
</html>
`;

function page({ file, title, css = [], bodyClass = '', body }) {
    const html = [head(title, css), `<body class="body-bg${bodyClass ? ' ' + bodyClass : ''}">`, header(file), body.trim(), footer].join('\n');
    fs.writeFileSync(path.join(outDir, file), html);
    return file;
}

// 內頁上方的大圖標題
function hero(heading, subheading, video) {
    const media = video ? `\n  <video autoplay muted loop>\n    <source src="${video}" type="video/mp4">\n  </video>\n` : '';
    return `<section class="showcase">
<div class="video-container">${media}</div>
<div class="container-fluid content">
  <div class="row">
    <div class="col-xl-12">
      <div class="container title-text-container">
        <h1 class="text-color">${heading}</h1>
        <h3 class="text-color">${subheading}</h3>
      </div>
    </div>
  </div>
</div>
</section>`;
}

// ---------- 各頁內容 ----------

function animationBody() {
    const items = videos.map((v, i) => `<div class="container container-margin">
  <div class="row">
    <div class="art_works">
      <div class="row">
        <div class="col-xl-6"><iframe class="iframe" width="545" height="305" src="https://www.youtube.com/embed/${v.youtube}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        <div class="col-xl-6 Art-info-text">
          <div>
            <h5>${v.author}</h5>
            <h3>${v.title}</h3>
            <span>${v.text}</span>
          </div>
        </div>
      </div>
    </div>
  </div>${i < videos.length - 1 ? '\n  <div class="Art-line"><hr class="saperate-line"></div>' : ''}
</div>`);
    return [hero('Animation', 'Independent works by our team members.&nbsp;', 'video/Web_background.mp4'), ...items].join('\n');
}

function artsBody() {
    const buttons = artFilters
        .map((f, i) => `    <a href="#" class="btn01${i === 0 ? ' active' : ''}" data-filter="${f.key}">${f.label}</a>`)
        .join('\n');
    const rows = Object.entries(gallery).map(([key, columns]) => {
        const cols = columns.map((images) => {
            const imgs = images.map((src) => `    <div class="image"><img src="image/${attr(src)}" alt=""></div>`).join('\n');
            return `  <div class="gallery ${key}${key === artFilters[0].key ? ' show' : ''}">\n${imgs}\n  </div>`;
        }).join('\n');
        return `<div class="row-gallery">\n${cols}\n</div>`;
    }).join('\n');
    return `${hero('Arts', 'Our&nbsp; members\' drawing &amp; composited picture.')}
<div class="container container-adjust">
<div class="filter">
  <div id="btnid" class="all-btn">
${buttons}
  </div>
</div>
${rows}
</div>
<div class="popup-img">
  <span>&times;</span>
  <img alt="">
</div>`;
}

const chapterFile = (id) => `Novel_${id}.html`;

// 右側「作品資料夾」
function novelFolder() {
    const groups = novelSeries.map((s, i) => `  <div class="folder" data-target="#folder${i + 1}">
    <div class="folder-title">${s.folder}</div>
  </div>
  <div class="collapse" id="folder${i + 1}">
${s.chapters.map((c) => `    <a href="${chapterFile(c.id)}">${c.short}</a>`).join('\n')}
  </div>`).join('\n');
    return `<div class="col-xl-3">
<div class="sticky-folder">
  <h3 class="folder-text">作品資料夾</h3>
  <div class="Art-line"><hr class="saperate-line"></div>
${groups}
</div>
</div>`;
}

function novelLayout(main) {
    return `<div class="container novels-adjust">
<div class="row">
<div class="col-xl-9">
${main}
</div>
${novelFolder()}
</div>
</div>
<div class="container blanknothing"></div>`;
}

function novelListBody() {
    const all = novelSeries.flatMap((s) => s.chapters.map((c) => ({ ...c, author: s.author })));
    const items = all.map((c, i) => `<div class="title-adjust">
  <h2 class="title-color"><a class="NBL" href="${chapterFile(c.id)}">${c.title}</a></h2>
  <h5 class="title-color">${c.author}</h5>
  <h5 class="title-color">${c.excerpt}</h5>
  <div class="Art-line"><hr class="saperate-line${i === all.length - 1 ? ' none-line' : ''}"></div>
</div>`).join('\n');
    return `${hero('Novel', 'Only Gold Wind\'s novel so far.')}\n${novelLayout(items)}`;
}

function chapterBody(series, index) {
    const c = series.chapters[index];
    // 只略過完全空白的行；只有全形空白「　」的行是刻意留的空段落
    const paragraphs = read(`src/novels/${c.id}.txt`).split(/\r?\n/).filter((l) => l !== '').map((line) => {
        const m = line.match(/^\[([\w -]+)\] ?(.*)$/);
        return m ? `<h5 class="title-color ${m[1]}">${m[2]}</h5>` : `<h5 class="title-color">${line}</h5>`;
    }).join('\n');
    const prev = series.chapters[index - 1];
    const next = series.chapters[index + 1];
    const navLinks = (prev ? `<a href="${chapterFile(prev.id)}" class="btn01 btnfloatL">上一章</a>` : '')
        + (next ? `<a href="${chapterFile(next.id)}" class="btn01 btnfloatR">下一章</a>` : '');
    const main = `<div class="title-adjust">
<h2 class="title-color">${c.title}</h2>
<h5 class="title-color">${series.author}</h5>
<div class="Art-line02"><hr class="saperate-line"></div>
${paragraphs}
<p>${navLinks}</p>
<div class="Art-line"><hr class="saperate-line"></div>
</div>`;
    return `${hero(series.name, series.subtitle)}\n${novelLayout(main)}`;
}

// ---------- 輸出 ----------

const built = [
    page({ file: 'index.html', title: '913Studio', css: ['home'], body: read('src/pages/index.html') }),
    page({ file: 'Arts.html', title: '913Studio_Arts', css: ['inner', 'arts'], body: artsBody() }),
    page({ file: 'Animation.html', title: '913Studio_Animation', css: ['inner', 'animation'], body: animationBody() }),
    page({ file: 'Novel.html', title: '913Studio_Novel', css: ['inner', 'novel'], body: novelListBody() }),
    page({ file: 'contact.html', title: '913Studio_Contact', css: ['contact'], body: read('src/pages/contact.html') }),
    ...novelSeries.flatMap((s) => s.chapters.map((c, i) => page({
        file: chapterFile(c.id),
        title: `913Studio_${c.title}`,
        css: ['inner', 'novel', 'chapter'],
        bodyClass: `series-${s.key}`,
        body: chapterBody(s, i),
    }))),
];
console.log(`已產生 ${built.length} 個頁面：\n  ${built.join('\n  ')}`);
