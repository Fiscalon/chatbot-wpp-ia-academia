const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const axios = require('axios');
const { execSync } = require('child_process');

let chromiumPath;
try {
    chromiumPath = execSync('which chromium').toString().trim();
} catch (e) {
    chromiumPath = undefined;
}

const client = new Client({
    puppeteer: {
        executablePath: chromiumPath,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
        ]
    }
});

const mensagensProcessadas = new Set();

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ WhatsApp conectado!');
});

client.on('message', async msg => {

    if (msg.fromMe) return;
    if (!msg.body) return;
    if (msg.from === 'status@broadcast') return;
    if (msg.type !== 'chat') return;

    if (mensagensProcessadas.has(msg.id._serialized)) return;
    mensagensProcessadas.add(msg.id._serialized);

    try {
        const res = await axios.post('http://127.0.0.1:5000/webhook', {
            from: msg.from,
            message: msg.body
        });

        if (res.data.reply) {
            await msg.reply(res.data.reply);
        }

    } catch (err) {
        console.log("ERRO:", err.message);
    }
});

client.initialize();
