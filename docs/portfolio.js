const budget = document.querySelector('#budget');
function update() {
  const limit = budget.valueAsNumber;
  document.querySelector('#ms').value = limit + ' ms';
  document.querySelector('#decision').textContent = limit < 90
    ? 'Neither model meets this latency budget.'
    : limit < 574
      ? 'Only the smaller model fits. It missed eight queries.'
      : 'Both fit. The larger model fixed seven misses at an extra 484 ms of p95 latency.';
}
budget.addEventListener('input', update);
update();
