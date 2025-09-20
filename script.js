  // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        const href = a.getAttribute('href');
        if(href.length>1){
          e.preventDefault();
          document.querySelector(href)?.scrollIntoView({behavior:'smooth'});
        }
      })
    });

    // Theme handling (auto/light/dark)
    const root = document.documentElement;
    const saved = localStorage.getItem('theme');
    const themeBtn = document.getElementById('themeBtn');
    const toast = document.getElementById('toast');

    function applyTheme(mode){
      if(mode==='light' || mode==='dark'){
        root.setAttribute('data-theme', mode);
      } else {
        // auto uses system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.setAttribute('data-theme', prefersDark? 'dark':'light');
      }
      localStorage.setItem('theme', mode);
      toast.style.display='block';
      setTimeout(()=>toast.style.display='none', 1800);
    }

    // Initialize
    applyTheme(saved || 'auto');
    document.getElementById('y').textContent = new Date().getFullYear();

    // Toggle through auto → light → dark
    const modes = ['auto','light','dark'];
    let idx = modes.indexOf(saved)||0;
    themeBtn.addEventListener('click', ()=>{
      idx = (idx+1)%modes.length; applyTheme(modes[idx]);
    });