var ALL = ["1.8.9","1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.20.4","1.21","1.21.4","1.21.8"];
var MODERN = ["1.20.1","1.20.4","1.21","1.21.4","1.21.8"];

var packs = [
  // ===== ДЛЯ PVP =====
  { name: "Faithful 32x PvP", type: "текстурпак", category: "pvp", minGpu: "weak",
    versions: ALL,
    desc: "Классика пвп: чёткие текстуры, отлично видно мечи и броню.",
    image: "images/faithful.jpg",
    file: "downloads/faithful-32x.zip" },

  { name: "TimeDeo 2K", type: "текстурпак", category: "pvp", minGpu: "weak",
    versions: ["1.8.9","1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.21"],
    desc: "Популярный пак для Hypixel и серверного пвп.",
    image: "images/timedeo.jpg",
    file: "downloads/timedeo-2k.zip" },

  { name: "Better PvP Mod", type: "мод", category: "pvp", minGpu: "weak",
    versions: ["1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.21"],
    desc: "Мини-карта, быстрая смена брони и другие удобства для пвп.",
    image: "images/betterpvp.jpg",
    file: "downloads/betterpvp.zip" },

  // ===== УЛУЧШЕНИЕ ВАНИЛЬНОГО =====
  { name: "Sodium", type: "мод", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Увеличивает FPS в несколько раз, почти не меняя игру. Нужен Fabric.",
    image: "images/sodium.jpg",
    file: "downloads/sodium.zip" },

  { name: "Lithium", type: "мод", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Ускоряет игру изнутри: мир и механики работают быстрее. Нужен Fabric.",
    image: "images/lithium.jpg",
    file: "downloads/lithium.zip" },

  { name: "Iris", type: "мод", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Позволяет ставить шейдеры. Ставится вместе с Sodium. Нужен Fabric.",
    image: "images/iris.jpg",
    file: "downloads/iris.zip" },

  { name: "BSL Shaders", type: "шейдер", category: "vanilla", minGpu: "mid",
    versions: MODERN,
    desc: "Красивая тень, вода и свет. Работает через Iris.",
    image: "images/bsl.jpg",
    file: "downloads/bsl-shaders.zip" },

  { name: "Complementary Reimagined", type: "шейдер", category: "vanilla", minGpu: "mid",
    versions: MODERN,
    desc: "Очень красивый шейдер, дружит со слабыми видеокартами.",
    image: "images/complementary.jpg",
    file: "downloads/complementary.zip" },

  { name: "Fresh Animations", type: "текстурпак", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Мобы и жители получают плавные анимации, как в новых играх.",
    image: "images/fresh.jpg",
    file: "downloads/fresh-animations.zip" },

  { name: "Bare Bones", type: "текстурпак", category: "vanilla", minGpu: "weak",
    versions: ALL,
    desc: "Минималистичные текстуры — разгружает слабые ПК.",
    image: "images/barebones.jpg",
    file: "downloads/bare-bones.zip" }
];

var gpuRank = { weak: 1, mid: 2, strong: 3 };

document.addEventListener('DOMContentLoaded', function () {

  // 1. Кнопка на главном экране — прокрутка к подбору
  var startBtn = document.getElementById('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', function () {
      var b = document.getElementById('builder');
      if (b) b.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 2. Кнопки выбора стиля игры
  var catBtns = document.querySelectorAll('.cat-btn');
  var selectedCategory = null;
  for (var i = 0; i < catBtns.length; i++) {
    catBtns[i].addEventListener('click', function () {
      for (var j = 0; j < catBtns.length; j++) catBtns[j].classList.remove('selected');
      this.classList.add('selected');
      selectedCategory = this.getAttribute('data-category');
    });
  }

  // 3. Кнопка «Создать сборку» — переход на страницу результатов
  var createBtn = document.getElementById('createBuild');
  if (createBtn) {
    createBtn.addEventListener('click', function () {
      if (!selectedCategory) { alert('Сначала выбери стиль игры!'); return; }
      var gpu = document.getElementById('gpu').value;
      var version = document.getElementById('version').value;
      window.location.href = 'results.html?category=' + selectedCategory +
        '&gpu=' + gpu + '&version=' + encodeURIComponent(version);
    });
  }

  // 4. Страница результатов — карточки с картинкой и кнопкой скачивания
  var resultsBox = document.getElementById('results');
  if (resultsBox) {
    var params = new URLSearchParams(window.location.search);
    var category = params.get('category');
    var gpu = params.get('gpu') || 'mid';
    var version = params.get('version') || '1.21';

    var title = document.getElementById('resultsTitle');
    if (title) {
      title.textContent = (category === 'pvp')
        ? 'Сборка для PvP (' + version + ')'
        : 'Улучшение ванильного Minecraft (' + version + ')';
    }

    var found = packs.filter(function (p) {
      var okCategory = p.category === category;
      var okGpu = gpuRank[p.minGpu] <= gpuRank[gpu];
      var okVersion = p.versions.indexOf(version) !== -1;
      return okCategory && okGpu && okVersion;
    });

    if (found.length === 0) {
      resultsBox.innerHTML = '<div class="result-card">Для этой версии пока нет подходящих паков. Попробуй другую версию.</div>';
    } else {
      for (var k = 0; k < found.length; k++) {
        var p = found[k];
        var card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML =
          '<div class="card-flex">' +
            '<img class="card-img" src="' + p.image + '" alt="' + p.name + '">' +
            '<div class="card-body">' +
              '<span class="badge">' + p.type + '</span>' +
              '<h3>' + p.name + '</h3>' +
              '<p>' + p.desc + '</p>' +
              '<a class="download-btn" href="' + p.file + '" download>Скачать</a>' +
            '</div>' +
          '</div>';
        resultsBox.appendChild(card);
      }
    }
  }
});
