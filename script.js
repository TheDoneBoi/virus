document.addEventListener('DOMContentLoaded', () => {
    const actionArea = document.getElementById('action-area');
    const virusBtn = document.getElementById('virus-btn');
    const progressArea = document.getElementById('progress-area');
    const progressBar = document.getElementById('progress-bar');
    const percentage = document.getElementById('percentage');
    const completionArea = document.getElementById('completion-area');
    const title = document.getElementById('title');
    const subtitle = document.getElementById('subtitle');
    
    // Total download time in milliseconds
    const downloadTime = 10000; 
    const updateInterval = 50; // Update every 50ms
    const totalSteps = downloadTime / updateInterval;
    
    virusBtn.addEventListener('click', () => {
        // Hide button, show progress
        actionArea.classList.add('hidden');
        progressArea.classList.remove('hidden');
        
        let currentStep = 0;
        
        // Change text titles to be more ominous
        title.innerText = 'Initializing Download...';
        subtitle.innerText = 'Establishing secure connection...';
        title.style.color = '#ffaa00';
        
        const interval = setInterval(() => {
            currentStep++;
            
            // Calculate progress percentage
            const progress = (currentStep / totalSteps) * 100;
            const displayPercent = Math.min(Math.floor(progress), 100);
            
            // Update UI
            progressBar.style.width = `${progress}%`;
            percentage.innerText = `${displayPercent}%`;
            
            // Update subtitle texts based on progress
            if (displayPercent === 20) subtitle.innerText = 'Bypassing firewall...';
            if (displayPercent === 45) subtitle.innerText = 'Extracting payload...';
            if (displayPercent === 65) subtitle.innerText = 'Injecting into kernel...';
            if (displayPercent === 85) subtitle.innerText = 'Finalizing system takeover...';
            
            // Completion
            if (currentStep >= totalSteps) {
                clearInterval(interval);
                
                // Hide progress, show completion
                progressArea.classList.add('hidden');
                completionArea.classList.remove('hidden');
                
                // Change title to critical state
                title.innerText = 'SYSTEM COMPROMISED';
                title.style.color = '#ff003c';
                title.style.textShadow = '0 0 15px #ff003c';
                subtitle.innerText = 'No action required. It is already too late.';
                subtitle.style.color = '#ff003c';
                
                // Vibrate device if supported
                if (navigator.vibrate) {
                    navigator.vibrate([200, 100, 200, 100, 200, 100, 500]);
                }
            }
        }, updateInterval);
    });
});
