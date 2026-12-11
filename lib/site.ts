// Real business data. Keep every value here in sync with the clinic; nothing below is invented.
export const site = {
  name: 'GuaruToxi',
  url: 'https://toxicologico.vercel.app',
  phoneDisplay: '(11) 94937-9725',
  phoneE164: '+5511949379725',
  whatsappNumber: '5511949379725',
  email: 'contato@guarutoxic.com.br',
  address: {
    street: 'Avenida Santos Dumont, 246A',
    district: 'Cumbica',
    city: 'Guarulhos',
    state: 'SP',
    postalCode: '07180-270',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Avenida+Santos+Dumont%2C+246A%2C+Cumbica%2C+Guarulhos+-+SP%2C+07180-270',
} as const

export const fullAddress = `${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode}`

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const defaultWhatsappMessage =
  'Olá, GuaruToxi! Quero fazer o exame toxicológico. Pode me passar as orientações?'

export const nav = [
  { href: '/sobre', label: 'Sobre' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/substancias', label: 'Substâncias' },
  { href: '/precos', label: 'Preços' },
  { href: '/duvidas', label: 'Dúvidas' },
  { href: '/contato', label: 'Contato' },
] as const

export const substances = [
  'Maconha e derivados',
  'Cocaína e derivados',
  'Opiáceos',
  'Anfetaminas',
  'Metanfetaminas',
  'Ecstasy (MDMA)',
  'Mazindol',
] as const

export const faqs = [
  {
    question: 'Qual a validade do exame toxicológico?',
    answer:
      'O exame toxicológico tem validade de 90 dias a partir da coleta. Para renovar a CNH com tranquilidade, recomenda-se fazer o exame com antecedência para que o laudo já esteja no sistema do RENACH.',
  },
  {
    question: 'Quais substâncias são detectadas?',
    answer:
      'O exame detecta substâncias psicoativas como maconha e derivados, cocaína e derivados (crack, merla), anfetaminas (rebites), metanfetaminas (rebites, speed, ice), ecstasy (MDMA, MDA) e opiáceos (heroína, morfina, codeína).',
  },
  {
    question: 'Preciso parar de tomar meus remédios?',
    answer:
      'Não. Informe todos os medicamentos em uso no momento da coleta. O laboratório considera essas informações para diferenciar tratamento médico de possível uso indevido de substâncias.',
  },
  {
    question: 'É feito com cabelo ou pelos do corpo?',
    answer:
      'Pode ser feito com ambos. A preferência é por cabelo (mínimo 3cm), mas caso não haja comprimento suficiente, a coleta é realizada com pelos do corpo (axilas, peito, braços ou pernas), sem necessidade de depilação total.',
  },
  {
    question: 'O exame dói? Precisa de jejum?',
    answer:
      'Não dói e não precisa de jejum. O procedimento é rápido e não invasivo: é retirada apenas uma pequena amostra de cabelo ou pelos, sem alterar a sua aparência.',
  },
  {
    question: 'Serve para concursos públicos?',
    answer:
      'Sim. Realizamos exames toxicológicos para concursos públicos (Polícia Militar, Civil, Federal, Guarda Municipal, etc.) seguindo rigorosamente os editais. Traga seu edital no dia da coleta.',
  },
  {
    question: 'Preciso agendar horário?',
    answer:
      'Não é necessário agendamento prévio para a realização da coleta. Atendemos por ordem de chegada, mas você pode entrar em contato pelo WhatsApp para verificar o movimento ou tirar dúvidas específicas antes de vir.',
  },
  {
    question: 'Quanto tempo demora o resultado?',
    answer:
      'O resultado geralmente fica pronto em até 48 horas após a chegada da amostra no laboratório de análise. O laudo é inserido automaticamente no sistema do RENACH para fins de CNH.',
  },
  {
    question: 'O que acontece se o resultado for positivo?',
    answer:
      'Se o resultado for positivo, o motorista fica impedido de renovar a CNH por 3 meses e pode sofrer penalidades administrativas. É garantido o direito à contraprova caso o doador discorde do resultado.',
  },
  {
    question: 'Quais as consequências de não renovar/realizar o exame toxicológico no prazo?',
    answer:
      'Pelo art. 165-B do CTB: Após 30 dias do vencimento do exame periódico, se conduzir veículo que exija categoria C, D ou E, incorre em infração gravíssima, com multa de R$ 1.467,35 e suspensão do direito de dirigir por 3 meses. Em caso de reincidência em 12 meses, a multa é aplicada em dobro (R$ 2.934,70). Na RENOVAÇÃO da CNH, condutor com EAR que não tiver feito o periódico também é multado nos mesmos valores e sofre suspensão (parágrafo único do art. 165-B). Não há computação de pontos quando a penalidade já prevê suspensão (Res. Contran 723/18, § 3º). Observação: a infração do caput não se aplica quando conduz veículos das categorias A ou B.',
  },
] as const
