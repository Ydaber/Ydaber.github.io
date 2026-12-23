'use strict';
const $ = selector => document.querySelector(selector);
const form = $('#form'), type = $('#type'), images = $('#images'), status = $('#status');
let photos = [], selected = -1, videoCover = null, videoUrl = null, busy = false;
const localDate = new Date();
$('#date').value = `${localDate.getFullYear()}-${String(localDate.getMonth()+1).padStart(2,'0')}-${String(localDate.getDate()).padStart(2,'0')}`;
type.addEventListener('change', () => { $('#photos').hidden = type.value !== 'photo'; $('#videos').hidden = type.value !== 'video'; });
function drawThumbs(container, files, active, choose) {
  container.replaceChildren();
  files.forEach((file, i) => {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'thumb' + (i === active ? ' selected' : '');
    const img = document.createElement('img'); img.src = URL.createObjectURL(file); img.onload = () => URL.revokeObjectURL(img.src); img.alt = `图片 ${i+1}`;
    const caption = document.createElement('span'); caption.textContent = i === active ? '封面' : `图片 ${i+1}`;
    button.append(img,caption); button.addEventListener('click', () => choose(i)); container.append(button);
  });
}
images.addEventListener('change', () => { photos = Array.from(images.files); selected = photos.length ? 0 : -1; drawThumbs($('#image-list'),photos,selected,choosePhoto); });
function choosePhoto(i) { selected=i; drawThumbs($('#image-list'),photos,selected,choosePhoto); }
function setVideoCover(file) { videoCover=file; drawThumbs($('#cover-list'),[file],0,()=>{}); }
$('#video-cover').addEventListener('change', e => { if(e.target.files[0]) setVideoCover(e.target.files[0]); });
$('#video-file').addEventListener('change', e => {
  if(videoUrl) URL.revokeObjectURL(videoUrl);
  const file=e.target.files[0]; if(!file) return;
  videoUrl=URL.createObjectURL(file); $('#preview').src=videoUrl; $('#preview').hidden=false; $('#capture-tools').hidden=false;
});
$('#capture').addEventListener('click', async () => {
  const video=$('#preview'); if(!video.videoWidth){status.textContent='请等待视频加载完成。';return;}
  const canvas=document.createElement('canvas'); canvas.width=video.videoWidth; canvas.height=video.videoHeight;
  canvas.getContext('2d').drawImage(video,0,0); const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.92));
  if(blob){setVideoCover(new File([blob],'cover.jpg',{type:'image/jpeg'}));status.textContent='已选定视频封面。';}
});
async function jpeg(file) {
  const bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});
  const ratio=Math.min(1,2560/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas'); canvas.width=Math.max(1,Math.round(bitmap.width*ratio)); canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
  const ctx=canvas.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.drawImage(bitmap,0,0,canvas.width,canvas.height); bitmap.close();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.9)); if(!blob) throw Error('图片处理失败，请更换图片。');
  return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=reject;reader.readAsDataURL(blob);});
}
const apiRoot='https://api.github.com', repo='/repos/Ydaber/Ydaber.github.io';
async function api(path,token,options={}) {
  const response=await fetch(apiRoot+path,{...options,headers:{Accept:'application/vnd.github+json',Authorization:`Bearer ${token}`,'Content-Type':'application/json',...options.headers}});
  const data=await response.json().catch(()=>({})); if(!response.ok) throw Error(data.message || `GitHub 请求失败 (${response.status})`); return data;
}
function textFromBase64(base64) { const binary=atob(base64.replace(/\s/g,'')); return new TextDecoder().decode(Uint8Array.from(binary,c=>c.charCodeAt(0))); }
function vimeoId(value) { const match=value.match(/^https?:\/\/(?:www\.)?(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)(?:[/?#].*)?$/); return match?.[1] || ''; }
form.addEventListener('submit',async event=>{
  event.preventDefault(); if(busy)return;
  const fields=new FormData(form), title=String(fields.get('title')).trim(), client=String(fields.get('client')).trim(), description=String(fields.get('description')).trim(), date=String(fields.get('date')), token=$('#token').value.trim(), video=type.value==='video';
  if(!title||!client||!date||!token){status.textContent='请填写作品名称、日期、客户和 GitHub 授权令牌。';return;}
  if(/[<>&"'`]/.test(title+client+description)){status.textContent='文字中请不要使用 <、>、&、引号或反引号。';return;}
  if(!video && !photos.length){status.textContent='请先选择作品照片。';return;}
  const vid=video?vimeoId(String(fields.get('vimeo')).trim()):'';
  if(video&&(!vid||!videoCover)){status.textContent='请填写有效的 Vimeo 视频链接，并选择封面。';return;}
  busy=true;$('#publish').disabled=true;
  try {
    status.textContent='正在验证账号并读取网站…';
    const [user,branch,content,index]=await Promise.all([api('/user',token),api(repo+'/branches/main',token),api(repo+'/contents/content.js?ref=main',token),api(repo+'/contents/index.html?ref=main',token)]);
    if(user.login.toLowerCase()!=='ydaber') throw Error('请使用 Ydaber 账号的 GitHub 授权令牌。');
    let source=textFromBase64(content.content), html=textFromBase64(index.content);
    if(!source.includes('const projects = [')||!html.includes('content.js?v='))throw Error('网站文件格式已变化，请联系维护人员检查。');
    const dateId=Date.now().toString(36)+'-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36);
    const chosen=video?[videoCover]:[photos[selected],...photos.filter((_,i)=>i!==selected)];
    const paths=[];const entries=[];
    for(let i=0;i<chosen.length;i++){
      status.textContent=`正在处理图片 ${i+1} / ${chosen.length}…`;
      const data=await jpeg(chosen[i]); const blob=await api(repo+'/git/blobs',token,{method:'POST',body:JSON.stringify({content:data,encoding:'base64'})});
      const path=`assets/uploads/${dateId}/${String(i+1).padStart(2,'0')}.jpg`; paths.push('./'+path); entries.push({path,mode:'100644',type:'blob',sha:blob.sha});
    }
    const ids=Array.from(source.matchAll(/(?:"id"|\bid)\s*:\s*"(\d+)"/g),m=>Number(m[1]));
    const project={id:String(Math.max(0,...ids)+1).padStart(2,'0'),title,sortDate:date,projectCategory:'3c',category:video?'Product film':'Product photography',type:'object',year:date.slice(0,4),client,material:video?'Product / Film':'Product / Photography',mediaType:video?'video':'gallery',cover:paths[0],alt:title+' product '+(video?'film':'photography'),description:description||`A product ${video?'film':'photography series'} by J·C·R.`};
    if(video)project.vimeoId=vid;else {project.media=paths[0];project.gallery=paths;}
    source=source.replace('const projects = [','const projects = [\n  '+JSON.stringify(project,null,2).replace(/\n/g,'\n  ')+',');
    html=html.replace(/content\.js\?v=[^"']+/,`content.js?v=${Date.now()}`);
    entries.push({path:'content.js',mode:'100644',type:'blob',content:source},{path:'index.html',mode:'100644',type:'blob',content:html});
    status.textContent='正在发布作品…'; const head=branch.commit.sha;
    const tree=await api(repo+'/git/trees',token,{method:'POST',body:JSON.stringify({base_tree:branch.commit.commit.tree.sha,tree:entries})});
    const commit=await api(repo+'/git/commits',token,{method:'POST',body:JSON.stringify({message:'Add portfolio project',tree:tree.sha,parents:[head]})});
    await api(repo+'/git/refs/heads/main',token,{method:'PATCH',body:JSON.stringify({sha:commit.sha,force:false})});
    $('#token').value='';status.textContent='作品已提交！网站通常需要几分钟完成更新。';form.reset();photos=[];selected=-1;videoCover=null;$('#image-list').replaceChildren();$('#cover-list').replaceChildren();$('#preview').hidden=true;$('#capture-tools').hidden=true;type.dispatchEvent(new Event('change'));$('#date').value=date;
  } catch(error) { status.textContent='发布未完成：'+error.message+'。请检查令牌权限、网络，或稍后重试。'; }
  finally { busy=false;$('#publish').disabled=false; }
});
