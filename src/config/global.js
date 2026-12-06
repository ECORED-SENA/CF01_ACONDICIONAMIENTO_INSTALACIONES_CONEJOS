export default {
  global: {
    Name: 'Gestión y adecuación de la unidad productiva cunícola',
    Description:
      'Este componente formativo orienta la planificación y adecuación de instalaciones para conejos según las etapas productivas, el comportamiento animal y las condiciones regionales. Integra distribución de áreas, selección de materiales y equipos, suministro de agua y alimento, mantenimiento, limpieza y desinfección. Desarrolla criterios de bioseguridad, manejo ambiental, seguridad laboral y contingencias para mantener una unidad productiva funcional, higiénica y segura.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Caracterización de la producción cunícola',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Etapas productivas y Buenas Prácticas Pecuarias (BPP)',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Sistemas de producción y alojamiento',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Etología y bienestar animal',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Factores climáticos y ambientales',
            hash: 't_1_4',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Requerimientos productivos e infraestructura',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Requerimientos de espacio, agua y alimento',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Ubicación y orientación de las instalaciones',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Áreas, dimensiones y distribución según etapa productiva',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo:
              'Procedimientos, normas, manuales técnicos y planes de producción',
            hash: 't_2_4',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Diseño y planificación de instalaciones',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Elaboración e interpretación de planos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Distribución de áreas, equipos y elementos de manejo',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Materiales y criterios técnicos de construcción',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Cronograma de construcción y adecuación',
            hash: 't_3_4',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Instalaciones, equipos y elementos de manejo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Instalaciones eléctricas, hidráulicas y de gas',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Comederos y bebederos',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Equipos y herramientas',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Capacidad, altura, ubicación y distribución de equipos',
            hash: 't_4_4',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Manejo de agua, alimento y mantenimiento',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Calidad e higiene del agua	',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo:
              'BPP y Buenas Prácticas Cunícolas en el suministro de alimento y agua',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Mantenimiento de instalaciones y equipos',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Limpieza y desinfección',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo:
              'Evaluación del bienestar y del funcionamiento de las instalaciones',
            hash: 't_5_5',
          },
        ],
      },

      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Bioseguridad y manejo ambiental',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Control de roedores, insectos y aves silvestres',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Manejo y disposición de residuos orgánicos e inorgánicos',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo:
              'Normas de bioseguridad, Buenas Prácticas Cunícolas y protección ambiental',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo:
              'Seguridad y salud en el trabajo y bienestar en el manejo de los animales',
            hash: 't_6_4',
          },
        ],
      },

      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Gestión de riesgos y contingencias',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Planes de contingencia',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Cronograma de actividades de mantenimiento y manejo',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Referentes normativos y técnicos',
            hash: 't_7_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Acondicionamiento',
      significado:
        'Conjunto de acciones destinadas a adecuar las instalaciones y equipos a las necesidades de los conejos, garantizando seguridad, funcionalidad, higiene y bienestar animal.',
    },
    {
      termino: 'Bebedero',
      significado:
        'Dispositivo que proporciona agua limpia y suficiente a los conejos y facilita su acceso permanente a este recurso.',
    },
    {
      termino: 'Bienestar animal',
      significado:
        'Condición física y mental del conejo que le permite mantenerse sano, confortable y expresar comportamientos propios de su especie.',
    },
    {
      termino: 'Bioseguridad',
      significado:
        'Conjunto de medidas preventivas destinadas a evitar el ingreso y la propagación de agentes infecciosos dentro de la unidad productiva cunícola.',
    },
    {
      termino: 'Comedero',
      significado:
        'Equipo destinado al suministro y conservación del alimento de los conejos en condiciones higiénicas.',
    },
    {
      termino: 'Densidad de alojamiento',
      significado:
        'Relación entre el número de animales y el espacio disponible, que debe permitir a los conejos desplazarse, descansar y acceder adecuadamente al alimento y al agua.',
    },
    {
      termino: 'Instalación cunícola',
      significado:
        'Infraestructura destinada al alojamiento, manejo, alimentación, reproducción y cuidado de los conejos.',
    },
    {
      termino: 'Jaula',
      significado:
        'Estructura destinada al alojamiento de los conejos, diseñada para facilitar su manejo, alimentación, limpieza y protección.',
    },
    {
      termino: 'Limpieza y desinfección',
      significado:
        'Conjunto de procedimientos destinados a eliminar la suciedad y reducir la presencia de microorganismos en instalaciones, superficies y equipos.',
    },
    {
      termino: 'Manejo ambiental',
      significado:
        'Conjunto de prácticas orientadas al uso responsable de los recursos naturales y al manejo adecuado de los residuos y las aguas residuales generados en la producción cunícola.',
    },
    {
      termino: 'Mantenimiento preventivo',
      significado:
        'Conjunto de actividades programadas de inspección, limpieza, reparación y conservación de las instalaciones y equipos para prevenir fallas y reducir riesgos.',
    },
    {
      termino: 'Microclima',
      significado:
        'Conjunto de condiciones ambientales del espacio inmediato donde se encuentran los conejos, principalmente temperatura, humedad y calidad del aire.',
    },
    {
      termino: 'Plan de contingencia',
      significado:
        'Conjunto de procedimientos establecidos para responder ante situaciones que puedan afectar a los animales, las personas, las instalaciones o la producción.',
    },
    {
      termino: 'Pododermatitis',
      significado:
        'Inflamación o lesión de la piel de las patas del conejo, asociada frecuentemente con superficies inadecuadas de alojamiento.',
    },
    {
      termino: 'Ventilación',
      significado:
        'Proceso de renovación y circulación del aire dentro de las instalaciones para mantener condiciones adecuadas de temperatura, humedad y calidad del aire.',
    },
  ],
  referencias: [
    {
      referencia:
        'Congreso de Colombia. (2016). Ley 1774 de 2016, por medio de la cual se modifican el Código Civil, la Ley 84 de 1989, el Código Penal, el Código de Procedimiento Penal y se dictan otras disposiciones.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2021). Resolución 115708 de 2021, requisitos para la Autorización Sanitaria y de Inocuidad en predios productores de animales destinados a producción de carne y/o leche para consumo humano. ICA.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2023). Resolución 12486 de 2023, por la cual se establecen los requisitos y el procedimiento para obtener el Registro Sanitario de Predio Pecuario de las especies cuyícola y cunícola en el territorio nacional. ICA.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2024). Resolución 16409 de 2024, requisitos para la certificación en bienestar animal en la producción primaria pecuaria y disposiciones de inspección, vigilancia y control. ICA.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2026). Metodología para evaluar bienestar animal en conejos (versión 3). ICA.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Agricultura y Desarrollo Rural. (2022). Resolución 205 de 2022, por la cual se adopta el Manual de Condiciones de Bienestar Animal en la producción de conejos y/o cuyes en el sector agropecuario.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Transporte e Instituto Colombiano Agropecuario. (2026). Resolución 20263040030395 de 2026, actualización del Manual de Procedimientos para la Movilización y Manejo de Animales en Pie.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06  <br> Responsable Ecosistema Virtual de Recursos Educativos Digitales  ',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Eliana Audrey Manchola Pérez ',
          cargo: 'Experto temático ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
        {
          nombre: 'Paola Alexandra Moya ',
          cargo: 'Evaluadora instruccional ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carlos Julian Ramirez Benitez',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Henry Alvarez Astudillo',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta ',
          cargo: 'Intérprete lenguaje de señas  ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura ',
          cargo: 'Intérprete lenguaje de señas ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
