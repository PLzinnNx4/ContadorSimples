const numero = document.getElementById('numero');
const aumentar = document.getElementById('aumentar');
const diminuir = document.getElementById('diminuir');
const resetar = document.getElementById('resetar');

let count = 0;

aumentar.addEventListener('click', () => {
  count++;
  numero.textContent = count;
  verificarCor();
});

diminuir.addEventListener('click', () => {
  count--;
  numero.textContent = count;
  verificarCor();
});

resetar.addEventListener('click', () => {
  count = 0;
  numero.textContent = count;
  verificarCor();
});

// muda a cor do número dependendo do valor
function verificarCor() {
  if (count > 0) {
    numero.style.color = '#4caf50'; // verde
  } else if (count < 0) {
    numero.style.color = '#e53935'; // vermelho
  } else {
    numero.style.color = 'white'; // neutro
  }
}