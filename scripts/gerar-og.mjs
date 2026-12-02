// Gera as imagens de compartilhamento (1200x630) de cada página em public/og.
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';

const paginas = [
  { id: 'inicio', titulo: 'Quem abriu o lacre do seu óleo?', sub: 'Autenticação de lubrificantes por QR Code' },
  { id: 'como-funciona', titulo: 'Como funciona', sub: 'Dois QR Codes e um frasco que não mente' },
  { id: 'sobre', titulo: 'Sobre a Spectrify', sub: 'Propósito, missão e visão' },
  { id: 'contato', titulo: 'Vamos conversar.', sub: 'Parcerias, investimento e imprensa' },
  { id: 'na-pratica', titulo: 'Na prática', sub: 'Da linha de envase à tela da marca' },
  { id: 'o-problema', titulo: 'O problema', sub: 'Entre a fábrica e o motor, muita coisa pode dar errado' },
  { id: 'para-quem', titulo: 'Para quem é', sub: 'Uma cadeia inteira que ganha' },
  { id: 'para-marcas', titulo: 'Para marcas', sub: 'Proteja o nome que levou anos para construir' },
  { id: 'para-envasadoras', titulo: 'Para envasadoras', sub: 'Prove a qualidade sem desacelerar a linha' },
  { id: 'para-oficinas', titulo: 'Para oficinas', sub: 'Troque o óleo sabendo o que está colocando' },
  { id: 'para-produtores-de-selo', titulo: 'Para produtores de selo', sub: 'A tampa com QR por dentro vale mais' },
  { id: 'para-quem-dirige', titulo: 'Para quem dirige', sub: 'O óleo do seu carro é o que você pagou?' },
];

const simbolo = (await readFile('public/brand/simbolo-cor-escuro.svg', 'utf8'))
  .replace(/<svg[^>]*>/, '<g transform="translate(1010 60) scale(1.8)">')
  .replace('</svg>', '</g>');

await mkdir('public/og', { recursive: true });
for (const p of paginas) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#0a1019"/>
    <rect y="620" width="1200" height="10" fill="#2ad4e8"/>
    ${simbolo}
    <text x="80" y="110" font-family="Archivo, Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#eaf0f6" letter-spacing="2">SPECTRIFY</text>
    <text x="80" y="340" font-family="Archivo, Segoe UI, Arial, sans-serif" font-size="${p.titulo.length > 24 ? 60 : 76}" font-weight="700" fill="#eaf0f6">${p.titulo}</text>
    <text x="80" y="420" font-family="Archivo, Segoe UI, Arial, sans-serif" font-size="34" fill="#a3b0c1">${p.sub}</text>
    <text x="80" y="570" font-family="IBM Plex Mono, Consolas, monospace" font-size="26" fill="#5fe3f2">spectrify.com.br</text>
  </svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`public/og/${p.id}.png`);
  console.log('ok', p.id);
}
