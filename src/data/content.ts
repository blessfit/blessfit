/*
 * Textos das seções da loja (categorias, benefícios, sobre, avaliações, FAQ e rodapé).
 * Edite aqui — os componentes só leem estes dados.
 */
import type { StaticImageData } from 'next/image'
import amex from '@/assets/img/pagamento/amex.svg'
import elo from '@/assets/img/pagamento/elo.svg'
import mastercard from '@/assets/img/pagamento/mastercard.svg'
import pix from '@/assets/img/pagamento/pix.svg'
import visa from '@/assets/img/pagamento/visa.svg'
import { IMAGES, type Img } from './images'
import { SHOP } from './shop'

export type Category = {
  label: string
  caption: string
  image: Img
  /** Âncora da página ou, se `whatsapp` vier preenchido, mensagem para o WhatsApp. */
  href?: `#${string}`
  whatsapp?: string
}

export const CATEGORIES: Category[] = [
  { label: 'Feminino', caption: 'Tops e shorts', image: IMAGES.categories.feminino, href: '#feminino' },
  { label: 'Masculino', caption: 'Camisetas e shorts', image: IMAGES.categories.masculino, href: '#masculino' },
  { label: 'Conjuntos', caption: 'Combinações prontas', image: IMAGES.categories.conjuntos, href: '#conjuntos' },
  { label: 'Shorts', caption: 'Peças avulsas', image: IMAGES.categories.shorts, href: '#shorts' },
  { label: 'Blusas', caption: 'Tops e camisetas', image: IMAGES.categories.blusas, href: '#blusas' },
]

export type BenefitIcon = 'waves' | 'stretch' | 'drop' | 'dumbbell'
export type Benefit = { icon: BenefitIcon; title: string; text: string }

export const BENEFITS: Benefit[] = [
  {
    icon: 'waves',
    title: 'Tecido confortável',
    text: 'Toque macio e respirável, do aquecimento ao último set.',
  },
  {
    icon: 'stretch',
    title: 'Alta elasticidade',
    text: 'Acompanha agachamentos, passadas e alongamentos sem limitar o movimento.',
  },
  {
    icon: 'drop',
    title: 'Secagem rápida',
    text: 'Afasta o suor da pele para você seguir confortável durante e depois do treino.',
  },
  {
    icon: 'dumbbell',
    title: 'Modelagem funcional',
    text: 'Cós que não enrola, costuras planas e recortes pensados para cada treino.',
  },
]

export type Pillar = { title: string; label: string; text: string; image: Img }

export const ABOUT = {
  eyebrow: 'Sobre a Blessfit',
  title: 'Feita para acompanhar o seu movimento.',
  text: 'A Blessfit nasceu para unir conforto, performance e estilo em peças que vão do treino ao dia a dia. Cada modelagem é testada em movimento, com tecidos que respiram e acabamento pensado nos detalhes — para todo mundo que se movimenta, do jeito que for.',
  quote: '“Peças que acompanham você do primeiro agachamento ao último compromisso do dia.”',
  quoteBy: 'Blessfit',
  pillars: [
    {
      title: 'Conforto',
      label: 'Toque macio',
      text: 'Tecidos leves e respiráveis, que vestem bem do aquecimento ao fim do dia.',
      image: IMAGES.about.comfort,
    },
    {
      title: 'Performance',
      label: 'Feita para treinar',
      text: 'Elasticidade, secagem rápida e cós que não enrola, para você focar só no movimento.',
      image: IMAGES.about.performance,
    },
    {
      title: 'Estilo',
      label: 'Do treino à rua',
      text: 'Design minimalista e cores versáteis para sair da academia direto para a rotina.',
      image: IMAGES.about.style,
    },
  ] satisfies Pillar[],
}

/*
 * Avaliações que as clientes mandaram no Instagram (direct, story ou comentário), com foto.
 * Para adicionar uma: salve o print em src/assets/img/avaliacoes/ (.webp em duas larguras, ex.:
 * nome-600.webp e nome-1170.webp), registre em IMAGES.reviews (data/images.ts) e cole em `url` o link
 * do post ou do destaque do story (no Instagram: ··· › Copiar link). Sem `url`, abre o perfil da loja.
 * No card a foto aparece cortada (4:5) e o texto resumido; ao clicar, abre inteira com a mensagem toda.
 * Peça autorização da cliente antes de publicar.
 */
