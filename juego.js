// Menú móvil
const btn = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
btn.addEventListener('click', () => links.classList.toggle('open'));

// Efecto de scroll en el header
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(248, 250, 252, 0.98)';
    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.background = 'rgba(248, 250, 252, 0.95)';
    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  }
});

// Navegación entre secciones
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.juego-section');
  
  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      window.scrollTo({
        top: targetSection.offsetTop - 100,
        behavior: 'smooth'
      });
    });
  });
});

// =============================================
// JUEGO 1: SOPA DE LETRAS - FUNDAMENTOS
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const sopaLetras = document.getElementById('sopa-letras');
  const palabrasLista = document.getElementById('palabras-lista');
  const palabrasRestantes = document.getElementById('palabras-restantes');
  const reiniciarSopa = document.getElementById('reiniciar-sopa');
  const mostrarPistas = document.getElementById('mostrar-pistas');
  const pistasContainer = document.getElementById('pistas-container');
  const resultadoSopa = document.getElementById('resultado-sopa');
  const tiempoSopa = document.getElementById('tiempo-sopa');
  const jugarOtraVezSopa = document.getElementById('jugar-otra-vez-sopa');

  // Palabras para la sopa de letras
  const palabras = [
    'CONFIDENCIALIDAD',
    'INTEGRIDAD',
    'DISPONIBILIDAD',
    'AUTENTICACION',
    'FIREWALL',
    'ENCRIPTACION',
    'VULNERABILIDAD',
    'RIESGO'
  ];

  // Definiciones/pistas para las palabras
  const pistas = {
    'CONFIDENCIALIDAD': 'Garantiza que la información solo sea accesible para autorizados',
    'INTEGRIDAD': 'Asegura que los datos no sean alterados indebidamente',
    'DISPONIBILIDAD': 'Garantiza el acceso a la información cuando se necesita',
    'AUTENTICACION': 'Verificación de la identidad de usuarios o sistemas',
    'FIREWALL': 'Sistema que controla el tráfico de red',
    'ENCRIPTACION': 'Protección de datos mediante cifrado',
    'VULNERABILIDAD': 'Debilidad en un sistema que puede ser explotada',
    'RIESGO': 'Posibilidad de que ocurra un incidente de seguridad'
  };

  let palabrasEncontradas = 0;
  let tiempoInicio;
  let intervalo;

  // Inicializar el juego
  function inicializarSopa() {
    palabrasEncontradas = 0;
    palabrasRestantes.textContent = palabras.length;
    resultadoSopa.style.display = 'none';
    pistasContainer.style.display = 'none';
    
    // Limpiar contenedores
    sopaLetras.innerHTML = '';
    palabrasLista.innerHTML = '';
    
    // Crear matriz de la sopa de letras
    const matriz = crearMatrizSopa(15, 15);
    
    // Colocar palabras en la matriz
    colocarPalabrasEnMatriz(matriz, palabras);
    
    // Rellenar espacios vacíos
    rellenarEspaciosVacios(matriz);
    
    // Renderizar la sopa de letras
    renderizarSopaLetras(matriz);
    
    // Renderizar lista de palabras
    renderizarListaPalabras();
    
    // Iniciar temporizador
    tiempoInicio = Date.now();
    if (intervalo) clearInterval(intervalo);
    intervalo = setInterval(actualizarTiempo, 1000);
  }

  function crearMatrizSopa(filas, columnas) {
    const matriz = [];
    for (let i = 0; i < filas; i++) {
      matriz[i] = [];
      for (let j = 0; j < columnas; j++) {
        matriz[i][j] = '';
      }
    }
    return matriz;
  }

  function colocarPalabrasEnMatriz(matriz, palabras) {
    const direcciones = [
      { dx: 1, dy: 0 },   // Horizontal
      { dx: 0, dy: 1 },   // Vertical
      { dx: 1, dy: 1 },   // Diagonal derecha
      { dx: 1, dy: -1 }   // Diagonal izquierda
    ];

    palabras.forEach(palabra => {
      let colocada = false;
      let intentos = 0;
      
      while (!colocada && intentos < 100) {
        intentos++;
        
        // Elegir dirección aleatoria
        const dir = direcciones[Math.floor(Math.random() * direcciones.length)];
        
        // Elegir posición inicial aleatoria
        const filaInicio = Math.floor(Math.random() * matriz.length);
        const colInicio = Math.floor(Math.random() * matriz[0].length);
        
        // Calcular posición final
        const filaFin = filaInicio + dir.dy * (palabra.length - 1);
        const colFin = colInicio + dir.dx * (palabra.length - 1);
        
        // Verificar si cabe en la matriz
        if (filaFin >= 0 && filaFin < matriz.length && colFin >= 0 && colFin < matriz[0].length) {
          // Verificar que no haya conflictos
          let conflicto = false;
          for (let i = 0; i < palabra.length; i++) {
            const fila = filaInicio + dir.dy * i;
            const col = colInicio + dir.dx * i;
            if (matriz[fila][col] !== '' && matriz[fila][col] !== palabra[i]) {
              conflicto = true;
              break;
            }
          }
          
          // Colocar la palabra si no hay conflictos
          if (!conflicto) {
            for (let i = 0; i < palabra.length; i++) {
              const fila = filaInicio + dir.dy * i;
              const col = colInicio + dir.dx * i;
              matriz[fila][col] = palabra[i];
            }
            colocada = true;
          }
        }
      }
    });
  }

  function rellenarEspaciosVacios(matriz) {
    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < matriz.length; i++) {
      for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] === '') {
          matriz[i][j] = letras[Math.floor(Math.random() * letras.length)];
        }
      }
    }
  }

  function renderizarSopaLetras(matriz) {
    for (let i = 0; i < matriz.length; i++) {
      for (let j = 0; j < matriz[i].length; j++) {
        const celda = document.createElement('div');
        celda.className = 'letra-celda';
        celda.textContent = matriz[i][j];
        celda.dataset.fila = i;
        celda.dataset.columna = j;
        celda.addEventListener('click', manejarClicCelda);
        sopaLetras.appendChild(celda);
      }
    }
  }

  function renderizarListaPalabras() {
    palabras.forEach(palabra => {
      const item = document.createElement('div');
      item.className = 'palabra-item';
      item.textContent = palabra;
      item.dataset.palabra = palabra;
      palabrasLista.appendChild(item);
    });
  }

  function manejarClicCelda(e) {
    const celda = e.target;
    if (!celda.classList.contains('letra-celda')) return;
    
    // Alternar selección
    if (celda.classList.contains('seleccionada')) {
      celda.classList.remove('seleccionada');
    } else {
      celda.classList.add('seleccionada');
    }
    
    // Verificar si se ha formado una palabra
    verificarPalabraFormada();
  }

  function verificarPalabraFormada() {
    const celdasSeleccionadas = document.querySelectorAll('.letra-celda.seleccionada');
    if (celdasSeleccionadas.length === 0) return;
    
    // Obtener las letras seleccionadas
    const letras = Array.from(celdasSeleccionadas).map(celda => celda.textContent).join('');
    
    // Verificar si coincide con alguna palabra
    const palabraEncontrada = palabras.find(palabra => 
      palabra === letras || palabra === letras.split('').reverse().join('')
    );
    
    if (palabraEncontrada) {
      // Marcar palabra como encontrada
      celdasSeleccionadas.forEach(celda => {
        celda.classList.remove('seleccionada');
        celda.classList.add('encontrada');
      });
      
      // Actualizar lista de palabras
      const itemPalabra = document.querySelector(`.palabra-item[data-palabra="${palabraEncontrada}"]`);
      if (itemPalabra && !itemPalabra.classList.contains('encontrada')) {
        itemPalabra.classList.add('encontrada');
        palabrasEncontradas++;
        palabrasRestantes.textContent = palabras.length - palabrasEncontradas;
        
        // Verificar si se completó el juego
        if (palabrasEncontradas === palabras.length) {
          clearInterval(intervalo);
          mostrarResultadoSopa();
        }
      }
    }
  }

  function actualizarTiempo() {
    const tiempoTranscurrido = Math.floor((Date.now() - tiempoInicio) / 1000);
    tiempoSopa.textContent = tiempoTranscurrido;
  }

  function mostrarResultadoSopa() {
    resultadoSopa.style.display = 'block';
  }

  // Event listeners
  reiniciarSopa.addEventListener('click', inicializarSopa);
  mostrarPistas.addEventListener('click', function() {
    pistasContainer.style.display = pistasContainer.style.display === 'none' ? 'block' : 'none';
  });
  jugarOtraVezSopa.addEventListener('click', inicializarSopa);

  // Inicializar el juego al cargar
  inicializarSopa();
});

