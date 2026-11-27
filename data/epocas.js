export const EPOCAS = [
  {
    id: 'egipto',
    titulo: 'Antiguo Egipto',
    subtitulo: 'Secretos de las pirámides y el río Nilo',
    icono: 'mdi-pyramid',
    color: '#D97706',
    medallaNombre: 'Explorador del Nilo',
    medallaIcono: 'mdi-eye-outline',
    guia: 'Kemi, el gato escriba',
    retos: [
      {
        id: 'egipto-1',
        historia: '¡Hola, viajero! Estamos frente al gran río Nilo. Necesitamos llevar bloques pesados de piedra hasta la obra de la pirámide antes de que caiga la noche.',
        pregunta: '¿Cuál es la mejor forma de transportar las piedras usando la tecnología de esta época?',
        opciones: [
          {
            texto: 'Usar trineos de madera sobre arena húmeda y barcos por el río',
            correcta: true,
            feedback: '¡Exacto! Mojar la arena reducía la fricción del trineo y el río Nilo era la autopista principal de los egipcios.'
          },
          {
            texto: 'Cargarlas en camiones de vapor',
            correcta: false,
            feedback: '¡Casi! Los motores de vapor aún no existían en el Antiguo Egipto. Piensa en cómo aprovechar el agua del río y la madera.'
          },
          {
            texto: 'Empujarlas sin nada debajo sobre la arena seca',
            correcta: false,
            feedback: 'La arena seca frena muchísimo el peso y el trineo se hundiría. ¡Intenta otra estrategia!'
          }
        ]
      },
      {
        id: 'egipto-2',
        historia: 'Llegamos al templo. El faraón quiere dejar un mensaje grabado en piedra para que las futuras generaciones recuerden esta cosecha.',
        pregunta: '¿Qué sistema de escritura debemos usar en los muros del templo?',
        opciones: [
          {
            texto: 'Jeroglíficos tallados con símbolos y figuras',
            correcta: true,
            feedback: '¡Brillante! Los jeroglíficos combinaban dibujos de animales, objetos y sonidos para contar historias sagradas.'
          },
          {
            texto: 'Enviar un correo electrónico al escriba real',
            correcta: false,
            feedback: 'Aquí no hay internet ni computadores. Los escribas usaban cinceles, pinceles de junco y papiros.'
          }
        ]
      }
    ]
  },
  {
    id: 'independencia',
    titulo: 'La Independencia',
    subtitulo: 'El grito de libertad y los caminos de los Andes',
    icono: 'mdi-flag-variant',
    color: '#1D4ED8',
    medallaNombre: 'Cronista Libertador',
    medallaIcono: 'mdi-feather',
    guia: 'Simón, el mensajero',
    retos: [
      {
        id: 'indep-1',
        historia: 'Estamos en 1810. Las noticias tardan semanas en viajar entre ciudades porque no existen teléfonos ni carreteras pavimentadas.',
        pregunta: '¿Cómo enviamos un mensaje urgente desde Santa Fe hasta otras provincias?',
        opciones: [
          {
            texto: 'Con un jinete mensajero a caballo por los caminos reales',
            correcta: true,
            feedback: '¡Muy bien! Los chasquis y jinetes relevaban caballos en las posadas para llevar cartas importantes lo más rápido posible.'
          },
          {
            texto: 'Publicando un aviso en la radio local',
            correcta: false,
            feedback: 'La radio se inventó más de cien años después. En 1810 todo dependía de cartas escritas a mano.'
          }
        ]
      },
      {
        id: 'indep-2',
        historia: 'El ejército libertador debe cruzar el páramo de Pisba. Hace un frío intenso y el viento helado golpea la montaña.',
        pregunta: '¿Qué prenda tradicional es vital para proteger a los soldados del frío andino?',
        opciones: [
          {
            texto: 'Ruanas de lana tejidas por los habitantes de la región',
            correcta: true,
            feedback: '¡Correcto! La lana de oveja conserva el calor incluso con humedad y salvó muchas vidas en el cruce de los Andes.'
          },
          {
            texto: 'Camisetas ligeras de algodón',
            correcta: false,
            feedback: 'En el páramo la temperatura baja cerca de cero grados. Se necesita abrigo grueso de lana.'
          }
        ]
      }
    ]
  }
]