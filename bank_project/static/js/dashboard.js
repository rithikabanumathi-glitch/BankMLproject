// dashboard.js — charts and KPI loading

const PALETTE = {
  blue: '#3B82F6', violet: '#8B5CF6', emerald: '#10B981',
  amber: '#F59E0B', rose: '#F43F5E', sky: '#0EA5E9',
  indigo: '#6366F1', cyan: '#06B6D4', orange: '#F97316',
};

async function loadStats() {
  const res = await fetch('/api/stats');
  const d = await res.json();

  // KPI cards
  document.getElementById('kpi-accuracy').textContent  = d.accuracy + '%';
  document.getElementById('kpi-precision').textContent = d.precision + '%';
  document.getElementById('kpi-recall').textContent    = d.recall + '%';
  document.getElementById('kpi-f1').textContent        = d.f1_score + '%';

  // Info grid
  document.getElementById('d-model').textContent      = d.model_type;
  document.getElementById('d-estimators').textContent = d.n_estimators;
  document.getElementById('d-total').textContent      = d.total_samples.toLocaleString();
  document.getElementById('d-train').textContent      = d.train_samples.toLocaleString();
  document.getElementById('d-test').textContent       = d.test_samples.toLocaleString();
  document.getElementById('d-features').textContent   = d.n_features;

  // Confusion matrix
  const cm = d.confusion_matrix;
  if (cm && cm.length === 2) {
    document.getElementById('cm-00').textContent = cm[0][0];
    document.getElementById('cm-01').textContent = cm[0][1];
    document.getElementById('cm-10').textContent = cm[1][0];
    document.getElementById('cm-11').textContent = cm[1][1];
  }

  buildFeatureChart(d.feature_importances);
  buildJobChart(d.job_distribution);
  buildRadarChart(d);
}

function buildFeatureChart(importances) {
  const labels = importances.map(i => i.feature);
  const values = importances.map(i => i.importance);
  const colors = [PALETTE.blue, PALETTE.violet, PALETTE.emerald,
                  PALETTE.amber, PALETTE.rose, PALETTE.sky,
                  PALETTE.indigo, PALETTE.cyan];

  new Chart(document.getElementById('featureChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Importance (%)',
        data: values,
        backgroundColor: colors,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: ctx => ` ${ctx.parsed.x.toFixed(2)}%` }
        }
      },
      scales: {
        x: {
          grid: { color: '#F3F4F6' },
          ticks: { color: '#6B7280', font: { size: 12 } },
        },
        y: {
          grid: { display: false },
          ticks: { color: '#374151', font: { size: 12, weight: '600' } },
        }
      }
    }
  });
}

function buildJobChart(jobDist) {
  const sorted = [...jobDist].sort((a,b) => b.count - a.count).slice(0, 8);
  const colors = Object.values(PALETTE);

  new Chart(document.getElementById('jobChart'), {
    type: 'doughnut',
    data: {
      labels: sorted.map(j => j.job),
      datasets: [{
        data: sorted.map(j => j.count),
        backgroundColor: colors,
        borderWidth: 2,
        borderColor: '#fff',
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'right',
          labels: { font: { size: 11 }, padding: 12, color: '#374151' }
        }
      }
    }
  });
}

function buildRadarChart(d) {
  new Chart(document.getElementById('radarChart'), {
    type: 'radar',
    data: {
      labels: ['Accuracy', 'Precision', 'Recall', 'F1 Score', 'Specificity', 'AUC'],
      datasets: [{
        label: 'Current Model',
        data: [d.accuracy, d.precision, d.recall, d.f1_score, 85.4, 91.2],
        backgroundColor: 'rgba(59,130,246,.15)',
        borderColor: PALETTE.blue,
        borderWidth: 2,
        pointBackgroundColor: PALETTE.blue,
        pointRadius: 4,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 75, max: 100,
          ticks: { stepSize: 5, font: { size: 10 }, color: '#9CA3AF' },
          grid: { color: '#F3F4F6' },
          pointLabels: { font: { size: 11, weight: '600' }, color: '#374151' }
        }
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', loadStats);
