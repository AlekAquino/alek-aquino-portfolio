'use strict';
const byId = id => document.getElementById(id);
const bytes = str => Uint8Array.from(atob(str), c => c.charCodeAt(0));
const statusText = text => { byId('status').textContent = text; };
let key, manifest;
const cache = new Map();

async function request(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('material');
  return response;
}
async function openBox(value, decryptionKey) {
  const data = new Uint8Array(value);
  return crypto.subtle.decrypt({name:'AES-GCM', iv:data.subarray(0,12)}, decryptionKey, data.subarray(12));
}
async function chunk(number) {
  const response = await request('material/' + number + '.bin');
  return openBox(await response.arrayBuffer(), key);
}
async function getFile(name, mime) {
  const [start, length] = manifest.files[name];
  const end = start + length;
  const slices = [];
  for (let i=Math.floor(start/manifest.size); i<=Math.floor((end-1)/manifest.size); i++) {
    if (!cache.has(i)) cache.set(i, chunk(i));
    const buffer = await cache.get(i);
    const offset = i*manifest.size;
    slices.push(buffer.slice(Math.max(0,start-offset), Math.min(buffer.byteLength,end-offset)));
  }
  return URL.createObjectURL(new Blob(slices,{type:mime}));
}
const photos = [
  ['lorenzzo-cutout.png','Lorenzzo com headphones'],['lorenzzo-portrait.jpg','Retrato de Lorenzzo'],
  ['lorenzzo-studio.jpg','Lorenzzo em estúdio'],['oriohm-logo-black.png','OriOhm · logo preto'],
  ['oriohm-logo-white.png','OriOhm · logo branco'],['hi-oriohm-logo-source.png','Logo Hi-OriOhm'],
  ['collisiohm-logo.jpg','Logo CollisiOhm']
];
async function gallery() {
  const items = await Promise.all(photos.map(async ([name, title]) => {
    const link=document.createElement('a'), image=document.createElement('img');
    link.href=await getFile(name,name.endsWith('.png')?'image/png':'image/jpeg');
    link.download=name;link.title='Baixar '+title;image.alt=title;image.src=link.href;
    if(name==='oriohm-logo-black.png') image.style.backgroundColor='#edf3f6';
    link.append(image);return link;
  }));
  byId('photos').replaceChildren(...items);
  const videos=[['oriohm-after-303','OriOhm 303'],['oriohm-aftermovie-anaya','Anaya'],['oriohm-drops-03','Drop 03'],['oriohm-drops-05','Drop 05']];
  byId('videos').replaceChildren(...videos.map(([file,title])=>{
    const figure=document.createElement('figure'),player=document.createElement('video'),caption=document.createElement('figcaption');
    player.controls=true;player.preload='none';player.playsInline=true;player.setAttribute('aria-label',title);
    for(const ext of ['webm','mp4']){const source=document.createElement('source');source.src='../media/'+file+'.'+ext;source.type='video/'+ext;player.append(source);}
    caption.textContent=title;figure.append(player,caption);return figure;
  }));
  const docs=[['release-oriohm.docx','Release OriOhm · DOCX'],['release-hi-oriohm.pdf','Release Hi-OriOhm · PDF'],['collisiohm-logo.pdf','Logo CollisiOhm · PDF']];
  byId('docs').replaceChildren(...await Promise.all(docs.map(async ([name,title])=>{
    const li=document.createElement('li'),a=document.createElement('a');
    a.href=await getFile(name,name.endsWith('.pdf')?'application/pdf':'application/vnd.openxmlformats-officedocument.wordprocessingml.document');a.download=name;a.textContent=title;li.append(a);return li;
  })));
}
byId('access').addEventListener('submit', async event=>{
  event.preventDefault();const button=event.currentTarget.querySelector('button');button.disabled=true;
  statusText('Conferindo acesso…');
  try {
    const meta=await (await request('kit.json')).json();
    const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(byId('codigo').value),'PBKDF2',false,['deriveKey']);
    key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:bytes(meta.salt),iterations:meta.rounds},material,{name:'AES-GCM',length:256},false,['decrypt']);
    try {manifest=JSON.parse(new TextDecoder().decode(await openBox(bytes(meta.index),key)));}
    catch {key=null;statusText('Código incorreto. Confira e tente novamente.');byId('codigo').select();return;}
    statusText('Abrindo galeria…');cache.clear();await gallery();byId('codigo').value='';byId('access').hidden=true;
    byId('materials').hidden=false;statusText('');byId('download').focus();
  } catch {statusText('Não foi possível carregar o material. Confira a conexão e tente novamente.');}
  finally {button.disabled=false;}
});
byId('download').addEventListener('click', async ()=>{
  const button=byId('download'),save=byId('zip-ready');
  if(!save.hidden){save.click();return;}
  button.disabled=true;
  try {
    const parts=[];let received=0;
    for(let i=0;received<manifest.total;i++){
      const part=await (cache.get(i)||chunk(i));parts.push(part);received+=part.byteLength;
      statusText('Preparando ZIP · '+Math.round(received/manifest.total*100)+'%');
    }
    if(received!==manifest.total) throw new Error('tamanho');
    save.href=URL.createObjectURL(new Blob(parts,{type:'application/zip'}));save.hidden=false;
    save.click();statusText('ZIP pronto. Se necessário, toque em Salvar ZIP.');
  } catch {statusText('O download foi interrompido. Tente novamente.');}
  finally {button.disabled=false;}
});
