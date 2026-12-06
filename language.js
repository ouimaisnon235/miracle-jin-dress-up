/* Language selection keeps game keys and supplied translations separate. */
const languageNames = { zh: '中', en: 'EN', ko: '한' };
let gameLanguage = 'zh';
try { const saved = localStorage.getItem('miracle-jin-language'); if (saved in languageNames) gameLanguage = saved; } catch {}
function t(source, values = {}) {
  let result = gameLanguage === 'zh' ? source : (window.GAME_TRANSLATIONS[source]?.[gameLanguage] || source);
  return result.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const languageBindings = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement.closest('script, style, .language-settings')) continue;
  const source = node.textContent.trim();
  if (window.GAME_TRANSLATIONS[source]) languageBindings.push({ node, source, prefix: node.textContent.match(/^\s*/)[0], suffix: node.textContent.match(/\s*$/)[0] });
}
const attributeBindings = [];
document.querySelectorAll('[title], [aria-label], [alt]').forEach(node => {
  for (const attribute of ['title','aria-label','alt']) {
    const source = node.getAttribute(attribute);
    if (window.GAME_TRANSLATIONS[source]) attributeBindings.push({ node, attribute, source });
  }
});
const languageToggle = document.getElementById('language-toggle');
const languageMenu = document.getElementById('language-menu');
function closeLanguageMenu() { languageMenu.hidden = true; languageToggle.setAttribute('aria-expanded','false'); }
function positionCoverCredits() {
  const background = document.querySelector('.cover-background');
  const board = document.querySelector('.cover-artboard');
  if (!background.naturalWidth) return;
  const width = board.clientWidth, height = board.clientHeight;
  const scale = (getComputedStyle(background).objectFit === 'contain' ? Math.min : Math.max)(width/background.naturalWidth,height/background.naturalHeight);
  const w=background.naturalWidth*scale,h=background.naturalHeight*scale,x=(width-w)/2,y=(height-h)/2;
  // Align overlays to the image, including its crop on wide and portrait screens.
  for (const [selector, rect] of [['.cover-credit-localized',[.635,.482,.225,.052]],['.cover-authors-localized',[.875,.858,.125,.117]]]) {
    const node=document.querySelector(selector);
    Object.assign(node.style,{left:`${Math.max(0,Math.min(x+w*rect[0],width-w*rect[2]-8))}px`,top:`${y+h*rect[1]}px`,width:`${w*rect[2]}px`,height:`${h*rect[3]}px`,fontSize:`${w*(selector.includes('authors')?.011:.012)}px`});
  }
}
function setGameLanguage(language, notify = true) {
  if (!(language in languageNames)) return;
  gameLanguage=language;
  document.documentElement.lang=language==='zh'?'zh-CN':language;
  document.documentElement.dataset.language=language;
  document.title=t('奇迹珍珍今天穿什么');
  for (const binding of languageBindings) if(binding.node.isConnected) binding.node.textContent=binding.prefix+t(binding.source)+binding.suffix;
  for (const binding of attributeBindings) binding.node.setAttribute(binding.attribute,t(binding.source));
  document.querySelectorAll('[data-cover-text]').forEach(node=>node.textContent=t(node.dataset.coverText));
  document.getElementById('start-game').setAttribute('aria-label',t('开始'));
  document.getElementById('language-current').textContent=languageNames[language];
  languageMenu.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
  try { localStorage.setItem('miracle-jin-language',language); } catch {}
  closeLanguageMenu();
  positionCoverCredits();
  if(notify)window.dispatchEvent(new Event('game-language-change'));
}
languageToggle.addEventListener('click',()=>{languageMenu.hidden=!languageMenu.hidden;languageToggle.setAttribute('aria-expanded',String(!languageMenu.hidden));if(!languageMenu.hidden)languageMenu.querySelector('[aria-pressed="true"]').focus();});
languageMenu.addEventListener('click',event=>{const button=event.target.closest('[data-language]');if(button){setGameLanguage(button.dataset.language);languageToggle.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.language-settings'))closeLanguageMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!languageMenu.hidden){closeLanguageMenu();languageToggle.focus();}});
document.querySelector('.cover-background').addEventListener('load',positionCoverCredits);
window.addEventListener('resize',positionCoverCredits);
setGameLanguage(gameLanguage,false);