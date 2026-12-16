/* 실제 배포 플러그인의 일반 유저 명령만 기록합니다. */
const PLAYER_COMMAND_GROUPS = [
 {id:'money',title:'돈과 송금',note:'대상은 등록된 한글 닉네임이나 영문 계정명을 입력해요. 오프라인 사용자도 계좌가 있으면 송금할 수 있어요. 금액은 1원 이상의 정수예요.',commands:[
  {syntax:'/돈',example:'/돈',description:'내 보유 금액을 확인해요.'},
  {syntax:'/돈 목록',example:'/돈 목록',description:'사용 가능한 돈 명령어를 확인해요.'},
  {syntax:'/돈 송금 <대상> <금액>',example:'/돈 송금 눈사람 1000',description:'상대방에게 돈을 보내요. 내 잔액에서 차감되므로 대상과 금액을 확인하세요.'}
 ]},
 {id:'tpa',title:'친구에게 이동하기 · TPA',note:'대상은 접속 중이어야 해요. 한글 닉네임과 영문 계정명 모두 가능해요. 요청은 60초 동안 유효하며, 여러 요청을 받았다면 채팅의 해당 요청 버튼으로 수락·거절하세요.',commands:[
  {syntax:'/tpa <대상>',example:'/tpa 눈사람',description:'내가 상대방에게 이동하도록 요청해요. 상대방이 수락하면 이동해요.'},
  {syntax:'/수락',example:'/수락',description:'받은 TPA 이동 요청을 수락해요. 채팅의 [수락] 버튼도 사용할 수 있어요.'},
  {syntax:'/거절',example:'/거절',description:'받은 TPA 이동 요청을 거절해요. 채팅의 [거절] 버튼도 사용할 수 있어요.'}
 ]},
 {id:'housing',title:'집터 공동 사용',note:'OP 없이 본인 소유의 집터 청크 위에서 사용해요. 대상은 등록된 한글 닉네임 또는 서버에 접속한 영문 계정명이에요. 공동 사용자에게 초대·추방 권한은 생기지 않으며, 여러 청크라면 청크마다 추가하세요.',commands:[
  {syntax:'/집터 초대 <대상>',example:'/집터 초대 눈사람',description:'현재 청크의 공동 사용자로 추가해 함께 건축·농사할 수 있게 해요.'},
  {syntax:'/집터 추방 <대상>',example:'/집터 추방 눈사람',description:'현재 청크의 공동 사용 권한을 제거해요. 소유자를 추방할 수는 없어요.'},
  {syntax:'/집터 멤버',example:'/집터 멤버',description:'현재 청크의 공동 사용자 목록을 확인해요.'}
 ]},
 {id:'identity',title:'한글 닉네임과 첫 보상',note:'닉네임은 한글을 포함한 2~12자예요. 영문·숫자·밑줄을 함께 사용할 수 있으며, 공백·다른 특수문자와 중복 이름은 사용할 수 없어요. 한 번 등록하면 직접 재등록할 수 없어요.',commands:[
  {syntax:'/닉네임',example:'/닉네임',description:'미등록 상태면 닉네임 입력창을 열고, 등록 후에는 현재 닉네임을 확인해요.'},
  {syntax:'/닉네임 <이름>',example:'/닉네임 눈사람',description:'한글 닉네임을 직접 등록해요. 등록 후 첫 보상을 받을 수 있어요.'},
  {syntax:'/보급수령',example:'/보급수령',description:'아이템 준비 지연이나 인벤토리 공간 부족으로 받지 못한 첫 보상을 다시 받아요. 이미 받은 보상은 중복 지급되지 않아요.'}
 ]},
 {id:'fishing',title:'겨울 낚시',note:'낚시 아이템의 획득 방법과 어종별 확률은 겨울 낚시 가이드와 아이템 사전에서 확인해요.',commands:[
  {syntax:'/winterfish list',example:'/winterfish list',description:'겨울 낚싯대와 수산물의 아이템 ID 목록을 확인해요.'}
 ]}
];
function commandSections(query='') {
 const q=query.trim().toLowerCase();let total=0;
 const sections=PLAYER_COMMAND_GROUPS.map(group=>{
  const rows=group.commands.filter(c=>(group.title+' '+c.syntax+' '+c.example+' '+c.description).toLowerCase().includes(q));total+=rows.length;
  if(!rows.length)return '';
  return `<section class="panel command-section" id="command-${group.id}"><h2>${esc(group.title)}</h2><p>${esc(group.note)}</p><div class="command-rows">${rows.map(c=>`<article class="command-row"><div><code>${esc(c.syntax)}</code><p>${esc(c.description)}</p><small class="muted">예시 <code>${esc(c.example)}</code></small></div><button class="command-copy" data-command-copy="${esc(c.syntax)}" aria-label="${esc(c.syntax)} 복사">복사</button></article>`).join('')}</div>${group.id==='housing'?'<p><a href="#/housing">집문서 사용과 청크 구매 방법 →</a></p>':''}${group.id==='fishing'?'<p><a href="#/fish">겨울 낚시 가이드 →</a></p>':''}</section>`;
 }).join('');
 return sections||'<div class="note">검색 결과가 없어요. 명령어나 용도를 바꿔서 검색해 보세요.</div>';
}
function renderPlayerCommands(){return heading('PLAYER COMMANDS','유저 명령어 모음','게임 채팅창에서 입력하세요. &lt;대상&gt;, &lt;금액&gt;, &lt;이름&gt; 부분은 실제 값으로 바꿔 입력해요.')+`<div class="search-wrap"><span>⌕</span><input id="command-search" type="search" aria-label="유저 명령어 검색" placeholder="돈, 송금, tpa, 집터, 닉네임 등으로 검색"></div><nav class="command-jumps" aria-label="명령어 분류">${PLAYER_COMMAND_GROUPS.map(g=>`<button data-command-group="${g.id}">${esc(g.title)}</button>`).join('')}</nav><div id="command-sections">${commandSections()}</div><section class="panel"><h2>알아두면 편한 조작</h2><p><kbd>Tab</kbd>은 명령어나 이름 자동완성, <kbd>F3 + G</kbd>는 청크 경계 표시, <kbd>V</kbd>는 음성 채팅 설정에 사용해요. 음성 채팅 키는 개인 키 설정에 따라 달라질 수 있어요.</p><p>집문서는 마을 외곽의 구매 가능한 청크에서 바닥을 우클릭하고, 채팅의 [구매 확정] 또는 [취소] 버튼으로 처리해요.</p><p>보상은 설정한 수량의 겨울 보급 상자와 마을 귀환권 5장이에요. 인벤토리를 비운 뒤 /보급수령을 사용할 수 있어요.</p></section>`}
document.addEventListener('input',e=>{if(e.target.id==='command-search')document.querySelector('#command-sections').innerHTML=commandSections(e.target.value)});
document.addEventListener('click',async e=>{const copy=e.target.closest('[data-command-copy]');if(copy){try{await navigator.clipboard.writeText(copy.dataset.commandCopy);toast('명령어를 복사했어요. <…> 부분을 실제 값으로 바꿔 주세요.')}catch{toast('명령어를 선택해 직접 복사해 주세요.')}}const jump=e.target.closest('[data-command-group]');if(jump){document.querySelector('#command-search').value='';document.querySelector('#command-sections').innerHTML=commandSections();document.querySelector('#command-'+jump.dataset.commandGroup)?.scrollIntoView({behavior:'smooth',block:'start'})}});
