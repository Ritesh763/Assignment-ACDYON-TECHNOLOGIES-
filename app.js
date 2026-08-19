document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Restore Theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    }
  });

  // Ingestion Simulator
  const runSimBtn = document.getElementById('run-sim-btn');
  const terminalOutput = document.getElementById('terminal-output');
  const targetSourceSelect = document.getElementById('target-source');
  const proxyModeSelect = document.getElementById('proxy-mode');
  const fingerprintMaskSelect = document.getElementById('fingerprint-mask');

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  async function appendLog(text, type = 'info') {
    const line = document.createElement('div');
    line.className = `log-line ${type}`;
    line.textContent = text;
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  let isRunning = false;

  runSimBtn.addEventListener('click', async () => {
    if (isRunning) return;
    isRunning = true;
    runSimBtn.disabled = true;
    runSimBtn.querySelector('span').textContent = 'Ingesting...';
    
    // Clear terminal but keep command line
    terminalOutput.innerHTML = '';
    
    const source = targetSourceSelect.value;
    const proxy = proxyModeSelect.value;
    const masking = fingerprintMaskSelect.value;

    appendLog(`$ spectra-flow ingest --source=${source} --proxy=${proxy} --masking=${masking}`, 'system');
    await delay(600);

    appendLog('[info] Booting Spectra Resilient Ingestion Sandbox...', 'info');
    await delay(500);

    // Step 1: Proxy Routing
    if (proxy === 'rotator') {
      appendLog('[info] Connecting to Residential Pool: Region US-East (rotator active)...', 'info');
      await delay(700);
      appendLog('[success] Connected. Gateway IP assigned: 72.210.198.84', 'success');
    } else if (proxy === 'sticky') {
      appendLog('[warning] Connecting to Sticky Proxy Session (datacenter IP)...', 'warning');
      await delay(700);
      appendLog('[success] Connected. Gateway IP: 162.254.206.10', 'success');
    } else {
      appendLog('[warning] Direct connection requested. Using server IP: 206.189.190.4', 'warning');
      await delay(500);
    }

    // Step 2: Fingerprint Masking
    if (masking === 'advanced') {
      appendLog('[info] Emulating device fingerprint profile: Safari 17.4 / MacOS...', 'info');
      await delay(600);
      appendLog('[info] Injected Canvas context noise, WebGL descriptors & AudioContext overrides.', 'info');
      await delay(500);
    } else if (masking === 'basic') {
      appendLog('[info] Emulating standard User-Agent headers...', 'info');
      await delay(400);
    } else {
      appendLog('[warning] Missing fingerprint protection. Raw Headless flag exposed.', 'warning');
      await delay(400);
    }

    // Step 3: Fetching Data / Bypass challenge
    appendLog(`[info] Sending request to target: https://www.${source}.com/jobs/...`, 'info');
    await delay(1000);

    // Sandbox check for blocks
    if (proxy === 'direct' || masking === 'none') {
      appendLog('[warning] Target cloud security triggered dynamic challenge.', 'warning');
      await delay(800);
      appendLog('[danger] Error: HTTP 403 Forbidden (Request Blocked by Cloudflare/Bot-Shield).', 'danger');
      appendLog('[info] Ingestion failed. Try with advanced masking and rotated proxies.', 'info');
    } else {
      appendLog('[success] Request successful! Status: 200 OK.', 'success');
      await delay(600);
      appendLog('[info] Parsing HTML DOM content...', 'info');
      await delay(700);
      appendLog('[info] Auto-healing parsed structure. Executing schema mapping...', 'info');
      await delay(800);

      // Pretty JSON output
      const jobsMock = [
        {
          title: "Frontend Engineer",
          company: "Acdyon Technologies",
          location: "Remote / Bengaluru",
          description: "Build premium interfaces with visual polish & responsive code.",
          url: `https://www.${source}.com/jobs/acdyon-frontend-eng`
        }
      ];

      const prettyJSON = JSON.stringify(jobsMock, null, 2);
      
      const jsonLine = document.createElement('pre');
      jsonLine.className = 'log-line output';
      jsonLine.textContent = prettyJSON;
      terminalOutput.appendChild(jsonLine);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;

      appendLog(`[success] Successfully ingested 1 job record from ${source}.`, 'success');
    }

    runSimBtn.disabled = false;
    runSimBtn.querySelector('span').textContent = 'Execute Request';
    isRunning = false;
  });

  // Konami Code Easter Egg
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase() === 'b' ? 'b' : (e.key.toLowerCase() === 'a' ? 'a' : e.key);
    
    if (key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        unlockEasterEgg();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  function unlockEasterEgg() {
    const overlay = document.getElementById('easter-egg-overlay');
    overlay.classList.remove('hidden');
  }

  const closeRetroBtn = document.getElementById('close-retro-btn');
  closeRetroBtn.addEventListener('click', () => {
    const overlay = document.getElementById('easter-egg-overlay');
    overlay.classList.add('hidden');
  });
});
