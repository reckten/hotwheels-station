// Station detail page: read ?slug= from the URL and render matching station data.
(function () {
  var container = document.getElementById('station-detail');
  if (!container) return;

  function escapeHtml(value) {
    var div = document.createElement('div');
    div.textContent = value;
    return div.innerHTML;
  }

  function renderNotFound() {
    document.title = 'Station Not Found — OrangeTrackMap';
    container.innerHTML =
      '<div class="empty-state">' +
        '<h3>Station not found</h3>' +
        '<p>This station may have been removed, or the link is incorrect.</p>' +
        '<a class="btn btn-primary" href="stations.html">Browse all stations</a>' +
      '</div>';
  }

  function renderStation(station) {
    document.title = station.name + ' — OrangeTrackMap';

    container.innerHTML =
      '<div class="detail-header">' +
        '<span class="badge">' + escapeHtml(station.type) + '</span>' +
        '<h1>' + escapeHtml(station.name) + '</h1>' +
        '<p class="station-location">' + escapeHtml(station.city) + ', ' + escapeHtml(station.state) + '</p>' +
      '</div>' +
      '<div class="detail-card">' +
        '<p>' + escapeHtml(station.description) + '</p>' +
        '<dl class="detail-meta">' +
          '<div><dt>Address / location</dt><dd>' + escapeHtml(station.address) + '</dd></div>' +
          '<div><dt>Hours</dt><dd>' + escapeHtml(station.hours || 'Not listed') + '</dd></div>' +
          '<div><dt>Type</dt><dd>' + escapeHtml(station.type) + '</dd></div>' +
          '<div><dt>Last verified</dt><dd>' + escapeHtml(station.lastVerified || 'Unknown') + '</dd></div>' +
        '</dl>' +
        (station.source ? '<p class="source-note">Source: <a href="' + escapeHtml(station.source) + '" target="_blank" rel="noopener">' + escapeHtml(station.source) + '</a></p>' : '') +
        '<p class="report-note">Something off about this listing? <a href="submit.html">Let us know</a> and we\'ll take a look.</p>' +
      '</div>';
  }

  var params = new URLSearchParams(window.location.search);
  var slug = params.get('slug');

  if (!slug) {
    renderNotFound();
    return;
  }

  fetch('data/stations.json')
    .then(function (response) { return response.json(); })
    .then(function (data) {
      var stations = data.stations || [];
      var match = stations.filter(function (station) { return station.slug === slug; })[0];
      if (match) {
        renderStation(match);
      } else {
        renderNotFound();
      }
    })
    .catch(renderNotFound);
})();
