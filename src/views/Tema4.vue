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

      Separador
      //- Inicio Tema4.2
      .row
        #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.2 Comederos y bebederos

      Separador
      //- Inicio Tema4.3
      .row
        #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.3 Equipos y herramientas

      Separador
      //- Inicio Tema4.4
      .row
        #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.4 Capacidad, altura, ubicación y distribución de equipos

      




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
