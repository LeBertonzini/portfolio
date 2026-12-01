export const profileData = {
  brandName: 'Letícia Bertonzini',
  fullName: 'Letícia de Souza Bertonzini',
  location: 'Osvaldo Cruz, SP',
  aboutText:
    'Meu nome é Letícia de Souza Bertonzini, tenho 17 anos e sou de Osvaldo Cruz, no interior de SP, fiz o site de inscrições de um evento de festival que abre no celular.',
  email: 'leticiabertonzini420@gmail.com',
  githubUsername: 'LeBertonzini',
  githubUrl: 'https://github.com/LeBertonzini',
}

export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contato', href: '#contato' },
]

export const projectsData = [
  {
    id: 'landing-page-evento',
    title: 'Landing page de evento',
    previewType: 'event-landing',
    previewAlt:
      'Prévia visual editorial da Landing page de evento com layout responsivo para celular e computador',
    whatItIs:
      'Um site de uma página para divulgar um evento, mostrar a programação, as atrações e permitir que as pessoas façam sua inscrição.',
    whatIDidLabel: 'O que eu fiz',
    whatIDid:
      'Criei o visual do site para funcionar bem no celular e no computador, fiz o formulário de inscrição funcionar, organizei as informações do evento em partes separadas no código, deixei o site pronto para ser instalado como aplicativo no celular e coloquei ele no ar na internet usando a Vercel.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://landing-pagee-theta.vercel.app',
    codeUrl: 'https://github.com/LeBertonzini/LandingPage.git',
  },
  // Para exibir o segundo projeto, preencha os campos abaixo e remova os comentários:
  // {
  //   id: 'sistema-notificacoes',
  //   title: 'Sistema de Notificações (projeto em grupo)',
  //   previewType: 'notifications-system',
  //   previewAlt: 'Prévia visual editorial do Sistema de Notificações',
  //   whatItIs: '',
  //   whatIDidLabel: 'A minha parte',
  //   whatIDid: '',
  //   technologies: [],
  //   liveUrl: '',
  //   codeUrl: '',
  // },
]

export const skillsData = [
  {
    name: 'HTML e CSS',
    description:
      'Crio a estrutura do site e deixo ele ajustado tanto para celular quanto para computador.',
  },
  {
    name: 'JavaScript e React',
    description:
      'Divido a página em partes menores, faço listas aparecerem sozinhas na tela e deixo os formulários funcionando.',
  },
  {
    name: 'Tailwind CSS',
    description:
      'Uso para dar cor, tamanho e estilo para os elementos do site.',
  },
  {
    name: 'Vite',
    description:
      'Uso para criar e rodar o projeto no computador antes de publicar.',
  },
  {
    name: 'PWA',
    description:
      'Deixo o site pronto para ser instalado no celular e mandar notificações.',
  },
  {
    name: 'Git e GitHub',
    description: 'Salvo o meu código e guardo os projetos online.',
  },
  {
    name: 'Vercel',
    description:
      'Uso para colocar o site no ar com um link de verdade na internet.',
  },
  {
    name: 'Lighthouse',
    description:
      'Uso para testar se o site está rápido e fácil de usar.',
  },
]
