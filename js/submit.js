// Submit page: client-side validation only. No backend yet — on success we build
// a mailto: link so the submission can be sent for manual review.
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

  function buildMailtoLink(data) {
    var subject = 'New station submission: ' + data.stationName;
    var bodyLines = [
      'Station name: ' + data.stationName,
      'City: ' + data.city,
      'State/region: ' + data.state,
      'Address/location: ' + data.address,
      'Type: ' + data.stationType,
      'Hours: ' + (data.hours || 'Not provided'),
      'Description: ' + data.description,
      'Submitter email: ' + (data.submitterEmail || 'Not provided')
    ];
    var body = bodyLines.join('\n');
    return 'mailto:help@4delta.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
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

    var mailtoLink = buildMailtoLink(data);
    successBox.innerHTML =
      'Thanks! Your station details are ready. <a href="' + mailtoLink + '">Click here to send it to us by email</a> so we can review and add it to the map.';
    successBox.classList.add('is-visible');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
