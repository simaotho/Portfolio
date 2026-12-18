const $=s=>document.querySelector(s), dialog=$('dialog'), picks=[4,17,0,21,14,25,1,22,34]
const notes=[
'Como ajudar as crianças a encontrar um modelo e separar as peças antes de começar? Organizei o guia por temas e destaquei as quantidades de cada cor junto às figuras. Na diagramação das páginas duplas, mantive os modelos longe da dobra central para preservar a leitura depois da encadernação.',
'Para apresentar os molhos em uma promoção de e-commerce, usei o universo pirata da Boccaneira na tipografia e na chamada. Os rótulos ficam no centro da composição, com o desconto ao lado e a ação de compra na base.',
undefined,undefined,
'A peça reúne The Wailers e Pato Banton no mesmo cartaz para a Praia do Rosa. A textura de areia e as folhas fazem referência ao local. As faixas coloridas separam os nomes dos artistas das informações de data e venda.',
undefined,undefined,undefined,undefined,
'Divulgação do show no Vibra São Paulo. A fotografia do palco ocupa a parte central e a data fecha a composição.',
'Cartaz do festival com programação organizada por artista e data.','Peça promocional para Campinas com o percentual de desconto em destaque.',
'Anúncio do show no Qualistage com a data como elemento central.','Divulgação da turnê com fotografia da apresentação ao vivo.',
'Peça para a turnê sul-americana. Os retratos dos músicos aparecem em uma sequência de recortes acima da cidade e da data do show.',
'Divulgação da edição de 2024 da turnê sul-americana.','Peça de contagem regressiva para o show em Florianópolis.',
'Na campanha de Natal, a fita dourada conduz o olhar até as embalagens. O fundo azul e a mensagem de presente conectam os produtos à data comemorativa.',
'Apresentação da linha de chocolates recheados em uma composição com as embalagens abertas.','Peça comemorativa de Páscoa para os 110 anos da Lacta.',
'Comunicação da promoção com destaque para o prêmio e a chamada de participação.',
'Na peça horizontal, o produto e a identidade de Harry Potter dividem espaço com a marca Colgate. O fundo escuro destaca as embalagens e os detalhes dourados.',
'Peça vertical de lançamento com destaque para os sabores da linha Snack.','Peça digital da campanha #PartiuPraNãoParar.',
'Comunicação do produto com destaque para as vitaminas C e D.','O contraste entre rosa e verde separa a chamada das embalagens na composição vertical.',
'Capa de encarte com produtos Colgate.','Página de encarte com ofertas agrupadas por linha de produto.','Flyer de apresentação dos serviços de passeio com cães.',
'Aplicação da identidade visual na caixa de pizza.','Aplicação da marca em bordado para uniforme profissional.','Aplicação do logotipo em caneca institucional.','Estudo de aplicação da marca em boné.','Apresentação do logotipo em relevo.','Conjunto de papelaria com cartões, envelopes e materiais de atendimento.','Aplicação da marca na fachada do restaurante.','Aplicação da identidade em letreiro luminoso.','Cartão de visita para serviços de estética automotiva.']
function show(html){$('article').innerHTML=html;dialog.showModal();dialog.scrollTop=0}
dialog.onclose=()=>$('article').replaceChildren()
dialog.onclick=e=>{if(e.target===dialog)dialog.close();if(e.target.tagName==='IMG')e.target.classList.toggle('zoom')}
function openProject(i){
 const p=projects[i]
 show(`<small>${p.cat}</small><h2 id="titulo">${p.title}</h2><p>${notes[i]||p.desc}</p>${i===4?'<button class="pill lime" onclick="play(-1)">▶ Assistir ao vídeo</button>':''}${[...new Set([p.cover,...p.images])].map(s=>`<img loading="lazy" src="${s}" alt="${p.title}">`).join('')}`)
}
function render(cat){
 const list=cat==='Destaques'?picks:projects.map((_,i)=>i).filter(i=>cat==='Todos'||projects[i].cat===cat)
 $('#grid').innerHTML=list.map(i=>{const p=projects[i];return `<button class="card" onclick="openProject(${i})"><div class="visual"><img loading="lazy" src="${p.cover}" alt=""><img loading="lazy" src="${p.cover}" alt=""></div><small>${p.cat} ↗</small><h3>${p.title}</h3></button>`}).join('')
 for(const b of $('#filters').children)b.setAttribute('aria-pressed',b.textContent===cat)
}
for(const cat of ['Destaques','Todos',...new Set(projects.map(p=>p.cat))]){const b=document.createElement('button');b.textContent=cat;b.onclick=()=>render(cat);$('#filters').append(b)}
render('Destaques')
const titles=['Summer Reggae · The Wailers e Pato Banton','São Paulo · Reel','2 milhões','Dança · Formato quadrado','Avião','Belli · Toda Hora','Reel · Decolagem','Reel V3','The Wailers','Sacomã','Vídeo convite','Comercial de TV · 30s']
$('#films').innerHTML=titles.map((t,i)=>`<button class="clip" aria-label="Assistir a ${t}" onclick="play(${i-1})"><div class="visual"><img loading="lazy" alt="" src="assets/${i?i-1:'live'}.jpg"><b>▶</b></div></button>`).join('')
function play(i){
 const url='https://drive.google.com/file/d/'+videoIds[i]
 show(`<span id="titulo" hidden>${titles[i+1]}</span>`+(i<0?'<video src="assets/reels.mp4" controls autoplay playsinline poster="assets/live.jpg"></video>':`<iframe title="${titles[i+1]}" src="${url}/preview" allowfullscreen></iframe><a href="${url}/view" target="_blank" rel="noopener">Abrir no Google Drive ↗</a>`))
}