export type Review = {
  name: string
  /** @ da cliente no Instagram, sem o @ */
  handle?: string
  /** Nota de 1 a 5 que ela deu às peças. Sem nota (só a foto), as estrelas não aparecem. */
  rating?: number
  /**
   * O que ela comprou: `id` do produto e nome da cor, como em data/catalog.ts. O selo “Comprou” do card
   * coloca essas peças na sacola sem tamanho, e a pessoa escolhe o tamanho lá.
   */
  items: { id: string; color: string }[]
  /** A mensagem, do jeito que ela escreveu. Sem mensagem, o card mostra só a foto. */
  text?: string
  photo: Img
  /** Link do post, reel ou destaque no Instagram. */
  url?: string
}

export const REVIEWS: Review[] = [
  {
    // TODO: link do destaque, se o story estiver salvo (sem ele, o botão abre o perfil da loja)
    name: 'Clara Almeida',
    handle: 'claraamelo',
    rating: 5,
    items: [
      { id: 'regata-brisa', color: 'Branco' },
      { id: 'shorts-mare', color: 'Azul Petróleo' },
    ],
    text: 'Eu amei todas as peças que escolhi! Tenho dificuldade em achar short zero transparência e esse realmente é, além de não subir. Amei demais! 💚',
    photo: IMAGES.reviews.sextou,
  },
  {
    name: 'Diego Silva',
    handle: 'silva39799',
    rating: 5,
    items: [{ id: 'camiseta-impulso', color: 'Azul Marinho' }],
    text: 'Blessfit, obrigado por essa qualidade! Tecido geladinho, macio, com ótima elasticidade e conforto total pra treinar. Vale cada centavo!',
    photo: IMAGES.reviews.diego,
  },
  {
    // só a foto e a nota, sem comentário
    name: 'Davi Perdigão',
    handle: 'daviperdigao_',
    rating: 5,
    items: [
      { id: 'regata-folego', color: 'Preto' },
      { id: 'shorts-impulso', color: 'Preto' },
    ],
    photo: IMAGES.reviews.davi,
  },
]

export const COMMUNITY = {
  title: `Comunidade ${SHOP.hashtag}`,
  text: `Marque @${SHOP.instagram} nos seus treinos e apareça por aqui.`,
  images: IMAGES.community,
}

/** `blackFriday`: resposta usada no lugar de `a` com a Black Friday ligada (ex.: sem frete grátis por valor). */
export type FaqItem = { q: string; a: string; blackFriday?: string }

// TODO: revise as respostas com a política real de trocas e entregas da marca
export const FAQ: FaqItem[] = [
  {
    q: 'Como faço para comprar?',
    a: 'Escolha a cor e o tamanho, adicione à sacola e toque em “Finalizar pelo WhatsApp”. A conversa já abre com o nome, a cor, o tamanho e a quantidade de cada peça — a gente confirma o estoque, o frete e o pagamento com você.',
  },
  {
    q: 'Como escolher o tamanho certo?',
    a: 'Consulte o Guia de tamanhos no rodapé. Nossas peças têm modelagem ajustada; se estiver entre dois tamanhos, prefira o maior ou chame a gente no WhatsApp com suas medidas.',
  },
  {
    q: 'Quais são as formas de pagamento?',
    a: `Pix com desconto em cada peça, cartão de crédito em até ${SHOP.installments}x sem juros ou link de pagamento.`,
  },
  {
    q: 'Como funciona a entrega?',
    a: `Enviamos para todo o Brasil. O prazo e o frete são calculados pelo seu CEP, e o frete é grátis acima de R$ ${SHOP.freeShippingFrom}. Você recebe o código de rastreio assim que o pedido for postado.`,
    blackFriday:
      'Enviamos para todo o Brasil. O prazo e o frete são calculados pelo seu CEP; durante a Black Friday não há frete grátis por valor. Você recebe o código de rastreio assim que o pedido for postado.',
  },
  {
    q: 'Posso trocar se não servir?',
    a: 'Pode, sim. A primeira troca é por nossa conta: fale com a gente em até 7 dias após o recebimento. A peça precisa estar sem uso e com a etiqueta.',
  },
  {
    q: 'Como cuidar das minhas peças?',
    a: 'Lave do avesso, à mão ou em ciclo delicado com água fria. Evite alvejante e amaciante, seque à sombra e não passe ferro sobre a estampa — assim o tecido mantém a elasticidade e a cor por muito mais tempo.',
  },
]

/** Conteúdo das janelas abertas pelo rodapé (troca, entrega, pagamento e tamanhos). */
export type InfoPage = {
  id: 'trocas' | 'entrega' | 'pagamento' | 'tamanhos'
  title: string
  paragraphs: string[]
  /** Usados no lugar de `paragraphs` com a Black Friday ligada. */
  blackFridayParagraphs?: string[]
  tables?: { title: string; head: string[]; rows: string[][] }[]
  note?: string
}

