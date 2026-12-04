export type CategoryId = 'rodizio' | 'picanha' | 'comercial' | 'pf';
export type NavTabId = 'all' | CategoryId | 'local';

export interface MenuItem {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  price: number;
  priceFormatted: string;
  unitLabel?: string;
  highlightNote?: string;
  detailNote?: string;
  imageUrl: string;
  imageAlt: string;
  imageClassName?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  shortLabel: string;
  title: string;
  sectionNumber: string;
  subtitle: string;
}

export interface VenueGalleryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export const RESTAURANT_INFO = {
  name: 'Churrascaria do Baixinho',
  signature: 'Churrasco de qualidade é aqui!',
  city: 'Pinheiros - ES',
  address: 'Av. Agenor Luís Heringer - Centro',
  fullAddress: 'Av. Agenor Luís Heringer - Centro, Pinheiros - ES, 29980-000',
  hours: 'Almoço e Jantar · Terça a Domingo',
  mapsUrl:
    'https://www.google.com/maps/place/Churrascaria+Do+Baixinho/@-18.4145784,-40.2122847,17z/data=!4m15!1m8!3m7!1s0xb59a1483f66f45:0xa3e69252acc1902!2sAv.+Agenor+Lu%C3%ADs+Heringer+-+Pinheiros,+ES,+29980-000!3b1!8m2!3d-18.4145784!4d-40.2122847!16s%2Fg%2F1ymtrvx8v!3m5!1s0xb59b7121720ecb:0xc7e093b6a86b8a9e!8m2!3d-18.415057!4d-40.2118893!16s%2Fg%2F11gslrqfmd?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D',
  logoPath: '/assets/aistudio/image_5e63cb81.png',
};

export const MENU_CATEGORIES: CategoryMeta[] = [
  {
    id: 'rodizio',
    shortLabel: 'Rodízio',
    title: 'Rodízio & Brasa',
    sectionNumber: '01',
    subtitle: 'Cortes selecionados servidos direto do espeto para sua mesa, com buffet completo.',
  },
  {
    id: 'picanha',
    shortLabel: 'Picanha na Chapa',
    title: 'Picanha na Chapa',
    sectionNumber: '02',
    subtitle: 'Chapa fumegante de alto contraste, alho dourado e porções generosas para compartilhar.',
  },
  {
    id: 'comercial',
    shortLabel: 'Comercial',
    title: 'Pratos Comerciais',
    sectionNumber: '03',
    subtitle: 'Cortes na brasa com acompanhamentos clássicos feitos na hora.',
  },
  {
    id: 'pf',
    shortLabel: 'PF',
    title: 'Pratos Feitos (PF)',
    sectionNumber: '04',
    subtitle: 'Refeição prática, farta e rápida para o dia a dia no Centro de Pinheiros.',
  },
];

