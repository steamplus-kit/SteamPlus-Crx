// 独立「关于」页（设置中心「关于」页签复用同一 renderAbout）
import { bootUi } from './ui-app.js';
import { renderAbout } from './about-view.js';

const app = await bootUi({ needUrl: false });
function render() {
  document.documentElement.lang = app.i18n.lang;
  document.getElementById('title').textContent = `${app.t('ui.settings.title')} · ${app.t('ui.tab.about')}`;
  document.getElementById('extVer').textContent = `v${app.VERSION}`;
  renderAbout(document, document.getElementById('about'), app);
}
app.subscribe(render);
render();