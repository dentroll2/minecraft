const packs = [
  { name: "Sildur's Vibrant", type: "шейдер", weight: "weak", versions: ["1.20", "1.21"] },
  { name: "Bare Bones", type: "текстурпак", weight: "weak", versions: ["1.20", "1.21"] },
  { name: "BSL Shaders", type: "шейдер", weight: "mid", versions: ["1.20", "1.21"] },
  { name: "Sodium", type: "мод", weight: "weak", versions: ["1.20", "1.21"] },
  { name: "Complementary Reimagined", type: "шейдер", weight: "strong", versions: ["1.20", "1.21"] }
];

document.addEventListener('DOMContentLoaded', () => {
  const findBtn = document.getElementById('find');
  if (findBtn) {
    findBtn.addEventListener('click', () => {
      const gpu = document.getElementById('gpu').value;
      const version = document.getElementById('version').value;
      const result = document.getElementById('result');

      const found = packs.filter(p => p.versions.includes(version) && p.weight === gpu);

      if (found.length === 0) {
        result.textContent = 'Ничего не нашлось, попробуй другую версию или видеокарту.';
      } else {
        result.textContent = 'Сборка готова: ' + found.map(p => p.name + ' (' + p.type + ')').join(', ');
      }
    });
  }
});
document.addEventListener('DOMContentLoaded', function () {
  var startBtn = document.getElementById('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', function () {
      document.getElementById('builder').scrollIntoView({ behavior: 'smooth' });
    });
  }
});
