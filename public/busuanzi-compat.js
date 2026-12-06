// busuanzi-compat: fills NotionNext class-based busuanzi placeholders
// (.busuanzi_value_site_pv / _site_uv / _page_pv) from the Vercount API.
(function () {
  var API = 'https://events.vercount.one/api/v2/log'
  function fill(data) {
    var map = {
      site_pv: data.site_pv,
      site_uv: data.site_uv,
      page_pv: data.page_pv
    }
    Object.keys(map).forEach(function (k) {
      if (map[k] === undefined || map[k] === null) return
      document.querySelectorAll('.busuanzi_value_' + k).forEach(function (el) {
        el.textContent = String(map[k])
      })
      document.querySelectorAll('.busuanzi_container_' + k).forEach(function (el) {
        el.classList.remove('hidden')
        el.style.display = 'inline'
      })
    })
  }
  function run() {
    var url = encodeURIComponent(window.location.href)
    fetch(API + '?url=' + url)
      .then(function (r) { return r.json() })
      .then(function (j) { if (j && j.data) fill(j.data) })
      .catch(function () {})
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run)
  } else {
    run()
  }
})()
