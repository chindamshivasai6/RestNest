// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  "use strict";

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll(".needs-validation");

  // Loop over them and prevent submission
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false,
    );
  });
})();

(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
  function syncTheme() { const dark = root.dataset.bsTheme === 'dark'; if(button) { button.setAttribute('aria-pressed', String(dark)); button.querySelector('i').className = dark ? 'bi bi-sun' : 'bi bi-moon-stars'; } }
  syncTheme();
  button?.addEventListener('click', () => { root.dataset.bsTheme = root.dataset.bsTheme === 'dark' ? 'light' : 'dark'; write('restnest-theme',root.dataset.bsTheme); syncTheme(); });
  const tax = document.getElementById('tax-toggle');
  { let included = read('restnest-tax') === 'true'; if(tax) tax.checked = included; const update = () => { for(const el of document.querySelectorAll('[data-base-price]')) { const price = Number(el.dataset.basePrice) * (included ? 1.18 : 1); el.textContent = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(price); } for(const label of document.querySelectorAll('.night-label')) label.textContent = included ? '/ night incl. est. tax' : '/ night'; }; update(); tax?.addEventListener('change',()=>{included=tax.checked;write('restnest-tax',String(included));update();}); }
})();

(() => {
  const sort = document.getElementById('sort');
  if (sort?.form) { sort.form.querySelector('.sort-apply')?.setAttribute('hidden',''); sort.addEventListener('change',()=>sort.form.requestSubmit()); }
  const image = document.getElementById('image');
  const preview = document.getElementById('upload-preview');
  let objectUrl;
  if (image && preview) image.addEventListener('change',()=>{
    if(objectUrl) URL.revokeObjectURL(objectUrl);
    const file=image.files[0]; preview.hidden=true; preview.removeAttribute('src');
    if(file && ['image/jpeg','image/png'].includes(file.type) && file.size<=5*1024*1024){objectUrl=URL.createObjectURL(file);preview.src=objectUrl;preview.hidden=false;}
  });
  for(const flash of document.querySelectorAll('[data-flash="success"]')) setTimeout(()=>{if(window.bootstrap && !flash.matches(':hover,:focus-within')) bootstrap.Alert.getOrCreateInstance(flash).close();},5000);
  for(const form of document.querySelectorAll('.needs-validation')) form.addEventListener('submit',event=>{if(event.defaultPrevented || !form.checkValidity())return; const button=form.querySelector('button[type="submit"]');if(button){button.disabled=true;button.setAttribute('aria-busy','true');}});
  window.addEventListener('pageshow',()=>{for(const button of document.querySelectorAll('button[aria-busy="true"]')){button.disabled=false;button.removeAttribute('aria-busy');}});
})();

// Mobile expandable search
(() => {
    const toggle = document.getElementById("mobile-search-toggle");
    const search = document.getElementById("navbar-search");

    if (!toggle || !search) return;

    const input = search.querySelector('input[name="q"]');
    const icon = toggle.querySelector("i");
    const mobile = window.matchMedia("(max-width: 1199.98px)");

    function setSearch(open, focusInput = false) {
        search.classList.toggle("is-open", open);

        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute(
            "aria-label",
            open ? "Close search" : "Open search"
        );

        icon.className = open
            ? "bi bi-x-lg"
            : "bi bi-search";

        if (open && focusInput) {
            input?.focus();
        }
    }

    toggle.addEventListener("click", () => {
        const isOpen = search.classList.contains("is-open");
        setSearch(!isOpen, !isOpen);
    });

    // Keep active search queries visible
    if (mobile.matches && input?.value.trim()) {
        setSearch(true);
    }

    // Close search when Escape is pressed
    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            mobile.matches &&
            search.classList.contains("is-open")
        ) {
            setSearch(false);
            toggle.focus();
        }
    });

    // Handle desktop/mobile resizing
    mobile.addEventListener("change", (event) => {
        setSearch(event.matches && Boolean(input?.value.trim()));
    });
})();
