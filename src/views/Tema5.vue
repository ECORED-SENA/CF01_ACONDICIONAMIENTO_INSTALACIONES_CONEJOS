<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 5
        h1 Manejo de agua, alimento y mantenimiento
      .tarjeta.banner-cunicultura.shadow.rounded-4.overflow-hidden(
        data-aos="fade-right"
        style="background-color: #e7dfd9;"
      )
        .row.g-0.align-items-stretch.h-100
          .col-12.col-md-auto.p-4.p-md-5.p-xl-5.d-flex.align-items-center.justify-content-center
            figure.mb-0
              img(src='@/assets/curso/temas/t5/icono.svg', alt='', style="width: 76px;")
          .col-12.col-md.col-xl-6.py-3.py-md-5.py-xl-5.px-4.px-md-4.px-xl-2.d-flex.align-items-center
            p.mb-0 La operación cotidiana debe comprobar que el agua, el alimento y las instalaciones continúen en condiciones apropiadas, mediante controles de suministro, mantenimiento, saneamiento y evaluación del bienestar.
          .col-12.col-xl-4.d-flex
            figure.banner-side-figure.m-0.w-100.h-100
              img.banner-side-img(src='@/assets/curso/temas/t5/img1.svg', alt='')
      Separador
      //- Inicio Tema5.1
      .row
        #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.1 Calidad e higiene del agua
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 El sistema de bebida debe proporcionar agua suficiente y apta para el consumo, de acuerdo con la categoría y el estado fisiológico. El control debe comprobar calidad, acceso y continuidad del suministro. La existencia de un depósito lleno no garantiza el acceso si los bebederos están obstruidos, mal ubicados o generan competencia.
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.img-fluid.rounded-3(src="@/assets/curso/temas/t5/img2.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4.bg-color-6.rounded-4(data-aos="fade-left")
          .h-100.d-flex.align-items-center.p-4
            p.mb-0 La calidad del agua puede afectar el consumo, la salud digestiva, el crecimiento, la reproducción, la lactancia y el desempeño general de los animales. El agua contaminada puede constituir una fuente de microorganismos, materia orgánica, residuos químicos y otros agentes capaces de generar problemas sanitarios.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 La evaluación del agua debe considerar aspectos físicos, químicos y microbiológicos. Entre los principales aspectos se encuentran:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Aspecto, color, olor y presencia de partículas o sedimentos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Posible contaminación fecal o microbiológica.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Presencia de materia orgánica, algas u otros contaminantes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Características químicas que puedan afectar la salud de los animales.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Condiciones que puedan favorecer la formación de depósitos o deteriorar tuberías, válvulas y bebederos.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Estado higiénico de tanques, tuberías, filtros, mangueras y puntos de suministro.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t5/img3.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") El sistema de suministro de agua requiere controles en cada uno de sus componentes.
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t5/tarjeta01_1.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Fuente de abastecimiento
                p.mb-0 La unidad productiva debe contar con una fuente de abastecimiento que permita suministrar agua de manera continua. El sistema debe diseñarse y mantenerse de manera que reduzca el riesgo de contaminación y facilite las actividades de inspección, limpieza y mantenimiento.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t5/tarjeta01_2.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Tanques de almacenamiento
                p.mb-0 Los tanques de almacenamiento deben permanecer protegidos frente al ingreso de polvo, insectos, roedores, aves y otros contaminantes. Deben ubicarse y mantenerse en condiciones que permitan su inspección, lavado y mantenimiento periódico.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t5/tarjeta01_3.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Tuberías y mangueras
                p.mb-0 Las tuberías y mangueras deben conservarse limpias y libres de obstrucciones. La acumulación de materia orgánica y la formación de biopelículas pueden deteriorar la calidad microbiológica del agua, por lo que deben incluirse dentro del programa de higiene y mantenimiento.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t5/tarjeta01_4.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Sistemas automáticos
                p.mb-0 En los sistemas automáticos deben revisarse válvulas, chupones, conexiones, reguladores y presión. Las fallas detectadas requieren corrección y comprobación del suministro.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t5/tarjeta01_5.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Agua estancada
                p.mb-0 El agua estancada durante períodos prolongados puede deteriorarse y favorecer la multiplicación de microorganismos. Por esta razón, el sistema debe diseñarse procurando una circulación adecuada y evitando puntos muertos, acumulaciones innecesarias y zonas donde el agua pueda permanecer sin renovación.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t5/tarjeta01_6.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Fugas y desperdicio
                p.mb-0 También debe controlarse el desperdicio de agua. Las fugas pueden generar humedad permanente, deteriorar pisos, estructuras y jaulas y favorecer condiciones ambientales desfavorables.
      //- Fin Slideshow
      p(data-aos="fade-left") El programa de manejo del agua debe incluir inspección, limpieza, mantenimiento y registros. Cuando se presenten cambios anormales en el aspecto, olor, características o consumo del agua, debe investigarse la causa y establecerse la correspondiente acción correctiva.
      Separador
      //- Inicio Tema5.2
      .row
        #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.2 BPP y Buenas Prácticas Cunícolas en el suministro de alimento y agua
      p(data-aos="fade-left") A continuación, se presenta un video sobre las buenas prácticas de alimentación, almacenamiento y conservación del alimento en la producción cunícola, destacando los criterios nutricionales, las medidas de prevención de la contaminación y su importancia para la salud y el bienestar de los animales.
      .row.justify-content-center.align-items-center.mb-5
        .col-lg-12
          figure
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
      p(data-aos="fade-left") Los comederos deben conservarse limpios, íntegros y firmes, evitando que el alimento entre en contacto con heces, orina, agua o materiales contaminantes. Su asignación debe responder a la categoría, al número de animales y al plan nutricional. Cuando el sistema productivo utilice forrajes u otros recursos alimenticios complementarios, estos deben encontrarse en condiciones higiénicas adecuadas y suministrarse de acuerdo con el plan nutricional establecido.
      .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
        .col-lg-9.d-flex.flex-column.justify-content-between
          .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-4
            figure.mb-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
            p.mb-0 El manejo del alimento y el agua debe integrarse con las medidas de bioseguridad. Por ello, los recipientes, utensilios y equipos utilizados deben mantenerse limpios y no emplearse para transportar sustancias químicas, residuos u otros materiales contaminantes. De igual manera, las personas encargadas de estas actividades deben aplicar medidas de higiene personal y utilizar los elementos de protección requeridos para cada labor.
          p.mb-3 Finalmente, los controles de alimento y agua deben vincularse con los registros de ingreso y procedencia de insumos, consumo, limpieza, fallas y acciones correctivas.
        .col-lg-3.mb-4.mb-lg-0.d-flex
          figure.mb-0.w-100.h-100(data-aos="zoom-in")
            img.w-100.h-100.rounded-4(
              src='@/assets/curso/temas/t5/img4.png',
              alt='',
              style="object-fit: cover;"
            )
      Separador
      //- Inicio Tema5.3
      .row
        #t_5_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.3 Mantenimiento de instalaciones y equipos
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-lg-12        
          .d-flex.flex-column.flex-lg-row.align-items-center.bg-color-6.p-4.rounded-4
            .flex-shrink-0.mb-3.mb-lg-0.pe-lg-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', style="width: 80px")
            .flex-grow-1.text-center.text-lg-start              
              p.mb-3 El mantenimiento tiene como finalidad conservar las instalaciones, los equipos y los elementos de manejo en condiciones adecuadas de funcionamiento, seguridad, higiene, bioseguridad y bienestar animal. Para ello, el programa de mantenimiento debe definir qué elementos se revisan, con qué frecuencia, quién realiza las intervenciones y cómo se comprueban los resultados.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Durante las inspecciones, se deben identificar elementos que presenten alguna de las siguientes condiciones:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Oxidados.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Rotos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Desprendidos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Deformados.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Inestables.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Con bordes cortantes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Con superficies deterioradas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Con riesgo de atrapamiento.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Con riesgo eléctrico.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t5/img5.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") Las jaulas requieren especial atención, ya que un alambre roto, una malla deteriorada o una superficie irregular pueden ocasionar lesiones en las patas, la piel u otras partes del cuerpo de los animales. Asimismo, la presencia de heridas, pododermatitis, pérdida de pelo o dificultades de movimiento requiere investigar su posible relación con las condiciones de alojamiento, además de solicitar la valoración sanitaria correspondiente.
      .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
        .col-lg-9.d-flex.flex-column.justify-content-between
          .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-8            
            p.mb-0 En las instalaciones eléctricas, se deben identificar cables deteriorados, conexiones expuestas, interruptores defectuosos y otros elementos que puedan representar riesgos de electrocución o incendio. Las reparaciones eléctricas deben ser realizadas por personal competente. Por su parte, los sistemas de ventilación deben mantenerse funcionales y libres de obstrucciones, verificando que contribuyan a conservar condiciones ambientales adecuadas sin generar corrientes directas perjudiciales para los animales.
          p.mb-3 Durante las actividades de mantenimiento, se debe evitar que los materiales utilizados generen contaminación. Por esta razón, los residuos de reparación, como alambres, tornillos, fragmentos metálicos, madera, plástico o envases, deben retirarse inmediatamente. Cuando una instalación presente condiciones que puedan ocasionar lesiones o comprometer el bienestar animal, se debe establecer una acción correctiva prioritaria.
          p.fw-bold El mantenimiento puede ser preventivo o correctivo. El primero busca reducir la probabilidad de fallas, mientras que el segundo permite restablecer el funcionamiento después de una avería. Sin embargo, cualquier condición que represente un riesgo inmediato debe atenderse sin esperar a la siguiente revisión programada.
        .col-lg-3.mb-4.mb-lg-0.d-flex
          figure.mb-0.w-100.h-100(data-aos="zoom-in")
            img.w-100.h-100.rounded-4(
              src='@/assets/curso/temas/t5/img6.png',
              alt='',
              style="object-fit: cover;"
            )
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Para garantizar el seguimiento de las actividades realizadas, el registro de mantenimiento debe incluir los siguientes datos:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Fecha.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Elemento intervenido.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Problema encontrado.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Riesgo identificado.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Actividad realizada.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Materiales utilizados.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Responsable.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Fecha de seguimiento.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Novedades.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t5/img7.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") Estos registros permiten programar actividades futuras, identificar fallas recurrentes y establecer necesidades de inversión, reposición o adecuación.
      Separador
      //- Inicio Tema5.4
      .row
        #t_5_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.4 Limpieza y desinfección
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 La limpieza retira suciedad y materia orgánica; la desinfección reduce la carga de microorganismos mediante un método o producto apropiado. Son operaciones complementarias y deben verificarse por separado.
          p.mb-0 La desinfección no reemplaza la limpieza. La presencia de materia orgánica puede disminuir la eficacia de determinados desinfectantes. Por esta razón, el procedimiento debe iniciar con la remoción de residuos y suciedad. Un procedimiento general de limpieza y desinfección sigue esta secuencia.
      //- Inicio Slideshow
      .bg-full-width.bg-fondo-slider.mb-3
        .p-4.p-md-5
          .tarjeta.tarjeta--gris.p-4
            PasosB.color-acento-contenido
              .row.align-items-center(titulo="Paso 1. Retirar los animales")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 1. Retirar los animales
                  p Se trasladan los conejos cuando el procedimiento lo requiera.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_1.png', alt='')
              .row.align-items-center(titulo="Paso 2. Retirar residuos")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 2. Retirar residuos
                  p Se eliminan el alimento sobrante, el estiércol y otros residuos.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_2.png', alt='')
              .row.align-items-center(titulo="Paso 3. Limpiar en seco")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 3. Limpiar en seco
                  p Se barre, raspa o cepilla para desprender la materia orgánica.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_3.png', alt='')
              .row.align-items-center(titulo="Paso 4. Lavar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 4. Lavar
                  p Se aplica agua y un detergente apropiado.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_4.png', alt='')
              .row.align-items-center(titulo="Paso 5. Enjuagar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 5. Enjuagar
                  p Se retiran los restos de detergente cuando corresponda.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_5.png', alt='')
              .row.align-items-center(titulo="Paso 6. Aplicar el desinfectante")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 6. Aplicar el desinfectante
                  p Se usa el producto seleccionado en la concentración indicada por el fabricante y se respeta el tiempo de contacto.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_6.png', alt='')
              .row.align-items-center(titulo="Paso 7. Secar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 7. Secar
                  p Se dejan secar las superficies para evitar humedad prolongada.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_7.png', alt='')
              .row.align-items-center(titulo="Paso 8. Revisar y corregir")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 8. Revisar y corregir
                  p Se inspeccionan las instalaciones y se reparan los daños identificados.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_8.png', alt='')
              .row.align-items-center(titulo="Paso 9. Verificar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 9. Verificar
                  p Se comprueban las condiciones finales antes del ingreso de los animales.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t5/tarjeta02_9.png', alt='')
          //- Fin Slideshow
      p(data-aos="fade-left") Los productos utilizados para la limpieza y desinfección deben encontrarse correctamente identificados y almacenarse en lugares seguros, separados de alimentos, medicamentos, equipos de alimentación y elementos destinados al contacto con los animales. Su preparación y aplicación deben respetar la concentración, el tiempo de contacto, la compatibilidad con las superficies y las medidas de seguridad indicadas por el fabricante. Asimismo, no deben mezclarse productos químicos sin una indicación técnica que garantice su compatibilidad y seguridad.
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 Durante estas actividades, el personal debe utilizar los elementos de protección correspondientes y evitar la contaminación del agua y del alimento, así como la exposición de los animales a productos en condiciones de riesgo. La limpieza debe realizarse sin generar humedad prolongada en las áreas de alojamiento y, antes del reingreso de los animales, deben comprobarse las condiciones finales del área, incluidos el secado y la ausencia de residuos del producto cuando el procedimiento lo requiera.
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.img-fluid.rounded-3(src="@/assets/curso/temas/t5/img2.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4.bg-color-6.rounded-4(data-aos="fade-left")
          .h-100.d-flex.align-items-center.p-4
            p.mb-0 El programa de limpieza y desinfección debe incluir comederos, bebederos y todos los componentes de la línea de bebida, como depósitos, tuberías, filtros, válvulas, chupones y puntos de suministro. La frecuencia de estas actividades dependerá del sistema de alojamiento, el número de animales, las condiciones ambientales, el nivel de contaminación, el diseño de las instalaciones y las características de los equipos.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Para garantizar su ejecución y seguimiento, el programa de limpieza y desinfección debe encontrarse documentado y establecer, como mínimo, los siguientes aspectos:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Área o equipo que se limpiará.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Procedimiento.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Frecuencia.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Responsable.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Producto utilizado.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Concentración.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Tiempo de contacto.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Elementos de protección personal.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Método de verificación.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Registro de ejecución.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t5/img9.png',
                alt='',
                style="object-fit: cover;"
              )
      Separador
      //- Inicio Tema5.5
      .row
        #t_5_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.5 Evaluación del bienestar y del funcionamiento de las instalaciones	
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 La evaluación debe integrar los efectos sobre los animales, las condiciones de los recursos y la gestión. La metodología del ICA para conejos, versión 3 de 2026, organiza estos grupos de indicadores (ICA, 2026).
          p.mb-0 Los siguientes indicadores orientan el seguimiento de la unidad; su aplicación formal debe ajustarse a los métodos y criterios de la metodología citada.
      //- Inicio Accordion 1
      .bg--img_03.mt-5
        .row.justify-content-center
          .col-lg-9
            AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta acordeonA")
              .row(titulo="Basados en los recursos")
                p.mb-4 Calidad y disponibilidad del agua, condiciones de los bebederos, calidad y disponibilidad del alimento, condiciones de los comederos, espacio disponible, condición de jaulas y alojamiento, nidos, ventilación, iluminación, confort térmico e higiene de las instalaciones.
              .row(titulo="Basados en los animales")
                p.mb-4 Condición corporal, lesiones, pododermatitis, pérdida de pelo, alteraciones respiratorias, signos oculares o nasales, diarrea, comportamientos anormales, capacidad de movimiento, presencia de animales aislados y signos compatibles con dolor, miedo o estrés.
              .row(titulo="Basados en la gestión")
                p.mb-4 Plan sanitario, registros, mortalidad, programa de limpieza y desinfección, mantenimiento, control de plagas, manejo de residuos, capacitación del personal, planes de contingencia, manejo responsable de medicamentos veterinarios y procedimientos de emergencia.
          .col-lg-3.mb-5.mb-lg-0
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t5/img10.png", alt="").img400.m-auto
      //- Fin Accordion 1




</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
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
