```javascript
// SCROLL SUAVE

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();

    const target = document.querySelector(
      this.getAttribute('href')
    );

    if(target){
      target.scrollIntoView({
        behavior:'smooth'
      });
    }
  });
});

// ANIMAÇÃO AO ROLAR

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add('show');

    }

  });

},{
  threshold:0.15
});

document.querySelectorAll(
'.card, .portfolio-item, .sobre-card, .case-card'
).forEach(el => {

  el.classList.add('hidden');

  observer.observe(el);

});

// HEADER COM EFEITO

window.addEventListener('scroll', () => {

  const header = document.querySelector('header');

  if(window.scrollY > 50){

    header.style.boxShadow =
    '0 10px 30px rgba(0,0,0,.08)';

  }else{

    header.style.boxShadow = 'none';

  }

});
```
