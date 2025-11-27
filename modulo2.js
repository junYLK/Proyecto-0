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
  const sections = document.querySelectorAll('.content-section');
  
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

// SISTEMA DE EVALUACIÓN
document.addEventListener('DOMContentLoaded', function() {
  const questions = document.querySelectorAll('.question');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const submitBtn = document.getElementById('submit-btn');
  const retryBtn = document.getElementById('retry-btn');
  const currentQuestionSpan = document.getElementById('current-question');
  const totalQuestionsSpan = document.getElementById('total-questions');
  const quizContainer = document.querySelector('.quiz-container');
  const resultsContainer = document.querySelector('.results-container');
  const finalScoreSpan = document.getElementById('final-score');
  const resultsFeedback = document.getElementById('results-feedback');
  
  let currentQuestion = 0;
  const totalQuestions = questions.length;
  const userAnswers = new Array(totalQuestions).fill(null);
  
  const correctAnswers = ['b', 'b', 'b', 'a', 'a'];
  
  totalQuestionsSpan.textContent = totalQuestions;
  showQuestion(currentQuestion);
  updateButtons();
  
  function showQuestion(index) {
    questions.forEach((question, i) => {
      question.classList.toggle('active', i === index);
    });
    currentQuestionSpan.textContent = index + 1;
  }
  
  function updateButtons() {
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.style.display = currentQuestion < totalQuestions - 1 ? 'block' : 'none';
    submitBtn.style.display = currentQuestion === totalQuestions - 1 ? 'block' : 'none';
  }
  
  function saveAnswer(questionIndex, answer) {
    userAnswers[questionIndex] = answer;
  }
  
  nextBtn.addEventListener('click', function() {
    if (currentQuestion < totalQuestions - 1) {
      currentQuestion++;
      showQuestion(currentQuestion);
      updateButtons();
    }
  });
  
  prevBtn.addEventListener('click', function() {
    if (currentQuestion > 0) {
      currentQuestion--;
      showQuestion(currentQuestion);
      updateButtons();
    }
  });
  
  questions.forEach((question, questionIndex) => {
    const options = question.querySelectorAll('input[type="radio"]');
    options.forEach(option => {
      option.addEventListener('change', function() {
        saveAnswer(questionIndex, this.value);
      });
    });
  });
  
  submitBtn.addEventListener('click', function() {
    const unanswered = userAnswers.filter(answer => answer === null).length;
    
    if (unanswered > 0) {
      alert(`Por favor responde todas las preguntas. Te faltan ${unanswered} pregunta(s).`);
      return;
    }
    
    let score = 0;
    userAnswers.forEach((answer, index) => {
      if (answer === correctAnswers[index]) {
        score++;
      }
    });
    
    showResults(score);
  });
  
  function showResults(score) {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    finalScoreSpan.textContent = score;
    
    let feedback = '';
    if (score === totalQuestions) {
      feedback = `
        <p><strong>¡Excelente trabajo!</strong> Dominas completamente los conceptos de malware y APT.</p>
        <p>Estás listo para avanzar al siguiente módulo.</p>
      `;
    } else if (score >= totalQuestions * 0.7) {
      feedback = `
        <p><strong>¡Buen trabajo!</strong> Tienes un buen entendimiento de malware y amenazas avanzadas.</p>
        <p>Revisa las preguntas incorrectas para fortalecer tu conocimiento.</p>
      `;
    } else {
      feedback = `
        <p><strong>Necesitas repasar</strong> los conceptos de malware y APT.</p>
        <p>Te recomendamos revisar el contenido del módulo antes de continuar.</p>
      `;
    }
    
    resultsFeedback.innerHTML = feedback;
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
  }
  
  retryBtn.addEventListener('click', function() {
    userAnswers.fill(null);
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
      radio.checked = false;
    });
    
    currentQuestion = 0;
    showQuestion(currentQuestion);
    updateButtons();
    
    quizContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    document.getElementById('evaluacion-modulo').scrollIntoView({ behavior: 'smooth' });
  });
});

