<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Requerimientos productivos e infraestructura
      .tarjeta.banner-cunicultura.shadow.rounded-4.overflow-hidden(
        data-aos="fade-right"
        style="background-color: #e8eed6;"
      )
        .row.g-0.align-items-stretch.h-100
          .col-12.col-md-auto.p-4.p-md-5.p-xl-5.d-flex.align-items-center.justify-content-center
            figure.mb-0
              img(src='@/assets/curso/temas/t2/icono-t2.svg', alt='', style="width: 76px;")
          .col-12.col-md.col-xl-6.py-3.py-md-5.py-xl-5.px-4.px-md-4.px-xl-2.d-flex.align-items-center
            p.mb-0 Los requerimientos productivos permiten dimensionar las áreas y los servicios según el número y la categoría de animales, el sistema de alojamiento y las condiciones regionales.
          .col-12.col-xl-4.d-flex
            figure.banner-side-figure.m-0.w-100.h-100
              img.banner-side-img(
                src='@/assets/curso/temas/t2/img1.svg',
                alt=''
              )
      Separador
      //- Inicio Tema2.1
      .row
        #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.1 Requerimientos de espacio, agua y alimento
      .row.align-items-stretch.justify-content-center.g-4.mb-5(data-aos="fade-right")
        .col-lg-3.d-flex
          figure.mb-0.w-100.h-100(data-aos="zoom-in")
            img.w-100.h-100.rounded-4(
              src='@/assets/curso/temas/t2/img2.png',
              alt='Conejos alojados en instalación cubierta con ventilación y comedero',
              style="object-fit: cover;"
            )
        .col-lg-9.d-flex
          .tarjeta.p-4.p-md-5.shadow.rounded-4.w-100.h-100.bg-color-4.d-flex.flex-column.justify-content-center
            figure.mb-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
            p El espacio debe permitir descanso, desplazamiento, acceso a los recursos y comportamientos propios de la especie, sin competencia excesiva ni hacinamiento. Su dimensionamiento depende de la edad, el tamaño, la etapa productiva, el grupo y el ambiente.
            p.mb-0 Los requerimientos de espacio no deben analizarse únicamente como una superficie disponible por animal. También deben considerarse la altura de las instalaciones, distribución de los equipos, acceso a comederos y bebederos, facilidad de desplazamiento, ventilación, limpieza y condiciones de bienestar.
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta01_1.png', alt='Espacios y manejo de reproductores cunícolas')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Los reproductores
                p.mb-0 En los reproductores es importante disponer de espacios que permitan realizar el manejo individual, control reproductivo, evaluación de la condición corporal y atención de la hembra durante la gestación y el parto. Las hembras próximas al parto requieren un área adecuada para la instalación del nido y protección de las crías.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta01_2.png', alt='Instalaciones durante la lactancia y etapa postdestete')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 La lactancia
                p.mb-0 Durante la lactancia, las instalaciones deben permitir que la hembra tenga acceso al alimento y agua y que las crías permanezcan protegidas. Después del destete, el espacio debe ajustarse al número y tamaño de los animales, evitando una densidad que favorezca competencia, estrés, lesiones o deterioro de la calidad del aire.
      //- Fin Slideshow
      Separador
      //- Inicio Tema2.2
      .row
        #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.2 Ubicación y orientación de las instalaciones
      .row.bg-fondo-3(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
              .col-lg-11.mb-0.d-flex.align-items-center
                p.mb-0 La selección del sitio para establecer una unidad cunícola debe realizarse antes de construir o acondicionar las instalaciones. Se deben analizar las condiciones del terreno, clima, disponibilidad de agua, acceso, drenaje, orientación solar, dirección de los vientos, riesgos ambientales y facilidad para el manejo de animales e insumos.
              .col-lg-1.d-flex.align-items-center.justify-content-center
                figure
                  img(src="@/assets/curso/temas/t2/icono-lupa.svg", data-aos="zoom-in", style="width: 80px").mx-auto
            p(data-aos="fade-left") Para seleccionar el sitio y definir su orientación, se deben considerar los siguientes aspectos:
            //- Inicio Accordion 1
            .bg--img_03.mt-5
              .row.justify-content-center
                .col-lg-3.mb-5.mb-lg-0
                  figure(data-aos="zoom-in")
                    img(src="@/assets/curso/temas/t2/img3.png", alt="Criterios de ubicación y diseño de instalaciones cunícolas").img400.m-auto
                .col-lg-9
                  AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta acordeonA")
                    .row(titulo="Terreno")
                      p.mb-4 El terreno debe presentar condiciones que permitan un adecuado drenaje y reduzcan el riesgo de inundación o acumulación de agua. La presencia permanente de humedad puede deteriorar las estructuras, favorecer microorganismos y aumentar los problemas sanitarios.
                    .row(titulo="Accesos")
                      p.mb-4 La ubicación debe facilitar el ingreso de alimento, materiales y equipos y permitir la salida de animales y residuos. También debe favorecer el control del ingreso de personas, animales externos y vehículos cuando las condiciones de bioseguridad lo requieran.
                    .row(titulo="Orientación")
                      p.mb-4 La orientación de las instalaciones debe buscar un equilibrio entre ventilación, iluminación natural y protección frente a la radiación solar. En zonas cálidas es especialmente importante reducir la exposición directa de los animales al sol y favorecer la circulación del aire.
                    .row(titulo="Ventilación natural")
                      p.mb-4 La ventilación natural puede aprovecharse mediante la orientación, ubicación de aberturas, altura de los techos y distribución de las estructuras. Sin embargo, debe evitarse que las corrientes de aire incidan directamente sobre los animales.
                    .row(titulo="Entorno del predio")
                      p.mb-4 En la selección del sitio también deben considerarse las características de las construcciones cercanas, presencia de fuentes de contaminación, vías de acceso, disponibilidad de energía eléctrica y agua, manejo de aguas residuales y posibilidades futuras de ampliación.
            //- Fin Accordion 1
      Separador
      //- Inicio Tema2.3
      .row
        #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.3 Áreas, dimensiones y distribución según etapa productiva
      .row.align-items-center.justify-content-center.g-4.mb-5(data-aos="fade-right")
        .col-lg-9
          .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-6
            .row.align-items-center.g-3
              .col-auto
                figure.mb-0
                  img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
              .col
                p.mb-0 La unidad cunícola debe organizarse de acuerdo con las diferentes etapas productivas y actividades de manejo. La distribución debe facilitar el flujo de animales, trabajadores, alimentos, equipos y residuos y reducir los riesgos de contaminación cruzada.
          p.mb-0 Las dimensiones de cada área deben definirse de acuerdo con el número de animales, sistema de alojamiento, etapa productiva y condiciones ambientales. No existe una única distribución aplicable a todas las explotaciones, por lo que el diseño debe adaptarse al tamaño y propósito de cada unidad productiva. Una unidad cunícola puede contemplar las siguientes áreas:
        .col-lg-3.text-center
          figure.mb-0(data-aos="zoom-in")
            img.img-fluid(
              src='@/assets/curso/temas/t2/img4.svg',
              alt='Ilustración de productor sosteniendo un conejo'
            )
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_1.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área de reproducción
                p.mb-0 Destinada al manejo de reproductores y actividades de apareamiento y control reproductivo.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_2.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área de maternidad
                p.mb-0 Destinada a hembras gestantes, partos y lactancia, con espacios apropiados para la colocación de nidales.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_3.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área de levante y crecimiento
                p.mb-0 Destinada a animales después del destete, con condiciones adecuadas para crecimiento y desarrollo.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_4.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área de engorde
                p.mb-0 Destinada a animales que serán llevados al peso o condición requerida por el mercado.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_5.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Áreas de cuarentena y de aislamiento
                p.mb-0 La cuarentena se destina a animales de ingreso y el aislamiento a animales enfermos o sospechosos. Deben diferenciarse para evitar que grupos con distinta condición sanitaria compartan el mismo espacio.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_6.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área de almacenamiento de alimentos
                p.mb-0 Debe mantenerse seca, limpia, organizada y protegida contra plagas.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_7.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área de equipos y herramientas
                p.mb-0 Destinada al almacenamiento ordenado y seguro de los implementos utilizados en la explotación.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_8.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área para limpieza y desinfección
                p.mb-0 Debe facilitar el lavado de equipos y materiales y evitar contaminación de los alimentos.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta02_9.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Área de manejo de residuos
                p.mb-0 Debe permitir la recolección y almacenamiento temporal de estiércol, residuos y otros materiales generados en la explotación.
      //- Fin Slideshow
      .row.bg-fondo-5(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5      
            p(data-aos="fade-left") La distribución de los espacios en la unidad cunícola debe garantizar condiciones adecuadas de bioseguridad, funcionalidad y seguridad, facilitando las actividades de manejo, limpieza y mantenimiento. Para ello, se deben considerar los siguientes aspectos:
            .row.justify-content-center(data-aos="fade-left")
              .col-12          
                //- Inicio Tarjetas
                .row(data-aos="fade-right").justify-content-center
                  .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                    .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                      .row.justify-content-center.mb-3.align-items-center
                        .col-7
                          figure
                            img(src='@/assets/curso/temas/t2/tarjeta03_1.svg', alt='', style="width:100px").m-auto
                      h4.card-title.text-center.mb-4 Separación de áreas
                      p.mb-0.text-center Diferenciar las zonas según su condición sanitaria y establecer rutas independientes para el transporte de alimentos y residuos, con el fin de facilitar el saneamiento y prevenir la contaminación cruzada.
                  .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                    .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                      .row.justify-content-center.mb-3
                        .col-7
                          figure
                            img(src='@/assets/curso/temas/t2/tarjeta03_2.svg', alt='', style="width:100px").m-auto
                      h4.card-title.text-center.mb-4 Pasillos y accesos
                      p.mb-0.text-center Garantizar espacios que permitan el desplazamiento seguro del personal y faciliten las labores de inspección, alimentación, limpieza y mantenimiento.
                  .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                    .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                      .row.justify-content-center.mb-3
                        .col-7
                          figure
                            img(src='@/assets/curso/temas/t2/tarjeta03_3.svg', alt='', style="width:100px").m-auto
                      h4.card-title.text-center.mb-4 Ubicación de equipos
                      p.mb-0.text-center Instalar jaulas, comederos y bebederos de manera que permitan el acceso adecuado de los animales y faciliten su evaluación y manejo por parte del trabajador.
                  .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                    .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                      .row.justify-content-center.mb-3
                        .col-7
                          figure
                            img(src='@/assets/curso/temas/t2/tarjeta03_4.svg', alt='', style="width:100px").m-auto
                      h4.card-title.text-center.mb-4 Facilidad de mantenimiento
                      p.mb-0.text-center Organizar los espacios y equipos de manera que puedan realizarse reparaciones sin generar riesgos para los animales ni para los trabajadores.
                //- Fin Tarjetas
            p(data-aos="fade-left") De esta manera, una distribución adecuada contribuye al funcionamiento eficiente de la unidad cunícola, al cumplimiento de las medidas de bioseguridad y al bienestar de los animales.
            Separador
            //- Inicio Tema2.4
            .row
              #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 2.4 Procedimientos, normas, manuales técnicos y planes de producción
            p(data-aos="fade-left") El acondicionamiento de las instalaciones debe desarrollarse mediante procedimientos previamente establecidos que permitan organizar y controlar las actividades.
      //- Inicio Tabs con imagen
      TabsB.color-primario.mb-4(data-aos="fade-right") 
        .py-4.py-md-5(titulo="Procedimientos" icono="@/assets/curso/temas/t2/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Procedimientos
              p Cada procedimiento debe precisar la actividad, la secuencia de trabajo, los materiales, el equipo, el responsable, las medidas de seguridad y el registro de ejecución. Entre los procedimientos fundamentales de una unidad cunícola se encuentran la limpieza y desinfección, mantenimiento de jaulas, revisión de comederos y bebederos, mantenimiento de redes hidráulicas y eléctricas, control de plagas, manejo de residuos, almacenamiento de alimentos y atención de contingencias.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t2/tarjeta04_1.png', alt='')                
        .py-4.py-md-5(titulo="Manuales técnicos" icono="@/assets/curso/temas/t2/tab01_2.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Manuales técnicos
              p Los manuales técnicos sirven como herramientas de consulta para orientar el manejo de las instalaciones, equipos y animales. Deben mantenerse disponibles para los trabajadores y actualizarse cuando se modifiquen los procedimientos o las condiciones de producción.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t2/tarjeta04_2.png', alt='')
        .py-4.py-md-5(titulo="Plan de producción" icono="@/assets/curso/temas/t2/tab01_3.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Plan de producción
              p El plan de producción debe relacionar las necesidades de infraestructura con los objetivos productivos y económicos. Debe considerar número de reproductores, producción esperada, disponibilidad de instalaciones, necesidades de alimento, agua, mano de obra, equipos, mantenimiento y salida de animales al mercado.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t2/tarjeta04_3.png', alt='')
      //- Fin Tabs con imagen
    




</template>

<script>
export default {
  name: 'Tema2',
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
