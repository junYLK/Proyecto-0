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
  
  // Actualizar navegación activa al hacer scroll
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
  
  // Smooth scroll para enlaces de navegación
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

// Sistema de evaluación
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
  
  // Respuestas correctas
  const correctAnswers = ['b', 'b', 'b', 'b', 'a'];
  
  // Inicializar
  totalQuestionsSpan.textContent = totalQuestions;
  showQuestion(currentQuestion);
  updateButtons();
  
  // Mostrar pregunta específica
  function showQuestion(index) {
    questions.forEach((question, i) => {
      question.classList.toggle('active', i === index);
    });
    currentQuestionSpan.textContent = index + 1;
  }
  
  // Actualizar estado de botones
  function updateButtons() {
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.style.display = currentQuestion < totalQuestions - 1 ? 'block' : 'none';
    submitBtn.style.display = currentQuestion === totalQuestions - 1 ? 'block' : 'none';
  }
  
  // Guardar respuesta
  function saveAnswer(questionIndex, answer) {
    userAnswers[questionIndex] = answer;
  }
  
  // Navegación entre preguntas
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
  
  // Manejar selección de respuestas
  questions.forEach((question, questionIndex) => {
    const options = question.querySelectorAll('input[type="radio"]');
    options.forEach(option => {
      option.addEventListener('change', function() {
        saveAnswer(questionIndex, this.value);
        
        // Auto-avanzar después de seleccionar respuesta (opcional)
        // if (currentQuestion < totalQuestions - 1) {
        //   setTimeout(() => {
        //     currentQuestion++;
        //     showQuestion(currentQuestion);
        //     updateButtons();
        //   }, 500);
        // }
      });
    });
  });
  
  // Enviar evaluación
  submitBtn.addEventListener('click', function() {
    // Verificar que todas las preguntas estén respondidas
    const unanswered = userAnswers.filter(answer => answer === null).length;
    
    if (unanswered > 0) {
      alert(`Por favor responde todas las preguntas. Te faltan ${unanswered} pregunta(s).`);
      return;
    }
    
    // Calcular puntaje
    let score = 0;
    userAnswers.forEach((answer, index) => {
      if (answer === correctAnswers[index]) {
        score++;
      }
    });
    
    // Mostrar resultados
    showResults(score);
  });
  
  // Mostrar resultados
  function showResults(score) {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    finalScoreSpan.textContent = score;
    
    // Generar feedback basado en el puntaje
    let feedback = '';
    if (score === totalQuestions) {
      feedback = `
        <p><strong>¡Excelente trabajo!</strong> Dominas completamente los fundamentos de ciberseguridad.</p>
        <p>Estás listo para avanzar al siguiente módulo.</p>
      `;
    } else if (score >= totalQuestions * 0.7) {
      feedback = `
        <p><strong>¡Buen trabajo!</strong> Tienes un buen entendimiento de los conceptos básicos.</p>
        <p>Revisa las preguntas incorrectas para fortalecer tu conocimiento.</p>
      `;
    } else {
      feedback = `
        <p><strong>Necesitas repasar</strong> los conceptos fundamentales.</p>
        <p>Te recomendamos revisar el contenido del módulo antes de continuar.</p>
      `;
    }
    
    resultsFeedback.innerHTML = feedback;
    
    // Desplazar a la sección de resultados
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
  }
  
  // Reintentar evaluación
  retryBtn.addEventListener('click', function() {
    // Resetear respuestas
    userAnswers.fill(null);
    
    // Resetear selecciones de radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
      radio.checked = false;
    });
    
    // Volver a la primera pregunta
    currentQuestion = 0;
    showQuestion(currentQuestion);
    updateButtons();
    
    // Mostrar quiz y ocultar resultados
    quizContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // Desplazar al inicio del quiz
    document.getElementById('evaluacion-modulo').scrollIntoView({ behavior: 'smooth' });
  });
});

// Animación de entrada para las secciones
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.content-section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'opacity 0.8s, transform 0.8s';
  observer.observe(section);
});