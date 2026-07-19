// Station list page: fetch mock data, render cards, filter by search text and type.
(function () {
  var grid = document.getElementById('station-grid');
  var emptyState = document.getElementById('empty-state');
  var resultsCount = document.getElementById('results-count');
  var searchInput = document.getElementById('search-input');
  var typeSelect = document.getElementById('type-select');

  if (!grid) return;

  var allStations = [];

  function escapeHtml(value) {
    var div = document.createElement('div');
    div.textContent = value;
    return div.innerHTML;
  }

  function renderCard(station) {
    return (
      '<article class="station-card">' +
        '<span class="badge">' + escapeHtml(station.type) + '</span>' +
        '<h3>' + escapeHtml(station.name) + '</h3>' +
        '<div class="station-location">' + escapeHtml(station.city) + ', ' + escapeHtml(station.state) + '</div>' +
        '<p>' + escapeHtml(station.description) + '</p>' +
        '<a class="btn btn-outline" href="station.html?slug=' + encodeURIComponent(station.slug) + '">View details</a>' +
      '</article>'
    );
  }

  function render(stations) {
    if (stations.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
    } else {
      emptyState.hidden = true;
      grid.innerHTML = stations.map(renderCard).join('');
    }
    resultsCount.textContent = stations.length + (stations.length === 1 ? ' station found' : ' stations found');
  }

  function applyFilters() {
    var query = (searchInput.value || '').trim().toLowerCase();
    var type = typeSelect.value;

    var filtered = allStations.filter(function (station) {
      var matchesType = !type || station.type === type;
      if (!matchesType) return false;
      if (!query) return true;
      var haystack = [station.name, station.city, station.state, station.type, station.address]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(query) !== -1;
    });

    render(filtered);
  }

  function populateTypes(stations) {
    var types = [];
    stations.forEach(function (station) {
      if (types.indexOf(station.type) === -1) types.push(station.type);
    });
    types.sort();
    types.forEach(function (type) {
      var option = document.createElement('option');
      option.value = type;
      option.textContent = type;
      typeSelect.appendChild(option);
    });
  }

  fetch('data/stations.json')
    .then(function (response) { return response.json(); })
    .then(function (data) {
      allStations = data.stations || [];
      populateTypes(allStations);
      render(allStations);
    })
    .catch(function () {
      grid.innerHTML = '';
      emptyState.hidden = false;
      emptyState.querySelector('h3').textContent = 'Couldn’t load stations';
      emptyState.querySelector('p').textContent = 'Something went wrong loading station data. Please refresh the page.';
      resultsCount.textContent = '';
    });

  searchInput.addEventListener('input', applyFilters);
  typeSelect.addEventListener('change', applyFilters);
})();
