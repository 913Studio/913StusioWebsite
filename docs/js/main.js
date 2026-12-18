// 全站共用的互動。頁面沒有對應元素時，該段會自動略過。
document.addEventListener('DOMContentLoaded', function () {
    // 手機版選單：點選單區時切換狀態
    document.querySelectorAll('.nav-right').forEach(function (nav) {
        nav.addEventListener('click', function () {
            document.querySelectorAll('.header-mobile-view-button').forEach(function (el) {
                el.classList.toggle('expand');
            });
        });
    });

    // 小說頁：右側作品資料夾展開／收合
    document.querySelectorAll('.folder').forEach(function (folder) {
        folder.addEventListener('click', function () {
            document.querySelector(folder.dataset.target).classList.toggle('show');
        });
    });

    // Arts 頁：依成員篩選圖庫
    var filterButtons = document.querySelectorAll('#btnid .btn01');
    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function (event) {
            event.preventDefault();
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            document.querySelectorAll('.gallery').forEach(function (gallery) {
                gallery.classList.toggle('show', gallery.classList.contains(btn.dataset.filter));
            });
        });
    });

    // Arts 頁：點圖放大
    var popup = document.querySelector('.popup-img');
    if (popup) {
        document.querySelectorAll('.gallery img').forEach(function (img) {
            img.addEventListener('click', function () {
                popup.querySelector('img').src = img.getAttribute('src');
                popup.style.display = 'block';
            });
        });
        popup.querySelector('span').addEventListener('click', function () {
            popup.style.display = 'none';
        });
    }
});
