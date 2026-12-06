<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario de gestión y adecuación de la unidad productiva cunícola',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la apropiación de conceptos sobre caracterización, diseño, equipos, mantenimiento, bioseguridad y contingencias en la unidad productiva cunícola.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Qué deben favorecer las instalaciones durante la lactancia?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La tranquilidad de la hembra y las crías.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La mezcla de grupos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El ruido constante.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La falta de inspección.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto: '¿Qué indica BPC en este componente?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Una certificación independiente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Una denominación pedagógica de las prácticas aplicadas a conejos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Un tipo de jaula.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Una norma de transporte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿Qué efecto tienen las temperaturas elevadas en los conejos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aumentan el crecimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Mejoran la reproducción.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Pueden disminuir el consumo de alimento y causar estrés térmico.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'No tienen efecto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: '¿Qué debe evitar la ventilación?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Renovar el aire.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Disminuir la humedad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Retirar gases.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Corrientes de aire directas sobre los animales.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto: '¿Qué terreno se recomienda para una unidad cunícola?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Uno sin problemas de inundación y con buen drenaje.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Uno con agua acumulada.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Uno de difícil acceso.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Uno junto a fuentes de contaminación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Para qué se diferencian las áreas de cuarentena y de aislamiento?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Para almacenar alimento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Para que animales de ingreso y animales enfermos no compartan riesgos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Para reducir costos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Para ubicar los equipos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Qué debe hacerse antes de ejecutar una construcción según el plano?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Comprar todos los animales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Iniciar sin revisar el terreno.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Comparar el plano con las condiciones reales del terreno.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Eliminar los drenajes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué criterio NO corresponde a los materiales de construcción?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Resistencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Facilidad de limpieza.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Durabilidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Superficies porosas difíciles de limpiar.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto: '¿Quién debe realizar las reparaciones eléctricas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Personas competentes con medidas de seguridad.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Cualquier operario.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Los visitantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Nadie; no requieren reparación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Qué debe hacerse ante una fuga de gas?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Continuar usando el sistema.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Suspender el uso y aplicar el procedimiento de seguridad.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Hacer una reparación improvisada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Encender una llama para localizarla.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿Qué riesgo genera un comedero con capacidad insuficiente?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Exceso de alimento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Mejor bienestar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Competencia por alimento.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Menor desperdicio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Qué garantiza un depósito de agua lleno?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El acceso de todos los animales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La calidad del agua.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La ausencia de biopelículas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Nada por sí solo, si los bebederos fallan.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto: '¿Qué alimento no debe suministrarse?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El que presenta moho o humedad excesiva.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El de vencimiento más lejano.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El almacenado sobre estibas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El formulado para la etapa.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Cuál es el orden correcto del saneamiento?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Desinfectar y luego limpiar.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Limpiar y luego desinfectar.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Solo desinfectar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Solo enjuagar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto: '¿Qué tipo de indicador es la pododermatitis?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Basado en la gestión.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Basado en los recursos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Basado en los animales.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Basado en el transporte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Qué debe priorizar el control de plagas?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Productos químicos desde el inicio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La quema de residuos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El abandono de cadáveres.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Barreras físicas, orden, limpieza y manejo de residuos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto: '¿Dónde no deben abandonarse los cadáveres?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'En fuentes de agua y terrenos abiertos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'En el procedimiento documentado de disposición.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'En el sitio autorizado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'En recipientes de manejo sanitario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto: '¿Qué norma establece el marco del SG-SST en Colombia?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ley 84 de 1989.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Decreto 1072 de 2015.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Resolución 205 de 2022.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Decreto 2113 de 2017.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto: 'Ante un incendio, ¿cuál es la prioridad?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Salvar los equipos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Movilizar todos los animales sin importar el riesgo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La seguridad de las personas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Proteger el alimento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué animales se priorizan en una contingencia por falta de agua?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los machos adultos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Los animales de engorde.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Los animales en cuarentena.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Los gazapos y las hembras lactantes.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
