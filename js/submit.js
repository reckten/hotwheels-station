// Submit page: client-side validation only. No backend yet, and no public
// contact email configured yet — on success we show the submission as
// copyable text instead of a mailto: link.
(function () {
  var form = document.getElementById('submit-form');
  if (!form) return;

  var successBox = document.getElementById('form-success');
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var requiredFields = ['stationName', 'city', 'state', 'address', 'stationType', 'description'];

  function setFieldError(name, hasError) {
    var wrapper = form.querySelector('[data-field="' + name + '"]');
    if (wrapper) wrapper.classList.toggle('has-error', hasError);
  }

  function validate() {
    var isValid = true;

    requiredFields.forEach(function (name) {
      var field = form.elements[name];
      var value = field ? field.value.trim() : '';
      var hasError = value.length === 0;
      setFieldError(name, hasError);
      if (hasError) isValid = false;
    });

    var email = form.elements.submitterEmail.value.trim();
    var emailHasError = email.length > 0 && !emailPattern.test(email);
    setFieldError('submitterEmail', emailHasError);
    if (emailHasError) isValid = false;

    return isValid;
  }

  function buildSummaryText(data) {
    var lines = [
      'Station name: ' + data.stationName,
      'City: ' + data.city,
      'State/region: ' + data.state,
      'Address/location: ' + data.address,
      'Type: ' + data.stationType,
      'Hours: ' + (data.hours || 'Not provided'),
      'Description: ' + data.description,
      'Submitter email: ' + (data.submitterEmail || 'Not provided')
    ];
    return lines.join('\n');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!validate()) {
      successBox.classList.remove('is-visible');
      var firstError = form.querySelector('.has-error input, .has-error select, .has-error textarea');
      if (firstError) firstError.focus();
      return;
    }

    var data = {
      stationName: form.elements.stationName.value.trim(),
      city: form.elements.city.value.trim(),
      state: form.elements.state.value.trim(),
      address: form.elements.address.value.trim(),
      stationType: form.elements.stationType.value,
      hours: form.elements.hours.value.trim(),
      description: form.elements.description.value.trim(),
      submitterEmail: form.elements.submitterEmail.value.trim()
    };

    var summary = buildSummaryText(data);
    successBox.innerHTML =
      'Thanks! We don\'t have a public contact email set up yet, so copy the details below and hold onto them — check the <a href="about.html">About page</a> for updates on where to send submissions.' +
      '<pre class="submission-summary"></pre>' +
      '<button type="button" class="btn btn-outline" id="copy-summary-btn">Copy details</button>';
    successBox.querySelector('.submission-summary').textContent = summary;
    successBox.classList.add('is-visible');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    var copyBtn = document.getElementById('copy-summary-btn');
    copyBtn.addEventListener('click', function () {
      var done = function () {
        copyBtn.textContent = 'Copied!';
        setTimeout(function () { copyBtn.textContent = 'Copy details'; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(done).catch(function () {});
      } else {
        var range = document.createRange();
        range.selectNodeContents(successBox.querySelector('.submission-summary'));
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        document.execCommand('copy');
        selection.removeAllRanges();
        done();
      }
    });
  });
})();
