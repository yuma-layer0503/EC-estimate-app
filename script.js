const previewSvg = `
<svg xmlns='http://www.w3.org/2000/svg' width='240' height='140'>
  <defs>
    <linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'>
      <stop offset='0%' stop-color='#0a84ff' stop-opacity='0.9'/>
      <stop offset='100%' stop-color='#5ac8fa' stop-opacity='0.9'/>
    </linearGradient>
  </defs>
  <rect width='240' height='140' rx='14' fill='url(#g)'/>
  <text x='50%' y='55%' font-size='18' fill='white' font-family='-apple-system,Arial,sans-serif' text-anchor='middle'>Feature Preview</text>
</svg>
`;
const previewImage = `data:image/svg+xml;utf8,${encodeURIComponent(previewSvg)}`;

const features = Array.from({ length: 10 }, (_, i) => {
  const index = i + 1;
  const base = 8000 + i * 600;
  return {
    id: `feature-${index}`,
    name: `機能${index}`,
    description: "後で具体的な説明を追加できます",
    options: [
      { key: "none", label: "なし", price: 0, tier: 0 },
      { key: "standard", label: "あり", price: base, tier: 1 },
      { key: "custom", label: "カスタマイズ機能付き", price: base + 7000, tier: 2 }
    ]
  };
});

const selections = Object.fromEntries(features.map(f => [f.id, "none"]));

const formatJPY = value =>
  new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY", maximumFractionDigits: 0 }).format(value);

function renderFeatureList() {
  const list = document.getElementById("featureList");
  list.innerHTML = "";

  features.forEach(feature => {
    const row = document.createElement("div");
    row.className = "feature-row";
    row.dataset.featureId = feature.id;

    const name = document.createElement("div");
    name.className = "feature-name";
    name.innerHTML = `<strong>${feature.name}</strong><small>${feature.description}</small>`;

    const optionGroup = document.createElement("div");
    optionGroup.className = "option-group";

    feature.options.forEach(option => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.dataset.optionKey = option.key;
      button.dataset.option = option.key;
      button.dataset.featureId = feature.id;
      button.dataset.tier = option.tier;
      button.innerHTML = `
        <span class="label">${option.label}</span>
        <span class="price">${formatJPY(option.price)}</span>
        ${option.key === "standard"
          ? `<span class="preview"><img src="${previewImage}" alt="機能イメージ"></span>`
          : ""}
      `;
      if (selections[feature.id] === option.key) {
        button.classList.add("selected");
      }
      button.addEventListener("click", () => selectOption(feature.id, option.key));
      optionGroup.appendChild(button);
    });

    row.append(name, optionGroup);
    list.appendChild(row);
  });
}

function selectOption(featureId, optionKey) {
  selections[featureId] = optionKey;
  refreshSelections();
}

function refreshSelections() {
  document.querySelectorAll(".option").forEach(btn => {
    const featureId = btn.dataset.featureId;
    const optionKey = btn.dataset.optionKey;
    btn.classList.toggle("selected", selections[featureId] === optionKey);
  });
  updateSummary();
}

function updateSummary() {
  const total = features.reduce((sum, feature) => {
    const optionKey = selections[feature.id];
    const option = feature.options.find(o => o.key === optionKey);
    return sum + (option ? option.price : 0);
  }, 0);

  const selectedCount = Object.values(selections).filter(key => key !== "none").length;

  document.getElementById("totalAmount").textContent = formatJPY(total);
  document.getElementById("selectedCount").textContent = `${selectedCount} / ${features.length}`;
}

function resetSelections() {
  Object.keys(selections).forEach(key => { selections[key] = "none"; });
  refreshSelections();
}

function wireHeaderButtons() {
  const resetBtn = document.getElementById("resetSelections");
  if (resetBtn) resetBtn.addEventListener("click", resetSelections);

  const exportBtn = document.getElementById("exportDraft");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      alert("ドラフト保存は後で実装します。");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderFeatureList();
  updateSummary();
  wireHeaderButtons();
});

