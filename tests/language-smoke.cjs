const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
(async()=>{
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{let name;try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{return res.writeHead(400).end();}const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));if(!file.startsWith(root+path.sep))return res.writeHead(403).end();fs.readFile(file,(e,data)=>{if(e)return res.writeHead(404).end();res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.mp3':'audio/mpeg'})[path.extname(file)]||'application/octet-stream');res.end(data);});});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url=`http://127.0.0.1:${server.address().port}`;
let browser;
try{
browser=await chromium.launch({headless:true,channel:'msedge'});
fs.mkdirSync(path.join(root,'tests','screenshots'),{recursive:true});
for(const lang of ['zh','en','ko']){
const context=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(url);await page.locator('#language-toggle').click();await page.locator(`#language-menu [data-language="${lang}"]`).click();
assert.equal(await page.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':lang);
assert.equal(await page.locator('#language-current').innerText(),{zh:'中',en:'EN',ko:'한'}[lang]);
await page.reload();assert.equal(await page.locator('html').getAttribute('data-language'),lang);
if(lang!=='zh')assert.ok(await page.locator('.cover-authors-localized').evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth;}),'Cover credits must stay within viewport');
await page.screenshot({path:path.join(root,'tests','screenshots',`cover-${lang}.png`)});
await page.locator('#start-game').click();await page.locator('[data-category="accessory"]').click();
assert.equal(await page.locator('.wardrobe h1').innerText(),{zh:'今日衣橱',en:"Today's Closet",ko:'오늘의 옷장'}[lang]);
assert.equal(await page.locator('#finish-look').innerText(),{zh:'完成今日造型',en:'Finish',ko:'오늘의 코디 완성'}[lang]);
await page.evaluate(()=>openEgg('hp'));
await page.locator('#unlock-egg').click();assert.equal(await page.locator('#egg-feedback').innerText(),{zh:'再试一次吧><',en:'Another try ><',ko:'다시 한번 해봐요><'}[lang]);
await page.locator('[data-answer="冒险岛"]').click();await page.locator('#unlock-egg').click();assert.equal(await page.evaluate(()=>state.unlocked.has('hp')),true);
await page.evaluate(()=>{Object.assign(state,{hair:'center',top:'winter',bottom:'winter'});renderStage();});
assert.equal(await page.locator('#match-title').innerText(),{zh:'你配成了「冬日」套装！',en:"You've completed the Winter set!",ko:'「겨울」 세트를 완성했어요!'}[lang]);
await page.locator('#match-dialog .dialog-close').click();
await page.screenshot({path:path.join(root,'tests','screenshots',`game-${lang}.png`)});
await page.locator('#finish-look').click();await page.locator('[data-sticker]').first().click();await page.locator('[data-sticker-action="grow"]').click();
await page.locator('#save-to-album').click();await page.locator('#save-dialog').waitFor({state:'visible'});
assert.equal(await page.locator('#confirm-download').innerText(),{zh:'下载 PNG 到本地',en:'Download PNG',ko:'PNG로 다운로드'}[lang]);
const downloadPromise=page.waitForEvent('download');await page.locator('#confirm-download').click();const download=await downloadPromise;assert.ok(download.suggestedFilename().endsWith('.png'));
assert.equal(await page.locator('#save-preview').evaluate(img=>img.naturalWidth>0),true);
await page.locator('#save-dialog .dialog-close').click();await page.locator('#back-to-game').click();assert.equal(await page.evaluate(()=>state.top),'winter');
await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(root,'tests','screenshots',`mobile-game-${lang}.png`),fullPage:true});
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Mobile horizontal overflow');
await page.reload();await page.screenshot({path:path.join(root,'tests','screenshots',`mobile-cover-${lang}.png`)});
await page.locator('#language-toggle').click();assert.ok(await page.locator('#language-menu').isVisible());await page.keyboard.press('Escape');assert.equal(await page.locator('#language-menu').isVisible(),false);
assert.deepEqual(errors,[]);console.log(`${lang}: persistence, text, quiz, set matching, stickers, PNG download and mobile layout passed`);await context.close();
}
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});