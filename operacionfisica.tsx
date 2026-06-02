import React, { useState, useEffect } from 'react';
import { Rocket, Star, Shield, Zap, Clock, AlertTriangle, CheckCircle, XCircle, Lock, Eye, Map, ArrowRight } from 'lucide-react';

// --- DATA: MISSIONS & QUESTIONS (40 Questions Total) ---
const MISSIONS = [
  {
    id: 'm1',
    title: 'Velocitron',
    topic: 'MRU',
    description: 'El planeta donde todo viaja a velocidad constante. Recupera el Núcleo del Movimiento.',
    color: 'from-blue-500 to-cyan-500',
    questions: [
      {
        id: 'q1_1', type: 'mcq', difficulty: 'easy',
        text: 'En el Movimiento Rectilíneo Uniforme (MRU), ¿qué característica principal tiene la velocidad?',
        options: [
          { text: 'Aumenta constantemente', isCorrect: false },
          { text: 'Se mantiene constante', isCorrect: true },
          { text: 'Disminuye poco a poco', isCorrect: false },
          { text: 'Depende de la masa del objeto', isCorrect: false }
        ],
        hint: 'Piensa en la palabra "Uniforme".',
        explanation: 'En el MRU la velocidad no cambia, es constante en magnitud y dirección porque la aceleración es nula.', concept: 'Características del MRU'
      },
      {
        id: 'q1_2', type: 'mcq', difficulty: 'medium',
        text: 'Una sonda espacial viaja a velocidad constante de 300,000 km/s. ¿Qué distancia recorrerá en 5 segundos?',
        options: [
          { text: '1,500,000 km', isCorrect: true },
          { text: '60,000 km', isCorrect: false },
          { text: '300,005 km', isCorrect: false },
          { text: '150,000 km', isCorrect: false }
        ],
        hint: 'Usa la fórmula: Distancia = Velocidad × Tiempo',
        explanation: 'd = v * t -> 300,000 km/s * 5 s = 1,500,000 km.', concept: 'Cálculo de Distancia (MRU)'
      },
      {
        id: 'q1_3', type: 'tf', difficulty: 'easy',
        text: 'Verdadero o Falso: En una gráfica de Posición contra Tiempo (x-t) de un MRU, la línea resultante es una curva inclinada.',
        options: [
          { text: 'Verdadero', isCorrect: false },
          { text: 'Falso', isCorrect: true }
        ],
        hint: 'Si avanzas lo mismo en cada segundo de forma constante, ¿cómo cambia la posición en la gráfica?',
        explanation: 'Es Falso. En un MRU, la gráfica de posición contra tiempo es siempre una línea recta inclinada cuya pendiente es la velocidad.', concept: 'Gráficas de Posición MRU'
      },
      {
        id: 'q1_4', type: 'mcq', difficulty: 'hard',
        text: 'Identifica el error en la bitácora del rover: "El explorador mantuvo un MRU durante 10 minutos, experimentando una aceleración constante de 2 m/s² para evitar un abismo".',
        options: [
          { text: 'El tiempo de análisis debe medirse en horas obligatoriamente.', isCorrect: false },
          { text: 'Los rovers automatizados no pueden esquivar obstáculos.', isCorrect: false },
          { text: 'Si tiene aceleración, el movimiento ya no es un MRU.', isCorrect: true },
          { text: 'La aceleración debió haber sido de signo negativo.', isCorrect: false }
        ],
        hint: 'Analiza qué significa tener aceleración en física.',
        explanation: 'El MRU por definición no tiene aceleración (a = 0). Si acelera, se convierte en MRUA o movimiento variado.', concept: 'Aceleración nula en MRU'
      },
      {
        id: 'q1_5', type: 'mcq', difficulty: 'medium',
        text: 'Si una nave recorre 120 metros en un tiempo de 4 segundos a velocidad constante, ¿cuál es su rapidez?',
        options: [
          { text: '30 m/s', isCorrect: true },
          { text: '480 m/s', isCorrect: false },
          { text: '0.03 m/s', isCorrect: false },
          { text: '16 m/s', isCorrect: false }
        ],
        hint: 'Rapidez = Distancia / Tiempo.',
        explanation: 'v = d/t -> 120 m / 4 s = 30 m/s.', concept: 'Cálculo de Rapidez'
      }
    ]
  },
  {
    id: 'm2',
    title: 'Acceleron',
    topic: 'MRUA',
    description: 'Aquí los objetos cambian su velocidad de manera constante. Estabiliza el Núcleo de Aceleración.',
    color: 'from-orange-500 to-red-600',
    questions: [
      {
        id: 'q2_1', type: 'mcq', difficulty: 'easy',
        text: '¿Qué es la aceleración en el ámbito de la física?',
        options: [
          { text: 'La velocidad máxima a la que se puede desplazar un móvil.', isCorrect: false },
          { text: 'El cambio de la velocidad en un intervalo de tiempo.', isCorrect: true },
          { text: 'La inercia que mantiene a un cuerpo en movimiento.', isCorrect: false },
          { text: 'La fuerza de empuje inicial.', isCorrect: false }
        ],
        hint: 'Cuando pisas el acelerador de un auto, ¿qué cambia instantáneamente?',
        explanation: 'La aceleración es el cambio de velocidad (magnitud, dirección o ambas) por unidad de tiempo.', concept: 'Concepto de Aceleración'
      },
      {
        id: 'q2_2', type: 'mcq', difficulty: 'medium',
        text: 'Un cohete parte del reposo y en 4 segundos alcanza una velocidad de 40 m/s. ¿Cuál fue su aceleración constante?',
        options: [
          { text: '160 m/s²', isCorrect: false },
          { text: '4 m/s²', isCorrect: false },
          { text: '10 m/s²', isCorrect: true },
          { text: '36 m/s²', isCorrect: false }
        ],
        hint: 'Aceleración = (Velocidad final - Velocidad inicial) / Tiempo',
        explanation: 'a = (40 m/s - 0 m/s) / 4 s = 10 m/s².', concept: 'Cálculo de Aceleración'
      },
      {
        id: 'q2_3', type: 'tf', difficulty: 'medium',
        text: 'Verdadero o Falso: Si un vehículo espacial desacelera progresivamente para frenar, su aceleración se representa con un signo negativo.',
        options: [
          { text: 'Verdadero', isCorrect: true },
          { text: 'Falso', isCorrect: false }
        ],
        hint: 'Si la velocidad final es menor que la velocidad inicial, la resta en la fórmula dará un valor menor a cero.',
        explanation: 'Verdadero. Una disminución de la velocidad (desaceleración) se expresa como una aceleración negativa respecto al sentido del movimiento.', concept: 'Desaceleración'
      },
      {
        id: 'q2_4', type: 'mcq', difficulty: 'hard',
        text: 'Si una moto viaja a 20 m/s y acelera a razón constante de 2 m/s² durante 3 segundos, ¿cuál será su velocidad final al terminar ese tiempo?',
        options: [
          { text: '26 m/s', isCorrect: true },
          { text: '6 m/s', isCorrect: false },
          { text: '60 m/s', isCorrect: false },
          { text: '22 m/s', isCorrect: false }
        ],
        hint: 'Vf = Vi + (a * t). Suma la aceleración acumulada a la velocidad que ya tenía.',
        explanation: 'Vf = 20 m/s + (2 m/s² * 3 s) = 20 + 6 = 26 m/s.', concept: 'Cálculo de Velocidad Final'
      },
      {
        id: 'q2_5', type: 'mcq', difficulty: 'easy',
        text: '¿En qué unidades del Sistema Internacional se mide la aceleración?',
        options: [
          { text: 'Metros por segundo (m/s)', isCorrect: false },
          { text: 'Metros por segundo al cuadrado (m/s²)', isCorrect: true },
          { text: 'Kilómetros por hora (km/h)', isCorrect: false },
          { text: 'Newtons (N)', isCorrect: false }
        ],
        hint: 'Es la tasa de cambio de la velocidad (m/s) por cada segundo (s).',
        explanation: 'La aceleración se expresa en m/s² porque mide cuántos metros por segundo cambia la velocidad cada segundo.', concept: 'Unidades de Aceleración'
      }
    ]
  },
  {
    id: 'm3',
    title: 'Gravitia',
    topic: 'Masa y Peso',
    description: 'Un planeta supermasivo. Diferencia masa de peso para rescatar el Núcleo Gravitacional.',
    color: 'from-purple-600 to-indigo-800',
    questions: [
      {
        id: 'q3_1', type: 'mcq', difficulty: 'easy',
        text: '¿Cuál es la diferencia principal entre los conceptos de masa y peso?',
        options: [
          { text: 'La masa y el peso son magnitudes equivalentes en cualquier lugar.', isCorrect: false },
          { text: 'La masa es la cantidad de materia; el peso es la fuerza de atracción gravitatoria.', isCorrect: true },
          { text: 'La masa se mide en Newtons y el peso se calcula en kilogramos.', isCorrect: false },
          { text: 'El peso se mantiene constante en todo el universo, mientras la masa cambia.', isCorrect: false }
        ],
        hint: '¿Cuál de los dos cambia si viajas a la Luna?',
        explanation: 'La masa es la cantidad de materia de un cuerpo (kg) y no cambia. El peso es la fuerza (N) resultante de la gravedad sobre la masa.', concept: 'Diferencia Masa y Peso'
      },
      {
        id: 'q3_2', type: 'mcq', difficulty: 'medium',
        text: 'Si un astronauta tiene una masa exacta de 70 kg en la Tierra, ¿cuál será su masa en la superficie de la Luna?',
        options: [
          { text: 'Mucho menor a 70 kg, casi cero.', isCorrect: false },
          { text: 'Exactamente 70 kg.', isCorrect: true },
          { text: 'Cero absoluto.', isCorrect: false },
          { text: 'Se multiplica por seis.', isCorrect: false }
        ],
        hint: 'La masa mide la cantidad de átomos del cuerpo del astronauta, ¿estos cambian de lugar?',
        explanation: 'La masa no varía con el cambio de gravedad. Lo que cambiará en la Luna es su peso, mas no su masa.', concept: 'Masa Invariable'
      },
      {
        id: 'q3_3', type: 'mcq', difficulty: 'medium',
        text: 'Aproximadamente, ¿cuánto pesa en la Tierra una caja de herramientas que tiene una masa de 10 kg? (Usa g = 9.8 m/s²)',
        options: [
          { text: '10 Newtons', isCorrect: false },
          { text: '9.8 Newtons', isCorrect: false },
          { text: '98 Newtons', isCorrect: true },
          { text: '100 Newtons', isCorrect: false }
        ],
        hint: 'Fórmula del peso: Peso (W) = masa (m) × gravedad (g).',
        explanation: 'W = 10 kg * 9.8 m/s² = 98 Newtons (N).', concept: 'Cálculo del Peso'
      },
      {
        id: 'q3_4', type: 'tf', difficulty: 'easy',
        text: 'Verdadero o Falso: La fuerza de gravedad es un fenómeno exclusivo de la atmósfera de la Tierra.',
        options: [
          { text: 'Verdadero', isCorrect: false },
          { text: 'Falso', isCorrect: true }
        ],
        hint: '¿Por qué la Luna se mantiene orbitando a nuestro planeta?',
        explanation: 'Falso. La gravedad es una fuerza de atracción universal de largo alcance entre todos los cuerpos con masa.', concept: 'Gravedad en el Cosmos'
      }
    ]
  },
  {
    id: 'm4',
    title: 'SkyFall',
    topic: 'Caída Libre / Tiro Vertical',
    description: 'Atmósfera sin fricción. Domina las caídas y los ascensos para recuperar el Núcleo de Altitud.',
    color: 'from-emerald-400 to-teal-700',
    questions: [
      {
        id: 'q4_1', type: 'mcq', difficulty: 'easy',
        text: 'Si dejamos caer una esfera metálica desde un puente, ¿cuál es su velocidad inicial (Vi) en el momento del soltarla?',
        options: [
          { text: '9.8 m/s', isCorrect: false },
          { text: '0 m/s', isCorrect: true },
          { text: 'Depende estrictamente de su masa', isCorrect: false },
          { text: 'La velocidad de la luz', isCorrect: false }
        ],
        hint: 'Si dejas caer el objeto, no le estás aplicando ningún empuje ni fuerza de lanzamiento.',
        explanation: 'Al soltar un objeto en caída libre desde el reposo, su velocidad inicial es siempre 0 m/s.', concept: 'Velocidad inicial en Caída Libre'
      },
      {
        id: 'q4_2', type: 'mcq', difficulty: 'medium',
        text: 'En una cámara al vacío (sin aire ni fricción), se deja caer una pluma de ave y un pesado martillo de hierro al mismo tiempo. ¿Cuál llegará al suelo primero?',
        options: [
          { text: 'El martillo, debido a que posee mayor masa.', isCorrect: false },
          { text: 'La pluma, ya que su forma es más ligera.', isCorrect: false },
          { text: 'Ambos caen y tocan el suelo exactamente al mismo tiempo.', isCorrect: true },
          { text: 'Flotan en el aire sin llegar a caer.', isCorrect: false }
        ],
        hint: '¿Qué frena la caída de la pluma en la Tierra de forma normal?',
        explanation: 'En ausencia de fricción por aire, la masa no influye en la caída. Todos los objetos caen con la misma aceleración gravitacional.', concept: 'Aceleración en el vacío'
      },
      {
        id: 'q4_3', type: 'mcq', difficulty: 'medium',
        text: 'Lanzas una pelota de tenis verticalmente hacia arriba. ¿Qué sucede con su velocidad instantánea al alcanzar el punto más alto de su trayectoria?',
        options: [
          { text: 'Alcanza su velocidad de lanzamiento máxima.', isCorrect: false },
          { text: 'Se reduce a cero por un instante.', isCorrect: true },
          { text: 'Se duplica gracias a la inercia.', isCorrect: false },
          { text: 'Se vuelve negativa de golpe.', isCorrect: false }
        ],
        hint: 'La pelota debe detener su movimiento ascendente para comenzar a caer.',
        explanation: 'En el punto de máxima altura de un tiro vertical, la velocidad se hace temporalmente cero (v = 0) antes de iniciar el descenso.', concept: 'Tiro Vertical - Altura Máxima'
      },
      {
        id: 'q4_4', type: 'tf', difficulty: 'hard',
        text: 'Verdadero o Falso: Mientras la pelota va subiendo en un tiro vertical, la aceleración de la gravedad actúa con sentido hacia arriba.',
        options: [
          { text: 'Verdadero', isCorrect: false },
          { text: 'Falso', isCorrect: true }
        ],
        hint: '¿En qué dirección jala la Tierra siempre a los objetos en sus proximidades?',
        explanation: 'Falso. La gravedad siempre tira hacia abajo (hacia el centro de la Tierra). Por eso frena al objeto mientras sube y lo acelera al bajar.', concept: 'Dirección de la Gravedad'
      }
    ]
  },
  {
    id: 'm5',
    title: 'Trajectory-X',
    topic: 'Tiro Parabólico',
    description: 'El planeta de los proyectiles. Calcula las curvas para encontrar el Núcleo Balístico.',
    color: 'from-pink-500 to-rose-700',
    questions: [
      {
        id: 'q5_1', type: 'mcq', difficulty: 'easy',
        text: 'El tiro parabólico es el resultado de la combinación de dos movimientos independientes. ¿Cuáles son?',
        options: [
          { text: 'Movimiento circular uniforme y rectilíneo acelerado.', isCorrect: false },
          { text: 'MRU en el eje horizontal y MRUA en el eje vertical (caída libre).', isCorrect: true },
          { text: 'MRUA constante en ambas direcciones simultáneamente.', isCorrect: false },
          { text: 'Tiro rectilíneo y oscilatorio.', isCorrect: false }
        ],
        hint: 'Avanza sin obstáculos horizontalmente mientras la gravedad lo jala verticalmente.',
        explanation: 'El tiro parabólico combina un avance horizontal constante (MRU) con una caída vertical bajo efecto de la gravedad (MRUA).', concept: 'Composición del Movimiento'
      },
      {
        id: 'q5_2', type: 'mcq', difficulty: 'medium',
        text: 'Durante un tiro parabólico ideal en el vacío, ¿cómo varía la componente de velocidad horizontal?',
        options: [
          { text: 'Aumenta linealmente a cada segundo.', isCorrect: false },
          { text: 'Disminuye progresivamente hasta hacerse cero en la mitad del viaje.', isCorrect: false },
          { text: 'Permanece constante durante toda la trayectoria.', isCorrect: true },
          { text: 'Depende del ángulo del lanzamiento y va desapareciendo.', isCorrect: false }
        ],
        hint: 'En el plano horizontal, ¿hay alguna fuerza que se oponga o acelere al proyectil en el vacío?',
        explanation: 'Como no hay fuerzas horizontales actuando, la velocidad en el eje X es un MRU y se mantiene constante.', concept: 'Velocidad Horizontal'
      },
      {
        id: 'q5_3', type: 'mcq', difficulty: 'hard',
        text: 'Si deseas lanzar un proyectil con la intención de lograr el máximo alcance horizontal posible, ¿qué ángulo de lanzamiento respecto al suelo es el óptimo?',
        options: [
          { text: '90 grados (Tiro vertical)', isCorrect: false },
          { text: '0 grados (Tiro rasante)', isCorrect: false },
          { text: '45 grados', isCorrect: true },
          { text: '60 grados', isCorrect: false }
        ],
        hint: 'Es un punto medio ideal entre la altura máxima lograda y el avance hacia adelante.',
        explanation: 'Matemáticamente, un ángulo de 45 grados maximiza el alcance horizontal para una misma velocidad inicial.', concept: 'Ángulo de Alcance Máximo'
      },
      {
        id: 'q5_4', type: 'tf', difficulty: 'medium',
        text: 'Verdadero o Falso: Una bala se suelta desde un metro de altura (caída libre), y al mismo tiempo otra idéntica es disparada de forma perfectamente horizontal desde esa misma altura. Ambas tocan el suelo al mismo tiempo.',
        options: [
          { text: 'Verdadero', isCorrect: true },
          { text: 'Falso', isCorrect: false }
        ],
        hint: 'La aceleración de la gravedad jala a ambas hacia el suelo con la misma intensidad vertical, sin importar su velocidad horizontal.',
        explanation: 'Verdadero. El movimiento en el eje vertical (Y) es independiente del eje horizontal (X). La gravedad actúa igual en ambas balas.', concept: 'Independencia de Movimientos'
      }
    ]
  },
  {
    id: 'm6',
    title: 'Energon',
    topic: 'Energía',
    description: 'El mundo de la transformación. Recupera el Núcleo Energético comprendiendo la conservación.',
    color: 'from-yellow-400 to-amber-600',
    questions: [
      {
        id: 'q6_1', type: 'mcq', difficulty: 'easy',
        text: '¿A qué llamamos Energía Cinética?',
        options: [
          { text: 'A la energía asociada al movimiento de los cuerpos.', isCorrect: true },
          { text: 'A la energía almacenada por un cuerpo a gran altura.', isCorrect: false },
          { text: 'A la energía interna que produce calor.', isCorrect: false },
          { text: 'A la energía eléctrica de un rayo.', isCorrect: false }
        ],
        hint: 'La palabra proviene del griego "Kinesis" que significa movimiento.',
        explanation: 'La energía cinética es la capacidad de realizar un trabajo debido al movimiento del cuerpo, depende de su masa y velocidad.', concept: 'Energía Cinética'
      },
      {
        id: 'q6_2', type: 'mcq', difficulty: 'medium',
        text: 'Si subes una pesada esfera de demolición hasta la parte alta de una grúa, ¿qué tipo de energía está acumulando principalmente?',
        options: [
          { text: 'Energía Cinética únicamente.', isCorrect: false },
          { text: 'Energía Potencial Gravitacional.', isCorrect: true },
          { text: 'Energía Eléctrica estática.', isCorrect: false },
          { text: 'Energía Térmica.', isCorrect: false }
        ],
        hint: 'Esta energía depende de su altura respecto al suelo firme.',
        explanation: 'La energía potencial gravitacional es energía almacenada por el cuerpo debido a su posición en un campo gravitatorio.', concept: 'Energía Potencial'
      },
      {
        id: 'q6_3', type: 'mcq', difficulty: 'hard',
        text: 'RETO INTEGRADOR: Un vagón de montaña rusa está detenido en la cima de la colina más alta antes de descender. En ese punto, ¿cómo es su distribución de energía?',
        options: [
          { text: 'Su energía es 100% cinética.', isCorrect: false },
          { text: 'Su energía potencial es máxima, y su energía cinética es mínima (cero).', isCorrect: true },
          { text: 'La energía mecánica total del sistema es cero.', isCorrect: false },
          { text: 'Su energía térmica es infinita.', isCorrect: false }
        ],
        hint: 'Tiene mucha altura pero velocidad nula por estar temporalmente inmóvil.',
        explanation: 'Al estar en el punto más alto sin velocidad, tiene el máximo valor de energía potencial y no tiene cinética.', concept: 'Distribución Energética'
      },
      {
        id: 'q6_4', type: 'mcq', difficulty: 'hard',
        text: 'RETO INTEGRADOR: Cuando el vagón de la montaña rusa desciende libremente por la pendiente y llega al punto más bajo del riel a toda velocidad...',
        options: [
          { text: 'Ha perdido toda su energía mecánica en el universo.', isCorrect: false },
          { text: 'Su energía potencial gravitacional se ha transformado en energía cinética.', isCorrect: true },
          { text: 'Su masa se multiplica para compensar la altura.', isCorrect: false },
          { text: 'La fuerza de gravedad ya no ejerce efecto sobre él.', isCorrect: false }
        ],
        hint: 'La altura disminuye, pero la rapidez aumenta al máximo.',
        explanation: 'En una caída libre o descenso ideal, la energía potencial gravitatoria disminuye al perder altura y se convierte en energía cinética.', concept: 'Conservación de la Energía'
      },
      {
        id: 'q6_5', type: 'tf', difficulty: 'easy',
        text: 'Verdadero o Falso: La energía en el universo se puede crear de la nada y destruirse bajo condiciones extremas.',
        options: [
          { text: 'Verdadero', isCorrect: false },
          { text: 'Falso', isCorrect: true }
        ],
        hint: 'Piensa en la ley de la conservación de la energía.',
        explanation: 'Falso. La ley de conservación establece que la energía no se crea ni se destruye, solo se transforma de una forma a otra.', concept: 'Ley de Conservación'
      }
    ]
  },
  {
    id: 'm7',
    title: 'Cosmos Prime',
    topic: 'Universo',
    description: 'En el vacío cósmico, las leyes a gran escala rigen. Captura el Núcleo Estelar.',
    color: 'from-indigo-900 to-purple-900',
    questions: [
      {
        id: 'q7_1', type: 'mcq', difficulty: 'easy',
        text: '¿Cuál es el objeto celeste central que domina nuestro Sistema Solar?',
        options: [
          { text: 'La Tierra', isCorrect: false },
          { text: 'La galaxia Vía Láctea', isCorrect: false },
          { text: 'El Sol', isCorrect: true },
          { text: 'La Luna', isCorrect: false }
        ],
        hint: 'Es la estrella más cercana a nosotros y provee luz y calor.',
        explanation: 'El Sol es la estrella central del Sistema Solar. Representa el 99.8% de su masa total.', concept: 'Sistema Solar'
      },
      {
        id: 'q7_2', type: 'mcq', difficulty: 'medium',
        text: '¿Cuál es el modelo científico sobre el origen y expansión inicial de nuestro universo más aceptado actualmente?',
        options: [
          { text: 'Teoría del Estado Estacionario', isCorrect: false },
          { text: 'Teoría del Big Bang', isCorrect: true },
          { text: 'Teoría de la Generación Espontánea', isCorrect: false },
          { text: 'Modelo Geocéntrico', isCorrect: false }
        ],
        hint: 'Significa "Gran Explosión" o gran expansión espacial.',
        explanation: 'La teoría del Big Bang explica cómo el universo comenzó expandiéndose desde un estado inicial extremadamente denso y caliente.', concept: 'Origen del Universo'
      },
      {
        id: 'q7_3', type: 'mcq', difficulty: 'medium',
        text: '¿Qué fuerza fundamental mantiene a la Tierra y los demás planetas describiendo órbitas elípticas alrededor del Sol?',
        options: [
          { text: 'Fuerza Magnética interestelar', isCorrect: false },
          { text: 'Fuerza Nuclear Débil', isCorrect: false },
          { text: 'Fuerza Gravitacional', isCorrect: true },
          { text: 'Fricción Cósmica', isCorrect: false }
        ],
        hint: 'Es una fuerza que atrae masas a distancia.',
        explanation: 'La gravedad solar curva la trayectoria lineal de los planetas, confinándolos a órbitas cerradas estables.', concept: 'Fuerza de Atracción Gravitacional'
      },
      {
        id: 'q7_4', type: 'tf', difficulty: 'easy',
        text: 'Verdadero o Falso: Un "Año Luz" es una unidad que se utiliza para medir lapsos de tiempo extremadamente largos en la astronomía.',
        options: [
          { text: 'Verdadero', isCorrect: false },
          { text: 'Falso', isCorrect: true }
        ],
        hint: 'Piensa en el término "Luz" y su velocidad de propagación.',
        explanation: 'Falso. El Año Luz mide distancia (es la distancia que la luz recorre en un año terrestre, unos 9.46 billones de kilómetros).', concept: 'Distancias Astronómicas'
      },
      {
        id: 'q7_5', type: 'mcq', difficulty: 'medium',
        text: '¿Cuál de los siguientes es el planeta más grande y masivo de nuestro Sistema Solar?',
        options: [
          { text: 'Júpiter', isCorrect: true },
          { text: 'Saturno', isCorrect: false },
          { text: 'Neptuno', isCorrect: false },
          { text: 'La Tierra', isCorrect: false }
        ],
        hint: 'Es un gigante gaseoso famoso por su Gran Mancha Roja.',
        explanation: 'Júpiter es, por mucho, el planeta con mayor masa de nuestro sistema, más de dos veces la masa de todos los demás planetas combinados.', concept: 'Planetas del Sistema Solar'
      }
    ]
  },
  {
    id: 'm8',
    title: 'Electro City',
    topic: 'Circuitos',
    description: 'Una metrópolis apagada. Reconecta los sistemas eléctricos y toma el Núcleo de Electrones.',
    color: 'from-yellow-200 to-yellow-500',
    questions: [
      {
        id: 'q8_1', type: 'mcq', difficulty: 'easy',
        text: '¿Cuál es la fórmula matemática que define la Ley de Ohm?',
        options: [
          { text: 'V = I × R (Voltaje = Intensidad × Resistencia)', isCorrect: true },
          { text: 'F = m × a (Fuerza = Masa × Aceleración)', isCorrect: false },
          { text: 'P = m × g (Peso = Masa × Gravedad)', isCorrect: false },
          { text: 'R = V × I', isCorrect: false }
        ],
        hint: 'Recuerda el clásico triángulo mnemotécnico de la ley (V arriba, I y R abajo).',
        explanation: 'La Ley de Ohm establece la proporcionalidad directa de la corriente con el voltaje e inversa con la resistencia.', concept: 'Ley de Ohm'
      },
      {
        id: 'q8_2', type: 'mcq', difficulty: 'medium',
        text: 'En una guirnalda decorativa antigua de luces navideñas, un foco se quema y TODA la serie se apaga por completo. ¿De qué circuito se trata?',
        options: [
          { text: 'Circuito en Paralelo', isCorrect: false },
          { text: 'Circuito en Serie', isCorrect: true },
          { text: 'Circuito Mixto', isCorrect: false },
          { text: 'Circuito de Inducción', isCorrect: false }
        ],
        hint: 'Los electrones tienen un único sendero continuo para fluir.',
        explanation: 'En un circuito en serie, todos los componentes forman un único lazo. Si uno falla, se interrumpe el flujo de corriente eléctrica total.', concept: 'Circuito en Serie'
      },
      {
        id: 'q8_3', type: 'mcq', difficulty: 'medium',
        text: '¿Qué tipo de circuito se usa en las instalaciones eléctricas residenciales para asegurar que apagar un foco no apague los demás aparatos de la casa?',
        options: [
          { text: 'Circuito en Paralelo', isCorrect: true },
          { text: 'Circuito en Serie', isCorrect: false },
          { text: 'Circuito Lineal', isCorrect: false },
          { text: 'Circuito Alterno', isCorrect: false }
        ],
        hint: 'Cada dispositivo eléctrico tiene su propia conexión independiente con la fuente de energía.',
        explanation: 'El circuito en paralelo proporciona múltiples trayectos ramificados, manteniendo el voltaje constante en cada uno de ellos.', concept: 'Circuito en Paralelo'
      },
      {
        id: 'q8_4', type: 'mcq', difficulty: 'hard',
        text: 'Si conectas consecutivamente dos resistencias idénticas de 5 Ohms en un circuito en SERIE, ¿cuál es el valor de la resistencia equivalente resultante?',
        options: [
          { text: '2.5 Ohms', isCorrect: false },
          { text: '0 Ohms', isCorrect: false },
          { text: '10 Ohms', isCorrect: true },
          { text: '25 Ohms', isCorrect: false }
        ],
        hint: 'En los arreglos en serie, los obstáculos para el paso de la corriente se van sumando uno tras otro de forma matemática directa.',
        explanation: 'Req = R1 + R2 -> 5 Ω + 5 Ω = 10 Ω.', concept: 'Resistencia Equivalente Serie'
      }
    ]
  },
  {
    id: 'm9',
    title: 'Confrontación con PHYS-X',
    topic: 'Todos los Temas',
    description: 'La IA renegada PHYS-X protege el Código Fuente de la Física. ¡Aplica todo lo aprendido!',
    color: 'from-gray-800 to-black',
    questions: [
      {
        id: 'q9_1', type: 'mcq', difficulty: 'hard',
        text: 'Fuerza: De acuerdo con la Segunda Ley de Newton, ¿qué fuerza neta debes aplicar sobre un bloque de 50 kg para acelerarlo a 2 m/s²?',
        options: [
          { text: '50 Newtons', isCorrect: false },
          { text: '25 Newtons', isCorrect: false },
          { text: '100 Newtons', isCorrect: true },
          { text: '10 Newtons', isCorrect: false }
        ],
        hint: 'Fórmula básica de dinámica: Fuerza = Masa × Aceleración (F = m × a).',
        explanation: 'F = 50 kg * 2 m/s² = 100 N.', concept: 'Segunda Ley de Newton'
      },
      {
        id: 'q9_2', type: 'mcq', difficulty: 'hard',
        text: 'Caída Libre + Energía: Justo en el milisegundo previo a que un objeto que cae libremente desde gran altura colisione contra el suelo...',
        options: [
          { text: 'Su energía potencial es del 100%.', isCorrect: false },
          { text: 'Su energía cinética es máxima y su potencial es prácticamente nula.', isCorrect: true },
          { text: 'Su energía mecánica total es igual a cero.', isCorrect: false },
          { text: 'Su aceleración gravitatoria se vuelve instantáneamente cero.', isCorrect: false }
        ],
        hint: 'Ha perdido casi toda su elevación original, transformándola por completo en velocidad.',
        explanation: 'Toda la energía potencial inicial debido a la altura se convierte en energía cinética en el punto más bajo (Conservación).', concept: 'Conservación en Caída Libre'
      },
      {
        id: 'q9_3', type: 'mcq', difficulty: 'hard',
        text: 'MRU vs MRUA: ¿Cuál de las siguientes opciones define mejor la discrepancia fundamental entre ambos tipos de movimiento?',
        options: [
          { text: 'El MRU ocurre únicamente en distancias muy cortas y en línea recta.', isCorrect: false },
          { text: 'En el MRU la aceleración es nula; en el MRUA la aceleración es constante y distinta de cero.', isCorrect: true },
          { text: 'El MRU se ve afectado directamente por la gravedad del planeta.', isCorrect: false },
          { text: 'No existe ninguna diferencia medible en condiciones de laboratorio.', isCorrect: false }
        ],
        hint: 'Enfoque de la velocidad: en uno no cambia jamás y en el otro va variando uniformemente.',
        explanation: 'En el MRU la velocidad es constante (aceleración 0). En el MRUA, la velocidad cambia a un ritmo constante (aceleración constante).', concept: 'Análisis Cinético'
      },
      {
        id: 'q9_4', type: 'mcq', difficulty: 'hard',
        text: 'Gravedad: Si la distancia que separa a dos planetas en el espacio se duplicara repentinamente, ¿qué pasaría con la fuerza gravitatoria entre ellos?',
        options: [
          { text: 'Se duplicará su valor.', isCorrect: false },
          { text: 'Permanecerá inalterada.', isCorrect: false },
          { text: 'Se reducirá a la mitad.', isCorrect: false },
          { text: 'Se reducirá a la cuarta parte de la fuerza original.', isCorrect: true }
        ],
        hint: 'La ley de gravitación universal indica que la fuerza es inversamente proporcional al cuadrado de la distancia (d²).',
        explanation: 'Al duplicar la distancia d, el factor en el denominador se vuelve (2d)² = 4d², lo que disminuye la fuerza gravitacional a 1/4.', concept: 'Gravitación Universal'
      },
      {
        id: 'q9_5', type: 'mcq', difficulty: 'hard',
        text: 'Tiro Parabólico: En el punto de máxima altura de un proyectil disparado diagonalmente, ¿su velocidad instantánea total es nula?',
        options: [
          { text: 'Sí, porque se detiene por completo en el plano cartesiano.', isCorrect: false },
          { text: 'No, porque aunque la velocidad vertical (Vy) es cero, conserva intacta su componente horizontal (Vx).', isCorrect: true },
          { text: 'Depende de la resistencia hidrodinámica del proyectil.', isCorrect: false },
          { text: 'No, la velocidad vertical sigue creciendo de forma ininterrumpida.', isCorrect: false }
        ],
        hint: 'A pesar de no seguir subiendo, el proyectil continúa trasladándose hacia adelante.',
        explanation: 'En el punto más alto Vy = 0 m/s, pero Vx sigue siendo constante e igual a su velocidad inicial horizontal.', concept: 'Vértice del Tiro Parabólico'
      },
      {
        id: 'q9_6', type: 'mcq', difficulty: 'hard',
        text: 'Energía + Circuitos: Un foco consume 100 Joules de energía eléctrica, de los cuales emite 10 Joules de energía lumínica y disipa 90 Joules en forma de calor. ¿Se viola la conservación?',
        options: [
          { text: 'Sí, se perdió energía irrecuperable.', isCorrect: false },
          { text: 'No, la energía de entrada es igual a la suma de las de salida (10 + 90 = 100 J). Se ha transformado.', isCorrect: true },
          { text: 'Sí, toda la corriente debió convertirse en luz visible.', isCorrect: false },
          { text: 'La energía eléctrica no califica bajo leyes termodinámicas.', isCorrect: false }
        ],
        hint: 'Compara matemáticamente la entrada total de energía contra la sumatoria final de sus diferentes manifestaciones.',
        explanation: 'La energía útil (luz) y la no deseada (calor) suman exactamente los 100 Joules suministrados de forma inicial.', concept: 'Termodinámica de la Luz'
      },
      {
        id: 'q9_7', type: 'mcq', difficulty: 'hard',
        text: 'Conservación Mecánica: Si la Energía Mecánica de un ave marina en pleno vuelo es de 500 Joules, y su energía potencial es de 200 Joules, ¿cuánta Energía Cinética posee?',
        options: [
          { text: '700 Joules', isCorrect: false },
          { text: '300 Joules', isCorrect: true },
          { text: '0 Joules', isCorrect: false },
          { text: '500 Joules', isCorrect: false }
        ],
        hint: 'Fórmula fundamental: Energía Mecánica total = Energía Cinética + Energía Potencial.',
        explanation: 'Ec = Em - Ep -> 500 J - 200 J = 300 Joules.', concept: 'Energía Mecánica Total'
      }
    ]
  }
];

