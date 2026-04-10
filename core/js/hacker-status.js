/** 
 * SK SOLUCIONES - GLOBAL SECURITY STATUS ENGINE
 * Synchronizes hacker-style connection diagnostics across all footers.
 */
(function() {
    document.addEventListener('DOMContentLoaded', () => {
        const statusText = document.getElementById('hacker-status-text');
        const indicator = document.getElementById('hacker-conn-indicator');
        const ipDisplay = document.getElementById('hacker-ip-display');
        const msDisplay = document.getElementById('hacker-ms-display');
        
        if (!statusText || !indicator) return;

        // 1. Connection Handshake Sequence
        const sequences = ["ESTABLISHING HANDSHAKE...", "ENCRYPTING CHANNEL...", "SECURE CONNECTION ESTABLISHED"];
        let seqIndex = 0;
        
        const runSequence = setInterval(() => {
            statusText.innerText = sequences[seqIndex];
            seqIndex++;
            if (seqIndex >= sequences.length) {
                clearInterval(runSequence);
                indicator.style.background = "#00e5ff"; 
                indicator.style.boxShadow = "0 0 15px #00e5ff";
            }
        }, 800);

        // 2. Real-time IP Detection
        fetch('https://api.ipify.org?format=json')
            .then(res => res.json())
            .then(data => {
                if (ipDisplay) ipDisplay.innerText = `REMOTE_IP: ${data.ip}`;
            })
            .catch(() => {
                if (ipDisplay) ipDisplay.innerText = `REMOTE_IP: ENCRYPTED_GUEST`;
            });

        // 3. Execution Performance Fluctuation
        setInterval(() => {
            if (msDisplay) {
                const randomMs = (Math.random() * (0.09 - 0.02) + 0.02).toFixed(2);
                msDisplay.innerText = `EXEC_TIME: ${randomMs}ms`;
            }
        }, 500);
    });
})();
