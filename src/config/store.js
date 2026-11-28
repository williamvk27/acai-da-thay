// Todo o conteúdo da loja fica aqui: troque textos, preços e opções sem mexer nos componentes.
import logoSvg from '../media/acai-logo.svg'
import thaySvg from '../media/thay-personagem.svg'

export const store = {
  name: 'Açaí da thay',
  whatsapp: { number: '5521996702474', display: '(21) 99670-2474' },
  // Por enquanto a loja trabalha só com retirada.
  pickup: { label: 'Recebimento', value: 'Retirada na loja' },
  // Quantidade máxima de unidades iguais por item da sacola.
  maxQty: 20,
}

export const header = {
  // Logo completo (ícone + nome). Sem `logoSrc`, o header volta a usar o selo com a letra + textos abaixo.
  logoSrc: logoSvg,
  // Também usados como texto alternativo do logo (leitores de tela e Google).
  logoLetter: 'a',
  name: 'AÇAÍ',
  highlight: 'da thay',
  tagline: 'FEITO DO SEU JEITINHO',
  cta: { label: 'MONTE O SEU', href: '#monte' },
}

export const hero = {
  eyebrow: 'A pausa mais gostosa do seu dia',
  title: 'Seu açaí. Suas escolhas.',
  highlight: 'Seu momento.',
  description:
    'Escolha o tamanho, selecione seus acompanhamentos e coberturas. A gente recebe seu pedido pelo WhatsApp.',
  // Ilustração à direita do título. Apague `image` para voltar ao topo só com texto.
  image: {
    src: thaySvg,
    alt: 'Thay, dona do Açaí da thay, acenando com um açaí na mão',
    width: 400,
    height: 520,
  },
}

export const sizes = [
  { value: '200 ml', price: 4 },
  { value: '300 ml', price: 6 },
  { value: '400 ml', price: 8 },
  { value: '500 ml', price: 9 },
  { value: '700 ml', price: 11 },
  { value: '1 litro', price: 21 },
]

export const toppings = [
  'Amendoim', 'Chocobol', 'Sucrilho', 'Flocos de arroz', 'Granola', 'Granulado preto',
  'Granulado colorido', 'Leite em pó', 'Coco ralado', 'Paçoca', 'Jujuba', 'Confete', 'Biscoito',
]

export const sauces = ['Sem cobertura', 'Leite condensado', 'Calda de chocolate', 'Calda de morango']

// Figurinhas da mensagem do WhatsApp.
export const messageEmojis = {
  title: '🍇',
  cup: '🥤',
  toppings: '🥣',
  extras: '✨',
  total: '💰',
  pickup: '🏪',
  thanks: '😊',
}

// Figurinha de cada cobertura. Cobertura nova sem figurinha aqui usa `default`.
export const sauceEmojis = {
  'Sem cobertura': '➖',
  'Leite condensado': '🥛',
  'Calda de chocolate': '🍫',
  'Calda de morango': '🍓',
  default: '🍯',
}

export const extras = [
  { value: 'Tortuguita', price: 1.5 },
  { value: 'Bombom', price: 1.5 },
  { value: 'Bis', price: 1.5 },
  { value: 'Baton', price: 1.5 },
  { value: 'Marshmallows', price: 1.5 },
  { value: 'Nutella', price: 2 },
]

export const footer = 'AÇAÍ DA THAY · ESCOLHA, MONTE E PEÇA PELO WHATSAPP'
