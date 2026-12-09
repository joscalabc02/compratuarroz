/* Asistente automático local: precios tomados del catálogo actual del proyecto */
(function(){
  if(document.getElementById('ctaChatPanel')) return;
  const phone='593982727488';
  const defaultPrices={
    'macareño premium':{q:55,m:28,a:14},'macareno premium':{q:55,m:28,a:14},
    'la carmita':{q:55,m:28,a:14},'macareño la carmita':{q:55,m:28,a:14},
    'oso':{q:46,m:24,a:13.50},'flor':{q:55,m:28,a:14},'conejo':{q:55,m:28,a:14}
  };
  function getCatalog(){try{const c=JSON.parse(localStorage.getItem('cta_public_catalog_v1')||'[]');if(c.length)return c;}catch(e){}return Object.entries(defaultPrices).map(([name,p])=>({name,price:p.q}));}
  function getChatSettings(){try{return JSON.parse(localStorage.getItem('cta_chat_settings_v1')||'{}')}catch(e){return {}}}
  const money=n=>'$'+Number(n).toFixed(2);
  const wa=(msg)=>'https://wa.me/'+phone+'?text='+encodeURIComponent(msg);
  const svgChat='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5.5 3V18H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 5v2h12V8H6zm0 4v2h8v-2H6z"/></svg>';
  const svgWa='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.3a10.3 10.3 0 0 1-5.2-1.4l-.4-.2-3.9 1 1-3.8-.3-.4A10.2 10.2 0 1 1 16 26.3zm5.7-7.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5s0-.4 0-.5-.7-1.7-.9-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1.1 1.1-1.1 2.6 1.1 3 1.3 3.2 2.2 3.4 5.4 4.7c.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.8-.8 2.1-1.5s.3-1.3.2-1.5-.3-.2-.6-.4z"/></svg>';
  const wrap=document.createElement('div');wrap.className='cta-widget';
  wrap.innerHTML=`
    <section class="cta-chat-panel" id="ctaChatPanel" role="dialog" aria-label="Chat de Compra Tu Arroz">
      <header class="cta-chat-head"><div><strong>Compra Tu Arroz</strong><small>Asistente automático · disponible ahora</small></div><button class="cta-chat-close" id="ctaChatClose" aria-label="Cerrar">×</button></header>
      <div class="cta-chat-messages" id="ctaChatMessages" aria-live="polite"><div class="cta-msg bot" id="ctaWelcomeMessage">¡Hola! 👋 Soy el asistente de Compra Tu Arroz. Pregúntame por precios, presentaciones, productos o pedidos.</div></div>
      <div class="cta-chat-quick"><button type="button" data-question="¿Cuáles son los precios del arroz?">Ver precios</button><button type="button" data-question="¿Qué presentaciones tienen?">Presentaciones</button><button type="button" data-question="Quiero hacer un pedido">Hacer pedido</button></div>
      <form class="cta-chat-form" id="ctaChatForm"><input id="ctaChatInput" type="text" placeholder="Escribe tu pregunta..." autocomplete="off" required><button type="submit">Enviar</button></form>
    </section>
    <div class="cta-float-stack">
      <a class="cta-float-btn cta-wa" href="${wa('Hola, deseo información y realizar un pedido de arroz.')}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">${svgWa}</a>
      <button class="cta-float-btn cta-chat" id="ctaChatOpen" aria-label="Abrir chat" title="Abrir chat">${svgChat}</button>
    </div>
    <nav class="cta-socials" aria-label="Redes sociales">
      <a class="cta-social cta-facebook" href="https://www.facebook.com/share/1Hf1QvCAAo/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">f</a>
      <a class="cta-social cta-instagram" href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">◎</a>
      <a class="cta-social cta-tiktok" href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok">♪</a>
    </nav>`;
  const settings=getChatSettings();
  if(settings.enabled===false)return;
  document.body.appendChild(wrap);
  if(settings.welcome){const w=wrap.querySelector('#ctaWelcomeMessage');if(w)w.textContent=settings.welcome;}
  const panel=wrap.querySelector('#ctaChatPanel'),messages=wrap.querySelector('#ctaChatMessages'),input=wrap.querySelector('#ctaChatInput');
  function add(text,who){const el=document.createElement('div');el.className='cta-msg '+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;}
  function priceReply(q){
    const normalized=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const catalog=getCatalog();
    const item=catalog.find(x=>normalized.includes(String(x.name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')));
    if(item){const q=Number(item.price)||0;return `Precio de ${String(item.name).toUpperCase()}:\n• Quintal (100 lb): ${money(q)}\n• Medio quintal (50 lb): ${money(q/2)}\n• Arroba (25 lb): ${money(q/4)}\n\n¿Deseas que te ayudemos a realizar tu pedido?`}
    return 'Estos son los precios disponibles en nuestro catálogo:\n\n'+catalog.map(x=>`• ${x.name}: quintal ${money(x.price)}, medio quintal ${money(Number(x.price)/2)} y arroba ${money(Number(x.price)/4)}.`).join('\n')+'\n\nLos valores pueden cambiar; confirma disponibilidad antes de pagar.';
  }
  function answer(q){
    const t=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if(/precio|precios|cuanto|cuesta|valor|costo|dolar|\$/.test(t)) return priceReply(q);
    if(/presentacion|quintal|arroba|libra|medio quintal|50 lb|25 lb|100 lb/.test(t)) return 'Tenemos estas presentaciones: quintal de 100 lb, medio quintal de 50 lb y arroba de 25 lb. Pregúntame por el precio de una variedad específica.';
    if(/oso/.test(t)) return priceReply(q);
    if(/macaren|carmita/.test(t)) return priceReply(q);
    if(/flor|conejo/.test(t)) return priceReply(q);
    if(/producto|tipo|variedad|arroz/.test(t)) return 'Tenemos arroz Macareño Premium, Macareño La Carmita, Oso, Flor y Conejo. También puedes consultar sus precios escribiendo, por ejemplo: “precio del arroz Oso”.';
    if(/pedido|comprar|quiero|orden/.test(t)) return getChatSettings().order||'¡Claro! Puedes realizar tu pedido desde la sección “Realiza tu Pedido de Arroz” o escribirnos por WhatsApp. ¿Qué variedad y cuántas libras necesitas?';
    if(/entrega|envio|envio|domicilio|direccion/.test(t)) return getChatSettings().delivery||'Para revisar la entrega necesitamos conocer tu sector y la cantidad solicitada. Envíanos esos datos por WhatsApp y confirmaremos cobertura y costo.';
    if(/horario|abierto|atienden/.test(t)) return 'Escríbenos por WhatsApp para confirmar el horario de atención actualizado.';
    if(/hola|buenas|buenos dias|buenas tardes/.test(t)) return '¡Hola! 😊 Bienvenido a Compra Tu Arroz. Puedo informarte sobre precios, variedades, presentaciones y pedidos. ¿Qué deseas consultar?';
    return getChatSettings().fallback||'Puedo ayudarte con precios del arroz, variedades, presentaciones, pedidos y entregas. Prueba preguntando “¿Cuánto cuesta el arroz Oso?” o “¿Qué precios tienen?”';
  }
  function send(q){q=q.trim();if(!q)return;add(q,'user');add(answer(q),'bot');}
  wrap.querySelector('#ctaChatOpen').addEventListener('click',()=>{panel.classList.add('open');input.focus()});
  wrap.querySelector('#ctaChatClose').addEventListener('click',()=>panel.classList.remove('open'));
  wrap.querySelector('#ctaChatForm').addEventListener('submit',e=>{e.preventDefault();send(input.value);input.value='';input.focus()});
  wrap.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>send(b.dataset.question)));
})();
