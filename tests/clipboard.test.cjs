const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require('node:path').join(__dirname, '../assets/itech-ecp-editor.js'), 'utf8');
const strings = Object.fromEntries(['uploading','busy','format','size','changed','success','failed','response','timeout','url'].map(x=>[x,x]));
function setup(options = {}) {
    const handlers = {}, hooks = {}, notices = {}, changes = [], forms = [];
    let content = '<p>Hello</p>', inserted, release;
    const field = {isConnected:true, closest:()=>true};
    const body = {isConnected:true, contains:()=>true};
    const doc = {
        addEventListener:(name, fn)=>handlers[name]=fn,
        removeEventListener:(name, fn)=>{if(handlers[name]===fn)delete handlers[name]},
        createElement(tag){return {style:{},get outerHTML(){return '<'+tag+' src="'+this.src+'" class="'+this.className+'">'}}}
    };
    const editor = {
        id:'elementorwpeditor9', on:(name,fn)=>hooks[name]=fn, getDoc:()=>doc, getBody:()=>body,
        getElement:()=>field, getContent:()=>content,
        selection:{getBookmark:()=>({start:[1]}),moveToBookmark:b=>assert.deepEqual(b,{start:[1]})},
        insertContent(s){inserted=s;content+=s},undoManager:{transact:fn=>fn()},
        nodeChanged(){},save(){changes.push('save')},fire(e){changes.push(e)}
    };
    const window = {location:{href:'https://demo.test/wp-admin/post.php'},tinymce:{editors:[editor],on(){}},
        iTechElementorClipboard:{endpoint:'https://demo.test/wp-admin/admin-ajax.php',nonce:'test',maxBytes:20000,postId:1,strings}};
    const document = {getElementById:id=>notices[id],body:{appendChild(el){notices[el.id]=el}},addEventListener(){},
        createElement(){return {classList:{toggle(){}},setAttribute(){}}}};
    const goodResponse = {ok:true,json:async()=>({success:true,data:{url:'https://demo.test/uploads/screen.png',id:10,width:800,height:400}})};
    const context = {window,document,URL,Event,FormData,AbortController,console,setInterval(){},setTimeout(){},clearTimeout(){},
        fetch:async(url, init)=>{
            forms.push(init.body);
            if(options.delayed) return new Promise(r=>release=()=>r(goodResponse));
            if(options.fail) return {ok:false,json:async()=>({success:false,data:{message:'denied'}})};
            return goodResponse;
        }};
    vm.runInNewContext(source,context);
    const event=(file)=>({target:body,clipboardData:{items:file?[{kind:'file',type:file.type,getAsFile:()=>file}]:[]},
        preventDefault(){this.prevented=true},stopPropagation(){},stopImmediatePropagation(){}});
    return {handlers,hooks,editor,field,body,forms,changes,event,get inserted(){return inserted},
        get lastNotice(){return notices['itech-ecp-notice']?.textContent},edit:()=>content+='edit',release:()=>release()};
}
const png=()=>new Blob(['PNG'],{type:'image/png'});
const tick=()=>new Promise(r=>setImmediate(r));
test('ordinary text paste not intercepted',()=>{
    const s=setup();const e=s.event();s.handlers.paste(e);assert(!e.prevented);assert.equal(s.forms.length,0);
});
test('image uploads, restores bookmark, inserts attachment, syncs Elementor',async()=>{
    const s=setup();const e=s.event(png());s.handlers.paste(e);assert(e.prevented);await tick();
    assert.equal(s.forms.length,1);assert.equal(s.forms[0].get('action'),'itech_ecp_upload');assert.equal(s.forms[0].get('post_id'),'1');
    assert.match(s.inserted,/wp-image-10/);assert.match(s.inserted,/https:\/\/demo.test\/uploads\/screen.png/);
    assert.deepEqual(s.changes,['save','change']);assert.equal(s.lastNotice,'success');
});
test('fallback event does not double upload',async()=>{
    const s=setup();const e=s.event(png());s.handlers.paste(e);s.hooks.paste(e);await tick();assert.equal(s.forms.length,1);
});
test('SVG and oversized image rejected locally',()=>{
    const s=setup();s.handlers.paste(s.event(new Blob(['SVG'],{type:'image/svg+xml'})));assert.equal(s.lastNotice,'format');
    s.handlers.paste(s.event(new Blob(['a'.repeat(20001)],{type:'image/png'})));assert.equal(s.lastNotice,'size');assert.equal(s.forms.length,0);
});
test('editor changed during upload: no wrong insertion',async()=>{
    const s=setup({delayed:true});s.handlers.paste(s.event(png()));s.edit();s.release();await tick();
    assert.equal(s.inserted,undefined);assert.equal(s.lastNotice,'changed');
});
test('removed editor: no stale insertion and listener removed',async()=>{
    const s=setup({delayed:true});s.handlers.paste(s.event(png()));s.editor.removed=true;s.hooks.remove();s.release();await tick();
    assert(!s.handlers.paste);assert.equal(s.inserted,undefined);assert.equal(s.lastNotice,'changed');
});
test('server error does not insert and permits next attempt',async()=>{
    const s=setup({fail:true});s.handlers.paste(s.event(png()));await tick();assert.equal(s.lastNotice,'denied');assert.equal(s.inserted,undefined);
    s.handlers.paste(s.event(png()));await tick();assert.equal(s.forms.length,2);
});
test('rapid repeat while busy does not upload twice',async()=>{
    const s=setup({delayed:true});s.handlers.paste(s.event(png()));s.handlers.paste(s.event(png()));
    assert.equal(s.forms.length,1);assert.equal(s.lastNotice,'busy');s.release();await tick();
});
