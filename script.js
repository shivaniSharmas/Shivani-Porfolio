
    window.addEventListener('scroll', reveal);

    function reveal(){
      let reveals = document.querySelectorAll('.reveal');

      for(let i = 0; i < reveals.length; i++){

        let windowHeight = window.innerHeight;
        let revealTop = reveals[i].getBoundingClientRect().top;
        let revealPoint = 150;

        if(revealTop < windowHeight - revealPoint){
          reveals[i].classList.add('active');
        }
      }
    }

    reveal();

    /**accordion */
    const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {
    const header = item.querySelector(".accordion-header");

    header.addEventListener("click", () => {

        accordionItems.forEach(acc => {
            if(acc !== item){
                acc.classList.remove("active");
            }
        });

        item.classList.toggle("active");
    });
});