// Conteúdo público por público-alvo. Só texto que pode ser lido por qualquer pessoa.
export interface Publico {
  slug: string;
  rotulo: string; // chip curto
  og: string;
  icone: string;
  titulo: string; // h1
  resumo: string; // descrição da página e do cartão
  lead: string;
  dores: string[];
  beneficios: { icone: string; titulo: string; texto: string }[];
  dia: { titulo: string; texto: string }[];
  diaTitulo: string;
  persona: { nome: string; papel: string; fala: string };
  faq: { p: string; r: string }[];
  cta: string;
}

export const publicos: Publico[] = [
  {
    slug: 'para-marcas',
    rotulo: 'Marcas',
    og: '/og/para-marcas.png',
    icone: 'fabrica',
    titulo: 'Proteja o nome que levou anos para construir.',
    resumo: 'Para marcas de lubrificantes: veja onde e quando seus frascos são lidos, receba alertas com recomendação e decida com evidência.',
    lead: 'Depois que o frasco sai da fábrica, a marca costuma perder de vista o que acontece com ele. A Spectrify devolve essa visão e a transforma em decisão.',
    dores: [
      'Roubo de carga e desvio de embalagem que reaparecem no mercado.',
      'Produto adulterado vendido com a sua marca, e a reputação sendo cobrada de quem não fez nada.',
      'Pouca visibilidade do que acontece depois que o frasco sai da fábrica.',
      'Relatórios cheios de dado e pobres em recomendação.',
    ],
    beneficios: [
      { icone: 'mapa-calor', titulo: 'Veja onde e quando seus frascos são lidos', texto: 'Uma visão geral das leituras por região, produto, lote e período, para enxergar padrões que hoje passam despercebidos.' },
      { icone: 'atencao', titulo: 'Alertas que dizem o que fazer', texto: 'Cada alerta chega com a evidência e uma recomendação. Você não precisa interpretar planilha para saber o próximo passo.' },
      { icone: 'certificado', titulo: 'A decisão continua sendo sua', texto: 'Desativar um código ou bloquear um lote é escolha da marca. A Spectrify avisa, recomenda e registra, mas não decide por você.' },
      { icone: 'lote', titulo: 'Cadeia sob controle', texto: 'Cada lote fica ligado ao seu selo e à fábrica que o produziu, com conferência entre selos, frascos e notas fiscais.' },
      { icone: 'info', titulo: 'Página oficial do produto', texto: 'Rótulo vigente, ficha técnica, registro na ANP e canais oficiais, tudo com a sua identidade e sempre atualizado.' },
      { icone: 'historico', titulo: 'Prova, não suspeita', texto: 'Quando algo dá errado, existe um registro de quando e onde cada código foi lido. Isso muda a conversa com fornecedores, distribuidores e autoridades.' },
    ],
    diaTitulo: 'Como é a rotina da marca',
    dia: [
      { titulo: 'Cadastre produtos e parceiros', texto: 'Produtos, envasadoras e produtores de selo ficam organizados em um só lugar.' },
      { titulo: 'Acompanhe lotes e leituras', texto: 'Veja o que foi produzido, o que foi lido e o que fugiu do esperado.' },
      { titulo: 'Receba o alerta e decida', texto: 'Com evidência e recomendação em mãos, você age com segurança.' },
    ],
    persona: { nome: 'Renata', papel: 'Diretora de marketing de uma marca', fala: 'Não me traga dado, me traga uma decisão que eu consiga defender na diretoria.' },
    faq: [
      { p: 'A Spectrify decide por mim quando algo parece errado?', r: 'Não. Ela detecta, avisa e recomenda. Quem desativa um código ou bloqueia um lote é a marca.' },
      { p: 'Isso acaba com a falsificação?', r: 'Não prometemos isso, e desconfie de quem promete. O objetivo é tornar a falsificação mais cara, mais arriscada e rastreável.' },
    ],
    cta: 'Quero conversar sobre a minha marca',
  },
  {
    slug: 'para-envasadoras',
    rotulo: 'Envasadoras',
    og: '/og/para-envasadoras.png',
    icone: 'impressora',
    titulo: 'Prove a qualidade sem desacelerar a linha.',
    resumo: 'Para envasadoras: crie lotes em poucos passos, registre o compromisso de não misturar selos e concilie tudo sem digitar na linha.',
    lead: 'Na linha de envase, cada segundo conta. Por isso a Spectrify faz o trabalho pesado antes da produção e deixa a esteira andar.',
    dores: [
      'Linha parada custa mais do que qualquer ferramenta de controle.',
      'Tampa errada no lote errado vira problema para a fábrica e para a marca.',
      'Conferir tudo à mão não escala e deixa pouca evidência.',
    ],
    beneficios: [
      { icone: 'lote', titulo: 'Lote em poucos passos', texto: 'Crie o lote, escolha o selo e gere o arquivo de códigos para a impressora. Sem planilha paralela.' },
      { icone: 'impressora', titulo: 'Ninguém digita na linha', texto: 'Os códigos chegam prontos antes da produção. Durante o envase, o operador só opera.' },
      { icone: 'certificado', titulo: 'Compromisso registrado', texto: 'O termo de não misturar selos de lotes diferentes é aceito no sistema, com data, hora e responsável.' },
      { icone: 'relatorio', titulo: 'Conciliação no fim do lote', texto: 'Tampas usadas, frascos marcados e quantidade declarada com nota fiscal são comparados automaticamente.' },
      { icone: 'fabrica', titulo: 'Reputação que dá para provar', texto: 'Quem contrata sua envasadora passa a ter evidência do seu processo, não só a sua palavra.' },
    ],
    diaTitulo: 'Como é o dia da envasadora',
    dia: [
      { titulo: 'Receba os selos e confira a etiqueta', texto: 'O pacote chega identificado e o recebimento fica registrado.' },
      { titulo: 'Crie o lote e exporte os códigos', texto: 'Escolha o selo, defina a quantidade e envie o arquivo para a impressora.' },
      { titulo: 'Encerre e confira a conciliação', texto: 'Se algo não bater, a diferença é explicada e aprovada antes de liberar o lote.' },
    ],
    persona: { nome: 'Josias', papel: 'Operador de linha', fala: 'Se pedir mais de três toques, eu não faço.' },
    faq: [
      { p: 'A Spectrify vai reduzir a produção por hora?', r: 'O desenho foi pensado para o contrário: tudo é preparado antes e a linha não depende de digitação durante o envase.' },
      { p: 'E se selos de lotes diferentes forem misturados por engano?', r: 'A conciliação do lote acusa a diferença, e o sistema aponta a fábrica e o lote envolvidos, para que o erro seja tratado cedo.' },
    ],
    cta: 'Quero conversar sobre a minha fábrica',
  },
  {
    slug: 'para-oficinas',
    rotulo: 'Oficinas',
    og: '/og/para-oficinas.png',
    icone: 'oficina',
    titulo: 'Troque o óleo sabendo o que está colocando.',
    resumo: 'Para oficinas e pontos de troca: confirme o frasco antes de abrir o motor, registre a troca e mostre ao cliente que o serviço é confiável.',
    lead: 'A oficina responde pelo serviço. Com a Spectrify, ela passa a ter como provar que o óleo colocado no carro era de verdade.',
    dores: [
      'O cliente confia na oficina, mesmo quando o frasco que ela recebeu não é confiável.',
      'Virar fiscal de frasco atrapalha o ritmo do serviço.',
      'Sem histórico, o cliente não sabe o que foi feito no carro dele.',
    ],
    beneficios: [
      { icone: 'genuino', titulo: 'Certeza antes de abrir o motor', texto: 'Faça a verificação em duas etapas e saiba se o frasco é genuíno antes de usar o produto.' },
      { icone: 'historico', titulo: 'Troca registrada', texto: 'Cada troca fica no histórico do veículo, com produto, data e oficina. O cliente enxerga o que foi feito.' },
      { icone: 'camera', titulo: 'Pensado para o dia a dia da oficina', texto: 'Leitura rápida, mesmo com pouca luz. Se o sinal cair, a leitura fica salva e é enviada quando ele voltar.' },
      { icone: 'local', titulo: 'Ponto de troca verificado', texto: 'Estabelecimentos do programa aparecem no localizador com o selo de verificado, e quem busca um lugar confiável encontra você.' },
      { icone: 'denuncia', titulo: 'Denuncie sem burocracia', texto: 'Encontrou algo estranho? O app guia a denúncia com nota fiscal, foto e relato.' },
    ],
    diaTitulo: 'Como é a troca com a Spectrify',
    dia: [
      { titulo: 'Inicie a troca e escolha o veículo', texto: 'O app registra quem está fazendo o serviço e em qual carro.' },
      { titulo: 'Faça a verificação do frasco', texto: 'Duas etapas guiadas, sem complicação, até o resultado aparecer.' },
      { titulo: 'Conclua e entregue o registro', texto: 'O cliente recebe no app o que foi colocado, quando e onde.' },
    ],
    persona: { nome: 'Valdir', papel: 'Dono de oficina independente', fala: 'Se eu for fiscalizar scan de frasco, eu não faço mais troca.' },
    faq: [
      { p: 'Vai atrasar o atendimento?', r: 'A leitura foi desenhada para ser rápida e guiada. O objetivo é que o processo caiba no ritmo da oficina, não que ele o atrapalhe.' },
      { p: 'Minha oficina é independente. Posso participar?', r: 'Sim. Oficinas independentes e de rede podem entrar no programa e ganhar o selo de ponto verificado.' },
    ],
    cta: 'Quero levar a Spectrify para a minha oficina',
  },
  {
    slug: 'para-produtores-de-selo',
    rotulo: 'Produtores de selo',
    og: '/og/para-produtores-de-selo.png',
    icone: 'lacre',
    titulo: 'O selo de segurança vale mais que uma tampa comum.',
    resumo: 'Para produtores de tampas e selos: receba o modelo certo por marca, declare a produção com nota fiscal e tenha tudo registrado a seu favor.',
    lead: 'O selo é o que prova a abertura do frasco. Quem o fabrica ganha um produto de maior valor e uma trilha que protege o próprio negócio.',
    dores: [
      'Errar o código do selo de uma marca ou de uma envasadora.',
      'Ser responsabilizado por um vazamento de arquivo que não ocorreu na sua fábrica.',
      'Pouca rastreabilidade do que foi produzido e entregue.',
    ],
    beneficios: [
      { icone: 'lacre', titulo: 'Um produto de maior valor', texto: 'Um selo exclusivo, com função de segurança, vale mais do que uma tampa comum e fortalece sua relação com as marcas.' },
      { icone: 'qr', titulo: 'O modelo certo, sem confusão', texto: 'Você baixa o modelo vigente de cada marca e envasadora, e evita misturar códigos.' },
      { icone: 'nfe', titulo: 'Produção declarada com nota fiscal', texto: 'O que foi impresso e entregue fica declarado e conferível, de forma transparente.' },
      { icone: 'historico', titulo: 'Trilha de auditoria', texto: 'Downloads e declarações ficam registrados. Se alguma dúvida surgir, você tem como mostrar o que aconteceu.' },
    ],
    diaTitulo: 'Como é a rotina do produtor de selo',
    dia: [
      { titulo: 'Receba o modelo da marca', texto: 'Só você, convidado pela marca, baixa o modelo de QR correspondente.' },
      { titulo: 'Produza e entregue os selos', texto: 'Cada pacote segue com etiqueta que identifica marca e envasadora.' },
      { titulo: 'Declare a quantidade com nota fiscal', texto: 'A declaração entra no sistema e alimenta a conciliação do lote.' },
    ],
    persona: { nome: 'Marcelo', papel: 'Gestor de uma fábrica de tampas', fala: 'Eu imprimo o que a marca me manda. Se o arquivo vazar, quero provar que não foi aqui.' },
    faq: [
      { p: 'Preciso mudar minha linha de produção?', r: 'A conversa técnica acontece caso a caso. Fale com a gente para entender o que a sua fábrica precisaria para participar.' },
    ],
    cta: 'Quero produzir selos para a Spectrify',
  },
  {
    slug: 'para-quem-dirige',
    rotulo: 'Quem dirige',
    og: '/og/para-quem-dirige.png',
    icone: 'perfil',
    titulo: 'Descubra se o óleo do seu carro é o que você pagou.',
    resumo: 'Para motoristas e frotistas: confirme o óleo do seu veículo, acompanhe o histórico das trocas e denuncie quando algo parecer errado.',
    lead: 'O motor é caro e o óleo falso não avisa. Com poucos toques no celular, você sabe o que está sendo colocado no seu carro.',
    dores: [
      'Um óleo fora do padrão pode custar caro ao motor, e a diferença muitas vezes só aparece depois.',
      'Na hora da troca, é difícil saber o que realmente foi colocado.',
      'Ninguém conta por onde o produto passou antes de chegar ao seu carro.',
    ],
    beneficios: [
      { icone: 'scan', titulo: 'Confirme em poucos toques', texto: 'Faça a verificação em duas etapas guiadas e veja o resultado.' },
      { icone: 'local', titulo: 'Saiba quem abriu o lacre, onde e quando', texto: 'A leitura registra a abertura do frasco. Se ele já tinha sido aberto antes, você fica sabendo.' },
      { icone: 'garagem', titulo: 'O histórico do seu veículo', texto: 'Cada troca fica registrada com produto, data e oficina, para você mostrar na revisão ou na hora de vender.' },
      { icone: 'frasco', titulo: 'O óleo certo para o seu carro', texto: 'A página oficial do produto traz a ficha técnica e ajuda a conferir se ele serve para o seu veículo.' },
      { icone: 'denuncia', titulo: 'Denuncie com facilidade', texto: 'Se o resultado for suspeito, o app orienta o que fazer e guia a denúncia, sem acusar você.' },
    ],
    diaTitulo: 'Como é para quem dirige',
    dia: [
      { titulo: 'Etapa 1: o produto é reconhecido', texto: 'Antes de abrir, o app reconhece o frasco e mostra o produto.' },
      { titulo: 'Etapa 2: confirmação final', texto: 'Ela só se completa depois que o frasco é aberto.' },
      { titulo: 'Veja o resultado e guarde o histórico', texto: 'Genuíno, atenção ou suspeito, sempre com o próximo passo.' },
    ],
    persona: { nome: 'Rogério', papel: 'Dono de uma pequena frota', fala: 'Eu quero saber, de longe, que meus seis carros receberam o óleo que eu paguei.' },
    faq: [
      { p: 'Preciso entender de óleo para usar?', r: 'Não. O app guia cada passo e responde em linguagem simples, com o que fazer em seguida.' },
      { p: 'Posso acompanhar mais de um veículo?', r: 'Sim. A ideia é que quem tem uma frota também veja o histórico de cada veículo em um só lugar.' },
    ],
    cta: 'Quero acompanhar a Spectrify',
  },
];
