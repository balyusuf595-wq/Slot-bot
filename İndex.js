const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
let slots = Array(24).fill("BOŞ");
const client = new Client({ authStrategy: new LocalAuth() });
client.on('qr', qr => qrcode.generate(qr, {small:true}));
client.on('ready', () => console.log('BOT HAZIR'));
client.on('message', async msg => {
  let t = msg.body.trim();
  if(t.startsWith('#')){
    let p = t.split(' ');
    let n = parseInt(p[0].replace('#',''));
    let name = p.slice(1).join(' ');
    if(n>=1 && n<=24 && name){
      slots[n-1]=name.toUpperCase();
      let l="🏆 T1 SLOT LİSTESİ\n";
      slots.forEach((s,i)=> l+=`#${i+1} - ${s}\n`);
      msg.reply(l);
    }
  }
  if(t=='.liste'){
    let l="🏆 T1 SLOT LİSTESİ\n";
    slots.forEach((s,i)=> l+=`#${i+1} - ${s}\n`);
    msg.reply(l);
  }
});
client.initialize();
