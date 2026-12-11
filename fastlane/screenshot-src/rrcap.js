const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport:{width:440,height:956}, deviceScaleFactor:3, isMobile:true, hasTouch:true });
  await ctx.addInitScript(()=>{
    const fn = new Proxy({}, {get:()=>async()=>({})});
    window.Capacitor = { isNativePlatform:()=>true, getPlatform:()=>'ios', Plugins:new Proxy({}, {get:()=>fn}), registerPlugin:()=>fn, nativePromise:()=>new Promise(()=>{}) };
    if(!localStorage.getItem('ciphertales-v1')) localStorage.setItem('ciphertales-v1', JSON.stringify({unlocked:true, seenHelp:true}));
  });
  const p = await ctx.newPage();
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e=>console.log('ERR',e.message));
  await p.goto('file:///tmp/rr/index.html'); await p.waitForTimeout(1000);
  await p.evaluate(()=>{const o=document.querySelector('.ov'); const bt=o&&o.querySelector('button'); if(bt) bt.click();}); await p.waitForTimeout(400);
  await p.evaluate(()=>scrollTo(0,0));
  await p.screenshot({ path:'/tmp/shots/rr-raw-home.png' });
  await p.click('text=A boy from Kyiv who dreamed of flying straight up.'); await p.waitForTimeout(800);
  await p.screenshot({ path:'/tmp/shots/rr-raw-s0.png' });
  await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/CHAPTER 1/.test(b.innerText)).click()); await p.waitForTimeout(600);
  await p.screenshot({ path:'/tmp/shots/rr-raw-c0.png' });
  for (let i=0;i<3;i++){ await p.evaluate(()=>document.querySelector('#hint').click()); await p.waitForTimeout(150); }
  await p.screenshot({ path:'/tmp/shots/rr-raw-c1.png' });
  let solvedShot=false, nn=0;
  for (let i=0;i<800;i++){
    const st = await p.evaluate(()=>{
      const t=document.body.innerText;
      if ([...document.querySelectorAll('button')].some(b=>b.offsetParent&&/Next story/.test(b.innerText))) return 'end';
      const nb=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /NEXT UP|Next chapter|Continue/i.test(b.innerText));
      if (nb){ nb.click(); return 'next:'+nb.innerText.slice(0,30); }
      const h=document.querySelector('#hint');
      if (h && h.offsetParent){ h.click(); return 'hint'; }
      return 'none:'+[...document.querySelectorAll('button')].map(b=>b.innerText.slice(0,15)).join('|');
    });
    if (st.startsWith('next') || st.startsWith('none')) console.log(i, st);
    if (st==='end') break;
    if (st.startsWith('none')) break;
    await p.waitForTimeout(st==='hint'?60:500);
  }
  await p.evaluate(()=>scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(400);
  await p.screenshot({ path:'/tmp/shots/rr-raw-done.png' });
  await p.evaluate(()=>document.querySelector('#back').click()); await p.waitForTimeout(800);
  await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(300);
  await p.screenshot({ path:'/tmp/shots/rr-raw-story.png' });
  await p.evaluate(()=>scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(400);
  await p.screenshot({ path:'/tmp/shots/rr-raw-end.png' });
  console.log(await p.evaluate(()=>document.body.scrollHeight));
  await b.close();
})();
