// Все версии для удобства
var ALL = ["1.8.9","1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.20.4","1.21","1.21.4","1.21.8"];
var MODERN = ["1.20.1","1.20.4","1.21","1.21.4","1.21.8"];

var packs = [
  // ===== ДЛЯ PVP =====
  { name: "Faithful 32x PvP", type: "текстурпак", category: "pvp", minGpu: "weak",
    versions: ALL,
    desc: "Классика пвп: чёткие текстуры, отлично видно мечи и броню.",
    link: "https://modrinth.com/resourcepack/faithful-32x" },

  { name: "TimeDeo 2K", type: "текстурпак", category: "pvp", minGpu: "weak",
    versions: ["1.8.9","1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.21"],
    desc: "Популярный пак для Hypixel и серверного пвп.",
    link: "https://modrinth.com/resourcepacks?q=TimeDeo+2K" },

  { name: "Better PvP Mod", type: "мод", category: "pvp", minGpu: "weak",
    versions: ["1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.21"],
    desc: "Мини-карта на экране, быстрая смена брони и другие удобства для пвп.",
    link: "https://modrinth.com/mods?q=Better+PvP" },

  // ===== УЛУЧШЕНИЕ ВАНИЛЬНОГО =====
  { name: "Sodium", type: "мод", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Увеличивает FPS в несколько раз, почти не меняя игру. Нужен Fabric.",
    link: "https://modrinth.com/mod/sodium" },

  { name: "Lithium", type: "мод", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Ускоряет игру изнутри: мир и механики работают быстрее. Нужен Fabric.",
    link: "https://modrinth.com/mod/lithium" },

  { name: "Iris", type: "мод", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Позволяет ставить шейдеры. Ставится вместе с Sodium. Нужен Fabric.",
    link: "https://modrinth.com/mod/iris" },

  { name: "BSL Shaders", type: "шейдер", category: "vanilla", minGpu: "mid",
    versions: MODERN,
    desc: "Красивая тень, вода и свет. Работает через Iris.",
    link: "https://modrinth.com/shader/bsl-shaders" },

  { name: "Complementary Reimagined", type: "шейдер", category: "vanilla", minGpu: "mid",
    versions: MODERN,
    desc: "Очень красивый шейдер, дружит со слабыми видеокартами.",
    link: "https://modrinth.com/shader/complementary-reimagined" },

  { name: "Fresh Animations", type: "текстурпак", category: "vanilla", minGpu: "weak",
    versions: MODERN,
    desc: "Мобы и жители получают плавные анимации, как в новых играх.",
    link: "https://modrinth.com/resourcepack/fresh-animations" },

  { name: "Bare Bones", type: "текстурпак", category: "vanilla", minGpu: "weak",
    versions: ALL,
    desc: "Минималистичные текстуры — разгружает слабые ПК.",
    link: "https://modrinth.com/resourcepacks?q=Bare+Bones" }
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

  // 3. Кнопка «Создать сборку» — переходим на страницу результатов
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

  // 4. Страница результатов — собираем и показываем паки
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
          '<span class="badge">' + p.type + '</span>' +
          '<h3>' + p.name + '</h3>' +
          '<p>' + p.desc + '</p>' +
          '<a href="' + p.link + '" target="_blank">Открыть на Modrinth →</a>';
        resultsBox.appendChild(card);
      }
    }
  }
});
