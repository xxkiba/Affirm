function decorateCode(pre){
 const code=pre.querySelector('code')||pre.appendChild(document.createElement('code'));
 const raw=pre.textContent,lang=pre.dataset.lang||'Text';
 const editor=document.createElement('div'),tools=document.createElement('div');
 editor.className='editor';tools.className='tools';
 tools.innerHTML='<strong><i aria-hidden="true"></i></strong><button type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor"><rect x="5" y="5" width="9" height="10" rx="1.5"/><path d="M3 11H2V1H11V3"/></svg><span>Copy</span></button>';
 tools.querySelector('i').textContent=({JSON:'{ }',Shell:'>_',Python:'Py',HTTP:'↗'})[lang]||'</>';
 tools.querySelector('strong').append(lang);
 const btn=tools.querySelector('button'),label=btn.querySelector('span');
 btn.onclick=async()=>{
   try{await navigator.clipboard.writeText(raw);label.textContent='Copied'}
   catch{const r=document.createRange();r.selectNodeContents(code);const s=getSelection();s.removeAllRanges();s.addRange(r);label.textContent='Ctrl + C'}
   setTimeout(()=>label.textContent='Copy',1800)
 };
 pre.replaceWith(editor);editor.append(tools,pre);pre.replaceChildren(code);code.replaceChildren();
 const pattern=lang==='HTTP'?/^[A-Z]+|\/[^?]+|<[^>]+>|\w+(?==)|./g:
   lang==='Shell'?/#[^\n]*|--?[\w-]+|\w+|./g:
   /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#.*|[a-zA-Z_$][\w$]*|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|./g;
 for(const text of raw.split('\n')){
   if(code.childNodes.length)code.append('\n');
   const line=document.createElement('span');line.className='line';code.append(line);
   const tokens = lang === 'Java' ? /"(?:\\.|[^"\\])*"|\/\/.*|[a-zA-Z_$][\w$]*|\d+(?:\.\d+)?|./g : pattern;
   for(const m of text.matchAll(tokens)){
     const t=m[0],after=text.slice(m.index+t.length).trimStart();
     let cls='';
     if(lang==='HTTP')cls=!m.index?'key':t.startsWith('<')?'type':after.startsWith('=')?'name':'';
     else if(t.startsWith('#') || (lang==='Java' && t.startsWith('//')))cls='note';
     else if(lang==='Shell')cls=!m.index?'call':t.startsWith('-')?'name':'';
     else if(/^["']/.test(t))cls=lang==='JSON'&&after.startsWith(':')?'name':'str';
     else if(/^\d/.test(t))cls='num';
     else if(/^(true|false|null|static|new|void|int|double|public|private|None|True|False|def|class|self|lambda|and|or|not|is|in)$/.test(t))cls='key';
     else if(/^(if|elif|else|for|while|return|assert|try|except|with|as|from|import|raise|break|continue|yield|pass)$/.test(t))cls='flow';
     else if(/^\w/.test(t))cls=after.startsWith('(')?'call':'name';
     else if(/[{}()[\]]/.test(t))cls='call';
     if(!cls||lang==='Text')line.append(t);
     else{const span=document.createElement('span');span.className=cls;span.textContent=t;line.append(span)}
   }
 }
}
