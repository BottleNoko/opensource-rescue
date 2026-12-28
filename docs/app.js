async function api(path, params={}) {
  const url=new URL('https://api.github.com/'+path);
  url.search=new URLSearchParams(params);
  const res=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(10000)});
  if(!res.ok) throw new Error(String(res.status));
  return res.json();
}

function filters(language) {
  const ago=n=>new Date(Date.now()-n*86400000).toISOString().slice(0,10);
  const recent=ago(180), old=ago(1095);
  const q='stars:0 fork:false archived:false good-first-issues:>0 created:<'+old+
    ' pushed:>='+recent+(language?' language:'+language:'');
  return {old,recent,q};
}

async function candidate(repo,range,read) {
  const license=repo.license?.spdx_id;
  if(repo.stargazers_count!==0 || repo.fork || repo.archived || !license || license==='NOASSERTION') return;
  const name=repo.full_name, prefix='repos/'+name+'/';
  try {
    const issues=await read(prefix+'issues',{labels:'good first issue',state:'open',sort:'created',direction:'asc',per_page:100});
    const item=issues.find(i=>!i.pull_request && !i.locked && !i.assignees.length);
    if(!item) return;
    const [last]=await read(prefix+'commits',{since:range.recent+'T00:00:00Z',per_page:1});
    if(!last) return;
    const [past]=await read(prefix+'commits',{until:range.old+'T00:00:00Z',per_page:1});
    if(!past) return;
    return {name,license,number:item.number,title:item.title,dates:[past,last].map(c=>c.commit.committer.date.slice(0,10)).join(' → ')};
  } catch(e) {
    if(!['404','409'].includes(e.message)) throw e;
  }
}

function state(pr) {
  if(pr.merged_at) return '已合并';
  if(pr.state==='closed') return '未合并关闭';
  return pr.draft?'草稿':'待审核';
}

function start() {
  const $=s=>document.querySelector(s);
  const language=$('#language'), go=$('#go'), list=$('#results'), status=$('#status');
  function updateLink(){
    $('#github').href='https://github.com/search?type=repositories&q='+encodeURIComponent(filters(language.value).q);
  }
  updateLink();
  language.onchange=()=>{updateLink();list.replaceChildren();status.textContent='';};
  $('#finder').onsubmit=async event=>{
    event.preventDefault();
    const range=filters(language.value);
    list.replaceChildren();
    go.disabled=language.disabled=true;
    status.textContent='正在查询 GitHub…';
    try {
      const {items}=await api('search/repositories',{q:range.q,per_page:6});
      for(const [index,repo] of items.entries()) {
        status.textContent='正在核对提交和任务 '+(index+1)+' / '+items.length;
        const found=await candidate(repo,range,api);
        if(!found) continue;
        const card=$('#result').content.cloneNode(true);
        const a=card.querySelector('a');
        a.textContent='#'+found.number+' '+found.title+' ↗';
        a.href='https://github.com/'+found.name+'/issues/'+found.number;
        card.querySelector('strong').textContent=found.name;
        card.querySelector('small').textContent=found.license+' · '+found.dates;
        list.append(card);
      }
      status.textContent=list.childElementCount?'找到 '+list.childElementCount+' 个候选项目。认领前请检查相关 PR。':'本批没有匹配项，换个语言或在 GitHub 查看初筛结果。';
    } catch(e) {
      const reason=['403','429'].includes(e.message)?'GitHub API 访问受限':'查询未完成';
      status.textContent=reason+'。请稍后再试，或使用 GitHub 初筛链接。';
    } finally {go.disabled=language.disabled=false;}
  };
  const links=[...document.querySelectorAll('#work [data-pr]')];
  Promise.allSettled(links.map(async a=>{
    const result=await api('repos/'+a.dataset.pr);
    a.querySelector('b').textContent=state(result);
    return Boolean(result.merged_at);
  })).then(results=>{
    const loaded=results.filter(r=>r.status==='fulfilled');
    const count=loaded.filter(r=>r.value).length;
    $('#merged').textContent=loaded.length===links.length?count+' / '+links.length:'—';
    $('#note').textContent=loaded.length===links.length?'状态来自 GitHub，刷新页面可更新。':'部分状态加载失败，未更新的记录显示上次核对结果，请以 PR 页面为准。';
  });
}

start();
