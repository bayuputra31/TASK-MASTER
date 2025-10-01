$(document).ready(function() {
  // Smooth scroll
  $('a.nav-link, .btn').click(function(e) {
    if(this.hash !== "") {
      e.preventDefault();
      const hash = this.hash;
      $('html, body').animate({
        scrollTop: $(hash).offset().top - 70
      }, 800);
    }
  });

  // Alert saat submit form
  $('form').submit(function(e){
    e.preventDefault();
    alert("Terima kasih! Form anda telah dikirim.");
    $(this).trigger("reset");
  });
});