export const VENUE_GALLERY: VenueGalleryItem[] = [
  {
    id: 'salao-principal',
    title: 'Salão Principal',
    caption: 'Ambiente rústico e acolhedor com mesas amplas para famílias e grupos.',
    imageUrl: '/src/assets/images/local_salao_principal_1796341066223.jpg',
    imageAlt: 'Salão principal da churrascaria com mesas de madeira e iluminação acolhedora',
  },
  {
    id: 'churrasqueira-buffet',
    title: 'Churrasqueira & Buffet Quente',
    caption: 'Buffet completo com saladas frescas, acompanhamentos tradicionais e brasa à vista.',
    imageUrl: '/src/assets/images/local_churrasqueira_buffet_1796341067471.jpg',
    imageAlt: 'Área da churrasqueira na brasa e buffet quente tradicional',
  },
  {
    id: 'brasa-da-casa',
    title: 'Nossa Brasa',
    caption: 'Fogo constante no carvão para garantir o ponto certo em cada corte servido.',
    imageUrl: '/src/assets/images/rodizio_brasa_espeto_1796340463373.jpg',
    imageAlt: 'Churrasqueira acesa com espetos de picanha e costela assando na brasa',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Rodízio & Brasa
  {
    id: 'rodizio-completo',
    category: 'rodizio',
    name: 'Rodízio Completo da Casa',
    description:
      'Seleção de cortes nobres na brasa, acompanhamentos tradicionais, saladas frescas e buffet quente.',
    price: 89.9,
    priceFormatted: 'R$ 89,90',
    unitLabel: 'por pessoa',
    highlightNote: 'Selo da Casa · Experiência Completa',
    imageUrl: '/src/assets/images/baixinho_rodizio_completo_1796341772129.jpg',
    imageAlt: 'Baixinho servindo e fatiando picanha direto do espeto na mesa no rodízio completo',
    imageClassName: 'object-[50%_16%]',
  },
  {
    id: 'rodizio-executivo',
    category: 'rodizio',
    name: 'Rodízio Executivo (Almoço)',
    description:
      'Opção ágil com cortes selecionados na brasa e acompanhamentos clássicos do dia.',
    price: 69.9,
    priceFormatted: 'R$ 69,90',
    unitLabel: 'por pessoa',
    highlightNote: 'Almoço · Serviço Ágil',
    imageUrl: '/src/assets/images/baixinho_rodizio_executivo_1796341772110.jpg',
    imageAlt: 'Baixinho sorrindo com o espeto de carne na brasa no salão do rodízio executivo',
    imageClassName: 'object-[50%_14%]',
  },

  // 2. Picanha na Chapa
  {
    id: 'picanha-tradicional',
    category: 'picanha',
    name: 'Picanha na Chapa Tradicional',
    description:
      'Fatias suculentas seladas na chapa quente com alho dourado, farofa da casa, arroz branco e vinagrete.',
    price: 139.9,
    priceFormatted: 'R$ 139,90',
    unitLabel: 'serve 2',
    highlightNote: 'Chapa Fumegante · Alho Dourado',
    detailNote: 'Ponto da carne: mal passada, ao ponto ou bem passada',
    imageUrl: '/src/assets/images/picanha_na_chapa_1796340463958.jpg',
    imageAlt: 'Picanha na chapa tradicional com alho dourado, arroz, farofa e vinagrete',
    imageClassName: 'object-center',
  },
  {
    id: 'picanha-completa',
    category: 'picanha',
    name: 'Picanha na Chapa Completa',
    description:
      'Picanha fatiada na chapa, mandioca na manteiga, batata frita, arroz, feijão tropeiro e molho da casa.',
    price: 169.9,
    priceFormatted: 'R$ 169,90',
    unitLabel: 'serve 2 a 3',
    highlightNote: 'Porção Especial · Para Compartilhar',
    detailNote: 'Ponto da carne: mal passada, ao ponto ou bem passada',
    imageUrl: '/src/assets/images/picanha_chapa_completa_1796340463502.jpg',
    imageAlt: 'Picanha na chapa completa com mandioca na manteiga, batata frita, feijão tropeiro e molho',
    imageClassName: 'object-center',
  },
  {
    id: 'picanha-meia',
    category: 'picanha',
    name: 'Meia Porção — Picanha na Chapa',
    description:
      'Corte suculento na chapa com arroz branco, farofa e vinagrete.',
    price: 84.9,
    priceFormatted: 'R$ 84,90',
    unitLabel: 'serve 1 a 2',
    highlightNote: 'Chapa Individual ou Dupla',
    detailNote: 'Ponto da carne: mal passada, ao ponto ou bem passada',
    imageUrl: '/src/assets/images/picanha_na_chapa_1796340463958.jpg',
    imageAlt: 'Meia porção de picanha na chapa fatiada e fumegante',
    imageClassName: 'object-[58%_48%] scale-[1.18]',
  },

  // 3. Pratos Comerciais
  {
    id: 'comercial-contrafile',
    category: 'comercial',
    name: 'Comercial Contrafilé na Brasa',
    description:
      'Arroz, feijão, farofa, salada e corte grelhado no ponto de sua escolha.',
    price: 34.9,
    priceFormatted: 'R$ 34,90',
    detailNote: 'Na brasa · Ponto à sua escolha',
    imageUrl: '/src/assets/images/prato_contrafile_brasa_1796340465410.jpg',
    imageAlt: 'Prato comercial de contrafilé na brasa com arroz, feijão, farofa e salada',
    imageClassName: 'object-center',
  },
  {
    id: 'comercial-frango',
    category: 'comercial',
    name: 'Comercial Frango Grelhado',
    description:
      'Filé de frango na brasa, arroz, feijão, purê ou fritas e salada fresca.',
    price: 29.9,
    priceFormatted: 'R$ 29,90',
    detailNote: 'Acompanha purê ou batata frita',
    imageUrl: '/src/assets/images/prato_frango_grelhado_1796340464894.jpg',
    imageAlt: 'Prato comercial de filé de frango grelhado na brasa com fritas, arroz, feijão e salada',
    imageClassName: 'object-center',
  },
  {
    id: 'comercial-linguica',
    category: 'comercial',
    name: 'Comercial Linguiça Artesanal',
    description:
      'Linguiça na brasa, arroz, feijão, mandioca e vinagrete.',
    price: 31.9,
    priceFormatted: 'R$ 31,90',
    detailNote: 'Feita na brasa · Acompanha mandioca',
    imageUrl: '/src/assets/images/prato_linguica_artesanal_1796340465071.jpg',
    imageAlt: 'Prato comercial de linguiça artesanal na brasa com mandioca, arroz, feijão e vinagrete',
    imageClassName: 'object-center',
  },

  // 4. Pratos Feitos (PF)
  {
    id: 'pf-carne',
    category: 'pf',
    name: 'PF Carne Bovina',
    description:
      'Arroz, feijão, carne assada/grelhada, farofa e salada.',
    price: 24.9,
    priceFormatted: 'R$ 24,90',
    detailNote: 'Prato rápido · Centro de Pinheiros',
    imageUrl: '/src/assets/images/prato_contrafile_brasa_1796340465410.jpg',
    imageAlt: 'PF Carne Bovina com arroz, feijão, farofa e salada fresca',
    imageClassName: 'object-[64%_62%] scale-[1.18]',
  },
  {
    id: 'pf-frango',
    category: 'pf',
    name: 'PF Frango',
    description:
      'Arroz, feijão, frango grelhado ou empanado, guarnição e salada.',
    price: 22.9,
    priceFormatted: 'R$ 22,90',
    detailNote: 'Opção grelhado ou empanado',
    imageUrl: '/src/assets/images/prato_frango_grelhado_1796340464894.jpg',
    imageAlt: 'PF Frango com arroz, feijão, guarnição e salada',
    imageClassName: 'object-[40%_45%] scale-[1.16]',
  },
  {
    id: 'pf-executivo',
    category: 'pf',
    name: 'PF Executivo do Dia',
    description:
      'Prato montado conforme o cardápio do dia com proteína, arroz, feijão e acompanhamento.',
    price: 23.9,
    priceFormatted: 'R$ 23,90',
    detailNote: 'Sugestão diária da cozinha',
    imageUrl: '/src/assets/images/prato_linguica_artesanal_1796340465071.jpg',
    imageAlt: 'PF Executivo do Dia com proteína na brasa, arroz, feijão e acompanhamentos',
    imageClassName: 'object-[55%_55%] scale-[1.15]',
  },
];
