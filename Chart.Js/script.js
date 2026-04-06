const labels = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho'];

const temperatura = [22, 24, 27, 23, 20, 18];
const umidade = [90, 89, 93, 87, 88, 82];


new Chart(document.getElementById('graficoLinha'), {
  type: 'line',
  data: {
    labels: labels,
    datasets: [
      {
        label: 'Temperatura',
        data: temperatura,
        borderColor: '#ff00ff',
        backgroundColor: 'rgba(255,0,255,0.2)',
        tension: 0.4
      },
      {
        label: 'Umidade',
        data: umidade,
        borderColor: '#00ffff',
        backgroundColor: 'rgba(0,255,255,0.2)',
        tension: 0.4
      }
    ]
  },
  options: {
    plugins: {
      legend: {
        labels: {
          color: '#00ffff'
        }
      }
    },
    scales: {
      x: {
        ticks: { color: '#00ffff' }
      },
      y: {
        ticks: { color: '#00ffff' }
      }
    }
  }
});


new Chart(document.getElementById('graficoBarra'), {
  type: 'bar',
  data: {
    labels: labels,
    datasets: [
      {
        label: 'Temperatura',
        data: temperatura,
        backgroundColor: '#ff00ff'
      },
      {
        label: 'Umidade',
        data: umidade,
        backgroundColor: '#00ffff'
      }
    ]
  },
  options: {
    plugins: {
      legend: {
        labels: {
          color: '#00ffff'
        }
      }
    },
    scales: {
      x: {
        ticks: { color: '#00ffff' }
      },
      y: {
        ticks: { color: '#00ffff' }
      }
    }
  }
});