// =============================================
// JUEGO 2: SIMULACIÓN INTERACTIVA - PHISHING
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const correoSimulado = document.getElementById('correo-simulado');
  const correoActual = document.getElementById('correo-actual');
  const totalCorreos = document.getElementById('total-correos');
  const aciertosPhishing = document.getElementById('aciertos-phishing');
  const fallosPhishing = document.getElementById('fallos-phishing');
  const decisionButtons = document.querySelectorAll('.btn-decision');
  const feedbackPhishing = document.getElementById('feedback-phishing');
  const feedbackCard = document.getElementById('feedback-card');
  const siguienteCorreo = document.getElementById('siguiente-correo');
  const resultadoPhishing = document.getElementById('resultado-phishing');
  const finalAciertos = document.getElementById('final-aciertos');
  const finalFallos = document.getElementById('final-fallos');
  const porcentajeAcierto = document.getElementById('porcentaje-acierto');
  const nivelPhishing = document.getElementById('nivel-phishing');
  const reintentarPhishing = document.getElementById('reintentar-phishing');

  // Base de datos de correos (legítimos y phishing)
  const correos = [
    {
      tipo: 'phishing',
      remitente: 'soporte@banco-seguro.com',
      asunto: 'Actualización de Seguridad Requerida - Acción Inmediata',
      cuerpo: `
        <p>Estimado cliente,</p>
        <p>Hemos detectado actividad sospechosa en su cuenta. Para evitar la suspensión permanente, debe verificar su información inmediatamente.</p>
        <p>Haga clic en el siguiente enlace para actualizar sus datos:</p>
        <a href="#" class="boton-correo">Verificar Mi Cuenta</a>
        <p>Si no actúa en las próximas 24 horas, su cuenta será suspendida.</p>
        <p>Atentamente,<br>Equipo de Seguridad del Banco</p>
      `,
      explicacion: 'Este es un correo de phishing. Señales de alerta: crea urgencia artificial, dominio sospechoso, solicita información sensible mediante enlace.'
    },
    {
      tipo: 'legitimo',
      remitente: 'notificaciones@linkedin.com',
      asunto: 'Tienes una nueva solicitud de conexión',
      cuerpo: `
        <p>Hola,</p>
        <p>María González quiere conectarse contigo en LinkedIn.</p>
        <p>María es Recruiter en Tech Solutions</p>
        <p><a href="#" class="boton-correo">Ver perfil de María</a></p>
        <p>¿Quieres aceptar la invitación de María?</p>
        <p>LinkedIn te ayuda a crear y mantener tu red profesional.</p>
      `,
      explicacion: 'Este es un correo legítimo de LinkedIn. Características: remitente oficial, contenido esperado, no solicita información sensible.'
    },
    {
      tipo: 'phishing',
      remitente: 'servicio@netflix-support.com',
      asunto: 'Problema con su método de pago',
      cuerpo: `
        <p>Hola,</p>
        <p>Hemos tenido problemas para procesar su último pago de Netflix. Su suscripción será cancelada si no actualiza su información de pago.</p>
        <p>Para mantener su cuenta activa, actualice su método de pago ahora:</p>
        <a href="#" class="boton-correo">Actualizar Información de Pago</a>
        <p>Si tiene alguna pregunta, llame al 1-800-NETFLIX.</p>
        <p>Gracias,<br>El equipo de Netflix</p>
      `,
      explicacion: 'Phishing: dominio incorrecto (netflix-support.com en lugar de netflix.com), urgencia artificial, solicita datos de pago.'
    },
    {
      tipo: 'legitimo',
      remitente: 'no-reply@accounts.google.com',
      asunto: 'Actividad de inicio de sesión nueva en tu cuenta de Google',
      cuerpo: `
        <p>Hola,</p>
        <p>Se ha iniciado sesión en tu cuenta de Google.</p>
        <p><strong>Detalles:</strong><br>
        Fecha: 15 de mayo, 2025<br>
        Hora: 14:30 (GMT-5)<br>
        Dispositivo: Chrome en Windows<br>
        Ubicación: Ciudad de México, México</p>
        <p>Si fuiste tú, puedes ignorar este mensaje. Si no reconoces esta actividad, protege tu cuenta.</p>
        <p><a href="#" class="boton-correo">Revisar actividad</a></p>
      `,
      explicacion: 'Legítimo: remitente oficial de Google, información específica y verificable, no solicita contraseñas.'
    },
    {
      tipo: 'phishing',
      remitente: 'support@apple-security.com',
      asunto: 'iCloud: Se requiere verificación de cuenta',
      cuerpo: `
        <p>Estimado usuario de iCloud,</p>
        <p>Su cuenta iCloud ha sido seleccionada para una verificación de seguridad obligatoria.</p>
        <p>Debe completar la verificación en las próximas 2 horas para evitar la suspensión permanente de su cuenta.</p>
        <p>Haga clic aquí para verificar su cuenta iCloud:</p>
        <a href="#" class="boton-correo">Verificar iCloud</a>
        <p>Apple iCloud Team</p>
      `,
      explicacion: 'Phishing: dominio falso (apple-security.com), urgencia extrema, diseño genérico sin información personalizada.'
    }
  ];

  let correoIndex = 0;
  let aciertos = 0;
  let fallos = 0;

  // Inicializar el juego
  function inicializarPhishing() {
    correoIndex = 0;
    aciertos = 0;
    fallos = 0;
    actualizarEstadisticas();
    resultadoPhishing.style.display = 'none';
    feedbackPhishing.style.display = 'none';
    mostrarCorreoActual();
  }

  function mostrarCorreoActual() {
    const correo = correos[correoIndex];
    correoActual.textContent = correoIndex + 1;
    totalCorreos.textContent = correos.length;
    
    correoSimulado.innerHTML = `
      <div class="correo-header">
        <div class="correo-remitente">De: ${correo.remitente}</div>
        <div class="correo-asunto">${correo.asunto}</div>
      </div>
      <div class="correo-cuerpo">
        ${correo.cuerpo}
      </div>
    `;
  }

  function manejarDecision(decision) {
    const correo = correos[correoIndex];
    const esCorrecto = (decision === 'phishing' && correo.tipo === 'phishing') || 
                      (decision === 'legitimo' && correo.tipo === 'legitimo');
    
    if (esCorrecto) {
      aciertos++;
    } else {
      fallos++;
    }
    
    actualizarEstadisticas();
    mostrarFeedback(esCorrecto, correo);
  }

  function actualizarEstadisticas() {
    aciertosPhishing.textContent = aciertos;
    fallosPhishing.textContent = fallos;
  }

  function mostrarFeedback(esCorrecto, correo) {
    feedbackPhishing.style.display = 'block';
    
    const tipoClase = esCorrecto ? '' : 'error';
    const icono = esCorrecto ? 'fa-check-circle' : 'fa-times-circle';
    const titulo = esCorrecto ? '¡Correcto!' : 'Incorrecto';
    const mensaje = esCorrecto 
      ? 'Has identificado correctamente este correo.' 
      : 'No has identificado correctamente este correo.';
    
    feedbackCard.className = `feedback-card ${tipoClase}`;
    feedbackCard.innerHTML = `
      <i class="fas ${icono}"></i>
      <h4>${titulo}</h4>
      <p>${mensaje}</p>
      <div class="feedback-details">
        <h5>Explicación:</h5>
        <p>${correo.explicacion}</p>
        <p><strong>Tipo:</strong> ${correo.tipo === 'phishing' ? 'Correo de phishing' : 'Correo legítimo'}</p>
      </div>
    `;
  }

  function siguiente() {
    correoIndex++;
    if (correoIndex < correos.length) {
      feedbackPhishing.style.display = 'none';
      mostrarCorreoActual();
    } else {
      mostrarResultadoFinal();
    }
  }

  function mostrarResultadoFinal() {
    resultadoPhishing.style.display = 'block';
    finalAciertos.textContent = aciertos;
    finalFallos.textContent = fallos;
    
    const porcentaje = Math.round((aciertos / correos.length) * 100);
    porcentajeAcierto.textContent = `${porcentaje}%`;
    
    let nivel = '';
    if (porcentaje >= 90) {
      nivel = '<h4>¡Experto en Detección de Phishing!</h4><p>Tienes un excelente ojo para identificar correos sospechosos.</p>';
    } else if (porcentaje >= 70) {
      nivel = '<h4>Buen Conocimiento</h4><p>Identificas la mayoría de los correos de phishing, pero puedes mejorar.</p>';
    } else if (porcentaje >= 50) {
      nivel = '<h4>Nivel Intermedio</h4><p>Reconoces algunos patrones de phishing, pero necesitas más práctica.</p>';
    } else {
      nivel = '<h4>Necesitas Practicar</h4><p>Es importante aprender a identificar correos de phishing para proteger tu información.</p>';
    }
    
    nivelPhishing.innerHTML = nivel;
  }

  // Event listeners
  decisionButtons.forEach(button => {
    button.addEventListener('click', function() {
      const decision = this.dataset.decision;
      manejarDecision(decision);
    });
  });

  siguienteCorreo.addEventListener('click', siguiente);
  reintentarPhishing.addEventListener('click', inicializarPhishing);

  // Inicializar el juego
  inicializarPhishing();
});

