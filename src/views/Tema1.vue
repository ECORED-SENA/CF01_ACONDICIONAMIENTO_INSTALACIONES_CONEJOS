<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Caracterización de la producción cunícola
      .tarjeta.banner-cunicultura.shadow.rounded-4.overflow-hidden(
        data-aos="fade-right"
        style="background-color: #e8eed6;"
      )
        .row.g-0.align-items-stretch.h-100
          .col-12.col-md-auto.p-4.p-md-5.p-xl-5.d-flex.align-items-center.justify-content-center
            figure.mb-0
              img(src='@/assets/curso/temas/bg/icono.svg', alt='', style="width: 76px;")
          .col-12.col-md.col-xl-6.py-3.py-md-5.py-xl-5.px-4.px-md-4.px-xl-2.d-flex.align-items-center
            p.mb-0 La cunicultura es una actividad pecuaria orientada principalmente a la producción de carne, aunque también puede destinarse a la obtención de pieles, animales para reproducción, mascotas y otros productos de acuerdo con las características del mercado. El conejo es una especie herbívora monogástrica que presenta características fisiológicas, productivas y comportamentales particulares que deben considerarse al momento de diseñar, construir, acondicionar y mantener las instalaciones.
          .col-12.col-xl-4.d-flex
            figure.banner-side-figure.m-0.w-100.h-100
              img.banner-side-img(
                src='@/assets/curso/temas/t1/img1.svg',
                alt=''
              )
      p.mt-5(data-aos="fade-left") El alojamiento debe ajustarse a las necesidades de cada etapa y facilitar las labores del personal. La disponibilidad de infraestructura requiere comprobarse junto con su funcionamiento y la respuesta de los animales.
      Separador
      //- Inicio Tema1.1
      .row
        #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.1 Etapas productivas y Buenas Prácticas Pecuarias (BPP)
      .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
        .col-lg-5.mb-4.mb-lg-0.d-flex
          figure.mb-0.w-100.h-100(data-aos="zoom-in")
            img.w-100.h-100.rounded-4(
              src='@/assets/curso/temas/t1/img2.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-lg-7.d-flex.flex-column.justify-content-between
          .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-4
            figure.mb-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
            p.mb-0 La producción cunícola comprende diferentes etapas productivas, cada una con requerimientos particulares de espacio, alojamiento, alimentación, manejo y condiciones ambientales. El conocimiento de estas etapas permite establecer las características que deben tener las instalaciones y determinar las modificaciones necesarias para mantener condiciones adecuadas durante todo el ciclo productivo.
          p.mb-3 En términos generales, el proceso comprende la selección y manejo de reproductores, reproducción, gestación, parto, lactancia, destete, crecimiento, levante y engorde. También puede contemplar la selección de animales para reemplazo y la salida de animales destinados al mercado.
          p.mb-0 Cada etapa plantea exigencias particulares para las instalaciones, como se explica a continuación.
      //- Inicio Tabs con imagen
      TabsB.color-primario.mb-4(data-aos="fade-right") 
        .p-4.py-md-5(titulo="Etapa reproductiva" icono="@/assets/curso/temas/t1/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Etapa reproductiva
              p La etapa reproductiva requiere instalaciones que permitan realizar la identificación individual, control de apareamientos, seguimiento de la gestación y atención de las hembras próximas al parto. Las hembras deben disponer de espacios adecuados y de elementos que permitan establecer un nido limpio, seco y protegido.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t1/tarjeta01_1.png', alt='')                
        .p-4.py-md-5(titulo="Lactancia" icono="@/assets/curso/temas/t1/tab01_2.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Lactancia
              p Durante la lactancia, las instalaciones deben favorecer la tranquilidad de la hembra y de las crías, facilitar el acceso al alimento y agua y permitir la inspección diaria de los animales. En el destete y crecimiento se deben evitar condiciones de hacinamiento, competencia excesiva y acumulación de humedad o residuos.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t1/tarjeta01_2.png', alt='')
        .p-4.py-md-5(titulo="Engorde" icono="@/assets/curso/temas/t1/tab01_3.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Engorde
              p Durante el engorde se requiere disponer de espacios suficientes, sistemas de alimentación y bebida eficientes y condiciones ambientales que permitan alcanzar un crecimiento adecuado. Las instalaciones deben facilitar la evaluación del comportamiento, consumo de alimento, estado corporal y posibles signos de enfermedad.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t1/tarjeta01_3.png', alt='')
      //- Inicio Tabs con imagen
      p(data-aos="fade-left") Las Buenas Prácticas Pecuarias (BPP) organizan medidas para proteger la salud animal y humana, el bienestar, la inocuidad y el ambiente. En este componente, Buenas Prácticas Cunícolas (BPC) se utiliza como denominación pedagógica de las prácticas aplicadas a conejos; no corresponde por sí misma a una certificación independiente.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-4.order-2.order-lg-2
            p.mb-3 En una explotación cunícola, las BPP deben integrarse al acondicionamiento de las instalaciones mediante:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mantenimiento de espacios limpios, secos y ordenados.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Disponibilidad permanente de agua de calidad.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Protección de los alimentos frente a humedad, contaminación y plagas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Limpieza y desinfección de instalaciones y equipos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Control de roedores, insectos y aves silvestres.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Manejo adecuado de estiércol y demás residuos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Separación de animales enfermos o sospechosos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Control del ingreso de personas, animales y vehículos cuando sea necesario.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Uso adecuado de elementos de protección personal.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mantenimiento preventivo de instalaciones y equipos.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Registro de las principales actividades de manejo, limpieza, mantenimiento y control sanitario.
          .col-lg-5.d-flex.order-1.order-lg-1
            figure.mb-0.w-100.h-100
              img.h-100.w-100(src='@/assets/curso/temas/t1/img3.png', alt='', style="object-fit: cover;")
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure
            img(src="@/assets/curso/temas/t1/icono-luz.svg", data-aos="zoom-in", style="width: 80px").mx-auto
        .col-lg-11.mb-0.d-flex.align-items-center
          p.mb-0 La prevención debe incorporarse a la rutina y contar con responsables, procedimientos y registros. El diseño debe permitir ejecutar esas actividades sin crear riesgos adicionales.
      Separador
      //- Inicio Tema1.2
      .row
        #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.2 Sistemas de producción y alojamiento
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 El sistema de producción determina la manera en que se organizan los animales, las instalaciones, los equipos, la alimentación, el manejo reproductivo y las actividades sanitarias.
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.img-fluid.rounded-3(src="@/assets/curso/temas/t1/img4.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4.bg-color-6.rounded-4(data-aos="fade-left")
          .h-100.d-flex.align-items-center.p-4
            p.mb-0 En cunicultura pueden encontrarse sistemas de producción familiar, de pequeña escala, semiintensivos e intensivos. La elección depende de la cantidad de animales, finalidad productiva, disponibilidad de recursos, mano de obra, condiciones ambientales, nivel tecnológico y características del mercado.
      p(data-aos="fade-left") En sistemas de menor escala pueden utilizarse instalaciones sencillas, siempre que garanticen condiciones apropiadas de bienestar, higiene, protección y manejo. En explotaciones comerciales se requiere una mayor organización de las áreas y procesos, con instalaciones diseñadas para facilitar la eficiencia productiva.
      .row.align-items-center.mb-5(data-aos="fade-right")
        .col-lg-9.order-2.order-lg-1
          .row.g-0.align-items-stretch.bg-color-3.mb-4
            .col-12.col-md-5.px-0
              img(src="@/assets/curso/temas/t1/img5.png", style="width:100%; height:100%; object-fit:cover;")
            .col-12.col-md-7.p-4.d-flex.align-items-center
              p.mb-0 El alojamiento puede realizarse mediante jaulas individuales, jaulas colectivas, corrales u otros sistemas apropiados para la especie y etapa productiva. La elección del sistema debe considerar el comportamiento de los animales, facilidad de manejo, higiene, seguridad, disponibilidad de espacio y posibilidades de limpieza y desinfección.
          p.mb-4.fw-bold El alojamiento puede realizarse mediante jaulas individuales, jaulas colectivas, corrales u otros sistemas apropiados para la especie y etapa productiva. La elección del sistema debe considerar el comportamiento de los animales, facilidad de manejo, higiene, seguridad, disponibilidad de espacio y posibilidades de limpieza y desinfección.
          p Las jaulas individuales pueden ser útiles para reproductores cuando se requiere controlar apareamientos, consumo individual, condición corporal y desempeño reproductivo. Los sistemas colectivos pueden emplearse en determinadas etapas, siempre que exista espacio suficiente y se controle la competencia, agresión, lesiones y acceso al alimento y agua. Las instalaciones deben diseñarse para facilitar las labores del trabajador. El acceso a los animales, comederos, bebederos, nidales y áreas de limpieza debe ser sencillo y seguro.
        .col-lg-3.order-1.order-lg-2.mb-4.mb-lg-0
          figure.mb-0
            img(src="@/assets/curso/temas/t1/img6.png", data-aos="zoom-in", style="width: 100%; max-width: 380px;").mx-auto
      Separador
      //- Inicio Tema1.3
      .row
        #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.3 Etología y bienestar animal
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
              .col-lg-3.mb-4.mb-lg-0.d-flex
                figure.mb-0.w-100.h-100(data-aos="zoom-in")
                  img.w-100.h-100.rounded-4(
                    src='@/assets/curso/temas/t1/img7.png',
                    alt='',
                    style="object-fit: cover;"
                  )
              .col-lg-9.d-flex.flex-column.justify-content-between
                .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-4
                  figure.mb-4
                    img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
                  p.mb-3 La etología permite comprender el comportamiento natural de los conejos y utilizar esta información para diseñar instalaciones que respondan a sus necesidades. Estos animales presentan comportamientos relacionados con la alimentación, exploración, descanso, desplazamiento, acicalamiento, interacción social, reproducción y construcción del nido. Por ello, la infraestructura debe favorecer el desarrollo de estas conductas y evitar situaciones de estrés innecesario.
                  p.mb-0 En este contexto, el bienestar animal comprende el estado físico y mental del conejo en relación con las condiciones en las que vive y se maneja. Una instalación adecuada contribuye a su bienestar cuando proporciona protección, comodidad, alimentación, agua suficiente, higiene, seguridad y condiciones ambientales apropiadas.
            p(data-aos="fade-left") Por el contrario, las instalaciones deficientes pueden favorecer lesiones en las extremidades, problemas podales, estrés térmico, contaminación del alimento y del agua, dificultades de desplazamiento y aumento de enfermedades. Por esta razón, durante el acondicionamiento de la unidad cunícola se deben considerar los siguientes aspectos:
            //- Inicio Tarjetas
            .row.justify-content-center(data-aos="fade-right")
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-white
                  figure.mb-0
                    img(src='@/assets/curso/temas/t1/tarjeta02_1.png', alt='Seguridad de las instalaciones').w-100
                  .p-4.text-center
                    h4.card-title.text-center.mb-4 Seguridad de las instalaciones
                    p.mb-0.text-center Eliminar elementos cortantes, superficies peligrosas, estructuras inestables y espacios que puedan provocar atrapamientos.
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-white
                  figure.mb-0
                    img(src='@/assets/curso/temas/t1/tarjeta02_2.png', alt='Densidad de alojamiento').w-100
                  .p-4.text-center
                    h4.card-title.text-center.mb-4 Densidad de alojamiento
                    p.mb-0.text-center Evitar el hacinamiento y garantizar espacios suficientes para el desplazamiento y el acceso a los recursos.
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-white
                  figure.mb-0
                    img(src='@/assets/curso/temas/t1/tarjeta02_3.png', alt='Ubicación de comederos y bebederos').w-100
                  .p-4.text-center
                    h4.card-title.text-center.mb-4 Ubicación de comederos y bebederos
                    p.mb-0.text-center Distribuirlos de manera que reduzcan la competencia entre los animales y faciliten el consumo de alimento y agua.
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-white
                  figure.mb-0
                    img(src='@/assets/curso/temas/t1/tarjeta02_4.png', alt='Manejo de los animales').w-100
                  .p-4.text-center
                    h4.card-title.text-center.mb-4 Manejo de los animales
                    p.mb-0.text-center Realizar una manipulación tranquila y segura, evitando prácticas que generen miedo, dolor, estrés o lesiones.
      //- Fin Tarjetas  
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", data-aos="zoom-in", style="width: 80px").mx-auto
        .col-lg-11.mb-0.d-flex.align-items-center
          p.mb-0 Finalmente, la comprobación del bienestar animal requiere evaluar indicadores relacionados tanto con el estado físico y el comportamiento de los conejos como con las condiciones de alojamiento y las prácticas de manejo. De esta manera, es posible identificar riesgos, implementar acciones correctivas y mantener un entorno adecuado para los animales.
      //- Inicio Tabs con imagen
      Separador
      //- Inicio Tema1.4
      .row
        #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.4 Factores climáticos y ambientales
      p(data-aos="fade-left") Las condiciones climáticas y ambientales de la región deben analizarse antes de construir o acondicionar una instalación cunícola. La temperatura, humedad relativa, radiación solar, precipitación, velocidad y dirección del viento, calidad del aire y características del terreno influyen directamente en el confort y productividad de los animales.
      .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
        .col-lg-9.d-flex.flex-column.justify-content-between
          .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-7
            figure.mb-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
            p.mb-3 Los conejos son sensibles a las temperaturas elevadas y pueden presentar disminución del consumo de alimento, alteraciones reproductivas, reducción del crecimiento y estrés térmico cuando las condiciones ambientales son desfavorables.
            p Por esta razón, las instalaciones ubicadas en zonas cálidas deben favorecer la ventilación natural, proporcionar sombra y reducir la incidencia directa de la radiación solar. En regiones frías deben disminuir las pérdidas excesivas de calor, evitando al mismo tiempo una ventilación insuficiente.
          p.mb-3 Además de la temperatura, otros factores ambientales condicionan el diseño y el funcionamiento de la instalación cunícola.          
        .col-lg-3.mb-4.mb-lg-0.d-flex
          figure.mb-0.w-100.h-100(data-aos="zoom-in")
            img.w-100.h-100.rounded-4(
              src='@/assets/curso/temas/t1/img8.png',
              alt='',
              style="object-fit: cover;"
            )
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t1/tarjeta03_1.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Ventilación
                p.mb-0 La ventilación cumple una función fundamental porque permite renovar el aire y disminuir la acumulación de humedad, polvo, olores y gases. Sin embargo, debe evitarse la generación de corrientes de aire directamente sobre los animales.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t1/tarjeta03_2.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Humedad
                p.mb-0 La humedad excesiva favorece el deterioro de las instalaciones, la proliferación de microorganismos y la aparición de condiciones poco higiénicas. Por ello, los pisos y áreas de manejo deben contar con sistemas adecuados de drenaje y mantenerse secos.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t1/tarjeta03_3.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Orientación
                p.mb-0 La orientación de la instalación debe establecerse teniendo en cuenta la trayectoria solar y los vientos predominantes. El objetivo es aprovechar las condiciones ambientales favorables y reducir el impacto de factores que puedan generar estrés.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t1/tarjeta03_4.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Ubicación del terreno
                p.mb-0 También debe analizarse la ubicación del terreno. Se recomienda seleccionar áreas que no presenten problemas de inundación, acumulación permanente de agua o dificultades para el acceso. El terreno debe permitir un manejo adecuado de aguas lluvias y aguas utilizadas durante las actividades de limpieza.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t1/tarjeta03_5.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Calidad del aire
                p.mb-0 La calidad del aire constituye otro aspecto importante. La acumulación de estiércol, humedad, polvo y materia orgánica puede deteriorar el ambiente interno. Por ello, el diseño debe facilitar la extracción de residuos y la limpieza frecuente.
      //- Fin Slideshow
      p(data-aos="fade-left") Los criterios ambientales deben ajustarse a la región y al microclima del alojamiento.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-4.order-2.order-lg-2
            p.mb-3 El análisis ambiental para una instalación cunícola debe considerar:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Temperatura.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Humedad relativa.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Ventilación.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Radiación solar.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Precipitación.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Dirección de los vientos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Drenaje del terreno.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Calidad del aire.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Disponibilidad y calidad del agua.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Riesgo de inundación.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Presencia de plagas y animales externos.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Condiciones de acceso y ubicación de la unidad productiva.
          .col-lg-5.d-flex.order-1.order-lg-1
            figure.mb-0.w-100.h-100
              img.h-100.w-100(src='@/assets/curso/temas/t1/img9.png', alt='', style="object-fit: cover;")



</template>

<script>
export default {
  name: 'Tema1',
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
