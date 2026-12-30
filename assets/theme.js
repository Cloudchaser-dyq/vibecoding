/* Detect an involuntary dark override independently of the OS theme. */
(() => {
  const root = document.documentElement;
  const contrast = matchMedia('(forced-colors: active)');
  function probe() {
    const el = document.createElement('span');
    el.style.cssText = 'position:fixed;left:-99px;top:-99px;width:1px;height:1px;color-scheme:only light;background-color:Canvas;color:CanvasText;pointer-events:none';
    root.append(el);
    const style = getComputedStyle(el);
    const luminance = text => {
      const [r, g, b] = (text.match(/[\d.]+/g) || []).map(Number);
      return .2126*r + .7152*g + .0722*b;
    };
    const inverted = luminance(style.backgroundColor) < 115 && luminance(style.color) > 145;
    el.remove();
    root.classList.toggle('correct', !contrast.matches && inverted);
  }
  probe();
  for (const mode of [contrast, matchMedia('(prefers-color-scheme: dark)')]) {
    mode.addEventListener?.('change', probe);
  }
  addEventListener('pageshow', probe);
})();
