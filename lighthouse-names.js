(() => {
  function resolve(names, locale) {
    return names?.[locale] || names?.en || (locale === "en" ? "Unnamed Lighthouse" : "无名灯塔");
  }

  window.LighthouseNames = { resolve };
})();