// FUNCIONALIDADES PARA EL VIDEO
document.addEventListener('DOMContentLoaded', function() {
  // Elementos del video
  const videoPlaceholder = document.getElementById('video-placeholder');
  const videoEmbed = document.getElementById('video-embed');
  const playButton = document.getElementById('play-video');
  const pauseButton = document.getElementById('pause-video');
  const videoIframe = videoEmbed.querySelector('iframe');
  
  let isVideoPlaying = false;

  // Función para reproducir video
  function playVideo() {
    videoPlaceholder.style.display = 'none';
    videoEmbed.style.display = 'block';
    isVideoPlaying = true;
    playButton.style.display = 'none';
    pauseButton.style.display = 'block';
    
    // Agregar parámetro autoplay a la URL del iframe
    const src = videoIframe.src;
    if (!src.includes('autoplay=1')) {
      videoIframe.src = src + (src.includes('?') ? '&' : '?') + 'autoplay=1';
    }
    
    // Trackear evento de reproducción (para analytics)
    console.log('Video reproducido - Malware y APT');
  }

  // Función para pausar video
  function pauseVideo() {
    // Para pausar un video de YouTube embebido, necesitamos usar la API
    // Por ahora, simplemente recargamos el iframe sin autoplay
    videoPlaceholder.style.display = 'block';
    videoEmbed.style.display = 'none';
    isVideoPlaying = false;
    playButton.style.display = 'block';
    pauseButton.style.display = 'none';
    
    // Remover autoplay
    const src = videoIframe.src.replace('&autoplay=1', '').replace('?autoplay=1', '');
    videoIframe.src = src;
  }

  // Event listeners
  videoPlaceholder.addEventListener('click', playVideo);
  playButton.addEventListener('click', playVideo);
  pauseButton.addEventListener('click', pauseVideo);

  // Control con teclado
  document.addEventListener('keydown', function(e) {
    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      if (isVideoPlaying) {
        pauseVideo();
      } else {
        playVideo();
      }
    }
  });

  // Seguimiento de progreso del video (simulado)
  function trackVideoProgress() {
    if (isVideoPlaying) {
      // En una implementación real, usarías la API de YouTube
      // para obtener el progreso real del video
      console.log('Video en reproducción...');
    }
  }

  // Simular seguimiento cada 30 segundos
  setInterval(trackVideoProgress, 30000);

  // Funcionalidad para los recursos descargables
  const resourceLinks = document.querySelectorAll('.resource-link');
  
  resourceLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const resourceType = this.querySelector('h5') ? this.closest('.resource-card').querySelector('h5').textContent : 'Recurso';
      
      // Simular descarga/visualización
      console.log(`Accediendo a: ${resourceType}`);
      
      // Mostrar mensaje de simulación
      alert(`En una implementación real, esto descargaría/abriría: ${resourceType}`);
      
      // Trackear evento de recurso
      trackResourceAccess(resourceType);
    });
  });

  // Función para trackear acceso a recursos
  function trackResourceAccess(resourceName) {
    console.log(`Recurso accedido: ${resourceName}`);
    // Aquí iría el código para analytics (Google Analytics, etc.)
  }

  // Control de volumen con rueda del mouse (sobre el video)
  videoEmbed.addEventListener('wheel', function(e) {
    if (isVideoPlaying) {
      e.preventDefault();
      // En una implementación real, controlarías el volumen
      // a través de la API de YouTube
      console.log('Ajuste de volumen con rueda del mouse');
    }
  }, { passive: false });

  // Pantalla completa (simulada)
  videoEmbed.addEventListener('dblclick', function() {
    if (isVideoPlaying) {
      console.log('Modo pantalla completa activado');
      // En una implementación real, activarías pantalla completa
      // videoIframe.requestFullscreen();
    }
  });

  // Carga perezosa del iframe para mejor performance
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !isVideoPlaying) {
        // Precargar el video cuando esté visible
        videoIframe.src = videoIframe.dataset.src || videoIframe.src;
        observer.unobserve(entry.target);
      }
    });
  });

  observer.observe(videoEmbed);
});

// El resto del JavaScript permanece igual (navegación, evaluación, etc.)