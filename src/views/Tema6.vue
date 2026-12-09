<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 6
        h1 Bioseguridad y manejo ambiental
      .tarjeta.banner-cunicultura.shadow.rounded-4.overflow-hidden(
        data-aos="fade-right"
        style="background-color: #e7dfd9;"
      )
        .row.g-0.align-items-stretch.h-100
          .col-12.col-md-auto.p-4.p-md-5.p-xl-5.d-flex.align-items-center.justify-content-center
            figure.mb-0
              img(src='@/assets/curso/temas/t6/icono.svg', alt='', style="width: 76px;")
          .col-12.col-md.col-xl-6.py-3.py-md-5.py-xl-5.px-4.px-md-4.px-xl-2.d-flex.align-items-center
            p.mb-0 La bioseguridad busca prevenir el ingreso y la propagación de agentes infecciosos. Su aplicación debe coordinar el control de plagas, el manejo de residuos y los movimientos entre áreas, sin introducir riesgos para los animales, los trabajadores o el ambiente.
          .col-12.col-xl-4.d-flex
            figure.banner-side-figure.m-0.w-100.h-100
              img.banner-side-img(
                src='@/assets/curso/temas/t6/img1.svg',
                alt=''
              )
      Separador
      //- Inicio Tema6.1
      .row
        #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.1 Control de roedores, insectos y aves silvestres
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 Los roedores, insectos y aves silvestres constituyen factores de riesgo para la bioseguridad de una explotación cunícola, debido a que pueden transportar microorganismos, parásitos, materia orgánica y contaminantes hacia los animales, alimentos, agua, equipos e instalaciones.
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.img-fluid.rounded-3(src="@/assets/curso/temas/t6/img2.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4.bg-color-6.rounded-4(data-aos="fade-left")
          .h-100.d-flex.align-items-center.p-4
            p.mb-0 El control debe fundamentarse principalmente en la <b>prevención, vigilancia y eliminación de las condiciones que favorecen su ingreso, permanencia y reproducción</b>, evitando que las medidas utilizadas generen riesgos adicionales para los conejos, los trabajadores o el ambiente.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 El control integrado de plagas debe considerar:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Inspección periódica de las instalaciones.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Identificación de puntos de ingreso y refugio.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Protección de alimentos y fuentes de agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Manejo adecuado del estiércol y residuos orgánicos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Eliminación de acumulaciones de materiales y objetos en desuso.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mantenimiento de paredes, puertas, techos, mallas y cerramientos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Limpieza permanente de las áreas productivas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Control de humedad y fugas de agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Registro de evidencias y medidas correctivas.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Evaluación posterior de la eficacia de las medidas implementadas.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img3.png',
                alt='',
                style="object-fit: cover;"
              )
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 El programa debe priorizar las <b>barreras físicas, el orden, la limpieza y el manejo adecuado de residuos</b> antes de recurrir al uso de productos químicos.
          p.mb-0 La presencia de plagas debe considerarse también un indicador de las condiciones de manejo de la explotación. Una infestación puede estar relacionada con deficiencias en almacenamiento de alimento, acumulación de estiércol, humedad, residuos o deterioro de las instalaciones. Las medidas de control se adaptan al tipo de plaga, según se detalla a continuación.
      TabsB.color-primario.mb-4(data-aos="fade-right") 
        .p-4.py-md-5(titulo="Roedores" icono="@/assets/curso/temas/t6/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-9.mb-4.mb-md-0
              h4 Roedores
              p Los roedores pueden contaminar alimento y agua, deteriorar instalaciones, cables y materiales, además de constituir un riesgo sanitario. La prevención incluye la inspección de paredes, pisos, techos, puertas, bodegas y zonas de almacenamiento; el sellado de agujeros, grietas y otros puntos de ingreso; la protección de concentrados, forrajes e insumos; el retiro inmediato de derrames de alimento; la eliminación de refugios y materiales acumulados; el mantenimiento de áreas externas limpias y la inspección de huellas, excretas, madrigueras y daños en materiales. Cuando se requieran métodos químicos de control, estos deben implementarse mediante procedimientos que reduzcan al mínimo el riesgo de exposición de los conejos, especialmente porque los animales, alimentos, agua, equipos y superficies productivas no deben entrar en contacto con cebos o sustancias destinadas al control de plagas. Los productos deben mantenerse identificados, almacenados de forma segura y utilizados de acuerdo con las instrucciones correspondientes. Las medidas aplicadas deben quedar registradas.
            .col-md-3
              figure
                img(src='@/assets/curso/temas/t6/tarjeta01_1.png', alt='')
        .p-4.py-md-5(titulo="Insectos" icono="@/assets/curso/temas/t6/tab01_2.svg")
          .row.align-items-center.p-4
            .col-md-9.mb-4.mb-md-0
              h4 Insectos
              p Moscas, cucarachas, mosquitos y otros insectos pueden aumentar cuando existen acumulaciones de estiércol, humedad, residuos orgánicos, alimento o agua. El control comienza con el retiro oportuno del estiércol, la limpieza de superficies, la eliminación de residuos de alimento, el control de humedad, el mantenimiento de drenajes, la reparación de fugas, la protección de alimentos, el mantenimiento de mallas y barreras físicas y la limpieza de las áreas de almacenamiento. El uso de insecticidas debe considerarse una medida complementaria y no sustituir las prácticas de higiene y manejo. Cuando sea necesario utilizarlos, deben emplearse productos apropiados para el uso previsto, siguiendo las indicaciones de la etiqueta, respetando las condiciones de aplicación y evitando la exposición directa de los animales.
            .col-md-3
              figure
                img(src='@/assets/curso/temas/t6/tarjeta01_2.png', alt='')
        .p-4.py-md-5(titulo="Aves silvestres" icono="@/assets/curso/temas/t6/tab01_3.svg")
          .row.align-items-center.p-4
            .col-md-9.mb-4.mb-md-0
              h4 Aves silvestres
              p Las aves silvestres pueden introducir contaminantes mediante excretas, plumas, restos de alimento y otros materiales. Las instalaciones deben disponer, cuando las condiciones lo requieran, de barreras físicas que reduzcan su ingreso a las áreas de alojamiento, almacenamiento de alimentos y zonas de manejo. Se deben mantener protegidos los alimentos, bebederos, comederos, nidales, equipos y áreas de almacenamiento. No se debe permitir la construcción de nidos dentro de las áreas destinadas a alojamiento o almacenamiento.
            .col-md-3
              figure
                img(src='@/assets/curso/temas/t6/tarjeta01_3.png', alt='')
      //- Fin Tabs con imagen
      p(data-aos="fade-left") El control de plagas debe documentarse mediante registros que incluyan fecha de inspección, evidencia encontrada, área afectada, medida aplicada, responsable y verificación de resultados.
      Separador
      //- Inicio Tema6.2
      .row
        #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.2 Manejo y disposición de residuos orgánicos e inorgánicos
      .row.bg-fondo-4(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
              .col-lg-9.d-flex.flex-column.justify-content-between
                .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-4
                  figure.mb-4
                    img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
                  p.mb-0 La producción cunícola genera residuos provenientes del alojamiento, alimentación, limpieza, mantenimiento, atención sanitaria y funcionamiento general de la unidad productiva.
                p.mb-3 El manejo de residuos debe basarse en los principios de <b>prevención, reducción, separación, aprovechamiento, almacenamiento seguro y disposición adecuada</b>, evitando que los residuos se conviertan en fuentes de contaminación, proliferación de plagas o riesgo para los animales y trabajadores. Los residuos deben clasificarse desde el lugar donde se generan. Según su composición, los residuos de la unidad cunícola se agrupan en dos categorías.
              .col-lg-3.mb-4.mb-lg-0.d-flex
                figure.mb-0.w-100.h-100(data-aos="zoom-in")
                  img.w-100.h-100.rounded-4(
                    src='@/assets/curso/temas/t6/img4.png',
                    alt='',
                    style="object-fit: cover;"
                  )
            //- Inicio Tarjetas
            .row.justify-content-center.mb-4(data-aos="fade-right")
              .col-lg-10
                .row.justify-content-center.g-4
                  .col-sm-12.col-md-6.d-flex.flex-column
                    .tarjeta.bg-white.p-0.rounded-4.h-100.overflow-hidden.border.shadow
                      figure.p-3.p-md-4.pb-0.mb-0.w-100.bg-white
                        img.w-100.d-block.rounded-3(src='@/assets/curso/temas/t6/tarjeta02_1.png', alt='')
                      .p-4.h-100(style="background-color: #fbfbfa;")
                        h4.fw-bold.mb-3.text-center Residuos orgánicos
                        p.mb-0 Estiércol, orina y materiales contaminados, pelo, restos de alimento, forrajes deteriorados, material de cama cuando sea utilizado, restos vegetales y materiales orgánicos de procedimientos de manejo. Los cadáveres requieren una corriente de manejo separada según su riesgo sanitario.
                  .col-sm-12.col-md-6.d-flex.flex-column
                    .tarjeta.bg-white.p-0.rounded-4.h-100.overflow-hidden.border.shadow
                      figure.p-3.p-md-4.pb-0.mb-0.w-100.bg-white
                        img.w-100.d-block.rounded-3(src='@/assets/curso/temas/t6/tarjeta02_2.png', alt='')
                      .p-4.h-100(style="background-color: #fbfbfa;")
                        h4.fw-bold.mb-3.text-center Residuos inorgánicos
                        p.mb-0 Plásticos, cartón, vidrio, metales, alambres, envases, materiales deteriorados, elementos de mantenimiento, residuos contaminados y algunos residuos derivados del uso de productos químicos.
            //- Fin Tarjetas
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 La clasificación por composición no sustituye la clasificación por riesgo. Los cadáveres, los cortopunzantes y los materiales contaminados requieren procedimientos específicos y no deben mezclarse indiscriminadamente con residuos aprovechables.
          p.mb-0 La separación en el punto de generación disminuye el riesgo de contaminación cruzada y facilita el aprovechamiento o disposición final.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Manejo del estiércol
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3 El estiércol constituye uno de los principales residuos de la producción cunícola y puede representar un recurso aprovechable cuando se maneja adecuadamente. Su manejo debe evitar:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Acumulaciones excesivas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Proliferación de moscas y otros vectores.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Generación excesiva de olores.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Contaminación de fuentes de agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Escorrentía hacia áreas productivas.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Contacto innecesario con animales y alimento.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img5.png',
                alt='',
                style="object-fit: cover;"
              )  
      p(data-aos="fade-left") El estiércol puede ser destinado a procesos de <b>compostaje u otros sistemas de aprovechamiento técnicamente adecuados</b>, siempre que se controlen las condiciones del proceso y se evite la contaminación ambiental.
      p(data-aos="fade-left") El área de almacenamiento temporal debe estar definida, organizada y ubicada de manera que reduzca el riesgo de contacto con agua de consumo, alimento y áreas de alojamiento.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Manejo de animales muertos
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Los animales muertos deben retirarse oportunamente de las áreas de alojamiento. La presencia de cadáveres puede incrementar el riesgo sanitario, atraer insectos y otros animales y generar condiciones incompatibles con las BPC y el bienestar de los animales restantes. Los cadáveres no deben abandonarse en:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Fuentes de agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Caminos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Terrenos abiertos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Áreas de alojamiento.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Zonas de almacenamiento de alimento.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Lugares donde puedan ser accesibles para otros animales.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img6.png',
                alt='',
                style="object-fit: cover;"
              )
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 La unidad productiva debe contar con un procedimiento documentado para el retiro, manejo y disposición de cadáveres, de acuerdo con las disposiciones sanitarias y ambientales aplicables.
          p.mb-0 Cuando exista sospecha de enfermedad de control oficial, mortalidad inusual o un evento sanitario que pueda representar riesgo para la población animal, debe informarse y actuarse conforme a las orientaciones de la autoridad sanitaria competente.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Residuos inorgánicos
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Los residuos aprovechables deben separarse de aquellos que requieren disposición final. Los materiales reutilizables únicamente deben conservarse cuando su reutilización no genere riesgos de lesiones, contaminación o deterioro del bienestar animal.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3 Los residuos cortantes, contaminados o peligrosos deben mantenerse separados y manejarse mediante procedimientos apropiados. Los envases de productos químicos no deben reutilizarse para almacenar:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Alimentos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Forrajes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Medicamentos.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Insumos destinados a los animales.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img7.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") Debe evitarse la quema, enterramiento o disposición directa de residuos cuando estas prácticas puedan generar contaminación o riesgos para la salud humana, animal o ambiental.
      Separador
      //- Inicio Tema6.3
      .row
        #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.3 Normas de bioseguridad, Buenas Prácticas Cunícolas y protección ambiental
      p(data-aos="fade-left") El control de ingreso y de movimientos debe adaptarse a los riesgos de cada área de la unidad productiva. A continuación, se presentan las principales prácticas para garantizar el manejo sanitario, el bienestar animal y la protección ambiental en la unidad productiva cunícola.
      //- Inicio Accordion 1
      .bg--img_03.mt-5
        .row.justify-content-center
          .col-lg-3.mb-5.mb-lg-0
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t6/img8.png", alt="").img400.m-auto
          .col-lg-9
            AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta acordeonA")
              .row(titulo="Ingreso de animales")
                p.mb-4 Los animales deben proceder de fuentes conocidas y permanecer separados de la población residente mediante un procedimiento de cuarentena, cuya duración y criterios de incorporación se definan según el riesgo sanitario y la orientación profesional. Los animales enfermos o sospechosos deben permanecer en un área de aislamiento diferenciada, con acceso al agua, alimento y condiciones adecuadas de bienestar.
              .row(titulo="Manejo de animales enfermos")
                p.mb-4 La identificación temprana de alteraciones de salud constituye una práctica esencial de las BPC. Durante las inspecciones se deben evaluar el apetito, consumo de agua, condición corporal, postura, movimiento, respiración, estado del pelaje, lesiones, diarrea, secreciones oculares y nasales, alteraciones en las extremidades, comportamientos anormales y signos de dolor, miedo o estrés.
              .row(titulo="Movimiento de personas y materiales")
                p.mb-4 Controlar el ingreso de trabajadores y visitantes según el nivel de riesgo sanitario. Evitar movimientos innecesarios entre áreas con diferentes condiciones sanitarias y establecer, cuando corresponda, rutas de circulación, accesos restringidos, procedimientos de limpieza y desinfección, elementos de protección, registros de ingreso y protocolos para visitantes. Las herramientas y equipos compartidos deben limpiarse y desinfectarse cuando exista riesgo de contaminación.
              .row(titulo="Uso responsable de medicamentos veterinarios")
                p.mb-4 Orientar el manejo sanitario hacia la prevención de enfermedades y el uso responsable de medicamentos veterinarios, siguiendo las indicaciones profesionales y respetando las instrucciones de uso, almacenamiento y periodos de retiro cuando sean aplicables.
              .row(titulo="Protección ambiental")
                p.mb-4 Promover el uso racional del agua, la prevención de fugas, la reducción del desperdicio de alimento, el uso eficiente de energía, el manejo adecuado de productos de limpieza, la separación y el aprovechamiento técnicamente viable de residuos orgánicos, la protección de fuentes de agua, el control de olores, la prevención de vectores y el mantenimiento de áreas limpias y ordenadas. El manejo ambiental debe integrarse a la planificación de la unidad productiva, con responsables, procedimientos y registros.
      //- Fin Accordion 1
      Separador
      //- Inicio Tema6.4
      .row
        #t_6_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.4 Seguridad y salud en el trabajo y bienestar en el manejo de los animales
      .row.align-items-center.justify-content-center.g-4.mb-5(data-aos="fade-right")
        .col-lg-9
          .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-6
            .row.align-items-center.g-3
              .col-auto
                figure.mb-0
                  img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
              .col
                p.mb-3 La seguridad laboral requiere identificar peligros, valorar riesgos y establecer controles antes de ejecutar una tarea. La protección del trabajador debe coordinarse con el manejo seguro de los conejos.
                p En Colombia, el Decreto 1072 de 2015 establece el marco del <b>Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST)</b>, basado en la identificación de peligros, evaluación y valoración de riesgos, establecimiento de controles y mejora continua.
          p.mb-0 En la unidad productiva cunícola pueden presentarse los siguientes tipos de riesgo.
        .col-lg-3.text-center
          figure.mb-0(data-aos="zoom-in")
            img.img-fluid(
              src='@/assets/curso/temas/t6/img9.png',
              alt=''
            )
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t6/tarjeta03_1.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Riesgos biológicos
                p.mb-0 Se relacionan con el contacto con animales enfermos o muertos, estiércol, orina, secreciones, material contaminado y microorganismos. Las medidas preventivas deben incluir higiene de manos, limpieza y desinfección, manejo adecuado de residuos y utilización de elementos de protección de acuerdo con la actividad.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t6/tarjeta03_2.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Riesgos químicos
                p.mb-0 Se relacionan con detergentes, desinfectantes, insecticidas, rodenticidas, medicamentos veterinarios y otros productos químicos utilizados en mantenimiento. Los productos deben permanecer identificados y almacenarse según su compatibilidad. Los químicos de limpieza y control de plagas deben separarse de alimentos, agua, medicamentos y equipos destinados al contacto con los animales. No deben mezclarse productos químicos sin conocer previamente su compatibilidad y condiciones de uso. Los trabajadores deben conocer las instrucciones de seguridad y utilizar los elementos de protección correspondientes.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t6/tarjeta03_3.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Riesgos físicos, mecánicos y eléctricos
                p.mb-0 Pueden originarse por alambres o superficies cortantes, jaulas deterioradas, puertas defectuosas, pisos húmedos, herramientas, equipos, instalaciones eléctricas, elementos sobresalientes y estructuras inestables. Las instalaciones deben inspeccionarse periódicamente para identificar y corregir condiciones que puedan ocasionar accidentes a las personas o lesiones a los animales. El mantenimiento debe realizarse de manera preventiva y correctiva, evitando que los deterioros permanezcan en las áreas de alojamiento.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t6/tarjeta03_4.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Riesgos ergonómicos
                p.mb-0 Las actividades repetitivas, posturas prolongadas, manipulación de animales y levantamiento de cargas pueden producir fatiga y lesiones musculoesqueléticas. Se recomienda organizar los puestos de trabajo, mantener los elementos de uso frecuente a alturas apropiadas, utilizar técnicas adecuadas para levantar y transportar cargas, evitar movimientos bruscos o repetitivos innecesarios, alternar actividades y utilizar ayudas mecánicas cuando la carga lo requiera.
      //- Fin Slideshow
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Manejo de los conejos y bienestar animal
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") A continuación, se presenta un  pódcast sobre las buenas prácticas de manejo humanitario de los conejos, destacando la importancia de una manipulación segura, la prevención del dolor y el estrés, y la capacitación del personal como elementos fundamentales para garantizar el bienestar animal en la producción cunícola.
      //- Inicio Podcast
      .container-fluid.tarjeta.tarjeta--blanca.px-0.mb-2(data-aos="fade-left")
        .row.align-items-stretch
          .col-12.col-lg-5.d-flex.ps-lg-4
            figure.mb-0.w-100
              img.h-100.w-100(src='@/assets/curso/temas/t6/img10.png' alt='' style="object-fit: cover;")
          .col-12.col-lg-7.mb-3.mb-lg-0.d-flex
            .p-4.p-md-5.bg-custom-dark-teal.w-100.rounded-4.d-flex.align-items-center
              .row.g-3.align-items-center.w-100
                .col-md-5.text-center.mb-4.mb-md-0
                  img.img-fluid(src="@/assets/curso/temas/bg/podcast.svg" style="max-width: 200px;")
                .col-md-7.ps-md-4
                  h2.mb-3.fw-bold(style="color:#FFF") Pódcast
                  .tarjeta.bg-white.p-3.shadow-sm.border-lemon
                    h5.mb-3.fw-bold Buenas prácticas de manejo humanitario y bienestar animal en la producción cunícola
                    TarjetaAudio.color-primario(
                      texto="" 
                      :audio="podcast1"
                      @audio-hover="mostrarIndicadorTarjetaAudio = false"
                    )
                      .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
      //- Fin Podcast
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Elementos de protección personal
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3 De acuerdo con la actividad y los riesgos identificados pueden requerirse:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Botas de trabajo o seguridad.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Guantes apropiados para la actividad.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Overol o ropa de trabajo.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Gafas de seguridad cuando exista riesgo de salpicaduras.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Protección respiratoria cuando la evaluación del riesgo determine su necesidad.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Protección auditiva cuando se utilicen equipos que generen niveles de ruido que lo requieran.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img11.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") Los elementos de protección personal deben conservarse limpios, en buenas condiciones y utilizarse correctamente.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Orden, limpieza y señalización
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-2 Las áreas de trabajo deben permanecer organizadas y libres de obstáculos.
            p.mb-2 Los alimentos, medicamentos, productos químicos, herramientas y equipos deben mantenerse en espacios definidos.
            p.mb-2 Las áreas con riesgos particulares deben contar con señalización apropiada.
            p.mb-3 Debe mantenerse libre el acceso a:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Salidas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Extintores.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Botiquines.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Equipos de emergencia.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Tableros eléctricos.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Zonas de circulación.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img7.png',
                alt='',
                style="object-fit: cover;"
              )
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Capacitación
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Las personas relacionadas con el cuidado de los animales deben contar con conocimientos y habilidades suficientes para realizar sus funciones.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img12.png',
                alt='',
                style="object-fit: cover;"
              )        
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 La capacitación debe incluir:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Buenas Prácticas Cunícolas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Bioseguridad.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Bienestar animal.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Manejo humanitario de conejos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Identificación de signos de enfermedad.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Identificación de dolor, miedo y estrés.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Limpieza y desinfección.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Control de plagas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Manejo de residuos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Uso responsable de medicamentos veterinarios.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Manejo de productos químicos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Seguridad y salud en el trabajo.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Uso de elementos de protección personal.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Atención de emergencias.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Registros y mejora continua
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Los registros permiten reconstruir las actividades y analizar tendencias. Deben ser legibles, oportunos y vinculables con el área, el lote o el equipo correspondiente. Las correcciones de datos deben conservar su trazabilidad.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3 Entre los registros recomendados se encuentran:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Control de plagas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Limpieza y desinfección.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mantenimiento.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mortalidad.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Animales enfermos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Tratamientos veterinarios.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Consumo y manejo del agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Manejo de residuos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Ingreso de animales.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Ingreso de visitantes cuando corresponda.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Capacitación del personal.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Inspecciones de bienestar animal.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Incidentes y accidentes de trabajo.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Actividades de contingencia.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t6/img13.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") El análisis debe concluir con una acción, un responsable, un plazo y una comprobación del resultado. La repetición de una falla requiere investigar su causa, además de resolver el daño inmediato.
</template>

<script>
import podcast1 from '@/assets/curso/temas/audio/podcast.mp3'
export default {
  name: 'Tema6',
  data: () => ({
    podcast1,
    mostrarIndicadorTarjetaAudio: true,
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>

