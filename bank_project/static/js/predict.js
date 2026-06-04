// predict.js — prediction form logic

async function loadOptions() {
  const res = await fetch('/api/feature_options');
  const opts = await res.json();
  for (const [field, values] of Object.entries(opts)) {
    const sel = document.getElementById(field);
    if (!sel) continue;
    values.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v; opt.textContent = v;
      sel.appendChild(opt);
    });
  }
}

async function runPrediction() {
  const btn = document.querySelector('.predict-btn');
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner"></span> Predicting…`;

  const fields = ['age','job','marital','education','default','balance',
                  'housing','loan','contact','day','month','duration',
                  'campaign','pdays','previous','poutcome'];
  const payload = {};
  for (const f of fields) {
    const el = document.getElementById(f);
    payload[f] = el ? el.value : 0;
  }

  try {
    const res = await fetch('/api/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    showResult(data);
  } catch (err) {
    alert('Prediction error: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<svg viewBox="0 0 20 20" fill="none"><path d="M10 2l2.4 4.8 5.3.8-3.85 3.75.9 5.27L10 14.1l-4.75 2.5.9-5.27L2.3 7.58l5.3-.78z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg> Predict Subscription`;
  }
}

function showResult(data) {
  document.getElementById('result-placeholder').style.display = 'none';
  const out = document.getElementById('result-output');
  out.style.display = 'block';

  const isYes = data.prediction === 1;
  const verdict = document.getElementById('result-verdict');
  verdict.className = 'result-verdict ' + (isYes ? 'verdict-yes' : 'verdict-no');
  verdict.innerHTML = `
    <span class="verdict-icon">${isYes ? '✅' : '❌'}</span>
    <div>
      <div style="font-size:20px;font-weight:800;">${data.prediction_label}</div>
      <div style="font-size:13px;font-weight:500;opacity:.75;margin-top:4px;">
        ${isYes ? 'Customer is likely to subscribe to a term deposit.' : 'Customer is unlikely to subscribe at this time.'}
      </div>
    </div>`;

  // Probability bars
  const noW = data.probability_no;
  const yesW = data.probability_yes;
  document.getElementById('prob-no-bar').style.width  = noW + '%';
  document.getElementById('prob-yes-bar').style.width = yesW + '%';
  document.getElementById('prob-no-label').textContent  = noW + '%';
  document.getElementById('prob-yes-label').style.color = '#10B981';
  document.getElementById('prob-yes-label').textContent = yesW + '%';
  document.getElementById('prob-no-label').style.color  = '#F43F5E';

  // Confidence
  document.getElementById('confidence-badge').textContent = data.confidence + '%';

  // Tips
  const tips = document.getElementById('result-tips');
  if (isYes) {
    tips.innerHTML = `💡 <strong>Suggestion:</strong> High likelihood of conversion. Prioritise this customer for personalised follow-up, offering competitive interest rates or bundle benefits.`;
  } else {
    tips.innerHTML = `💡 <strong>Suggestion:</strong> Low conversion probability. Consider re-engaging after improving financial standing, or targeting with an alternative product offering.`;
  }
}

// Add spinner style dynamically
const style = document.createElement('style');
style.textContent = `.spinner{display:inline-block;width:14px;height:14px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', loadOptions);
