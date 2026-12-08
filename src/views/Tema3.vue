<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Diseño y planificación de instalaciones
      .tarjeta.banner-cunicultura.shadow.rounded-4.overflow-hidden(
        data-aos="fade-right"
        style="background-color: #e7dfd9;"
      )
        .row.g-0.align-items-stretch.h-100
          .col-12.col-md-auto.p-4.p-md-5.p-xl-5.d-flex.align-items-center.justify-content-center
            figure.mb-0
              img(src='@/assets/curso/temas/t3/icono.svg', alt='', style="width: 76px;")
          .col-12.col-md.col-xl-6.py-3.py-md-5.py-xl-5.px-4.px-md-4.px-xl-2.d-flex.align-items-center
            p.mb-0 El diseño convierte los requerimientos productivos en una distribución de espacios, servicios y equipos. La planificación permite calcular recursos, ordenar la construcción y reducir correcciones posteriores.
          .col-12.col-xl-4.d-flex
            figure.banner-side-figure.m-0.w-100.h-100
              img.banner-side-img(src='@/assets/curso/temas/t3/img1.svg', alt='')
      Separador
      //- Inicio Tema3.1
      .row
        #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.1 Elaboración e interpretación de planos
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 Los planos representan las dimensiones, la distribución y las relaciones entre las diferentes áreas de una unidad cunícola antes de su construcción o modificación. Deben permitir comprobar la ubicación de equipos, accesos y redes de servicio.
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.img-fluid.rounded-3(src="@/assets/curso/temas/t3/img2.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4.bg-color-6.rounded-4(data-aos="fade-left")
          .h-100.d-flex.align-items-center.p-4
            p.mb-0 En el diseño de una instalación para conejos se deben representar, según las necesidades de la explotación, las áreas destinadas a reproducción, maternidad, levante, engorde, cuarentena, almacenamiento de alimentos y equipos, manejo de residuos y circulación.
      p(data-aos="fade-left") Para su elaboración, se deben considerar las dimensiones del terreno, la orientación, los accesos, la ubicación de puertas y ventanas, la ventilación, los drenajes, las redes de agua y electricidad, así como la distribución de jaulas, comederos y bebederos.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-4.order-2.order-lg-2
            p.mb-3 Los planos pueden realizarse de manera manual o mediante herramientas digitales, siempre que permitan interpretar con claridad las dimensiones, la ubicación y la relación entre los diferentes elementos de la unidad productiva.
            p.mb-3 Para interpretar correctamente un plano, se deben identificar los siguientes elementos:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Escala y dimensiones.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Orientación y ubicación geográfica.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Límites de las instalaciones.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Áreas productivas y de servicio.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Puertas y accesos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Pasillos y zonas de circulación.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Ubicación de jaulas y equipos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Redes hidráulicas y eléctricas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Sistemas de drenaje.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Áreas de almacenamiento.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Zonas de manejo de residuos.
          .col-lg-5.d-flex.order-1.order-lg-1
            figure.mb-0.w-100.h-100
              img.h-100.w-100(src='@/assets/curso/temas/t3/img3.png', alt='', style="object-fit: cover;")
      .row.justify-content-center(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 1.
            span Ejemplo de distribución de una unidad productiva cunícola
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-12.bg-color-6.p-4.text-center
          figure.mb-0.d-inline-block
            img.img-fluid(src='@/assets/curso/temas/t3/img4.png', alt='Plano esquemático de una granja cunícola de 36 × 20 metros que incluye áreas de reproducción, nidos de gestación y parto, lactancia, levante y engorde, almacenamiento de agua, suministro de gas, cuarto técnico, limpieza y manejo de residuos. Incorpora instalaciones eléctricas, hidráulicas y de gas, sistemas de ventilación, iluminación, drenaje, accesos y rutas de circulación.', style="max-width: 800px; width: 100%; height: auto;").mx-auto
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 La interpretación del plano permite verificar si la distribución propuesta facilita el manejo de los animales, la alimentación, la limpieza, la desinfección, el mantenimiento y la aplicación de medidas de bioseguridad.
          p.mb-0 Antes de ejecutar una construcción o modificación, se debe comparar el plano con las condiciones reales del terreno. Si existen diferencias, estas deben identificarse y corregirse antes de iniciar los trabajos.
      Separador
      //- Inicio Tema3.2
      .row
        #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.2 Distribución de áreas, equipos y elementos de manejo
      .row.bg-fondo-5(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
              .col-lg-9.d-flex.flex-column.justify-content-between
                .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-4
                  figure.mb-4
                    img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
                  p.mb-0 La distribución de la unidad cunícola debe organizar los recorridos de animales, trabajadores, alimentos, equipos y residuos, mediante la diferenciación de áreas y el establecimiento de rutas que reduzcan los desplazamientos innecesarios y la contaminación cruzada.
                p.mb-3 Para garantizar una distribución adecuada, se deben considerar los siguientes aspectos:
              .col-lg-3.mb-4.mb-lg-0.d-flex
                figure.mb-0.w-100.h-100(data-aos="zoom-in")
                  img.w-100.h-100.rounded-4(src='@/assets/curso/temas/t3/img5.png', alt='', style="object-fit: cover;")
            //- Inicio Tarjetas
            .row(data-aos="fade-right").justify-content-center
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                  .row.justify-content-center.mb-3.align-items-center
                    .col-7
                      figure
                        img(src='@/assets/curso/temas/t3/tarjeta01_1.svg', alt='', style="width:100px").m-auto
                  h4.card-title.text-center.mb-4 Organización de los elementos de manejo
                  p.mb-0.text-center Mantener transportadores, recipientes, herramientas y equipos de limpieza en lugares que permitan su utilización sin interferir con las actividades productivas.
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                  .row.justify-content-center.mb-3
                    .col-7
                      figure
                        img(src='@/assets/curso/temas/t3/tarjeta01_2.svg', alt='', style="width:100px").m-auto
                  h4.card-title.text-center.mb-4 Circulación del personal
                  p.mb-0.text-center Organizar los recorridos para disminuir los cruces entre zonas limpias y zonas potencialmente contaminadas.
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                  .row.justify-content-center.mb-3
                    .col-7
                      figure
                        img(src='@/assets/curso/temas/t3/tarjeta01_3.svg', alt='', style="width:100px").m-auto
                  h4.card-title.text-center.mb-4 Secuencia de trabajo
                  p.mb-0.text-center Establecer, cuando sea posible, un recorrido desde los animales sanos hacia aquellos que requieren mayor atención sanitaria.
              .col-sm-12.col-md-6.col-xl-3.mb-4.d-flex.flex-column
                .tarjeta.bg-white.p-4.rounded-5.h-100.border.shadow
                  .row.justify-content-center.mb-3
                    .col-7
                      figure
                        img(src='@/assets/curso/temas/t3/tarjeta01_4.svg', alt='', style="width:100px").m-auto
                  h4.card-title.text-center.mb-4 Verificación de recorridos y accesos
                  p.mb-0.text-center Comprobar, antes de aprobar la distribución, que los recorridos de trabajo permitan reparar o retirar equipos sin comprometer la seguridad de los animales.
            //- Fin Tarjetas
      Separador
      //- Inicio Tema3.3
      .row
        #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.3 Materiales y criterios técnicos de construcción
      p(data-aos="fade-left") La selección de materiales debe realizarse considerando resistencia, durabilidad, facilidad de limpieza, disponibilidad local, costo y adaptación a las condiciones ambientales. Los materiales utilizados en las instalaciones deben ser resistentes al desgaste y a la humedad y no deben generar riesgos de lesiones para los animales o trabajadores. Cada componente de la construcción exige criterios específicos, que se describen a continuación: 
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_1.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Estructuras metálicas
                p.mb-0 Las estructuras metálicas utilizadas en jaulas, puertas o soportes deben encontrarse en buen estado y libres de elementos cortantes, puntas, bordes peligrosos o zonas que puedan provocar atrapamientos.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_2.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Pisos y paredes
                p.mb-0 Los materiales empleados en pisos, paredes y superficies deben facilitar la limpieza y desinfección. Las superficies deterioradas, porosas o difíciles de limpiar pueden favorecer la acumulación de materia orgánica y microorganismos.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_3.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Techo
                p.mb-0 El techo debe proporcionar protección frente a la lluvia y radiación solar y contribuir al control de la temperatura interna. Su altura y diseño deben favorecer la ventilación.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_4.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Puertas
                p.mb-0 Las puertas deben permitir el ingreso del personal y el movimiento de equipos y animales cuando sea necesario. Deben permanecer en buen estado y contar con mecanismos que eviten aperturas accidentales.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_5.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Instalaciones hidráulicas
                p.mb-0 Las instalaciones hidráulicas deben utilizar materiales apropiados para el suministro de agua y mantenerse protegidas frente a daños, contaminación y fugas.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_6.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Instalaciones eléctricas
                p.mb-0 Las instalaciones eléctricas deben diseñarse y mantenerse de manera segura, evitando cables expuestos, conexiones improvisadas o elementos al alcance de los animales.
      //- Fin Slideshow
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-4.order-2.order-lg-2
            p.mb-3 Los principales criterios técnicos de construcción incluyen:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Resistencia y estabilidad estructural.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Seguridad para animales y trabajadores.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Facilidad de limpieza y desinfección.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Protección frente a lluvia y radiación solar.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Ventilación adecuada.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Drenaje eficiente.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Facilidad de mantenimiento.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Durabilidad de los materiales.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Adaptación al clima de la región.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Costo y disponibilidad de materiales.
          .col-lg-5.d-flex.order-1.order-lg-1
            figure.mb-0.w-100.h-100
              img.h-100.w-100(src='@/assets/curso/temas/t3/img6.png', alt='', style="object-fit: cover;")
      p(data-aos="fade-left") La construcción debe evitar soluciones que dificulten posteriormente la limpieza, reparación o ampliación de la unidad productiva.
      Separador
      //- Inicio Tema3.4
      .row
        #t_3_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.4 Cronograma de construcción y adecuación
      p(data-aos="fade-left") El cronograma de obra ordena las actividades necesarias para construir o modificar las instalaciones y debe distinguirse del programa periódico de mantenimiento y manejo. Antes de elaborar el cronograma se deben identificar las actividades, recursos, materiales, herramientas, responsables, tiempos estimados y condiciones de seguridad. La ejecución de la obra comprende las siguientes actividades:
      //- Inicio Slideshow
      .bg-full-width.bg-fondo-slider.mb-3
        .p-4.p-md-5
          .tarjeta.tarjeta--gris.p-4
            PasosB.color-acento-contenido
              .row.align-items-center(titulo="Paso 1. Evaluar el terreno")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 1. Evaluar el terreno
                  p Se analizan drenaje, accesos, riesgos de inundación y condiciones del entorno.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_1.png', alt='')
              .row.align-items-center(titulo="Paso 2. Diseñar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 2. Diseñar
                  p Se elaboran los planos con la distribución de áreas, servicios y equipos.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_2.png', alt='')
              .row.align-items-center(titulo="Paso 3. Preparar el área")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 3. Preparar el área
                  p Se adecúa el terreno y se retiran los elementos que dificultan la obra.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_3.png', alt='')
              .row.align-items-center(titulo="Paso 4. Construir o reparar estructuras")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 4. Construir o reparar estructuras
                  p Se levantan o corrigen techos, pisos, paredes, jaulas y divisiones.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_4.png', alt='')
              .row.align-items-center(titulo="Paso 5. Instalar servicios")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 5. Instalar servicios
                  p Se montan las redes de agua, electricidad y, cuando corresponda, gas.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_5.png', alt='')
              .row.align-items-center(titulo="Paso 6. Montar equipos")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 6. Montar equipos
                  p Se ubican comederos, bebederos y demás elementos según su capacidad y altura.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_6.png', alt='')
              .row.align-items-center(titulo="Paso 7. Limpiar y desinfectar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 7. Limpiar y desinfectar
                  p Se retiran los residuos de obra y se sanean las superficies.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_7.png', alt='')
              .row.align-items-center(titulo="Paso 8. Comprobar")
                .col-md-6.mb-4.mb-md-0
                  h3 Paso 8. Comprobar
                  p Se verifica el funcionamiento de las instalaciones antes de su puesta en marcha.
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t3/tarjeta03_8.png', alt='')
          //- Fin Slideshow 
      .row.justify-content-center.align-items-stretch.g-0.mb-5(data-aos="fade")
        .col-lg-1.d-flex.align-items-center.justify-content-center
          figure.mb-0
            img(src="@/assets/curso/temas/t1/icono-lupa.svg", alt="", data-aos="zoom-in", style="width: 100px").mx-auto
        .col-lg-11.mb-0.d-flex.flex-column.justify-content-center.p-3
          p.mb-3 Cada actividad requiere responsable, recursos, duración, fecha prevista y una condición de aceptación. Si la obra se ejecuta con animales en el predio, deben controlarse el ruido, los residuos, la contaminación y los accesos durante la intervención.
      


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
