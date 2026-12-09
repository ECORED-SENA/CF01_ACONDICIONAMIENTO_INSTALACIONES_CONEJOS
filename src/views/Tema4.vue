<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Instalaciones, equipos y elementos de manejo
      .tarjeta.banner-cunicultura.shadow.rounded-4.overflow-hidden.mb-5(
        data-aos="fade-right"
        style="background-color: #e7dfd9;"
      )
        .row.g-0.align-items-stretch.h-100
          .col-12.col-md-auto.p-4.p-md-5.p-xl-5.d-flex.align-items-center.justify-content-center
            figure.mb-0
              img(src='@/assets/curso/temas/t3/icono.svg', alt='', style="width: 76px;")
          .col-12.col-md.col-xl-6.py-3.py-md-5.py-xl-5.px-4.px-md-4.px-xl-2.d-flex.align-items-center
            p.mb-0 Las instalaciones, equipos y elementos de manejo son componentes fundamentales de una unidad cunícola, porque permiten garantizar el suministro de agua y alimento, facilitar las actividades de manejo, mantener condiciones adecuadas de higiene y bioseguridad y proteger tanto a los animales como a los trabajadores. Su selección, instalación y mantenimiento deben responder al número de animales, etapa productiva, sistema de alojamiento, condiciones ambientales y capacidad económica de la explotación.
          .col-12.col-xl-4.d-flex
            figure.banner-side-figure.m-0.w-100.h-100
              img.banner-side-img(src='@/assets/curso/temas/t4/img1.svg', alt='')
      p(data-aos="fade-left") El acondicionamiento debe buscar que los equipos sean funcionales, seguros, durables, fáciles de limpiar y accesibles para el trabajador, evitando elementos que puedan causar lesiones, contaminación o desperdicio de recursos.
      Separador
      //- Inicio Tema4.1
      .row
        #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.1 Instalaciones eléctricas, hidráulicas y de gas
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-lg-12        
          .d-flex.flex-column.flex-lg-row.align-items-center.bg-color-8.p-4.rounded-4
            .flex-shrink-0.mb-3.mb-lg-0.pe-lg-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', style="width: 80px")
            .flex-grow-1.text-center.text-lg-start              
              p.mb-0 Las instalaciones eléctricas, hidráulicas y de gas deben diseñarse y mantenerse bajo criterios de seguridad, funcionalidad y prevención de riesgos. Su ubicación debe integrarse al diseño general de la unidad cunícola sin interferir con el alojamiento de los animales ni dificultar las labores de limpieza y mantenimiento.
      .row.justify-content-center(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 2.
            span Distribución de áreas e instalaciones de servicios en una unidad productiva cunícola[
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-12.bg-color-6.p-4.text-center
          figure.mb-0.d-inline-block
            img.img-fluid(src='@/assets/curso/temas/t4/img2.png', alt='Plano esquemático de una granja cunícola con áreas de reproductores, nidos de gestación y parto, lactancia, levante y engorde. Incluye tanques de almacenamiento de agua, área de gas, cuarto técnico, calentador de gas y zona de limpieza y almacenamiento. Detalla las instalaciones eléctricas, hidráulicas y de gas, junto con sistemas de iluminación, ventilación y suministro de agua.', style="max-width: 800px; width: 100%; height: auto;").mx-auto
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Instalaciones eléctricas
      //- Título nivel 3 - Imagen
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 La energía eléctrica puede ser necesaria para iluminación, sistemas de bombeo, equipos de limpieza, ventiladores, sistemas de alimentación u otros equipos utilizados en la explotación.
        .col-12.col-md-12.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.img-fluid.rounded-3(src="@/assets/curso/temas/t4/img3.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4.bg-color-6.rounded-4(data-aos="fade-left")
          .h-100.d-flex.align-items-center.p-4
            p.mb-0 Las instalaciones eléctricas deben permanecer protegidas contra humedad, contacto accidental con animales y manipulación no autorizada. Los cables, conexiones, interruptores y tomas deben encontrarse en buen estado y ubicarse de manera que no representen riesgos de electrocución, cortocircuito o incendio.
      p(data-aos="fade-left") Se deben evitar conexiones improvisadas, cables deteriorados o extensiones instaladas de manera permanente sin protección adecuada. Las revisiones y reparaciones eléctricas deben realizarlas personas competentes, aplicando las medidas de seguridad correspondientes.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Instalaciones hidráulicas
      //- Título nivel 3 - Imagen
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-lg-12        
          .d-flex.flex-column.flex-lg-row.align-items-center.bg-color-6.p-4.rounded-4
            .flex-shrink-0.mb-3.mb-lg-0.pe-lg-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', style="width: 80px")
            .flex-grow-1.text-center.text-lg-start              
              p.mb-3 El sistema hidráulico debe garantizar la disponibilidad de agua para los animales y las actividades de limpieza.
              p Debe estar conformado, según las características de la explotación, por elementos como fuente de abastecimiento, tanque de almacenamiento, tuberías, válvulas, conexiones, filtros y sistemas de distribución. Las tuberías deben protegerse frente a daños, contaminación y exposición excesiva a condiciones ambientales que puedan deteriorarlas.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 El sistema debe revisarse periódicamente para detectar:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Fugas.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Obstrucciones.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Pérdidas de presión.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Sedimentos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Daños en tuberías.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Problemas en válvulas.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Contaminación del agua.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t4/img4.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") Los tanques y recipientes de almacenamiento deben mantenerse limpios, protegidos y cerrados para evitar el ingreso de animales, insectos, polvo o residuos.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Instalaciones de gas
      //- Título nivel 3 - Imagen
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-lg-12        
          .d-flex.flex-column.flex-lg-row.align-items-center.bg-color-8.p-4.rounded-4
            .flex-shrink-0.mb-3.mb-lg-0.pe-lg-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', style="width: 80px")
            .flex-grow-1.text-center.text-lg-start              
              p.mb-0 Cuando la explotación utilice gas para calentadores, equipos de apoyo u otras actividades autorizadas, las instalaciones deben cumplir las condiciones técnicas y de seguridad correspondientes.
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Para garantizar su funcionamiento seguro, se deben considerar los siguientes aspectos:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Ubicación de cilindros y sistemas de almacenamiento:
                  |  deben instalarse en lugares ventilados, protegidos y alejados de fuentes de ignición.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Revisión de conexiones:
                  |  deben mantenerse en buen estado y revisarse periódicamente.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Modificaciones de las instalaciones:
                  |  no deben realizarse modificaciones improvisadas en los sistemas de gas.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Manejo de fugas o daños:
                  |  se debe suspender el uso del sistema y aplicar el procedimiento de seguridad establecido.
          .col-lg-5.d-flex.order-1.order-lg-1.mb-3.mb-lg-0
            figure.mb-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t4/img5.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") En todos los casos, las instalaciones eléctricas, hidráulicas y de gas deben incorporarse a un programa de mantenimiento preventivo.
      Separador
      //- Inicio Tema4.2
      .row
        #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.2 Comederos y bebederos
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-lg-12        
          .d-flex.flex-column.flex-lg-row.align-items-center.bg-color-6.p-4.rounded-4
            .flex-shrink-0.mb-3.mb-lg-0.pe-lg-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', style="width: 80px")
            .flex-grow-1.text-center.text-lg-start              
              p.mb-3 Los comederos y bebederos son elementos esenciales porque permiten garantizar el acceso de los animales al alimento y agua.
      p(data-aos="fade-left") Los criterios de selección, diseño y revisión de estos equipos se explican a continuación.
      //- Inicio Accordion 1
      .bg--img_03.mt-5
        .row.justify-content-center
          .col-lg-9
            AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta acordeonA")
              .row(titulo="Comederos")
                p.mb-4 Los comederos deben seleccionarse según el número de animales, sistema de alojamiento, etapa productiva, tipo de alimento y frecuencia de suministro. Deben ser resistentes, estables, fáciles de limpiar y fabricados con materiales que no representen riesgos para los animales. Su diseño debe reducir el desperdicio de alimento y evitar que este entre en contacto con heces, orina, agua o residuos. Entre los sistemas utilizados pueden encontrarse comederos tipo tolva, lineales o recipientes adaptados a las características del sistema de producción.
              .row(titulo="Bebederos")
                p.mb-4 Los bebederos deben garantizar el suministro permanente de agua limpia y segura. Pueden utilizarse sistemas de chupón, recipientes u otros dispositivos apropiados. Los sistemas automáticos pueden facilitar el suministro continuo y reducir el contacto del agua con contaminantes. Los bebederos deben ubicarse de manera que sean fácilmente accesibles y se mantengan alejados de fuentes directas de contaminación. Deben revisarse para detectar obstrucciones, fugas, suciedad, acumulación de sedimentos o fallas en el suministro. La limpieza y desinfección de los bebederos debe realizarse con una frecuencia definida de acuerdo con las condiciones de la explotación y el sistema utilizado.
          .col-lg-3.mb-5.mb-lg-0
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t4/img6.png", alt="").img400.m-auto
      //- Fin Accordion 1
      Separador
      //- Inicio Tema4.3
      .row
        #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.3 Equipos y herramientas
      .p-4.p-md-5.mb-5.bg-color-5
        .row.justify-content-center.align-items-lg-stretch.g-0(data-aos="fade-right")
          .col-lg-7.d-flex.flex-column.justify-content-center.p-3.p-md-4.order-2.order-lg-2
            p.mb-3 Los equipos y herramientas facilitan las actividades de alimentación, limpieza, mantenimiento, manejo de animales y acondicionamiento de las instalaciones. Entre los elementos utilizados pueden encontrarse:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Escobas y cepillos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Palas y rastrillos.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Recipientes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Mangueras.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Equipos de lavado.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Herramientas para reparación de estructuras.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Equipos para mantenimiento de redes.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Elementos para limpieza y desinfección.
              li.d-flex.mb-1
                i.fas.fa-arrow-right.me-2.mt-1
                span Transportadores o cajas para movilización de animales.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span Equipos de protección personal.
          .col-lg-5.d-flex.order-1.order-lg-1
            figure.mb-3.mb-lg-0.w-100.h-100.img-match-text
              img.w-100.h-100.rounded-3(
                src='@/assets/curso/temas/t4/img7.png',
                alt='',
                style="object-fit: cover;"
              )
      p(data-aos="fade-left") La selección de estos elementos debe considerar la actividad que se va a desarrollar, la frecuencia de uso, la cantidad de animales, la facilidad de limpieza, la resistencia, la disponibilidad y el costo.
      .row.align-items-stretch.justify-content-center.mb-5(data-aos="fade-right")
        .col-lg-9.d-flex.flex-column.mb-4.mb-lg-0
          .tarjeta.p-4.p-md-5.shadow.rounded-4.h-100.bg-color-7
            figure.mb-4
              img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
            p.mb-3 Para garantizar su adecuado uso y conservación, se deben tener en cuenta las siguientes recomendaciones:
            ul.lista-ul.mb-0.color-vinotinto-custom
              li.d-flex.mb-2
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Limpieza y organización:
                  |  mantener las herramientas limpias, organizadas y en buen estado.
              li.d-flex.mb-2
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Revisión de herramientas:
                  |  reparar o retirar aquellas que estén dañadas para evitar accidentes.
              li.d-flex.mb-2
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Almacenamiento:
                  |  limpiar los equipos después de su utilización y guardarlos en un lugar protegido, evitando dejarlos dentro de las áreas de alojamiento de los animales.
              li.d-flex.mb-0
                i.fas.fa-arrow-right.me-2.mt-1
                span
                  strong Higiene y desinfección:
                  |  prestar especial atención a los equipos que tengan contacto directo con los animales, el alimento o el agua.
        .col-lg-3.d-flex
          figure.mb-0.w-100.h-100(data-aos="zoom-in")
            img.w-100.h-100.rounded-4(
              src='@/assets/curso/temas/t4/img8.png',
              alt='',
              style="object-fit: cover;"
            )
      Separador
      //- Inicio Tema4.4
      .row
        #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.4 Capacidad, altura, ubicación y distribución de equipos
      p(data-aos="fade-left") La instalación de los equipos debe atender cuatro criterios complementarios.
      //- Inicio Tabs con imagen
      TabsB.color-primario.mb-4(data-aos="fade-right") 
        .p-4.py-md-5(titulo="Capacidad" icono="@/assets/curso/temas/t4/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Capacidad
              p La capacidad de los equipos debe corresponder al número de animales y a la etapa productiva. Una capacidad insuficiente puede generar competencia por alimento o agua, mientras que una capacidad excesiva puede aumentar costos y dificultar el manejo.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t4/tarjeta01_1.png', alt='')
        .p-4.py-md-5(titulo="Altura" icono="@/assets/curso/temas/t4/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Altura
              p La altura debe permitir que los animales accedan fácilmente al alimento y agua sin adoptar posiciones incómodas o realizar esfuerzos innecesarios.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t4/tarjeta01_2.png', alt='')
        .p-4.py-md-5(titulo="Ubicación" icono="@/assets/curso/temas/t4/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Ubicación
              p La ubicación debe facilitar el acceso de los animales y del trabajador. Los equipos deben permanecer firmes y evitar movimientos, volcamiento o desplazamientos que puedan ocasionar lesiones o pérdidas de alimento y agua.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t4/tarjeta01_3.png', alt='')
        .p-4.py-md-5(titulo="Distribución" icono="@/assets/curso/temas/t4/tab01_1.svg")
          .row.align-items-center.p-4
            .col-md-6.mb-4.mb-md-0
              h4 Distribución
              p La distribución debe permitir una adecuada circulación de los animales y facilitar la limpieza de las instalaciones.
            .col-md-6
              figure
                img(src='@/assets/curso/temas/t4/tarjeta01_4.png', alt='')
      //- Fin Tabs con imagen




</template>

<script>
export default {
  name: 'Tema4',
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
