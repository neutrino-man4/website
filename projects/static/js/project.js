/* project.js — Copy-BibTeX button on the project pages */
(function () {
  var btn = document.querySelector('.copy-bibtex-btn');
  var code = document.getElementById('bibtex-code');
  if (!btn || !code) return;
  var label = btn.querySelector('.copy-text');

  function done() {
    btn.classList.add('copied');
    label.textContent = 'Copied';
    setTimeout(function () {
      btn.classList.remove('copied');
      label.textContent = 'Copy';
    }, 2000);
  }

  // Fallback for browsers without the async clipboard API
  function fallback() {
    var ta = document.createElement('textarea');
    ta.value = code.textContent;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    done();
  }

  btn.addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(done, fallback);
    else fallback();
  });
})();