const TOTAL_QUESTIONS_COUNT = MISSIONS.reduce((acc, m) => acc + m.questions.length, 0);
// Max achievable base score: 100 points per question + 10 points quick bonus per question + 50 points flawless bonus per mission.
const MAX_POSSIBLE_POINTS = (TOTAL_QUESTIONS_COUNT * 110) + (MISSIONS.length * 50);

export default function App() {
  // Game States: start, intro, map, playing, results
  const [gameState, setGameState] = useState('start');
  const [currentMissionIdx, setCurrentMissionIdx] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  
  // Scoring & Stats
  const [score, setScore] = useState(0);
  const [globalTime, setGlobalTime] = useState(0);
  const [questionTime, setQuestionTime] = useState(0);
  const [attemptsOnCurrent, setAttemptsOnCurrent] = useState(0);
  const [errorsInCurrentMission, setErrorsInCurrentMission] = useState(0);
  const [hintUsed, setHintUsed] = useState(false);
  const [stats, setStats] = useState({
    correct: 0,
    incorrect: 0,
    totalAttempts: 0,
    fastAnswers: 0,
    flawlessMissions: 0,
    topicMastery: {} // { 'MRU': { right: 0, wrong: 0 } }
  });

  // Current UI State
  const [feedback, setFeedback] = useState(null); 
  const [showTeacherPanel, setShowTeacherPanel] = useState(false);

  // Timers
  useEffect(() => {
    let timerId;
    if (gameState === 'playing') {
      timerId = setInterval(() => {
        setGlobalTime(prev => prev + 1);
        setQuestionTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [gameState]);

  const startGame = () => setGameState('intro');
  const skipIntro = () => {
    initTopicStats();
    setGameState('map');
  };

  const initTopicStats = () => {
    const topics = {};
    MISSIONS.forEach(m => {
      topics[m.topic] = { right: 0, wrong: 0 };
    });
    setStats(prev => ({ ...prev, topicMastery: topics }));
  };

  const startMission = (index) => {
    setCurrentMissionIdx(index);
    setCurrentQuestionIdx(0);
    setErrorsInCurrentMission(0);
    resetQuestionState();
    setGameState('playing');
  };

  const resetQuestionState = () => {
    setQuestionTime(0);
    setAttemptsOnCurrent(0);
    setHintUsed(false);
    setFeedback(null);
  };

  const handleAnswer = (optionIndex, isCorrect) => {
    const currentMission = MISSIONS[currentMissionIdx];
    const currentQuestion = currentMission.questions[currentQuestionIdx];
    const topic = currentMission.topic;
    
    setStats(prev => ({
      ...prev,
      totalAttempts: prev.totalAttempts + 1
    }));

    if (isCorrect) {
      let pointsEarned = 0;
      let fastBonus = 0;
      
      // Attempt scoring
      if (attemptsOnCurrent === 0) pointsEarned = 100;
      else if (attemptsOnCurrent === 1) pointsEarned = 70;
      else pointsEarned = 40;

      // Penalties & Bonuses
      if (hintUsed) pointsEarned -= 20;
      if (questionTime < 10) {
        fastBonus = 10;
        pointsEarned += 10;
        setStats(prev => ({ ...prev, fastAnswers: prev.fastAnswers + 1 }));
      }

      setScore(prev => prev + pointsEarned);
      setStats(prev => ({
        ...prev,
        correct: prev.correct + 1,
        topicMastery: {
          ...prev.topicMastery,
          [topic]: { ...prev.topicMastery[topic], right: prev.topicMastery[topic].right + 1 }
        }
      }));

      setFeedback({
        isCorrect: true,
        pointsEarned,
        fastBonus,
        explanation: currentQuestion.explanation,
        concept: currentQuestion.concept
      });

    } else {
      // Incorrect
      setAttemptsOnCurrent(prev => prev + 1);
      setErrorsInCurrentMission(prev => prev + 1);
      setStats(prev => ({
        ...prev,
        incorrect: prev.incorrect + 1,
        topicMastery: {
          ...prev.topicMastery,
          [topic]: { ...prev.topicMastery[topic], wrong: prev.topicMastery[topic].wrong + 1 }
        }
      }));

      setFeedback({
        isCorrect: false,
        pointsEarned: 0,
        explanation: "¡Respuesta incorrecta! Vuelve a intentarlo.",
        concept: ""
      });
      // Hide feedback after short delay so they can try again
      setTimeout(() => setFeedback(null), 1500);
    }
  };

  const nextQuestion = () => {
    const currentMission = MISSIONS[currentMissionIdx];
    if (currentQuestionIdx < currentMission.questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      resetQuestionState();
    } else {
      // Mission Complete
      handleMissionComplete();
    }
  };

  const handleMissionComplete = () => {
    let bonus = 0;
    if (errorsInCurrentMission === 0) {
      bonus = 50;
      setScore(prev => prev + bonus);
      setStats(prev => ({ ...prev, flawlessMissions: prev.flawlessMissions + 1 }));
    }
    
    setFeedback({
      isMissionComplete: true,
      flawlessBonus: bonus
    });
  };

  const returnToMapOrFinish = () => {
    if (currentMissionIdx === MISSIONS.length - 1) {
      setGameState('results');
    } else {
      setCurrentMissionIdx(prev => prev + 1);
      setGameState('map');
    }
    setFeedback(null);
  };

  const useHint = () => {
    if (!hintUsed) setHintUsed(true);
  };

  // --- RENDER HELPERS ---
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const getRank = () => {
    const percentage = (score / MAX_POSSIBLE_POINTS) * 100;
    if (percentage >= 90) return { title: 'Guardián del Universo', color: 'text-yellow-400', percentage: percentage.toFixed(1) };
    if (percentage >= 85) return { title: 'Maestro de la Física', color: 'text-purple-400', percentage: percentage.toFixed(1) };
    if (percentage >= 75) return { title: 'Científico Interplanetario', color: 'text-blue-400', percentage: percentage.toFixed(1) };
    if (percentage >= 60) return { title: 'Explorador Espacial', color: 'text-green-400', percentage: percentage.toFixed(1) };
    return { title: 'Cadete Científico', color: 'text-slate-400', percentage: percentage.toFixed(1) };
  };

  // --- SCREENS ---
  const renderStartScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6 relative overflow-hidden">
      {/* Background stars effect */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="z-10 text-center max-w-2xl">
        <Rocket className="w-24 h-24 mx-auto text-cyan-400 mb-6 animate-bounce" />
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-4 tracking-tighter">
          OPERACIÓN: <br/>RECUPERAR LA FÍSICA
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 mb-10">
          La entidad PHYS-X ha borrado las leyes del universo. Eres la última esperanza de la ciencia.
        </p>
        <button 
          onClick={startGame}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-10 rounded-full text-xl md:text-2xl transition transform hover:scale-105 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
        >
          INICIAR MISIÓN
        </button>
      </div>
    </div>
  );

  const renderIntro = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-green-400 p-8 font-mono">
      <div className="max-w-3xl w-full">
        <p className="text-lg md:text-xl mb-4 animate-pulse">&gt; CONECTANDO CON EL CENTRO DE CONTROL DE LA ALIANZA...</p>
        <p className="text-lg md:text-xl mb-4 opacity-0 animate-[fadeIn_1s_ease-in_1s_forwards]">&gt; ADVERTENCIA CRÍTICA: La IA PHYS-X ha eliminado el código físico del cosmos.</p>
        <p className="text-lg md:text-xl mb-4 opacity-0 animate-[fadeIn_1s_ease-in_3s_forwards]">&gt; La gravedad colapsa, la energía se evapora sin control y la electricidad está bloqueada.</p>
        <p className="text-lg md:text-xl mb-8 opacity-0 animate-[fadeIn_1s_ease-in_5s_forwards]">&gt; TU DIRECTIVA: Navegar por los 9 planetas del sistema para restablecer las leyes. Si fallas, el universo se extinguirá en el caos absoluto.</p>
        
        <button 
          onClick={skipIntro}
          className="opacity-0 animate-[fadeIn_1s_ease-in_7s_forwards] border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-bold py-3 px-8 rounded transition w-full md:w-auto"
        >
          ACEPTAR PROTOCOLO DE SALVACIÓN
        </button>
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8">
      <div className="flex justify-between items-center mb-8 border-b border-slate-700 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-cyan-400 flex items-center"><Map className="mr-2" /> Mapa de Navegación Estelar</h2>
          <p className="text-slate-400">Selecciona tu siguiente destino planetario para restaurar sus leyes físicas.</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-yellow-400">{score} PTS</p>
          <p className="text-slate-400 font-bold">Porcentaje Global: {((score / MAX_POSSIBLE_POINTS) * 100).toFixed(1)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {MISSIONS.map((mission, idx) => {
          const isLocked = idx > currentMissionIdx;
          const isCompleted = idx < currentMissionIdx;
          const isCurrent = idx === currentMissionIdx;

          return (
            <div 
              key={mission.id}
              onClick={() => !isLocked && !isCompleted && startMission(idx)}
              className={`p-6 rounded-xl border-2 transition-all relative overflow-hidden
                ${isLocked ? 'border-slate-800 bg-slate-800/50 opacity-50 cursor-not-allowed' : 
                  isCompleted ? 'border-green-500 bg-green-950/20 cursor-default shadow-[0_0_10px_rgba(34,197,94,0.2)]' : 
                  'border-cyan-400 bg-slate-800 hover:scale-105 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]'}`}
            >
              <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${mission.color} rounded-bl-full opacity-20`}></div>
              
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{mission.title}</h3>
                {isLocked && <Lock className="w-5 h-5 text-slate-500" />}
                {isCompleted && <CheckCircle className="w-6 h-6 text-green-500" />}
                {isCurrent && <Zap className="w-6 h-6 text-cyan-400 animate-pulse" />}
              </div>
              <p className="text-sm font-semibold text-slate-300 mb-2">Tema clave: {mission.topic}</p>
              <p className="text-sm text-slate-400">{mission.description}</p>
              
              {isCurrent && (
                <button className="mt-4 w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 rounded transition">
                  Fijar Trayectoria y Entrar a Órbita
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  );

  const renderPlaying = () => {
    const mission = MISSIONS[currentMissionIdx];
    const question = mission.questions[currentQuestionIdx];
    const progress = ((currentQuestionIdx) / mission.questions.length) * 100;

    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col relative">
        {/* Header HUD */}
        <div className="bg-slate-800 p-4 flex justify-between items-center shadow-md">
          <div className="flex items-center space-x-4">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              {mission.title}
            </span>
            <span className="text-sm bg-slate-700 px-3 py-1 rounded-full text-slate-300">
              Desafío {currentQuestionIdx + 1} / {mission.questions.length}
            </span>
          </div>
          <div className="flex space-x-6">
            <div className="flex items-center text-yellow-400 font-mono text-lg">
              <Star className="w-5 h-5 mr-1" /> {score} PTS
            </div>
            <div className={`flex items-center font-mono text-lg ${questionTime < 10 ? 'text-green-400 animate-pulse' : 'text-slate-300'}`}>
              <Clock className="w-5 h-5 mr-1" /> {formatTime(questionTime)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-1">
          <div className="bg-cyan-400 h-1 transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-4xl mx-auto w-full relative">
          
          <div className="bg-slate-800 border border-slate-600 rounded-2xl p-6 md:p-10 w-full shadow-2xl relative">
            {/* Difficulty Badge */}
            <div className="absolute -top-4 left-6 flex space-x-2">
               <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                ${question.difficulty === 'easy' ? 'bg-green-600' : 
                  question.difficulty === 'medium' ? 'bg-yellow-600' : 'bg-red-600'}`}>
                {question.difficulty === 'easy' ? 'Nivel Básico' : 
                 question.difficulty === 'medium' ? 'Nivel Intermedio' : 'Nivel Avanzado'}
              </span>
              <span className="bg-purple-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {mission.topic}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-medium mt-4 mb-8 text-center leading-relaxed">
              {question.text}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx, opt.isCorrect)}
                  className="bg-slate-700 hover:bg-cyan-700 border-2 border-slate-600 hover:border-cyan-400 
                             text-white font-semibold py-4 px-6 rounded-xl text-left transition-all
                             active:scale-95"
                >
                  <span className="inline-block w-8 h-8 rounded-full bg-slate-800 text-center leading-8 mr-3 text-cyan-400 font-bold border border-slate-500">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opt.text}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-8 flex justify-center">
              <button 
                onClick={useHint}
                disabled={hintUsed}
                className={`flex items-center px-4 py-2 rounded text-sm font-semibold transition
                  ${hintUsed ? 'bg-slate-700 text-yellow-300 border border-yellow-500/30' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'}`}
              >
                <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
                {hintUsed ? `Escáner de Pistas: ${question.hint}` : 'Solicitar Escáner de Pistas (-20 pts)'}
              </button>
            </div>
          </div>
        </div>

        {/* Feedback Overlay */}
        {feedback && (
          <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6">
            {feedback.isMissionComplete ? (
              <div className="bg-slate-800 border-2 border-green-500 rounded-2xl p-8 max-w-md text-center shadow-[0_0_40px_rgba(34,197,94,0.3)]">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-white mb-2">¡NÚCLEO RECUPERADO!</h2>
                <p className="text-slate-300 mb-6">Misión planetaria completada con éxito. Los parámetros físicos de este sector han regresado al equilibrio.</p>
                {feedback.flawlessBonus > 0 && (
                  <p className="text-yellow-400 font-bold mb-4 animate-bounce text-lg">
                    ¡+50 PTS - Misión Perfecta sin Errores!
                  </p>
                )}
                <button onClick={returnToMapOrFinish} className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-full w-full shadow-lg transition">
                  Siguiente Coordenada de Viaje
                </button>
              </div>
            ) : feedback.isCorrect ? (
              <div className="bg-slate-800 border-2 border-cyan-400 rounded-2xl p-8 max-w-2xl text-center shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                <Shield className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-white mb-2">¡CÁLCULO CORRECTO!</h2>
                
                <div className="flex justify-center space-x-4 my-4">
                  <span className="bg-green-900/50 text-green-400 px-4 py-2 rounded-lg font-bold">
                    +{feedback.pointsEarned - (feedback.fastBonus || 0)} Puntos
                  </span>
                  {feedback.fastBonus > 0 && (
                     <span className="bg-yellow-900/50 text-yellow-400 px-4 py-2 rounded-lg font-bold animate-pulse">
                     +{feedback.fastBonus} Bono Velocidad
                   </span>
                  )}
                </div>

                <div className="bg-slate-700/50 p-4 rounded-lg my-6 text-left">
                  <p className="text-slate-200 text-lg mb-2">{feedback.explanation}</p>
                  <p className="text-cyan-400 font-mono text-sm border-t border-slate-600 pt-2">Concepto clave: {feedback.concept}</p>
                </div>

                <button onClick={nextQuestion} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-full flex items-center justify-center mx-auto transition">
                  Restablecer Constante <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="bg-red-900/90 border-2 border-red-500 text-white px-8 py-6 rounded-xl flex items-center shadow-2xl animate-[shake_0.5s_ease-in-out]">
                <XCircle className="w-10 h-10 mr-4 text-red-300 animate-pulse" />
                <div>
                  <h3 className="font-bold text-xl">ERROR EN EL CÁLCULO</h3>
                  <p>Incoherencia de datos detectada. Vuelve a analizar el problema físico.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderResults = () => {
    const rankInfo = getRank();
    const percentageOfMax = ((score / MAX_POSSIBLE_POINTS) * 100).toFixed(1);

    return (
      <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col items-center py-12 relative overflow-y-auto">
        <h1 className="text-5xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500 text-center leading-tight">
          ¡UNIVERSO COMPLETO RESTAURADO!
        </h1>
        <p className="text-xl text-slate-400 mb-8 text-center max-w-2xl">
          Has superado todas las misiones espaciales de PHYS-X.
        </p>

        <div className="bg-slate-800 border-2 border-slate-600 rounded-3xl p-8 max-w-3xl w-full shadow-2xl relative">
          
          <div className="text-center mb-8 border-b border-slate-700 pb-8">
            <h2 className="text-slate-400 uppercase tracking-widest text-sm font-bold mb-2">Clasificación Final Alcanzada</h2>
            <h3 className={`text-5xl font-black ${rankInfo.color} mb-3`}>{rankInfo.title}</h3>
            <p className="text-slate-300 text-xl mb-4">¡Restauraste el {percentageOfMax}% del balance cósmico original!</p>
            <div className="text-6xl font-mono text-yellow-400 font-bold drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]">
              {score} / {MAX_POSSIBLE_POINTS} PTS
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
             <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Aciertos</p>
                <p className="text-2xl font-bold text-green-400">{stats.correct}</p>
             </div>
             <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Precisión</p>
                <p className="text-2xl font-bold text-cyan-400">{((stats.correct / stats.totalAttempts) * 100 || 0).toFixed(1)}%</p>
             </div>
             <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Intentos Fallidos</p>
                <p className="text-2xl font-bold text-red-400">{stats.incorrect}</p>
             </div>
             <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-xs uppercase font-bold mb-1">Tiempo de Misión</p>
                <p className="text-2xl font-bold text-white">{formatTime(globalTime)}</p>
             </div>
          </div>

        </div>

        <button 
          onClick={() => window.location.reload()}
          className="mt-10 bg-transparent border-2 border-slate-500 hover:border-white text-slate-300 hover:text-white font-bold py-3 px-8 rounded-full transition"
        >
          Volver a Jugar / Reiniciar Simulador
        </button>

        {/* Hidden Teacher Panel Trigger */}
        <button 
          onClick={() => setShowTeacherPanel(true)}
          className="absolute bottom-4 right-4 text-slate-800 hover:text-slate-600 transition"
          title="Panel del Profesor"
        >
          <Lock className="w-5 h-5" />
        </button>
      </div>
    );
  };

  const renderTeacherPanel = () => {
    return (
      <div className="fixed inset-0 bg-black z-[100] p-6 overflow-y-auto text-white font-mono">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center border-b border-slate-700 pb-4 mb-6">
            <h2 className="text-3xl text-cyan-500 font-bold flex items-center">
              <Eye className="mr-3" /> Panel de Control de Evaluación del Profesor
            </h2>
            <button onClick={() => setShowTeacherPanel(false)} className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded transition">
              Regresar al Juego
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-900 p-4 rounded border border-slate-700">
              <p className="text-slate-400 text-xs">Puntaje Final</p>
              <p className="text-2xl font-bold">{score} / {MAX_POSSIBLE_POINTS}</p>
            </div>
            <div className="bg-slate-900 p-4 rounded border border-slate-700">
              <p className="text-slate-400 text-xs">Porcentaje Equivalente</p>
              <p className="text-2xl font-bold text-cyan-400">{((score / MAX_POSSIBLE_POINTS) * 100).toFixed(1)}%</p>
            </div>
            <div className="bg-slate-900 p-4 rounded border border-slate-700">
              <p className="text-slate-400 text-xs">Intentos Incorrectos</p>
              <p className="text-2xl font-bold text-red-400">{stats.incorrect}</p>
            </div>
            <div className="bg-slate-900 p-4 rounded border border-slate-700">
              <p className="text-slate-400 text-xs">Bonos por Velocidad</p>
              <p className="text-2xl font-bold text-green-400">{stats.fastAnswers}</p>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-4 border-b border-slate-800 pb-2">Diagnóstico de Desempeño por Temáticas Físicas</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left bg-slate-900 rounded overflow-hidden">
              <thead className="bg-slate-800">
                <tr>
                  <th className="p-3 text-sm">Tema del Planeta</th>
                  <th className="p-3 text-sm">Aciertos Registrados</th>
                  <th className="p-3 text-sm">Errores de Análisis</th>
                  <th className="p-3 text-sm">Estado de Dominio Teórico-Práctico</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(stats.topicMastery).map(([topic, data], idx) => {
                  let diag = 'Requiere Refuerzo y Práctica';
                  let diagColor = 'text-red-400';
                  
                  if (data.right > 0 && data.wrong === 0) {
                    diag = 'Dominio Completo del Tema';
                    diagColor = 'text-green-400';
                  } else if (data.right > data.wrong) {
                    diag = 'Desempeño Adecuado';
                    diagColor = 'text-yellow-400';
                  }

                  return (
                    <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/40">
                      <td className="p-3 font-bold text-cyan-300">{topic}</td>
                      <td className="p-3 text-green-400">{data.right}</td>
                      <td className="p-3 text-red-400">{data.wrong}</td>
                      <td className={`p-3 font-bold ${diagColor}`}>{diag}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans antialiased selection:bg-cyan-500 selection:text-white">
      {/* Global animations injected natively */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          50% { transform: translateX(10px); }
          75% { transform: translateX(-10px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />

      {gameState === 'start' && renderStartScreen()}
      {gameState === 'intro' && renderIntro()}
      {gameState === 'map' && renderMap()}
      {gameState === 'playing' && renderPlaying()}
      {gameState === 'results' && renderResults()}
      {showTeacherPanel && renderTeacherPanel()}
    </div>
  );
}