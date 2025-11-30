document.addEventListener("DOMContentLoaded",()=>{
  const navbar=document.getElementById("navbar");
  const navLinksContainer=document.getElementById("nav-links");
  const navLinks=document.querySelectorAll(".nav-link");
  const hamburger=document.getElementById("hamburger");
  const sections=document.querySelectorAll("section[id]");
  const backToTop=document.getElementById("backToTop");
  const fades=document.querySelectorAll(".fade");
  const contactForm=document.getElementById("contactForm");
  const toast=document.getElementById("toast");
  const downloadBtn=document.getElementById("downloadBtn");
  const scrollBtns=document.querySelectorAll("[data-scroll-to]");
  const statNumbers=document.querySelectorAll(".stat-number[data-count]");

  document.body.classList.add("loaded");

  let lastScroll=0;
  window.addEventListener("scroll",()=>{
    const y=window.scrollY;
    navbar.classList.toggle("scrolled",y>10);
    backToTop.classList.toggle("visible",y>280);
    lastScroll=y;
  },{passive:true});

  const linkByHref={};
  navLinks.forEach(link=>{
    const href=link.getAttribute("href");
    if(href&&href.startsWith("#"))linkByHref[href]=link;
  });

  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id="#"+entry.target.id;
        const active=linkByHref[id];
        if(!active)return;
        navLinks.forEach(l=>l.classList.remove("active"));
        active.classList.add("active");
      }
    });
  },{threshold:0.35,rootMargin:"-80px 0px -40% 0px"});
  sections.forEach(sec=>sectionObserver.observe(sec));

  const fadeObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        fadeObserver.unobserve(entry.target);
        if(entry.target.querySelector(".stat-number[data-count]")){
          animateCounters();
        }
      }
    });
  },{threshold:0.2});
  fades.forEach(el=>fadeObserver.observe(el));

  function animateCounters(){
    statNumbers.forEach(el=>{
      const target=parseInt(el.dataset.count,10);
      const duration=1500;
      const start=performance.now();
      const initial=0;
      function update(now){
        const elapsed=now-start;
        const progress=Math.min(elapsed/duration,1);
        const eased=1-Math.pow(1-progress,3);
        el.textContent=Math.round(initial+(target-initial)*eased);
        if(progress<1)requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }

  navLinks.forEach(link=>{
    link.addEventListener("click",e=>{
      const href=link.getAttribute("href");
      if(href&&href.startsWith("#")){
        e.preventDefault();
        const target=document.querySelector(href);
        if(target)target.scrollIntoView({behavior:"smooth"});
      }
      closeMenu();
    });
  });

  function closeMenu(){
    navLinksContainer.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded","false");
  }

  hamburger.addEventListener("click",()=>{
    const isOpen=navLinksContainer.classList.toggle("open");
    hamburger.classList.toggle("open");
    hamburger.setAttribute("aria-expanded",isOpen);
  });

  document.addEventListener("click",e=>{
    if(!navbar.contains(e.target)&&navLinksContainer.classList.contains("open")){
      closeMenu();
    }
  });

  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&navLinksContainer.classList.contains("open")){
      closeMenu();
      hamburger.focus();
    }
  });

  backToTop.addEventListener("click",()=>{
    window.scrollTo({top:0,behavior:"smooth"});
  });

  scrollBtns.forEach(btn=>{
    btn.addEventListener("click",()=>{
      const targetId=btn.dataset.scrollTo;
      const target=document.getElementById(targetId);
      if(target)target.scrollIntoView({behavior:"smooth"});
    });
  });

  downloadBtn.addEventListener("click",()=>{
    showToast("Portfolio PDF will be available soon!");
  });

  function showToast(msg){
    toast.textContent=msg;
    toast.classList.add("visible");
    setTimeout(()=>toast.classList.remove("visible"),3000);
  }

  function validateField(field){
    const value=field.value.trim();
    const errorEl=field.parentElement.querySelector(".error-msg");
    let msg="";
    if(!value){
      msg="This field is required";
    }else if(field.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){
      msg="Please enter a valid email";
    }
    field.classList.toggle("error",!!msg);
    if(errorEl){
      errorEl.textContent=msg;
      errorEl.classList.toggle("visible",!!msg);
    }
    return!msg;
  }

  const formInputs=contactForm.querySelectorAll("input,textarea");
  formInputs.forEach(input=>{
    input.addEventListener("blur",()=>validateField(input));
    input.addEventListener("input",()=>{
      if(input.classList.contains("error"))validateField(input);
    });
  });

  contactForm.addEventListener("submit",async e=>{
    e.preventDefault();
    let valid=true;
    formInputs.forEach(input=>{
      if(!validateField(input))valid=false;
    });
    if(!valid)return;

    const submitBtn=contactForm.querySelector('button[type="submit"]');
    submitBtn.classList.add("loading");
    submitBtn.disabled=true;

    await new Promise(r=>setTimeout(r,1500));

    submitBtn.classList.remove("loading");
    submitBtn.disabled=false;
    contactForm.reset();
    formInputs.forEach(input=>input.classList.remove("error"));

    const success=contactForm.querySelector(".form-success");
    success.classList.add("visible");
    setTimeout(()=>success.classList.remove("visible"),4000);
    showToast("Message sent successfully!");
  });

  document.querySelectorAll(".project-card,.journal-item").forEach(card=>{
    card.addEventListener("click",()=>{
      showToast("Case study coming soon!");
    });
    card.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){
        e.preventDefault();
        showToast("Case study coming soon!");
      }
    });
  });

  document.querySelectorAll(".link-btn").forEach(btn=>{
    btn.addEventListener("click",e=>{
      e.stopPropagation();
      showToast("Case study coming soon!");
    });
  });
});