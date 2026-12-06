<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      .row.align-items-center.justify-content-center(data-aos="fade-right")
          .col-lg-7.mb-4.mb-lg-0
            .tarjeta.p-4.p-md-5.shadow.rounded-4.mb-4.bg-color-2
              figure.mb-4
                img(src='@/assets/curso/temas/bg/icono-tarjetas.svg', alt='', style="width: 72px;")
              p.text-white.mb-0 La adecuación de una unidad cunícola requiere relacionar las necesidades de los conejos con el clima, el sistema de alojamiento y los recursos disponibles. Este componente desarrolla criterios para planificar espacios, seleccionar equipos y mantener las instalaciones. También aborda el manejo del agua y del alimento, la higiene, la bioseguridad, los residuos, la seguridad laboral y la respuesta ante contingencias. El propósito es fundamentar las decisiones y comprobar su funcionamiento mediante procedimientos y registros.
            p.mb-0 El contenido distingue la planificación y el diseño de las tareas de operación, mantenimiento y control. Esta organización permite identificar qué debe definirse antes de construir, qué debe comprobarse durante la rutina y cómo actuar cuando una falla compromete a los animales o a las personas.
          .col-lg-5
            figure(data-aos="zoom-in")
              img(src='@/assets/curso/temas/intro/img1.svg', alt='', style="width: 100%;")  

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
