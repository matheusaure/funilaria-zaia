const quoteLink = document.querySelector('#quote-link');
const quoteUrl = new URL(quoteLink.href);

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    quoteUrl.searchParams.set(
      'text',
      'Olá, Zaia! Gostaria de pedir um orçamento para ' + link.dataset.service + ' do meu carro.'
    );
    quoteLink.href = quoteUrl.href;
  });
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealing');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal]').forEach((section) => reveal.observe(section));
}
