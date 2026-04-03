$(function(){

  /* ── Navbar Scroll ── */
  $(window).on('scroll', function(){
    if($(this).scrollTop() > 60){
      $('#mainNav').addClass('scrolled');
      $('#backTop').addClass('show');
    } else {
      $('#mainNav').removeClass('scrolled');
      $('#backTop').removeClass('show');
    }
    // Active nav link
    $('section').each(function(){
      var t = $(this).offset().top - 80;
      var b = t + $(this).outerHeight();
      var id = $(this).attr('id');
      if($(window).scrollTop() >= t && $(window).scrollTop() < b){
        $('.nav-link').removeClass('active');
        $('.nav-link[href="#'+id+'"]').addClass('active');
      }
    });
  });

  /* ── Back to Top ── */
  $('#backTop').on('click', function(){
    $('html,body').animate({scrollTop:0}, 400);
  });

  /* ── Fade-up on scroll ── */
  function checkVisible(){
    $('.fade-up').each(function(){
      var top = $(this).offset().top;
      var win = $(window).scrollTop() + $(window).height();
      if(win > top + 40){ $(this).addClass('visible'); }
    });
  }
  checkVisible();
  $(window).on('scroll', checkVisible);

  /* ── Toast Helper ── */
  function showToast(msg, type){
    var bg = type === 'success' ? 'text-bg-success' : 'text-bg-danger';
    $('#myToast').removeClass('text-bg-success text-bg-danger').addClass(bg);
    $('#toastMsg').text(msg);
    var t = new bootstrap.Toast(document.getElementById('myToast'), {delay:3500});
    t.show();
  }

  /* ── Custom Validation Helper ── */
  function validateField($el){
    var val = $el.val().trim();
    var ok = true;
    if($el.prop('required') && val === '') ok = false;
    if($el.attr('minlength') && val.length < parseInt($el.attr('minlength'))) ok = false;
    if($el.attr('type') === 'email' && val !== ''){
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!re.test(val)) ok = false;
    }
    if($el.attr('pattern') && val !== ''){
      var patt = new RegExp($el.attr('pattern'));
      if(!patt.test(val)) ok = false;
    }
    if($el.is('select') && val === '') ok = false;
    $el.toggleClass('is-invalid', !ok).toggleClass('is-valid', ok);
    return ok;
  }

  /* ── Feedback Form ── */
  $('#feedbackForm input, #feedbackForm select, #feedbackForm textarea').on('input change', function(){
    validateField($(this));
  });

  $('#feedbackForm').on('submit', function(e){
    e.preventDefault();
    var valid = true;
    $(this).find('input[required], select[required], textarea[required]').each(function(){
      if(!validateField($(this))) valid = false;
    });
    // Star rating check
    var rated = $('input[name="rating"]:checked').length > 0;
    if(!rated){ $('#ratingError').show(); valid = false; }
    else { $('#ratingError').hide(); }
    if(!valid){ showToast('Please fill all required fields correctly.', 'error'); return; }
    showToast('Thank you! Your feedback has been submitted. 🎉', 'success');
    this.reset();
    $(this).find('.is-valid, .is-invalid').removeClass('is-valid is-invalid');
    $('#ratingError').hide();
  });

  /* ── Contact Form ── */
  $('#contactForm input, #contactForm select, #contactForm textarea').on('input change', function(){
    validateField($(this));
  });

  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    var valid = true;
    $(this).find('input[required], textarea[required]').each(function(){
      if(!validateField($(this))) valid = false;
    });
    if(!valid){ showToast('Please fill all required fields correctly.', 'error'); return; }
    showToast('Message sent! We\'ll get back to you shortly. ✅', 'success');
    this.reset();
    $(this).find('.is-valid, .is-invalid').removeClass('is-valid is-invalid');
  });

  /* ── Newsletter ── */
  $('#nlBtn').on('click', function(){
    var em = $('#nlEmail').val().trim();
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(em)){
      $('#nlMsg').css('color','#f87171').text('Please enter a valid email address.').show();
    } else {
      $('#nlMsg').css('color','#86efac').text('You\'ve been subscribed! Welcome aboard. 🎉').show();
      $('#nlEmail').val('');
      setTimeout(function(){ $('#nlMsg').hide(); }, 4000);
    }
  });

  /* ── Smooth scroll for nav ── */
  $('a[href^="#"]').on('click', function(e){
    var target = $(this.getAttribute('href'));
    if(target.length){
      e.preventDefault();
      $('html,body').animate({scrollTop: target.offset().top - 70}, 500);
      $('#navMenu').collapse('hide');
    }
  });

});
