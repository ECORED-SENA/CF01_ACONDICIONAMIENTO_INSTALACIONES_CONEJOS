<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 7
        h1 Gestión de riesgos y contingencias
      .tarjeta.banner-cunicultura.shadow.rounded-4.overflow-hidden(
        data-aos="fade-right"
        style="background-color: #e7dfd9;"
      )
        .row.g-0.align-items-stretch.h-100
          .col-12.col-md-auto.p-4.p-md-5.p-xl-5.d-flex.align-items-center.justify-content-center
            figure.mb-0
              img(src='@/assets/curso/temas/t7/icono.svg', alt='', style="width: 76px;")
          .col-12.col-md.col-xl-6.py-3.py-md-5.py-xl-5.px-4.px-md-4.px-xl-2.d-flex.align-items-center
            p.mb-0 La gestión de riesgos define prioridades de prevención y respuesta para proteger a las personas, los animales y la continuidad de la producción. Debe considerar tanto la probabilidad del evento como sus consecuencias y los recursos disponibles para atenderlo.
          .col-12.col-xl-4.d-flex
            figure.banner-side-figure.m-0.w-100.h-100
              img.banner-side-img(
                src='@/assets/curso/temas/t7/img1.svg',
                alt=''
              )
      Separador
      //- Inicio Tema7.1
      .row
        #t_7_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.1 Planes de contingencia
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 Un plan de contingencia establece las acciones que deben realizarse <b>antes, durante y después de una situación que pueda alterar las condiciones normales de alojamiento y manejo de los conejos</b>. Su finalidad es disminuir las consecuencias del evento, proteger la vida y bienestar de los animales y trabajadores, evitar pérdidas innecesarias y restablecer las condiciones adecuadas de la instalación.
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.img-fluid.rounded-3(src="@/assets/curso/temas/t7/img2.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4.bg-color-6.rounded-4(data-aos="fade-left")
          .h-100.d-flex.align-items-center.p-4
            p.mb-0 El plan debe adaptarse a la unidad y ser conocido por el personal. Además de las contingencias desarrolladas a continuación, debe prever los derrames de químicos, los escapes de animales, el deterioro del alimento, la contaminación del agua y los accidentes de manipulación que puedan presentarse.
      p(data-aos="fade-left") Los elementos mínimos que debe contener el plan se relacionan en la siguiente tabla.

      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 1.
            span  Estructura del plan de contingencia
          .tabla-a
            table
              thead
                tr
                  th(style="width: 40%") Elemento
                  th(style="width: 60%") Contenido
              tbody
                tr
                  td Riesgo identificado
                  td Situación que puede afectar la producción o bienestar
                tr
                  td Causa probable
                  td Origen del evento
                tr
                  td Medidas preventivas
                  td Acciones para disminuir la probabilidad
                tr
                  td Señales de alerta
                  td Indicadores que permiten detectar el problema
                tr
                  td Acción inmediata
                  td Procedimiento que debe ejecutarse
                tr
                  td Responsable
                  td Persona encargada de activar el procedimiento
                tr
                  td Recursos
                  td Equipos, herramientas, agua, materiales y otros elementos
                tr
                  td Protección animal
                  td Medidas específicas para preservar el bienestar
                tr
                  td Comunicación
                  td Personas o entidades que deben ser informadas
                tr
                  td Recuperación
                  td Acciones para restablecer las condiciones normales
                tr
                  td Registro
                  td Evidencia del evento y acciones realizadas
                tr
                  td Evaluación
                  td Análisis posterior y acciones de mejora
      //- FinTabla
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contingencia por falta de agua
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Ante una falla en el suministro de agua se aplica la siguiente secuencia.
      //- Inicio Slideshow
      .bg-full-width.bg-fondo-slider.mb-3
        .p-4.p-md-5
          .tarjeta.tarjeta--gris.p-4
            PasosB.color-acento-contenido
              .row.align-items-center(titulo="Paso 1. Verificar el suministro")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 1. Verificar el suministro
                  p Se comprueba de inmediato la disponibilidad de agua.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t7/tarjeta01_1.png', alt='')
              .row.align-items-center(titulo="Paso 2. Identificar la causa")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 2. Identificar la causa
                  p Se determina el origen de la interrupción.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t7/tarjeta01_2.png', alt='')
              .row.align-items-center(titulo="Paso 3. Revisar el sistema")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 3. Revisar el sistema
                  p Se inspeccionan tanques, tuberías, mangueras, válvulas y bebederos.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t7/tarjeta01_3.png', alt='')
              .row.align-items-center(titulo="Paso 4. Activar la fuente alternativa")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 4. Activar la fuente alternativa
                  p Cuando exista, se pone en funcionamiento y se comprueba que el agua sea apta para los animales.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t7/tarjeta01_4.png', alt='')
              .row.align-items-center(titulo="Paso 5. Priorizar animales vulnerables")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 5. Priorizar animales vulnerables
                  p Se atiende primero a los gazapos y a las hembras lactantes.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t7/tarjeta01_5.png', alt='')
              .row.align-items-center(titulo="Paso 6. Registrar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 6. Registrar
                  p Se anotan la duración y la causa de la interrupción.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t7/tarjeta01_6.png', alt='')
              .row.align-items-center(titulo="Paso 7. Reparar y verificar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 7. Reparar y verificar
                  p Se repara el sistema y se comprueba su funcionamiento antes de cerrar la contingencia.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_7.png', alt='')
          //- Fin Slideshow
      p(data-aos="fade-left") La unidad productiva debe disponer de una estrategia de abastecimiento alternativo acorde con el número de animales y las condiciones de la explotación.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contingencia por falla eléctrica
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3 Una falla eléctrica puede afectar la iluminación, bombeo de agua, ventilación y otros sistemas. Se deben identificar previamente los equipos cuya interrupción pueda comprometer el bienestar animal. El procedimiento debe contemplar:
            ul.lista-ul.mb-3.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Identificación de equipos críticos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Disponibilidad de una alternativa cuando sea técnicamente necesaria.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Priorización del suministro a equipos indispensables.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Verificación de temperatura y ventilación.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Reparación por personal competente.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t7/img3.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") No deben utilizarse conexiones improvisadas, cables deteriorados o instalaciones que representen riesgo de incendio, electrocución o lesión para animales y trabajadores.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contingencia por temperaturas extremas
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Las condiciones térmicas adversas pueden afectar directamente el bienestar de los conejos.
      TabsB.color-primario.mb-4(data-aos="fade-right") 
        .p-4.py-md-5(titulo="Temperaturas elevadas" icono="@/assets/curso/temas/t7/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-7.mb-4.mb-md-0
              h4 Temperaturas elevadas
              p Aumentar la ventilación sin generar corrientes perjudiciales, garantizar la disponibilidad de agua, evitar la manipulación innecesaria durante las horas más calurosas, proporcionar sombra y protección, vigilar signos de estrés térmico y revisar la temperatura y la ventilación del alojamiento.
            .col-md-5
              figure
                img(src='@/assets/curso/temas/t7/tarjeta02_1.png', alt='')
        .p-4.py-md-5(titulo="Temperaturas bajas" icono="@/assets/curso/temas/t7/tab01_2.svg")
          .row.align-items-center.p-4
            .col-md-7.mb-4.mb-md-0
              h4 Temperaturas bajas
              p Proteger especialmente a los animales jóvenes, evitar corrientes directas de aire, mantener secos los alojamientos, revisar las condiciones de los nidos, controlar la humedad y vigilar a los animales vulnerables.
            .col-md-5
              figure
                img(src='@/assets/curso/temas/t7/tarjeta02_2.png', alt='')
      //- Fin Tabs con imagen
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contingencia por incendio
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3 El procedimiento debe identificar las rutas, los recursos de emergencia y las responsabilidades antes de que ocurra el evento. Se debe:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mantener las áreas organizadas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Evitar acumulación innecesaria de materiales combustibles.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Revisar instalaciones eléctricas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mantener disponibles los elementos de emergencia.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Definir rutas de evacuación.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Establecer puntos de encuentro.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Capacitar a los trabajadores.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t7/img4.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") Ante un incendio, la prioridad es la seguridad de las personas. La intervención para proteger o movilizar animales solamente debe realizarse cuando pueda efectuarse de manera segura.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contingencia por inundaciones
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Las instalaciones deben disponer de condiciones adecuadas de drenaje y evacuación de aguas.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3  Se deben revisar periódicamente:
            ul.lista-ul.mb-3.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Cubiertas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Canales.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Bajantes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Drenajes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Pisos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Sistemas de evacuación.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Áreas de almacenamiento.
            p.mb-3 Ante una inundación se debe:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Proteger primero a las personas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Retirar animales de zonas peligrosas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Evitar que permanezcan en áreas con agua acumulada.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Proteger el alimento.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Proteger medicamentos e insumos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Evaluar daños estructurales.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Realizar limpieza y desinfección cuando corresponda.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Verificar nuevamente la seguridad de las instalaciones antes de reubicar los animales.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t7/img5.png',
                alt='',
                style="object-fit: cover;"
              )
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contingencia por daño de jaulas o instalaciones
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Las jaulas, nidos, puertas y divisiones deben inspeccionarse periódicamente para detectar elementos que puedan causar lesiones. Ante una rotura o deterioro se debe:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Identificar los animales afectados.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Evitar atrapamientos o escapes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Trasladar temporalmente los animales cuando sea necesario.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Retirar elementos cortantes o peligrosos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Reparar o reemplazar el componente.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Verificar nuevamente la seguridad antes de introducir los animales.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Registrar la novedad.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t7/img6.png',
                alt='',
                style="object-fit: cover;"
              )
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contingencia sanitaria relacionada con las instalaciones
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-1
            p.mb-3 Ante un aumento inusual de enfermedad o mortalidad se deben revisar también las condiciones del alojamiento. Se debe verificar:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Ventilación.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Temperatura.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Humedad.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Calidad del agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Calidad del alimento.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Limpieza.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Densidad de alojamiento.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Presencia de plagas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Estado de jaulas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Manejo de residuos.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Posibles fuentes de contaminación.
          .col-lg-5.d-flex.order-1.order-lg-2.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t7/img7.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") La situación debe registrarse y comunicarse al profesional responsable. Ante sospechas de enfermedades de control oficial o mortalidad inusual, debe actuarse conforme a las instrucciones de la autoridad sanitaria.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Evaluación posterior de la contingencia
      //- Título nivel 3 - Imagen
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Después de cada evento se debe determinar:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué ocurrió.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Cuál fue la causa.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué animales fueron afectados.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué medidas se implementaron.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué recursos fueron utilizados.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué funcionó adecuadamente.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué falló.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué daños se produjeron.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué medidas deben modificarse.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Qué acciones preventivas deben implementarse.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t7/img8.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") El análisis posterior debe establecer las causas, comprobar la eficacia de la respuesta y asignar las mejoras necesarias con responsable y plazo.
      Separador
      //- Inicio Tema7.2
      .row
        #t_7_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.2 Cronograma de actividades de mantenimiento y manejo
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 El cronograma operativo organiza las revisiones, el mantenimiento y el manejo de la unidad. Debe asignar responsables y fechas para impedir que las tareas se omitan o dependan únicamente de la memoria del personal.
          p.mb-0 La frecuencia se ajusta al sistema, la ocupación, el clima, el material y el uso del equipo. Las revisiones diarias controlan las condiciones inmediatas; las periódicas permiten profundizar en la infraestructura y analizar los registros. Los hallazgos con riesgo inmediato requieren actuación antes de la siguiente fecha programada.
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t7/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
      .row.align-items-center.justify-content-center.g-4.mb-5(data-aos="fade-right")
        .col-lg-9
          .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-6
            .row.align-items-center.g-3
              .col-auto
                figure.mb-0
                  img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
              .col
                p.mb-3.fw-bold Ejemplo
                p Un alambre sobresaliente requiere proteger a los animales y reparar la jaula de forma prioritaria. La anotación en el cronograma no sustituye la corrección del riesgo. Después debe comprobarse que la intervención haya eliminado la condición peligrosa.
          p.mb-0 El cronograma debe complementarse con registros verificables, que permitan demostrar el cumplimiento de las actividades y realizar seguimiento a las acciones correctivas. Cuando una actividad no se ejecute en la fecha establecida, debe registrarse la causa, el responsable, la nueva fecha de cumplimiento y la acción implementada. Esta información permite identificar fallas recurrentes y establecer medidas de mejoramiento.
        .col-lg-3.text-center
          figure.mb-0(data-aos="zoom-in")
            img.img-fluid(
              src='@/assets/curso/temas/t7/img9.png',
              alt=''
            )
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 2.
            span  Modelo de cronograma de mantenimiento y manejo
          .tabla-a
            table
              thead
                tr
                  th Actividad
                  th Frecuencia
                  th Responsable
                  th Recursos
                  th Registro
                  th Estado
              tbody
                tr
                  td Revisión de bebederos
                  td Diaria
                  td Operario
                  td Agua, herramientas
                  td Lista de chequeo
                  td Cumplido/Pendiente
                tr
                  td Revisión de comederos
                  td Diaria
                  td Operario
                  td Herramientas
                  td Registro de manejo
                  td Cumplido/Pendiente
                tr
                  td Evaluación del bienestar
                  td Diaria
                  td Operario
                  td Lista de evaluación
                  td Registro de bienestar
                  td Cumplido/Pendiente
                tr
                  td Revisión de jaulas
                  td Semanal
                  td Responsable de producción
                  td Herramientas
                  td Registro de mantenimiento
                  td Cumplido/Pendiente
                tr
                  td Inspección de tuberías
                  td Semanal
                  td Responsable de mantenimiento
                  td Herramientas
                  td Registro técnico
                  td Cumplido/Pendiente
                tr
                  td Revisión de drenajes
                  td Semanal
                  td Responsable de mantenimiento
                  td Herramientas
                  td Lista de chequeo
                  td Cumplido/Pendiente
                tr
                  td Control de plagas
                  td Según programa
                  td Responsable de bioseguridad
                  td Elementos autorizados
                  td Registro de control
                  td Cumplido/Pendiente
                tr
                  td Limpieza y desinfección
                  td Según programa
                  td Operario
                  td Insumos, EPP
                  td Registro de limpieza
                  td Cumplido/Pendiente
                tr
                  td Revisión eléctrica
                  td Periódica
                  td Personal competente
                  td Equipos de inspección
                  td Registro técnico
                  td Cumplido/Pendiente
                tr
                  td Revisión del sistema de agua
                  td Periódica
                  td Responsable de mantenimiento
                  td Herramientas
                  td Registro de mantenimiento
                  td Cumplido/Pendiente
                tr
                  td Evaluación de bienestar animal
                  td Periódica
                  td Responsable/Médico veterinario
                  td Lista de evaluación
                  td Registro de bienestar
                  td Cumplido/Pendiente
                tr
                  td Evaluación del plan de contingencia
                  td Periódica
                  td Responsable de la unidad
                  td Formatos
                  td Informe de evaluación
                  td Cumplido/Pendiente
      //- FinTabla
      Separador
      //- Inicio Tema7.3
      .row
        #t_7_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.3 Referentes normativos y técnicos
      p(data-aos="fade-left") Las disposiciones siguientes se reúnen en una sola relación para precisar su alcance dentro del componente. El registro sanitario del predio, la autorización sanitaria y la certificación en bienestar animal son instrumentos distintos.
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Carrusel
            .bg-full-width
              .px-4.px-md-5.pb-md-3
                .carousel-bg
                  .row.justify-content-center.mb-5.align-items-center
                    .col-lg-8.mb-3.mb-lg-0.order-lg-2
                      SlyderF(columnas="col-xl-6 col-lg-6 col-md-6 col-12")
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Ley 84 de 1989
                            p.text-start Estatuto Nacional de Protección de los Animales.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Ley 1774 de 2016
                            p.text-start Considera a los animales como seres sintientes y establece disposiciones frente a su protección contra el sufrimiento y el maltrato.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Decreto 2113 de 2017
                            p.text-start Se relaciona con la política de protección y bienestar animal en el sector agropecuario.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Resolución MADR 205 de 2022
                            p.text-start Adopta el Manual de Condiciones de Bienestar Animal para la producción de conejos y/o cuyes (Ministerio de Agricultura y Desarrollo Rural, 2022).
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Resolución ICA 115708 de 2021
                            p.text-start Establece requisitos para la Autorización Sanitaria y de Inocuidad (ASI) en predios productores de animales destinados a producción de carne y/o leche para consumo humano. Fue modificada por la Resolución ICA 16023 de 2023 y su alcance incluye expresamente los conejos.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Resolución ICA 12486 de 2023
                            p.text-start Establece los requisitos y el procedimiento para obtener el Registro Sanitario de Predio Pecuario de las especies cuyícola y cunícola en Colombia.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Resolución ICA 16409 de 2024
                            p.text-start Establece requisitos para la certificación en Bienestar Animal en la producción primaria pecuaria y disposiciones de inspección, vigilancia y control.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Resolución ICA 00008452 de 2025
                            p.text-start Modificó aspectos específicos de la Resolución 16409 de 2024.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden.p-4.text-center
                          .row.justify-content-center.mb-3.mt-3
                            .col-auto
                              img(src='@/assets/curso/temas/t7/tarjeta03_1.svg' alt='' style="width: 90px; height: 90px; object-fit: contain;").mx-auto
                          .p-2
                            h4.card-title.text-center.mb-3.fw-bold Transporte de animales en pie
                            p.text-start La Resolución 20223040006915 de 2022 debe consultarse junto con la actualización adoptada mediante la Resolución 20263040030395 de 2026, que entra en vigencia el 6 de febrero de 2027 según su disposición de transición.
                    .col-lg-4.order-lg-1.d-none.d-lg-block
                      figure
                        img(src='@/assets/curso/temas/t7/img10.png', style="width: 500px", data-aos="zoom-in").m-auto
              //- Fin Carrusel
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-lg-12        
          .d-flex.flex-column.flex-lg-row.align-items-center.bg-color-9.p-4.rounded-4
            .flex-shrink-0.mb-3.mb-lg-0.pe-lg-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', style="width: 80px")
            .flex-grow-1.text-center.text-lg-start              
              p.mb-0 La evaluación del bienestar de los conejos utiliza la metodología del ICA, versión 3 de 2026. La versión debe identificarse expresamente en los registros de evaluación para evitar comparar resultados obtenidos con criterios distintos.


</template>

<script>
export default {
  name: 'Tema3',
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