/** Medidas da peça (em cm) da tabela do fornecedor, nos tamanhos vendidos no site: P, M, G e GG. */
function measures(title: string, head: [string, string], values: [string[], string[]]) {
  return {
    title,
    head: ['Tamanho', ...head],
    rows: ['P', 'M', 'G', 'GG'].map((size, i) => [size, values[0][i], values[1][i]]),
  }
}

// TODO: revise com as políticas e medidas reais da marca
export const INFO_PAGES: InfoPage[] = [
  {
    id: 'trocas',
    title: 'Política de troca',
    paragraphs: [
      'Você tem até 7 dias corridos após o recebimento para solicitar troca ou devolução pelo WhatsApp.',
      'A peça deve estar sem uso, sem lavagem e com a etiqueta. A primeira troca por tamanho tem frete por nossa conta.',
      'Em caso de defeito de fabricação, trocamos a peça ou devolvemos o valor integral.',
    ],
  },
  {
    id: 'entrega',
    title: 'Entrega',
    paragraphs: [
      'Enviamos para todo o Brasil pelos Correios ou transportadora, com código de rastreio.',
      'Pedidos confirmados até 14h em dias úteis são postados no mesmo dia.',
      `Frete grátis nas compras acima de R$ ${SHOP.freeShippingFrom}. Abaixo disso, o valor é calculado pelo seu CEP no atendimento.`,
    ],
    blackFridayParagraphs: [
      'Enviamos para todo o Brasil pelos Correios ou transportadora, com código de rastreio.',
      'Pedidos confirmados até 14h em dias úteis são postados no mesmo dia.',
      'Durante a Black Friday não há frete grátis por valor: o frete é calculado pelo seu CEP.',
    ],
  },
  {
    id: 'pagamento',
    title: 'Formas de pagamento',
    paragraphs: [
      'Pix: preço com desconto em cada peça, com confirmação na hora.',
      `Cartão de crédito: em até ${SHOP.installments}x sem juros pelo link de pagamento seguro.`,
    ],
  },
  {
    id: 'tamanhos',
    title: 'Guia de tamanhos',
    paragraphs: [
      'Medidas da peça em centímetros, com ela estendida sobre uma mesa, sem esticar. Largura e cintura vão de uma lateral à outra; compare com uma peça sua que veste bem.',
      'O tecido tem elastano e estica. Se estiver entre dois tamanhos, prefira o maior.',
    ],
    tables: [
      measures('Top Maré e top do Conjunto Aurora (também no Conjunto Maré)', ['Largura da base', 'Comprimento'], [['34', '37', '40', '43'], ['27', '28', '29,5', '31']]),
      measures('Shorts Maré (também no Conjunto Maré)', ['Cintura', 'Comprimento'], [['29', '31', '34', '37'], ['32', '35', '39', '43']]),
      measures('Legging Brisa (também nos Conjuntos Brisa e Aurora)', ['Cintura', 'Comprimento'], [['29', '32', '35', '38'], ['91', '94', '98', '103']]),
      measures('Regata Brisa (também no Conjunto Brisa)', ['Largura', 'Comprimento'], [['45', '48', '51', '54'], ['45', '46,5', '48', '49,5']]),
      measures('Camiseta Impulso (também no Conjunto Impulso)', ['Largura', 'Comprimento'], [['48,5', '51,5', '55,5', '59,5'], ['58,5', '60', '62,5', '65']]),
      measures('Regata Fôlego (também no Conjunto Fôlego)', ['Largura', 'Comprimento'], [['47', '50', '53', '56'], ['59,5', '61', '63', '65']]),
      measures('Shorts Impulso (também nos Conjuntos Impulso e Fôlego)', ['Cintura', 'Comprimento'], [['29', '31', '34', '37'], ['42', '44,5', '47', '49,5']]),
    ],
    note: 'Ainda em dúvida? Envie suas medidas no WhatsApp que indicamos o tamanho ideal.',
  },
]

/** Bandeiras do rodapé; os logos ficam em src/assets/img/pagamento/. */
export const PAYMENT_METHODS: { name: string; logo: StaticImageData }[] = [
  { name: 'Pix', logo: pix },
  { name: 'Visa', logo: visa },
  { name: 'Mastercard', logo: mastercard },
  { name: 'Elo', logo: elo },
  { name: 'Amex', logo: amex },
]
