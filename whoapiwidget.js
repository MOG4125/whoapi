(function() {
    // 1. Create a container element dynamically on their page
    const container = document.createElement('div');
    container.className = 'whois-container';
    container.style = "font-family: sans-serif; max-width: 500px; padding: 25px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); margin: 20px 0;";

    // 2. Inject the HTML layout straight into their page
    container.innerHTML = `
        <h3 style="margin-top: 0; margin-bottom: 6px; color: #1e293b; font-size: 20px;">Domain WHOIS Lookup</h3>
        <p style="margin: 0 0 15px 0; color: #64748b; font-size: 14px;">Check registration, expiration, and registrar details instantly.</p>
        <div style="display: flex; gap: 8px; margin-bottom: 15px;">
            <input type="text" id="whoisInput" placeholder="Enter domain (e.g., google.com)" style="flex: 1; padding: 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 15px; outline: none;">
            <button id="whoisBtn" style="padding: 12px 24px; background: #3b82f6; color: white; border: none; border-radius: 6px; font-size: 15px; font-weight: 500; cursor: pointer;">Search</button>
        </div>
        <div id="whoisLoader" style="display: none; color: #64748b; font-style: italic; font-size: 14px; margin-bottom: 10px;">Connecting to registries...</div>
        <div id="whoisError" style="display: none; color: #ef4444; background: #fef2f2; padding: 10px; border-radius: 6px; font-size: 14px; margin-bottom: 10px; border: 1px solid #fee2e2;"></div>
        <div id="whoisCard" style="display: none; background: #f8fafc; padding: 18px; border-radius: 8px; border: 1px solid #e2e8f0; border-left: 4px solid #3b82f6;">
            <h4 id="outDomain" style="margin: 0 0 12px 0; text-transform: uppercase; color: #0f172a; font-size: 16px;"></h4>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #334155;">
                <p style="margin: 0;"><strong>Registrar:</strong> <span id="outRegistrar"></span></p>
                <p style="margin: 0;"><strong>Created On:</strong> <span id="outCreated"></span></p>
                <p style="margin: 0;"><strong>Expires On:</strong> <span id="outExpires"></span></p>
                <p style="margin: 0;"><strong>Nameservers:</strong> <span id="outNS"></span></p>
            </div>
        </div>
    `;

    // Find where the script was placed and insert the widget layout right there
    const currentScript = document.currentScript;
    currentScript.parentNode.insertBefore(container, currentScript);

    // 3. Attach the search button function logic
    document.getElementById('whoisBtn').addEventListener('click', async () => {
        const input = document.getElementById('whoisInput').value;
        const loader = document.getElementById('whoisLoader');
        const errorBox = document.getElementById('whoisError');
        const card = document.getElementById('whoisCard');
        
        loader.style.display = 'block';
        errorBox.style.display = 'none';
        card.style.display = 'none';

        if (!input) {
            loader.style.display = 'none';
            errorBox.innerText = 'Please enter a valid domain name.';
            errorBox.style.display = 'block';
            return;
        }

        // REPLACE WITH YOUR ACTUAL PUTER WORKER LINK
        const apiBaseUrl = "https://whoapi.puter.work";

        try {
            const fetchUrl = `${apiBaseUrl.replace(/\/$/, '')}/api/whois?domain=${encodeURIComponent(input)}`;
            const response = await fetch(fetchUrl);
            const payload = await response.json();
            loader.style.display = 'none';

            if (!payload.success) {
                errorBox.innerText = payload.error || 'Server error.';
                errorBox.style.display = 'block';
                return;
            }

            if (payload.message) {
                errorBox.innerText = payload.message;
                errorBox.style.display = 'block';
                return;
            }

            document.getElementById('outDomain').innerText = payload.data.domain;
            document.getElementById('outRegistrar').innerText = payload.data.registrar;
            document.getElementById('outCreated').innerText = payload.data.created !== 'N/A' ? new Date(payload.data.created).toLocaleDateString() : 'N/A';
            document.getElementById('outExpires').innerText = payload.data.expires !== 'N/A' ? new Date(payload.data.expires).toLocaleDateString() : 'N/A';
            document.getElementById('outNS').innerText = payload.data.nameservers.join(', ') || 'None';
            
            card.style.display = 'block';
        } catch (err) {
            loader.style.display = 'none';
            errorBox.innerText = 'Service temporarily unavailable.';
            errorBox.style.display = 'block';
        }
    });
})();
