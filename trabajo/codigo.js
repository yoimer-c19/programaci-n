const { createApp, ref, computed } = Vue

  createApp({
    setup() {
       const vhora = ref('0')
       const nhoras = ref('0')

       const salud = ref('0')
       const pension = ref('0')
       const icbf = ref('0')


        const salarioBasico = computed(() => {
        return vhora.value * nhoras.value
        })

         const dedu_salud = computed(() => {
          return salarioBasico.value * (salud.value/100)

          
        })
      
          const dedu_pension = computed(() => {
          return salarioBasico.value * (pension.value/100)
        })

          const dedu_icbf = computed(() => {
          return salarioBasico.value * (icbf.value/100)
        })
          const Total = computed(() => {
          return dedu_pension.value+dedu_icbf.value+dedu_salud.value
        })
      return {
       vhora,
       nhoras,
       salarioBasico,
       salud,
       pension,
       icbf,
       dedu_salud,
       dedu_pension,
       dedu_icbf,
       Total,
      }
    }
  }).mount('#app1')