// =============================================
// JUEGO 3: AHORCADO - MALWARE
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const vidasAhorcado = document.getElementById('vidas-ahorcado');
  const longitudPalabra = document.getElementById('longitud-palabra');
  const categoriaPalabra = document.getElementById('categoria-palabra');
  const palabraOculta = document.getElementById('palabra-oculta');
  const teclado = document.getElementById('teclado');
  const pistaAhorcado = document.getElementById('pista-ahorcado');
  const resultadoAhorcado = document.getElementById('resultado-ahorcado');
  const iconoResultadoAhorcado = document.getElementById('icono-resultado-ahorcado');
  const tituloResultadoAhorcado = document.getElementById('titulo-resultado-ahorcado');
  const mensajeResultadoAhorcado = document.getElementById('mensaje-resultado-ahorcado');
  const palabraRevelada = document.getElementById('palabra-revelada');
  const definicionAhorcado = document.getElementById('definicion-ahorcado');
  const nuevaPalabra = document.getElementById('nueva-palabra');

  // Palabras y definiciones relacionadas con malware
  const palabrasAhorcado = [
    {
      palabra: 'RANSOMWARE',
      categoria: 'Tipo de Malware',
      definicion: 'Software malicioso que bloquea o cifra archivos y exige un rescate para liberarlos.',
      pista: 'Secuestra tus datos y pide dinero a cambio'
    },
    {
      palabra: 'TROYANO',
      categoria: 'Tipo de Malware', 
      definicion: 'Software malicioso que se disfraza de programa legítimo para engañar a los usuarios.',
      pista: 'Se hace pasar por algo que no es, como el caballo de Troya'
    },
    {
      palabra: 'SPYWARE',
      categoria: 'Tipo de Malware',
      definicion: 'Software que recopila información del usuario sin su conocimiento.',
      pista: 'Espía tu actividad sin que te des cuenta'
    },
    {
      palabra: 'GUSANO',
      categoria: 'Tipo de Malware',
      definicion: 'Malware que se replica automáticamente para propagarse por la red.',
      pista: 'Se propaga solo sin necesidad de intervención del usuario'
    },
    {
      palabra: 'ANTIVIRUS',
      categoria: 'Herramienta de Seguridad',
      definicion: 'Software diseñado para detectar, prevenir y eliminar malware.',
      pista: 'Programa que protege contra software malicioso'
    },
    {
      palabra: 'FIREWALL',
      categoria: 'Herramienta de Seguridad',
      definicion: 'Sistema que controla el tráfico de red entre redes seguras y no seguras.',
      pista: 'Barrera de protección entre tu red e internet'
    },
    {
      palabra: 'ENCRIPTACION',
      categoria: 'Técnica de Seguridad',
      definicion: 'Proceso de convertir información en código para proteger su confidencialidad.',
      pista: 'Convierte información legible en código secreto'
    },
    {
      palabra: 'VULNERABILIDAD',
      categoria: 'Concepto de Seguridad',
      definicion: 'Debilidad en un sistema que puede ser explotada para comprometer la seguridad.',
      pista: 'Punto débil que los atacantes pueden aprovechar'
    }
  ];

  let palabraActual;
  let palabraAdivinada;
  let vidas;
  let letrasUsadas;

  // Inicializar el juego
  function inicializarAhorcado() {
    // Seleccionar palabra aleatoria
    const indice = Math.floor(Math.random() * palabrasAhorcado.length);
    palabraActual = palabrasAhorcado[indice];
    
    // Inicializar variables del juego
    palabraAdivinada = Array(palabraActual.palabra.length).fill('_');
    vidas = 6;
    letrasUsadas = [];
    
    // Actualizar interfaz
    actualizarInterfazAhorcado();
    resultadoAhorcado.style.display = 'none';
    
    // Crear teclado
    crearTeclado();
  }

  function actualizarInterfazAhorcado() {
    vidasAhorcado.textContent = vidas;
    longitudPalabra.textContent = palabraActual.palabra.length;
    categoriaPalabra.textContent = palabraActual.categoria;
    pistaAhorcado.textContent = `Pista: ${palabraActual.pista}`;
    
    // Actualizar palabra oculta
    palabraOculta.innerHTML = '';
    palabraAdivinada.forEach(letra => {
      const span = document.createElement('span');
      span.className = letra === '_' ? 'letra-oculta' : 'letra-oculta letra-revelada';
      span.textContent = letra;
      palabraOculta.appendChild(span);
    });
    
    // Actualizar partes del ahorcado
    actualizarAhorcadoVisual();
  }

  function actualizarAhorcadoVisual() {
    const partes = ['cabeza', 'cuerpo', 'brazo-izquierdo', 'brazo-derecho', 'pierna-izquierda', 'pierna-derecha'];
    
    // Ocultar todas las partes primero
    partes.forEach(parte => {
      document.getElementById(parte).style.opacity = '0';
    });
    
    // Mostrar partes según vidas perdidas
    const vidasPerdidas = 6 - vidas;
    for (let i = 0; i < vidasPerdidas; i++) {
      if (i < partes.length) {
        document.getElementById(partes[i]).style.opacity = '1';
      }
    }
  }

  function crearTeclado() {
    teclado.innerHTML = '';
    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    for (let letra of letras) {
      const tecla = document.createElement('button');
      tecla.className = 'tecla';
      tecla.textContent = letra;
      tecla.dataset.letra = letra;
      tecla.addEventListener('click', () => manejarLetra(letra));
      teclado.appendChild(tecla);
    }
  }

  function manejarLetra(letra) {
    // Si la letra ya fue usada, no hacer nada
    if (letrasUsadas.includes(letra)) return;
    
    // Marcar letra como usada
    letrasUsadas.push(letra);
    const tecla = document.querySelector(`.tecla[data-letra="${letra}"]`);
    tecla.classList.add('tecla-usada');
    
    // Verificar si la letra está en la palabra
    if (palabraActual.palabra.includes(letra)) {
      // Letra correcta
      tecla.classList.add('tecla-correcta');
      
      // Revelar letra en la palabra
      for (let i = 0; i < palabraActual.palabra.length; i++) {
        if (palabraActual.palabra[i] === letra) {
          palabraAdivinada[i] = letra;
        }
      }
      
      // Verificar si se completó la palabra
      if (!palabraAdivinada.includes('_')) {
        mostrarResultadoAhorcado(true);
      }
    } else {
      // Letra incorrecta
      tecla.classList.add('tecla-incorrecta');
      vidas--;
      
      // Verificar si se acabaron las vidas
      if (vidas === 0) {
        mostrarResultadoAhorcado(false);
      }
    }
    
    actualizarInterfazAhorcado();
  }

  function mostrarResultadoAhorcado(ganado) {
    resultadoAhorcado.style.display = 'block';
    
    if (ganado) {
      iconoResultadoAhorcado.className = 'fas fa-trophy';
      tituloResultadoAhorcado.textContent = '¡Felicidades!';
      mensajeResultadoAhorcado.textContent = 'Has adivinado la palabra correctamente.';
    } else {
      iconoResultadoAhorcado.className = 'fas fa-skull';
      tituloResultadoAhorcado.textContent = '¡Game Over!';
      mensajeResultadoAhorcado.textContent = 'Se te acabaron las vidas.';
    }
    
    palabraRevelada.textContent = palabraActual.palabra;
    definicionAhorcado.textContent = palabraActual.definicion;
  }

  // Event listeners
  nuevaPalabra.addEventListener('click', inicializarAhorcado);

  // Inicializar el juego
  inicializarAhorcado();
});

