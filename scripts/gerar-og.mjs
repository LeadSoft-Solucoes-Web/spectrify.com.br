// Gera as imagens de compartilhamento (1200x630) de cada página em public/og.
// Tudo é centralizado: WhatsApp e outros apps cortam a miniatura em quadrado (só os 630 px do meio aparecem).
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';

const paginas = [
  { id: 'inicio', linhas: ['Quem abriu o lacre', 'do seu óleo?'], sub: 'Autenticação de lubrificantes' },
  { id: 'como-funciona', linhas: ['Como funciona'], sub: 'Duas etapas e um frasco que não mente' },
  { id: 'na-pratica', linhas: ['Na prática'], sub: 'Da linha de envase à tela da marca' },
  { id: 'sobre', linhas: ['Sobre a Spectrify'], sub: 'Propósito, missão e visão' },
  { id: 'contato', linhas: ['Vamos conversar.'], sub: 'Parcerias, investimento e imprensa' },
  { id: 'o-problema', linhas: ['O problema'], sub: 'Entre a fábrica e o motor' },
  { id: 'privacidade', linhas: ['Privacidade'], sub: 'Como tratamos os seus dados' },
  { id: 'para-quem', linhas: ['Para quem é'], sub: 'Uma cadeia inteira que ganha' },
  { id: 'para-marcas', linhas: ['Para marcas'], sub: 'Proteja o nome que você construiu' },
  { id: 'para-envasadoras', linhas: ['Para envasadoras'], sub: 'Prove a qualidade sem parar a linha' },
  { id: 'para-oficinas', linhas: ['Para oficinas'], sub: 'Troque o óleo com certeza' },
  { id: 'para-produtores-de-selo', linhas: ['Para produtores', 'de selo'], sub: 'O selo de segurança vale mais' },
  { id: 'para-quem-dirige', linhas: ['Para quem dirige'], sub: 'O óleo é o que você pagou?' },
];

const simbolo = (await readFile('public/brand/simbolo-cor-escuro.svg', 'utf8'))
  .replace(/<svg[^>]*>/, '<g transform="translate(548 44) scale(1.7)">')
  .replace('</svg>', '</g>');

const FONTE = 'Archivo, Segoe UI, Arial, sans-serif';
await mkdir('public/og', { recursive: true });
for (const p of paginas) {
  const base = p.linhas.length === 1 ? 372 : 340;
  const titulo = p.linhas
    .map((l, i) => `<text x="600" y="${base + i * 66}" text-anchor="middle" font-family="${FONTE}" font-size="58" font-weight="700" fill="#eaf0f6">${l}</text>`)
    .join('');
  const subY = base + (p.linhas.length - 1) * 66 + 62;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><radialGradient id="g" cx="50%" cy="38%" r="55%"><stop offset="0" stop-color="#16336f" stop-opacity="0.55"/><stop offset="1" stop-color="#0a1019" stop-opacity="0"/></radialGradient></defs>
    <rect width="1200" height="630" fill="#0a1019"/>
    <rect width="1200" height="630" fill="url(#g)"/>
    ${simbolo}
    <text x="600" y="246" text-anchor="middle" font-family="${FONTE}" font-size="24" font-weight="700" fill="#5fe3f2" letter-spacing="7">SPECTRIFY</text>
    ${titulo}
    <text x="600" y="${subY}" text-anchor="middle" font-family="${FONTE}" font-size="28" fill="#a3b0c1">${p.sub}</text>
    <text x="600" y="590" text-anchor="middle" font-family="IBM Plex Mono, Consolas, monospace" font-size="22" fill="#5fe3f2">spectrify.com.br</text>
    <rect y="620" width="1200" height="10" fill="#2ad4e8"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`public/og/${p.id}.png`);
  console.log('ok', p.id);
}
