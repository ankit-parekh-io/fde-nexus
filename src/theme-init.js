/* Portfolio theme picker, initialized before the guide’s first paint. */
(() => {
  'use strict';
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const MODE_KEY = 'fde_theme', PALETTE_KEY = 'fde_palette';
  const themeColors = {
    sweet: { light: '#FDFDFD', dark: '#15131C' },
    graphite: { light: '#FAFAFA', dark: '#0A0A0B' },
    forest: { light: '#F6F4E9', dark: '#0B0E0A' }
  };
  // A standalone favicon cannot inherit page CSS, so mirror the six palette token sets.
  const brandColors = {
    "sweet": {
      "light": [
        "#6833E7",
        "#6C657C",
        "#4F27B9"
      ],
      "dark": [
        "#B49AFF",
        "#B9B5C5",
        "#CAB6DA"
      ]
    },
    "graphite": {
      "light": [
        "#333338",
        "#44444B",
        "#202024"
      ],
      "dark": [
        "#E4E4E7",
        "#C1C1C8",
        "#F4F4F5"
      ]
    },
    "forest": {
      "light": [
        "#365C2C",
        "#414C3C",
        "#294A23"
      ],
      "dark": [
        "#D5ED91",
        "#D1D8C5",
        "#E7F8B3"
      ]
    }
  };
  const favicon = document.querySelector('link[rel="icon"]');
  function syncFavicon(resolved) {
    if (!favicon) return;
    const [accent, muted, strong] = brandColors[palette][resolved];
    const bg = themeColors[palette][resolved];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${bg}"/><g stroke="${strong}"><path d="M12 22 52 8M12 56 52 42" stroke-width="2.5" stroke-linecap="round" fill="none"/></g><g fill="${muted}"><path d="M12 22c0-5 7-9 12-10v35c0 4-2 6-5 8l-7 4zM40 18c0-4 2-6 5-8l7-4v36c0 5-7 9-12 10z"/></g><g fill="${accent}"><path d="M12 22c0-4 5-9 10-10 2 0 4 1 6 3l24 23c4 4 0 11-5 13-2 1-4 0-6-2L16 25c-2-2-3-3-4-3z"/></g><g fill="${strong}"><circle cx="12" cy="22" r="3.5"/><circle cx="12" cy="56" r="3.5"/><circle cx="52" cy="8" r="3.5"/><circle cx="52" cy="42" r="3.5"/></g></svg>`;
    favicon.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const modes = [
    {id:'light',label:'Light',icon:'sun'},
    {id:'dark',label:'Dark',icon:'moon'},
    {id:'system',label:'Auto',icon:'monitor'}
  ];
  const palettes = [
    {id:'sweet',name:'Sweet',note:'Violet, magenta and candy cyan',swatch:['#6833E7','#B82AB2','#22CAF4']},
    {id:'graphite',name:'Graphite',note:'Monochrome line-art',swatch:['#111113','#8C8C96','#E4E4E7']},
    {id:'forest',name:'Forest',note:'Earthy green and mint accents',swatch:['#365C2C','#D5ED91','#7DE2D3']}
  ];
  const icons = {
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>',
    moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    check:'<path d="m5 12 4 4L19 6"/>'
  };
  const svg = name => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+icons[name]+'</svg>';
  const gradient = p => 'conic-gradient('+p.swatch.concat(p.swatch[0]).join(',')+')';
  let preference = 'system', palette = 'sweet';
  let syncControls = () => {};
  function restore() {
    try {
      const mode = localStorage.getItem(MODE_KEY);
      const pal = localStorage.getItem(PALETTE_KEY);
      preference = modes.some(m=>m.id===mode) ? mode : 'system';
      palette = palettes.some(p=>p.id===pal) ? pal : 'sweet';
      if (pal === 'claude') localStorage.setItem(PALETTE_KEY, 'sweet');
    } catch { /* retain the session preference when storage is unavailable */ }
  }
  function persist(key,value) {
    try { localStorage.setItem(key,value); } catch { /* the current preference is still applied */ }
  }
  function apply() {
    const resolved = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
    root.dataset.theme = resolved;
    root.dataset.palette = palette;
    root.dataset.themePreference = preference;
    if (themeColor) themeColor.content = themeColors[palette][resolved];
    syncFavicon(resolved);
    syncControls();
  }
  restore();
  apply(); // Resolve the system or saved theme before the first paint.
  media.addEventListener('change', () => { if (preference === 'system') apply(); });
  window.addEventListener('storage',event=>{
    if(event.key===MODE_KEY || event.key===PALETTE_KEY || event.key===null){restore();apply();}
  });
  window.addEventListener('pageshow',()=>{restore();apply();});

  function init() {
    const button = document.querySelector('[data-site-theme]');
    if(!button) return;
    const dot = document.createElement('span');
    dot.className='theme-picker-dot';
    dot.setAttribute('aria-hidden','true');
    button.append(dot);
    button.setAttribute('aria-expanded','false');
    button.setAttribute('aria-controls','fde-theme-picker');
    button.setAttribute('aria-haspopup','dialog');
    const panel = document.createElement('div');
    panel.id='fde-theme-picker';
    panel.className='theme-picker-panel';
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-label','Theme settings');
    panel.hidden=true;
    panel.innerHTML=
      '<fieldset class="theme-picker-field"><legend>Mode</legend><div class="theme-picker-modes">'+
      modes.map(m=>'<label class="theme-picker-mode"><input type="radio" name="fde-mode" value="'+m.id+'"><span>'+svg(m.icon)+m.label+'</span></label>').join('')+
      '</div></fieldset><fieldset class="theme-picker-field"><legend>Palette</legend><div class="theme-picker-palettes">'+
      palettes.map(p=>'<label class="theme-picker-palette"><input type="radio" name="fde-palette" value="'+p.id+'"><span class="theme-picker-choice"><span class="theme-picker-swatch" aria-hidden="true" style="background:'+gradient(p)+'"></span><span class="theme-picker-copy"><strong>'+p.name+'</strong><small>'+p.note+'</small></span><span class="theme-picker-check">'+svg('check')+'</span></span></label>').join('')+
      '</div></fieldset>';
    const topLayer=typeof panel.showPopover==='function';
    if(topLayer) panel.setAttribute('popover','manual');
    document.body.append(panel);
    let open=false;
    const position=()=>{
      if(!open)return;
      const r=button.getBoundingClientRect();
      const width=panel.offsetWidth;
      const left=Math.max(12,Math.min(r.right-width,window.innerWidth-width-12));
      const below=Math.max(0,window.innerHeight-r.bottom-20);
      const above=Math.max(0,r.top-20);
      const upward=below<260&&above>below;
      panel.style.left=left+'px';
      panel.style.maxHeight=Math.max(80,upward?above:below)+'px';
      panel.style.top=upward?Math.max(12,r.top-panel.offsetHeight-8)+'px':(r.bottom+8)+'px';
    };
    function close(focus=false){
      if(!open)return;
      open=false;
      if(topLayer)panel.hidePopover();
      panel.hidden=true;
      button.setAttribute('aria-expanded','false');
      if(focus)button.focus();
    }
    function show(){
      open=true;
      panel.hidden=false;
      if(topLayer)panel.showPopover();
      button.setAttribute('aria-expanded','true');
      position();
      panel.querySelector('input[name="fde-mode"]:checked')?.focus({preventScroll:true});
    }
    syncControls=()=>{
      const dark=root.dataset.theme==='dark';
      button.querySelector('[data-theme-icon="sun"]').hidden=dark;
      button.querySelector('[data-theme-icon="moon"]').hidden=!dark;
      const current=palettes.find(p=>p.id===palette);
      dot.style.background=gradient(current);
      const label='Theme settings ('+current.name+', '+(preference==='system'?'Auto':preference==='dark'?'Dark':'Light')+')';
      button.setAttribute('aria-label',label);
      button.title=label;
      for(const input of panel.querySelectorAll('input'))input.checked=input.value===(input.name==='fde-mode'?preference:palette);
      position();
    };
    button.addEventListener('click',()=>open?close(true):show());
    panel.addEventListener('change',event=>{
      const input=event.target;
      if(!input.checked)return;
      if(input.name==='fde-mode'&&modes.some(m=>m.id===input.value)){
        preference=input.value;persist(MODE_KEY,preference);
      }else if(input.name==='fde-palette'&&palettes.some(p=>p.id===input.value)){
        palette=input.value;persist(PALETTE_KEY,palette);
      }else return;
      root.classList.add('theme-transition');
      apply();
    });
    document.addEventListener('pointerdown',event=>{
      if(open&&!panel.contains(event.target)&&!button.contains(event.target))close();
    });
    document.addEventListener('keydown',event=>{
      if(open&&event.key==='Escape'){event.preventDefault();close(true);}
      // Portal is non-modal; leaving its last/first tab stop returns to the trigger.
      if(open&&event.key==='Tab'&&panel.contains(document.activeElement)){
        const checked=[...panel.querySelectorAll('input:checked')];
        if((event.shiftKey&&document.activeElement===checked[0])||(!event.shiftKey&&document.activeElement===checked[checked.length-1])){
          event.preventDefault();close(true);
        }
      }
    });
    window.addEventListener('resize',position);
    window.addEventListener('scroll',position,{passive:true});
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
