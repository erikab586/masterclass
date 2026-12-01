const { createApp, onBeforeUnmount, onMounted, reactive } = Vue;

const eventDate = new Date('2027-02-13T12:00:00-05:00').getTime();
const pad = (value) => String(value).padStart(2, '0');

createApp({
  setup() {
    const time = reactive({
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    });
    const testimonials = [
      {
        name: 'Gloria',
        image: 'assets/t-gloria.png',
        alt: 'Gloria, estudiante de la masterclass',
        quote: '“Transformé mis ahorros en propiedades de remate y multipliqué mi dinero con la asesoría correcta.”'
      },
      {
        name: 'Javier',
        image: 'assets/t-javier.png',
        alt: 'Javier, estudiante de la masterclass',
        quote: '“Lo único que puedo decirles es que confíen, que la contacten, porque me ha dado muchísimos consejos y muy buenos.”'
      },
      {
        name: 'John',
        image: 'assets/t-john.png',
        alt: 'John, estudiante de la masterclass',
        quote: '“Tu masterclass me abrió los ojos a nuevos caminos para empezar a invertir con poco dinero.”'
      }
    ];
    const activeTestimonial = Vue.ref(0);
    const isMobile = Vue.ref(window.matchMedia('(max-width:760px)').matches);
    let countdownTimer;
    let resizeQuery;
    let revealObserver;

    function updateCountdown() {
      const remaining = Math.max(0, eventDate - Date.now());
      const seconds = Math.floor(remaining / 1000);
      time.days = pad(Math.floor(seconds / 86400));
      time.hours = pad(Math.floor((seconds % 86400) / 3600));
      time.minutes = pad(Math.floor((seconds % 3600) / 60));
      time.seconds = pad(seconds % 60);
    }

    function moveTestimonial(step) {
      activeTestimonial.value = (activeTestimonial.value + step + testimonials.length) % testimonials.length;
    }

    function updateViewport(event) {
      isMobile.value = event.matches;
    }

    onMounted(() => {
      updateCountdown();
      countdownTimer = window.setInterval(updateCountdown, 1000);

      resizeQuery = window.matchMedia('(max-width:760px)');
      if (resizeQuery.addEventListener) {
        resizeQuery.addEventListener('change', updateViewport);
      } else {
        resizeQuery.addListener(updateViewport);
      }

      const revealTargets = document.querySelectorAll(
        '.hero, .countdown, .medios, .fecha, .porque, .modulos, .empieza, .precios, .video-sec, .stats, .learn, .testi, .card, .plan, .stat, .testi__card'
      );

      if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealTargets.forEach((target) => {
          target.classList.add('reveal');
          revealObserver.observe(target);
        });
      } else {
        revealTargets.forEach((target) => target.classList.add('is-visible'));
      }
    });

    onBeforeUnmount(() => {
      window.clearInterval(countdownTimer);
      if (resizeQuery) {
        if (resizeQuery.removeEventListener) {
          resizeQuery.removeEventListener('change', updateViewport);
        } else {
          resizeQuery.removeListener(updateViewport);
        }
      }
      if (revealObserver) revealObserver.disconnect();
    });

    return {
      activeTestimonial,
      currentYear: new Date().getFullYear(),
      isMobile,
      moveTestimonial,
      testimonials,
      time
    };
  }
}).mount('#app');
