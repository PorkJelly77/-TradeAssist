setTimeout(() => {
  console.log("[DEBUG] Setting up submit interceptor...");
  
  // Intercept ALL form submissions
  document.addEventListener('submit', function(e) {
    console.log("[DEBUG] SUBMIT EVENT TRIGGERED on:", e.target?.id);
    console.log("[DEBUG] Target tag:", e.target?.tagName);
    
    if (!e.target || e.target.tagName !== 'FORM') {
      console.log("[DEBUG] WARNING: Target is NOT a form!");  
    }
    
    // Check if quoteForm
    if (e.target?.id === 'quoteForm') {
      console.log("[DEBUG] Quote form submitted!");
      console.log("[DEBUG] Default prevented:", e.defaultPrevented);
      
      // Read form data
      const fd = new FormData(e.target);
      const o = Object.fromEntries(fd.entries());
      console.log("[DEBUG] Form data:", JSON.stringify(o));
    }
  }, true); // Capture phase
  

  // Manual test - try dispatching a submit event
  setTimeout(() => {
    const quotePage = document.querySelector('[data-page="quotes"]');
    if (!quotePage) return;
    
    const form = quotePage.querySelector('#quoteForm');
    if (form) {
      console.log("[DEBUG] Manually dispatching submit on #quoteForm...");
      form.dispatchEvent(new Event('submit'));
    }
  }, 1000);
  
}, 500);
