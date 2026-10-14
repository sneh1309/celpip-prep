/* Content registry. Data files call CELPIP_DATA.add(testId, module, payload). */
(function () {
  "use strict";
  var tests = {};
  function ensure(id) {
    if (!tests[id]) tests[id] = { id: id, title: id, difficulty: "Standard", modules: {} };
    return tests[id];
  }
  window.CELPIP_DATA = {
    add: function (id, module, payload) { ensure(id).modules[module] = payload; },
    meta: function (id, m) { var t = ensure(id); Object.keys(m || {}).forEach(function (k) { if (k !== "modules") t[k] = m[k]; }); },
    all: function () { return Object.keys(tests).sort().map(function (k) { return tests[k]; }); },
    get: function (id) { return tests[id]; },
    _raw: tests
  };
})();