// =============================================
// JUEGO 4: MEMORIA - VULNERABILIDADES
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const parejasEncontradas = document.getElementById('parejas-encontradas');
  const totalParejas = document.getElementById('total-parejas');
  const movimientosMemoria = document.getElementById('movimientos-memoria');
  const tiempoMemoria = document.getElementById('tiempo-memoria');
  const tableroMemoria = document.getElementById('tablero-memoria');
  const resultadoMemoria = document.getElementById('resultado-memoria');
  const finalMovimientos = document.getElementById('final-movimientos');
  const finalTiempo = document.getElementById('final-tiempo');
  const eficienciaMemoria = document.getElementById('eficiencia-memoria');
  const rangoMemoria = document.getElementById('rango-memoria');
  const jugarOtraVezMemoria = document.getElementById('jugar-otra-vez-memoria');

  // Pares de vulnerabilidades y soluciones
  const paresMemoria = [
    {
      problema: 'Contraseñas débiles',
      solucion: 'Usar frases largas y gestor de contraseñas'
    },
    {
      problema: 'Software desactualizado',
      solucion: 'Instalar actualizaciones de seguridad'
    },
    {
      problema: 'Phishing por correo',
      solucion: 'Verificar remitente y no hacer clic en enlaces sospechosos'
    },
    {
      problema: 'Wi-Fi público inseguro',
      solucion: 'Usar VPN y evitar transacciones sensibles'
    },
    {
      problema: 'Permisos excesivos en apps',
      solucion: 'Revisar y limitar permisos de aplicaciones'
    },
    {
      problema: 'Falta de copias de seguridad',
      solucion: 'Realizar backups regulares en ubicación segura'
    },
    {
      problema: 'Configuraciones por defecto',
      solucion: 'Cambiar contraseñas y configuraciones predeterminadas'
    },
    {
      problema: 'Ingeniería social',
      solucion: 'Capacitación y verificación de identidades'
    }
  ];

  let cartas = [];
  let cartasVolteadas = [];
  let parejasCompletadas = 0;
  let movimientos = 0;
  let tiempoInicioMemoria;
  let intervaloTiempo;

  // Inicializar el juego
  function inicializarMemoria() {
    // Reiniciar variables
    cartas = [];
    cartasVolteadas = [];
    parejasCompletadas = 0;
    movimientos = 0;
    
    // Actualizar interfaz
    parejasEncontradas.textContent = '0';
    totalParejas.textContent = paresMemoria.length;
    movimientosMemoria.textContent = '0';
    tiempoMemoria.textContent = '0';
    resultadoMemoria.style.display = 'none';
    
    // Limpiar tablero
    tableroMemoria.innerHTML = '';
    
    // Crear cartas
    crearCartas();
    
    // Barajar cartas
    barajarCartas();
    
    // Renderizar cartas
    renderizarCartas();
    
    // Iniciar temporizador
    tiempoInicioMemoria = Date.now();
    if (intervaloTiempo) clearInterval(intervaloTiempo);
    intervaloTiempo = setInterval(actualizarTiempoMemoria, 1000);
  }

  function crearCartas() {
    paresMemoria.forEach((par, index) => {
      // Carta problema
      cartas.push({
        id: index * 2,
        tipo: 'problema',
        contenido: par.problema,
        parId: index
      });
      
      // Carta solución
      cartas.push({
        id: index * 2 + 1,
        tipo: 'solucion',
        contenido: par.solucion,
        parId: index
      });
    });
  }

  function barajarCartas() {
    for (let i = cartas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
    }
  }

  function renderizarCartas() {
    cartas.forEach(carta => {
      const elementoCarta = document.createElement('div');
      elementoCarta.className = 'carta';
      elementoCarta.dataset.id = carta.id;
      elementoCarta.dataset.parId = carta.parId;
      
      elementoCarta.innerHTML = `
        <div class="carta-inner">
          <div class="carta-front">
            <i class="fas fa-shield-alt"></i>
          </div>
          <div class="carta-back">
            ${carta.contenido}
          </div>
        </div>
      `;
      
      elementoCarta.addEventListener('click', voltearCarta);
      tableroMemoria.appendChild(elementoCarta);
    });
  }

  function voltearCarta(e) {
    const carta = e.currentTarget;
    
    // No voltear si ya está volteada, emparejada o ya hay 2 cartas volteadas
    if (carta.classList.contains('volteada') || 
        carta.classList.contains('emparejada') || 
        cartasVolteadas.length >= 2) {
      return;
    }
    
    // Voltear la carta
    carta.classList.add('volteada');
    cartasVolteadas.push(carta);
    
    // Si hay 2 cartas volteadas, verificar si son pareja
    if (cartasVolteadas.length === 2) {
      movimientos++;
      movimientosMemoria.textContent = movimientos;
      
      const carta1 = cartasVolteadas[0];
      const carta2 = cartasVolteadas[1];
      
      if (carta1.dataset.parId === carta2.dataset.parId) {
        // Son pareja
        setTimeout(() => {
          carta1.classList.add('emparejada');
          carta2.classList.add('emparejada');
          cartasVolteadas = [];
          parejasCompletadas++;
          parejasEncontradas.textContent = parejasCompletadas;
          
          // Verificar si se completó el juego
          if (parejasCompletadas === paresMemoria.length) {
            clearInterval(intervaloTiempo);
            mostrarResultadoMemoria();
          }
        }, 500);
      } else {
        // No son pareja, voltear de nuevo después de un tiempo
        setTimeout(() => {
          carta1.classList.remove('volteada');
          carta2.classList.remove('volteada');
          cartasVolteadas = [];
        }, 1000);
      }
    }
  }

  function actualizarTiempoMemoria() {
    const tiempoTranscurrido = Math.floor((Date.now() - tiempoInicioMemoria) / 1000);
    tiempoMemoria.textContent = tiempoTranscurrido;
  }

  function mostrarResultadoMemoria() {
    resultadoMemoria.style.display = 'block';
    const tiempoFinal = Math.floor((Date.now() - tiempoInicioMemoria) / 1000);
    
    finalMovimientos.textContent = movimientos;
    finalTiempo.textContent = tiempoFinal;
    
    // Calcular eficiencia (movimientos mínimos = 16, puntuación perfecta = 100%)
    const movimientosMinimos = paresMemoria.length * 2;
    const eficiencia = Math.max(0, Math.round((movimientosMinimos / movimientos) * 100));
    eficienciaMemoria.textContent = `${eficiencia}%`;
    
    // Determinar rango
    let rango = '';
    if (eficiencia >= 90 && tiempoFinal <= 60) {
      rango = '<h4>¡Memoria de Expertos!</h4><p>Excelente memoria y conocimiento de seguridad.</p>';
    } else if (eficiencia >= 70) {
      rango = '<h4>Buen Desempeño</h4><p>Buen conocimiento de vulnerabilidades y soluciones.</p>';
    } else if (eficiencia >= 50) {
      rango = '<h4>Nivel Intermedio</h4><p>Conoces los conceptos básicos de seguridad.</p>';
    } else {
      rango = '<h4>Necesitas Practicar</h4><p>Sigue aprendiendo sobre vulnerabilidades y cómo protegerte.</p>';
    }
    
    rangoMemoria.innerHTML = rango;
  }

  // Event listeners
  jugarOtraVezMemoria.addEventListener('click', inicializarMemoria);

  // Inicializar el juego
  inicializarMemoria();
});

