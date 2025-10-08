const input = document.getElementById('texto');
const btn = document.getElementById('verificar');
const resultado = document.getElementById('resultado');

btn.addEventListener('click', () => {
  const texto = input.value.toLowerCase().replace(/[\W_]/g, '');
  const invertido = texto.split('').reverse().join('');
  
  if (texto === '') {
    resultado.textContent = '⚠️ Escribe algo para verificar.';
    resultado.style.color = '#ff9800';
  } else if (texto === invertido) {
    resultado.textContent = '✅ Es un palíndromo';
    resultado.style.color = 'green';
  } else {
    resultado.textContent = '❌ No es un palíndromo';
    resultado.style.color = 'red';
  }
});
