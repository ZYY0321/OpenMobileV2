/**
 * 反馈标注层(pipeline v3 Gate4 工具)—— 让走查的人"点点画画"代替打字描述
 *
 * 用法:
 *   1. 浏览器打开模拟器(localhost:3000),按 F12 打开 Console
 *   2. 把本文件全文粘贴到 Console 回车 —— 右上角出现「🔖 标注」开关
 *   3. 点开关进入标注模式(红色边框提示):此时点击页面上任何元素都不会触发它,
 *      而是弹出反馈卡:选问题类型 + 可选一句话备注
 *   4. 再点开关退出标注模式,正常使用 app;随时可再进入
 *   5. 点「导出」下载 gate4-feedback.json,发给 AI 即可
 *
 * 每条反馈自动携带:app/页面签名、元素的 data-action|trigger id(或「未打标」)、
 * 元素文本、DOM 路径、bbox、时间 —— AI 无需人描述位置即可定位。
 */
(() => {
  if (window.__FEEDBACK_OVERLAY__) { console.log('标注层已存在'); return; }
  window.__FEEDBACK_OVERLAY__ = true;

  const KEY = 'gate4Feedback';
  const load = () => JSON.parse(localStorage.getItem(KEY) || '[]');
  const save = (arr) => localStorage.setItem(KEY, JSON.stringify(arr));

  let armed = false;
  let activeMask = null;   // 当前打开的反馈卡;卡内点击必须放行,否则取消按钮被拦截、遮罩无限叠加

  // ---- 控制条 ----
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;top:8px;right:8px;z-index:99999;display:flex;gap:6px;font-family:sans-serif;';
  const toggle = document.createElement('button');
  const exportBtn = document.createElement('button');
  const count = () => `🔖 标注(${load().length})`;
  toggle.textContent = count();
  exportBtn.textContent = '导出';
  for (const b of [toggle, exportBtn]) {
    b.style.cssText = 'padding:6px 10px;border-radius:14px;border:none;cursor:pointer;font-size:12px;background:#FF5000;color:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3)';
  }
  bar.append(toggle, exportBtn);
  document.body.append(bar);

  const frame = document.createElement('div');
  frame.style.cssText = 'position:fixed;inset:0;border:3px solid #FF0036;pointer-events:none;z-index:99998;display:none';
  document.body.append(frame);

  toggle.onclick = () => {
    armed = !armed;
    frame.style.display = armed ? 'block' : 'none';
    toggle.style.background = armed ? '#FF0036' : '#FF5000';
  };

  exportBtn.onclick = () => {
    const blob = new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gate4-feedback.json';
    a.click();
  };

  // ---- 元素定位信息 ----
  function domPath(el) {
    const parts = [];
    let cur = el;
    while (cur && cur !== document.body && parts.length < 8) {
      let seg = cur.tagName.toLowerCase();
      const id = cur.dataset?.action || cur.dataset?.trigger;
      if (id) { parts.unshift(`${seg}[${cur.dataset.action ? 'action' : 'trigger'}=${id}]`); break; }
      const cls = (cur.className && typeof cur.className === 'string')
        ? '.' + cur.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
      const idx = cur.parentElement ? [...cur.parentElement.children].indexOf(cur) : 0;
      parts.unshift(`${seg}${cls}:nth(${idx})`);
      cur = cur.parentElement;
    }
    return parts.join(' > ');
  }

  function taggedAncestor(el) {
    let cur = el;
    while (cur && cur !== document.body) {
      const id = cur.dataset?.action || cur.dataset?.trigger;
      if (id) return { id, kind: cur.dataset.action ? 'action' : 'trigger' };
      cur = cur.parentElement;
    }
    return null;
  }

  function pageSig() {
    const ids = [...document.querySelectorAll('[data-action],[data-trigger]')]
      .filter((e) => e.offsetParent !== null)
      .map((e) => e.dataset.action || e.dataset.trigger);
    return [...new Set(ids)].sort().slice(0, 8).join(',');
  }

  // ---- 标注点击拦截 ----
  document.addEventListener('click', (ev) => {
    if (!armed || bar.contains(ev.target)) return;
    if (activeMask) {
      // 反馈卡已打开:卡内点击放行给卡自己的按钮;卡外点击吞掉(防止又弹一层)
      if (!activeMask.contains(ev.target)) { ev.preventDefault(); ev.stopPropagation(); }
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    const el = ev.target;
    const tagged = taggedAncestor(el);
    const rect = el.getBoundingClientRect();
    showCard({
      element: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40),
      binding: tagged ? `${tagged.kind}:${tagged.id}` : '(未打标)',
      domPath: domPath(el),
      bbox: { x: Math.round(rect.x), y: Math.round(rect.y), w: Math.round(rect.width), h: Math.round(rect.height) },
      pageSig: pageSig(),
      ts: new Date().toISOString(),
    });
  }, true);

  // ---- 反馈卡 ----
  function showCard(base) {
    const mask = document.createElement('div');
    mask.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100000;display:flex;align-items:center;justify-content:center;font-family:sans-serif';
    const card = document.createElement('div');
    card.style.cssText = 'background:#fff;border-radius:12px;padding:16px;width:300px';
    card.innerHTML = `
      <div style="font-size:14px;font-weight:600;margin-bottom:4px">报告问题</div>
      <div style="font-size:11px;color:#888;margin-bottom:10px">元素:${base.element || '(无文本)'}<br>绑定:${base.binding}</div>
      <div id="fb-types" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"></div>
      <input id="fb-note" placeholder="可选:一句话说明(如:应该跳到XX)" style="width:95%;font-size:12px;padding:6px;border:1px solid #ddd;border-radius:6px"/>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="fb-cancel" style="flex:1;padding:8px;border-radius:16px;border:1px solid #ddd;background:#fff;cursor:pointer">取消</button>
        <button id="fb-ok" style="flex:1;padding:8px;border-radius:16px;border:none;background:#FF5000;color:#fff;cursor:pointer">记录</button>
      </div>`;
    mask.append(card);
    document.body.append(mask);
    activeMask = mask;
    const close = () => { activeMask = null; mask.remove(); };
    let chosen = '点了没反应';
    const types = ['点了没反应', '反应/跳转错了', '样式不像', '缺功能', '其他'];
    const box = card.querySelector('#fb-types');
    for (const t of types) {
      const b = document.createElement('button');
      b.textContent = t;
      b.style.cssText = 'padding:4px 10px;border-radius:12px;border:1px solid #FF5000;background:#fff;color:#FF5000;font-size:12px;cursor:pointer';
      if (t === chosen) { b.style.background = '#FF5000'; b.style.color = '#fff'; }
      b.onclick = () => {
        chosen = t;
        [...box.children].forEach((x) => { x.style.background = '#fff'; x.style.color = '#FF5000'; });
        b.style.background = '#FF5000'; b.style.color = '#fff';
      };
      box.append(b);
    }
    card.querySelector('#fb-cancel').onclick = close;
    mask.onclick = (e) => { if (e.target === mask) close(); };   // 点遮罩空白也可关
    card.querySelector('#fb-ok').onclick = () => {
      const arr = load();
      arr.push({ ...base, type: chosen, note: card.querySelector('#fb-note').value || '' });
      save(arr);
      toggle.textContent = count();
      close();
    };
  }

  console.log('✅ 反馈标注层已加载:右上角「🔖 标注」开关');
})();