// =============================================
// JUEGO 5: QUIZ RÁPIDO - PROTECCIÓN DE DATOS
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const tiempoQuiz = document.getElementById('tiempo-quiz');
  const preguntaActual = document.getElementById('pregunta-actual');
  const totalPreguntas = document.getElementById('total-preguntas');
  const puntuacionQuiz = document.getElementById('puntuacion-quiz');
  const preguntaContainer = document.getElementById('pregunta-container');
  const textoPregunta = document.getElementById('texto-pregunta');
  const opcionesContainer = document.getElementById('opciones-container');
  const progresoQuiz = document.getElementById('progreso-quiz');
  const contadorTiempo = document.getElementById('contador-tiempo');
  const resultadoQuiz = document.getElementById('resultado-quiz');
  const puntuacionFinal = document.getElementById('puntuacion-final');
  const correctasQuiz = document.getElementById('correctas-quiz');
  const tiempoRestanteQuiz = document.getElementById('tiempo-restante-quiz');
  const bonificacionQuiz = document.getElementById('bonificacion-quiz');
  const nivelQuiz = document.getElementById('nivel-quiz');
  const reintentarQuiz = document.getElementById('reintentar-quiz');

  // Preguntas del quiz
  const preguntasQuiz = [
    {
      pregunta: '¿Cuál es la longitud mínima recomendada para una contraseña segura?',
      opciones: [
        '6 caracteres',
        '8 caracteres', 
        '12 caracteres',
        '16 caracteres'
      ],
      correcta: 2,
      explicacion: 'Se recomiendan al menos 12 caracteres para mayor seguridad.'
    },
    {
      pregunta: '¿Qué característica hace que la autenticación de dos factores sea más segura?',
      opciones: [
        'Usa dos contraseñas diferentes',
        'Requiere algo que sabes y algo que tienes',
        'Solo funciona en dispositivos móviles',
        'Es más rápida que la autenticación simple'
      ],
      correcta: 1,
      explicacion: '2FA combina algo que sabes (contraseña) con algo que tienes (teléfono, token).'
    },
    {
      pregunta: '¿Cuál de estas es una práctica recomendada para proteger datos personales?',
      opciones: [
        'Usar la misma contraseña para todas las cuentas',
        'Compartir contraseñas con familiares cercanos',
        'Revisar permisos de aplicaciones regularmente',
        'Guardar contraseñas en el navegador'
      ],
      correcta: 2,
      explicacion: 'Revisar permisos evita que apps accedan a información innecesaria.'
    },
    {
      pregunta: '¿Qué deberías hacer si recibes un correo sospechoso de tu banco?',
      opciones: [
        'Hacer clic en el enlace para verificar',
        'Responder con tu información personal',
        'Contactar al banco por teléfono oficial',
        'Reenviarlo a amigos para advertirles'
      ],
      correcta: 2,
      explicacion: 'Siempre verifica contactando directamente con la entidad por medios oficiales.'
    },
    {
      pregunta: '¿Por qué es importante mantener el software actualizado?',
      opciones: [
        'Para tener las funciones más nuevas',
        'Los parches corrigen vulnerabilidades de seguridad',
        'Las actualizaciones mejoran el rendimiento',
        'Es requerido por los fabricantes'
      ],
      correcta: 1,
      explicacion: 'Las actualizaciones incluyen parches que corrigen fallos de seguridad.'
    },
    {
      pregunta: '¿Qué es un gestor de contraseñas?',
      opciones: [
        'Una persona que recuerda tus contraseñas',
        'Una aplicación que guarda contraseñas en texto plano',
        'Un software que almacena y genera contraseñas seguras',
        'Un método para escribir contraseñas en papel'
      ],
      correcta: 2,
      explicacion: 'Los gestores almacenan contraseñas cifradas y pueden generar contraseñas fuertes.'
    },
    {
      pregunta: '¿Cuál de estas NO es una característica de una contraseña segura?',
      opciones: [
        'Longitud de al menos 12 caracteres',
        'Incluir mayúsculas, minúsculas, números y símbolos',
        'Ser fácil de recordar para el usuario',
        'Contener información personal como fecha de nacimiento'
      ],
      correcta: 3,
      explicacion: 'La información personal hace las contraseñas predecibles y fáciles de adivinar.'
    },
    {
      pregunta: '¿Qué deberías hacer antes de conectar a una red Wi-Fi pública?',
      opciones: [
        'Desactivar el firewall',
        'Compartir archivos en la red',
        'Realizar transacciones bancarias',
        'Usar una VPN para cifrar la conexión'
      ],
      correcta: 3,
      explicacion: 'Las VPN cifran tu tráfico, protegiéndote en redes públicas.'
    },
    {
      pregunta: '¿Cuál es el principal riesgo de hacer clic en enlaces de correos no solicitados?',
      opciones: [
        'Puede ralentizar tu computadora',
        'Puede instalar malware sin tu conocimiento',
        'Puede cambiar tu fondo de pantalla',
        'Puede llenar tu bandeja de entrada'
      ],
      correcta: 1,
      explicacion: 'Los enlaces maliciosos pueden descargar e instalar malware automáticamente.'
    },
    {
      pregunta: '¿Qué información NUNCA deberías compartir por correo electrónico?',
      opciones: [
        'Tu nombre completo',
        'Tu dirección de casa',
        'Contraseñas o números de tarjetas de crédito',
        'Tu número de teléfono'
      ],
      correcta: 2,
      explicacion: 'Información sensible como contraseñas y datos financieros nunca debe compartirse por correo.'
    }
  ];

  let preguntaIndex = 0;
  let puntuacion = 0;
  let respuestasCorrectas = 0;
  let tiempoRestante = 60;
  let intervaloQuiz;
  let intervaloReloj;

  // Inicializar el juego
  function inicializarQuiz() {
    preguntaIndex = 0;
    puntuacion = 0;
    respuestasCorrectas = 0;
    tiempoRestante = 60;
    
    // Actualizar interfaz
    tiempoQuiz.textContent = tiempoRestante;
    preguntaActual.textContent = '1';
    totalPreguntas.textContent = preguntasQuiz.length;
    puntuacionQuiz.textContent = '0';
    resultadoQuiz.style.display = 'none';
    
    // Iniciar temporizador
    if (intervaloQuiz) clearInterval(intervaloQuiz);
    if (intervaloReloj) clearInterval(intervaloReloj);
    
    intervaloReloj = setInterval(actualizarReloj, 1000);
    
    // Mostrar primera pregunta
    mostrarPregunta();
  }

  function mostrarPregunta() {
    const pregunta = preguntasQuiz[preguntaIndex];
    textoPregunta.textContent = pregunta.pregunta;
    
    // Actualizar progreso
    const progreso = ((preguntaIndex) / preguntasQuiz.length) * 100;
    progresoQuiz.style.width = `${progreso}%`;
    
    // Crear opciones
    opcionesContainer.innerHTML = '';
    pregunta.opciones.forEach((opcion, index) => {
      const boton = document.createElement('button');
      boton.className = 'opcion';
      boton.textContent = opcion;
      boton.addEventListener('click', () => manejarRespuesta(index));
      opcionesContainer.appendChild(boton);
    });
  }

  function manejarRespuesta(opcionIndex) {
    const pregunta = preguntasQuiz[preguntaIndex];
    const opciones = document.querySelectorAll('.opcion');
    
    // Deshabilitar todos los botones
    opciones.forEach(opcion => {
      opcion.disabled = true;
    });
    
    // Marcar respuesta correcta/incorrecta
    if (opcionIndex === pregunta.correcta) {
      opciones[opcionIndex].classList.add('correcta');
      respuestasCorrectas++;
      
      // Calcular puntos basados en tiempo restante
      const puntosBase = 100;
      const bonusTiempo = Math.floor(tiempoRestante / 2);
      const puntosPregunta = puntosBase + bonusTiempo;
      
      puntuacion += puntosPregunta;
      puntuacionQuiz.textContent = puntuacion;
    } else {
      opciones[opcionIndex].classList.add('incorrecta');
      opciones[pregunta.correcta].classList.add('correcta');
    }
    
    // Siguiente pregunta después de un breve delay
    setTimeout(() => {
      preguntaIndex++;
      if (preguntaIndex < preguntasQuiz.length) {
        preguntaActual.textContent = preguntaIndex + 1;
        mostrarPregunta();
      } else {
        clearInterval(intervaloReloj);
        mostrarResultadoQuiz();
      }
    }, 2000);
  }

  function actualizarReloj() {
    tiempoRestante--;
    tiempoQuiz.textContent = tiempoRestante;
    contadorTiempo.textContent = tiempoRestante;
    
    if (tiempoRestante <= 0) {
      clearInterval(intervaloReloj);
      mostrarResultadoQuiz();
    }
  }

  function mostrarResultadoQuiz() {
    resultadoQuiz.style.display = 'block';
    
    // Calcular bonificación por tiempo
    const bonificacion = Math.floor(tiempoRestante * 5);
    const puntuacionTotal = puntuacion + bonificacion;
    
    puntuacionFinal.textContent = puntuacionTotal;
    correctasQuiz.textContent = respuestasCorrectas;
    tiempoRestanteQuiz.textContent = tiempoRestante;
    bonificacionQuiz.textContent = bonificacion;
    
    // Determinar nivel
    let nivel = '';
    const porcentaje = (respuestasCorrectas / preguntasQuiz.length) * 100;
    
    if (porcentaje >= 90 && tiempoRestante >= 20) {
      nivel = '<h4>¡Experto en Seguridad!</h4><p>Excelentes conocimientos y rapidez. Eres un experto en protección de datos.</p>';
    } else if (porcentaje >= 70) {
      nivel = '<h4>Buen Conocimiento</h4><p>Tienes buenos conocimientos de seguridad, pero puedes mejorar tu velocidad.</p>';
    } else if (porcentaje >= 50) {
      nivel = '<h4>Nivel Intermedio</h4><p>Conoces los conceptos básicos, pero necesitas más práctica.</p>';
    } else {
      nivel = '<h4>Principiante</h4><p>Es importante seguir aprendiendo sobre protección de datos personales.</p>';
    }
    
    nivelQuiz.innerHTML = nivel;
  }

  // Event listeners
  reintentarQuiz.addEventListener('click', inicializarQuiz);

  // Inicializar el juego
  inicializarQuiz();
});

