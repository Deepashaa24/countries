const countries = countriesData;

const searchInput = document.getElementById('search-input');
const wrapper = document.getElementById('countries-wrapper');
const searchCount = document.getElementById('search-count');

const nameBtn = document.getElementById('sort-name');
const capitalBtn = document.getElementById('sort-capital');
const populationBtn = document.getElementById('sort-population');

let currentCountries = [...countries];
let sortOrder = { name: true, capital: true, population: true };

// INITIAL RENDER
renderCountries(currentCountries);
updateChart(currentCountries);

// ✅ SEARCH FILTER
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filtered = countries.filter(c =>
    c.name.toLowerCase().includes(query) ||
    (c.capital && c.capital.toLowerCase().includes(query)) ||
    c.languages.join(',').toLowerCase().includes(query)
  );

  searchCount.textContent = `${filtered.length} countries satisfied the search criteria`;
  currentCountries = filtered;
  renderCountries(filtered);
  updateChart(filtered);
});

// ✅ SORTING EVENTS
nameBtn.addEventListener('click', () => {
  currentCountries.sort((a, b) =>
    sortOrder.name ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );
  sortOrder.name = !sortOrder.name;
  renderCountries(currentCountries);
});

capitalBtn.addEventListener('click', () => {
  currentCountries.sort((a, b) =>
    sortOrder.capital ? a.capital.localeCompare(b.capital) : b.capital.localeCompare(a.capital)
  );
  sortOrder.capital = !sortOrder.capital;
  renderCountries(currentCountries);
});

populationBtn.addEventListener('click', () => {
  currentCountries.sort((a, b) =>
    sortOrder.population ? a.population - b.population : b.population - a.population
  );
  sortOrder.population = !sortOrder.population;
  renderCountries(currentCountries);
  updateChart(currentCountries);
});

// ✅ COUNTRY DISPLAY FUNCTION
function renderCountries(countriesArr) {
  wrapper.innerHTML = '';
  countriesArr.forEach(country => {
    const div = document.createElement('div');
    div.className = 'country-card';
    div.innerHTML = `
      <img src="${country.flag}" class="country-flag" />
      <div class="country-name">${highlightText(country.name)}</div>
      <div class="country-info">Capital: ${highlightText(country.capital || 'N/A')}</div>
      <div class="country-info">Languages: ${highlightText(country.languages.join(', '))}</div>
      <div class="country-info">Population: ${country.population.toLocaleString()}</div>
    `;
    wrapper.appendChild(div);
  });
}

// ✅ BAR CHART FUNCTION
function updateChart(countriesArr) {
  const chart = document.getElementById('chart-wrapper');
  chart.innerHTML = '';

  const topCountries = [...countriesArr]
    .sort((a, b) => b.population - a.population)
    .slice(0, 10);

  const worldPopulation = countries.reduce((sum, c) => sum + c.population, 0);

  const entries = [
    { name: 'World', population: worldPopulation },
    ...topCountries
  ];

  const maxPop = entries[0].population;

  entries.forEach(item => {
    const bar = document.createElement('div');
    bar.className = 'bar';

    const label = document.createElement('div');
    label.className = 'bar-label';
    label.textContent = item.name;

    const fill = document.createElement('div');
    fill.className = 'bar-fill';
    fill.style.width = `${(item.population / maxPop) * 70}%`;
    fill.textContent = item.population.toLocaleString();

    bar.append(label, fill);
    chart.appendChild(bar);
  });
}

// ✅ HIGHLIGHT SEARCH TEXT FUNCTION
function highlightText(text) {
  const query = searchInput.value.toLowerCase();
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}
