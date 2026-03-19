const translations = {
  pt: {
    // Header / Nav
    nav: {
      home: "Início",
      about: "Nossa História",
      menu: "Cardápio",
      gallery: "Galeria",
      reserve: "Reservar Mesa",
      ariaNav: "Navegação principal",
      ariaOpen: "Abrir menu",
      ariaClose: "Fechar menu",
      ariaHome: "Ir para o início",
    },

    // Hero
    hero: {
      label: "Sushi Bar à Beira-mar",
      title: "PARAÍSO",
      subtitle: "SUSHI'N PARADISE",
      desc: "Onde o oceano encontra o Japão.\nSushi fusion e poke bowls à beira do Atlântico.",
      cta1: "Reservar Mesa",
      cta2: "Ver Cardápio",
      scroll: "Deslize para explorar",
      badge1: "Beach Club",
      badge2: "Premium",
    },

    // About
    about: {
      label: "Nossa História",
      title1: "Nascido da",
      title2: "brisa do mar",
      p1: "O Paraíso nasceu de um sonho: trazer a precisão e delicadeza da culinária japonesa para um ambiente onde o horizonte do oceano é o pano de fundo perfeito. Entre bambus, madeiras claras e a brisa constante do Atlântico, criamos um espaço onde cada prato conta uma história.",
      p2: "Nossa cozinha é guiada pelo frescor dos frutos do mar locais e pela tradição do sushi, reinventada com toques tropicais que só este paraíso pode oferecer.",
      stat1Label: "Anos de tradição",
      stat2Label: "Criações exclusivas",
      stat3Label: "Ingredientes frescos",
      img1Alt: "Sushi artesanal no Paraíso",
      img2Alt: "Poke bowl colorido",
    },

    // Menu
    menu: {
      label: "Cardápio",
      title1: "Criações do",
      title2: "nosso Chef",
      subtitle:
        "Ingredientes frescos, técnica apurada e um toque de paraíso em cada criação.",
      ariaTab: "Categorias do cardápio",
      orderNow: "Pedir agora",
      ctaText: "Quer conhecer o cardápio completo e bebidas especiais?",
      ctaBtn: "Reservar & Explorar",
      tagChef: "★ Chef",
      tagPopular: "♥ Popular",
      tagNew: "✦ Novo",
      cats: ["Todos", "Sushi", "Poke Bowl", "Temaki", "Bebidas"],
      items: [
        {
          name: "Paraíso Roll",
          desc: "Salmão, manga, cream cheese, finalizado com ikura e molho ponzu cítrico",
          price: "€ 18",
          tag: "chef",
        },
        {
          name: "Trópico Roll",
          desc: "Atum, abacate, pepino japonês, coberto com maionese de wasabi e gergelim dourado",
          price: "€ 16",
          tag: "",
        },
        {
          name: "Sunrise Nigiri",
          desc: "Salmão flambado, cebola caramelizada, raspas de limão siciliano e azeite trufado",
          price: "€ 12",
          tag: "novo",
        },
        {
          name: "Dragon Roll",
          desc: "Enguia grelhada, pepino, coberto com finas fatias de abacate e molho teriyaki",
          price: "€ 19",
          tag: "popular",
        },
        {
          name: "Poke Atlântico",
          desc: "Atum fresco, edamame, manga, pepino, arroz japonês, molho sesame-ginger artesanal",
          price: "€ 15",
          tag: "popular",
        },
        {
          name: "Poke Sunset",
          desc: "Salmão, abacate cremoso, beterraba, quinoa, molho ponzu e furikake artesanal",
          price: "€ 16",
          tag: "novo",
        },
        {
          name: "Temaki Paraíso",
          desc: "Salmão fresco, cream cheese, pepino, tobiko, finalizado com molho especial da casa",
          price: "€ 9",
          tag: "",
        },
        {
          name: "Temaki Atum",
          desc: "Atum vermelho, cebola roxa marinada, cebolinha, pasta de wasabi suave",
          price: "€ 8",
          tag: "",
        },
        {
          name: "Coco Lemongrass",
          desc: "Água de coco natural, capim-limão, hortelã fresca, xarope de gengibre artesanal",
          price: "€ 6",
          tag: "",
        },
        {
          name: "Sake Tropical",
          desc: "Sake premium artesanal, maracujá, limão-cravo, espuma de mango e sal de sakura",
          price: "€ 11",
          tag: "novo",
        },
      ],
      categories: [
        "Sushi",
        "Sushi",
        "Sushi",
        "Sushi",
        "Poke Bowl",
        "Poke Bowl",
        "Temaki",
        "Temaki",
        "Bebidas",
        "Bebidas",
      ],
    },

    // Gallery
    gallery: {
      label: "Nosso Espaço",
      title1: "Conheça o",
      title2: "Paraíso",
      subtitle:
        "Um ambiente único à beira-mar, onde cada detalhe foi pensado para criar memórias inesquecíveis.",
      alts: [
        "Ambiente à beira-mar do Paraíso",
        "Salão principal com vista para o oceano",
        "Deck externo ao entardecer",
        "Área de convivência com bambus",
        "Iluminação natural sobre as mesas",
        "Detalhes da decoração tropical",
        "Bar com estrutura de madeira clara",
        "Espaço garden com folhagens",
        "Vista panorâmica do estabelecimento",
      ],
    },

    // Reservation
    reservation: {
      label: "Reservas",
      title1: "Reserve sua",
      title2: "mesa no Paraíso",
      desc: "Uma experiência única à beira-mar. Reserve com antecedência e garanta o melhor lugar para contemplar o oceano enquanto saboreia nossas criações exclusivas.",
      contactPhone: "Telefone & WhatsApp",
      contactEmail: "E-mail",
      contactHours: "Funcionamento",
      contactAddr: "Endereço",
      hoursVal: "Ter–Dom: 12h às 23h",
      labelName: "Nome completo",
      placeholderName: "Seu nome",
      labelEmail: "E-mail",
      labelPhone: "Telefone / WhatsApp",
      placeholderPhone: "(+351) 999 999 999",
      labelGuests: "Pessoas",
      person: "pessoa",
      persons: "pessoas",
      privateEvent: "9+ (evento privado)",
      labelDate: "Data",
      labelTime: "Horário",
      selectTime: "Selecione",
      labelNotes: "Observações (opcional)",
      placeholderNotes:
        "Restrições alimentares, ocasião especial, preferência de mesa...",
      submit: "Solicitar Reserva",
      successTitle: "Reserva Solicitada!",
      successMsg:
        "Entraremos em contato em breve para confirmar sua reserva. Até logo no Paraíso!",
      newReservation: "Nova Reserva",
    },

    // Footer
    footer: {
      tagline: "Onde o oceano\nencontra o Japão.",
      ariaHome: "Ir para o início",
      navTitle: "Navegação",
      menuTitle: "Cardápio",
      contactTitle: "Contato",
      hours: "Ter–Dom · 12h–23h",
      rights: "Todos os direitos reservados.",
      credits: "Beach Club Premium · Wabi-sabi Costeiro ✦",
      menuItems: [
        "Sushi Fusion",
        "Poke Bowls",
        "Temaki",
        "Frutos do Mar",
        "Sobremesas",
        "Bebidas Especiais",
      ],
      navItems: [
        ["hero", "Início"],
        ["about", "Nossa História"],
        ["menu", "Cardápio"],
        ["gallery", "Galeria"],
        ["reservation", "Reservas"],
      ],
    },
  },

  en: {
    // Header / Nav
    nav: {
      home: "Home",
      about: "Our Story",
      menu: "Menu",
      gallery: "Gallery",
      reserve: "Book a Table",
      ariaNav: "Main navigation",
      ariaOpen: "Open menu",
      ariaClose: "Close menu",
      ariaHome: "Go to top",
    },

    // Hero
    hero: {
      label: "Seaside Sushi Bar",
      title: "PARAÍSO",
      subtitle: "SUSHI'N PARADISE",
      desc: "Where the ocean meets Japan.\nFusion sushi & poke bowls on the Atlantic shore.",
      cta1: "Book a Table",
      cta2: "View Menu",
      scroll: "Scroll to explore",
      badge1: "Beach Club",
      badge2: "Premium",
    },

    // About
    about: {
      label: "Our Story",
      title1: "Born from",
      title2: "the ocean breeze",
      p1: "Paraíso was born from a dream: to bring the precision and delicacy of Japanese cuisine to a place where the ocean horizon is the perfect backdrop. Among bamboo, light wood and the constant Atlantic breeze, we created a space where every dish tells a story.",
      p2: "Our kitchen is guided by the freshness of local seafood and the tradition of sushi, reinvented with tropical touches that only this paradise can offer.",
      stat1Label: "Years of tradition",
      stat2Label: "Exclusive creations",
      stat3Label: "Fresh ingredients",
      img1Alt: "Artisan sushi at Paraíso",
      img2Alt: "Colourful poke bowl",
    },

    // Menu
    menu: {
      label: "Menu",
      title1: "Our Chef's",
      title2: "Creations",
      subtitle:
        "Fresh ingredients, refined technique and a touch of paradise in every creation.",
      ariaTab: "Menu categories",
      orderNow: "Order now",
      ctaText: "Want to discover the full menu and special drinks?",
      ctaBtn: "Book & Explore",
      tagChef: "★ Chef",
      tagPopular: "♥ Popular",
      tagNew: "✦ New",
      cats: ["All", "Sushi", "Poke Bowl", "Temaki", "Drinks"],
      items: [
        {
          name: "Paraíso Roll",
          desc: "Salmon, mango, cream cheese, finished with ikura and citrus ponzu sauce",
          price: "€ 18",
          tag: "chef",
        },
        {
          name: "Trópico Roll",
          desc: "Tuna, avocado, Japanese cucumber, topped with wasabi mayo and golden sesame",
          price: "€ 16",
          tag: "",
        },
        {
          name: "Sunrise Nigiri",
          desc: "Torched salmon, caramelised onion, Sicilian lemon zest and truffle oil",
          price: "€ 12",
          tag: "novo",
        },
        {
          name: "Dragon Roll",
          desc: "Grilled eel, cucumber, topped with thin slices of avocado and teriyaki glaze",
          price: "€ 19",
          tag: "popular",
        },
        {
          name: "Atlantic Poke",
          desc: "Fresh tuna, edamame, mango, cucumber, Japanese rice, artisanal sesame-ginger dressing",
          price: "€ 15",
          tag: "popular",
        },
        {
          name: "Sunset Poke",
          desc: "Salmon, creamy avocado, beetroot, quinoa, ponzu dressing and artisanal furikake",
          price: "€ 16",
          tag: "novo",
        },
        {
          name: "Paraíso Temaki",
          desc: "Fresh salmon, cream cheese, cucumber, tobiko, finished with the house special sauce",
          price: "€ 9",
          tag: "",
        },
        {
          name: "Tuna Temaki",
          desc: "Red tuna, pickled red onion, spring onion, mild wasabi paste",
          price: "€ 8",
          tag: "",
        },
        {
          name: "Coco Lemongrass",
          desc: "Fresh coconut water, lemongrass, fresh mint, artisanal ginger syrup",
          price: "€ 6",
          tag: "",
        },
        {
          name: "Tropical Sake",
          desc: "Artisanal premium sake, passion fruit, lime, mango foam and sakura salt",
          price: "€ 11",
          tag: "novo",
        },
      ],
      categories: [
        "Sushi",
        "Sushi",
        "Sushi",
        "Sushi",
        "Poke Bowl",
        "Poke Bowl",
        "Temaki",
        "Temaki",
        "Drinks",
        "Drinks",
      ],
    },

    // Gallery
    gallery: {
      label: "Our Space",
      title1: "Discover",
      title2: "Paraíso",
      subtitle:
        "A unique seaside setting where every detail was designed to create unforgettable memories.",
      alts: [
        "Paraíso seaside ambience",
        "Main dining room with ocean view",
        "Outdoor deck at sunset",
        "Lounge area with bamboo",
        "Natural light over the tables",
        "Tropical decoration details",
        "Bar with light wood structure",
        "Garden space with foliage",
        "Panoramic view of the venue",
      ],
    },

    // Reservation
    reservation: {
      label: "Reservations",
      title1: "Book your",
      title2: "table at Paraíso",
      desc: "A unique seaside experience. Book in advance and secure the best seat to gaze at the ocean while enjoying our exclusive creations.",
      contactPhone: "Phone & WhatsApp",
      contactEmail: "E-mail",
      contactHours: "Opening hours",
      contactAddr: "Address",
      hoursVal: "Tue–Sun: 12pm – 11pm",
      labelName: "Full name",
      placeholderName: "Your name",
      labelEmail: "E-mail",
      labelPhone: "Phone / WhatsApp",
      placeholderPhone: "(+351) 999 999 999",
      labelGuests: "Guests",
      person: "person",
      persons: "people",
      privateEvent: "9+ (private event)",
      labelDate: "Date",
      labelTime: "Time",
      selectTime: "Select",
      labelNotes: "Notes (optional)",
      placeholderNotes:
        "Dietary restrictions, special occasion, table preference...",
      submit: "Request Reservation",
      successTitle: "Reservation Requested!",
      successMsg:
        "We will get in touch shortly to confirm your reservation. See you at Paraíso!",
      newReservation: "New Reservation",
    },

    // Footer
    footer: {
      tagline: "Where the ocean\nmeets Japan.",
      ariaHome: "Go to top",
      navTitle: "Navigation",
      menuTitle: "Menu",
      contactTitle: "Contact",
      hours: "Tue–Sun · 12pm–11pm",
      rights: "All rights reserved.",
      credits: "Beach Club Premium · Coastal Wabi-sabi ✦",
      menuItems: [
        "Fusion Sushi",
        "Poke Bowls",
        "Temaki",
        "Seafood",
        "Desserts",
        "Special Drinks",
      ],
      navItems: [
        ["hero", "Home"],
        ["about", "Our Story"],
        ["menu", "Menu"],
        ["gallery", "Gallery"],
        ["reservation", "Reservations"],
      ],
    },
  },
};

export default translations;
