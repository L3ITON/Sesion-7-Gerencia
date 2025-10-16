// Búsqueda simple de texto dentro del contenido
document.getElementById('searchIcon').addEventListener('click', function() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const content = document.querySelector('main').innerText.toLowerCase();

  if (query.trim() === '') {
    alert('Por favor, ingresa un término para buscar.');
    return;
  }

  if (content.includes(query)) {
    alert(`Se encontró el término "${query}" en el contenido.`);
  } else {
    alert(`No se encontró el término "${query}".`);
  }
});

// Efecto de transición entre páginas
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    const target = e.currentTarget.getAttribute('href');
    if (target && target.endsWith('.html')) {
      e.preventDefault();
      document.body.classList.add('fade-out');
      setTimeout(() => {
        window.location.href = target;
      }, 400);
    }
  });
});
