
$(window).on('load', function () {
  setTimeout(function () {
    $('.fixed-screen').remove();
  }, 4700);
});

$(document).ready(function () {
  $('form').on('submit', function (e) {
    e.preventDefault();

    let allCorrect = true;
    let messages = [];

    if ($('.inputname').val() === 'suad') {
      $('.inputname').css('border', '1px solid green');
      
    } else {
      $('.inputname').css('border', '1px solid red');
      messages.push('❌ Name is incorrect');
      allCorrect = false;
    }

    if ($('.inputemail').val() === 'suad@gmail.com') {
      $('.inputemail').css('border', '1px solid green');
    } else {
      $('.inputemail').css('border', '1px solid red');
      messages.push('❌ Email is incorrect');
      allCorrect = false;
    }


    if ($('.inputlastname').val() === 'iyad') {
      $('.inputlastname').css('border', '1px solid green');
    } else {
      $('.inputlastname').css('border', '1px solid red');
      messages.push('❌ Last name is incorrect');
      allCorrect = false;
    }


    if ($('.inputphone').val() === '0599177537') {
      $('.inputphone').css('border', '1px solid green');
    } else {
      $('.inputphone').css('border', '1px solid red');
      messages.push('❌ Phone number is incorrect');
      allCorrect = false;
    }


    if ($('.inputsubject').val() === 'join') {
      $('.inputsubject').css('border', '1px solid green');
    } else {
      $('.inputsubject').css('border', '1px solid red');
      messages.push('❌ Subject is incorrect');
      allCorrect = false;
    }


    if (allCorrect) {
      alert('✅ All data is correct!');
    } else {
      alert(messages.join('\n'));
    }

  });

 $('.carousel').carousel({
  interval: 1000
});
});
$(document).ready(function() {

  function enableDarkMode() {
    $('body, #coursepage, .top-left, section, footer, .navbar, .btn2, .apps, .btns, .cont, .Contact, .Social-media, .content-top, .top, .container-courses, .container-num, .num, .center-btns, .big-div, .form1, .all-forms, .contact-div,.top-right')
      .css('background-color', 'black');

    $('.apps, .container-num, .num').css('border', 'none');

    $('.content-center, .sections-header p, .top-left p, .top-left h2, .form-group label, .sections-header h3, .Contact a, footer, .Social-media, .top h1, .top p, .container-courses p, .container-num, .num, .num h1, .title, .form1,.top-right')
      .css('color', 'white');

    $('.navbar a').css('color', 'white');
    $('.active a').css('background-color', 'black');
  }

  function disableDarkMode() {
    $('body, #coursepage, .top-left, section, footer, .navbar, .btn2, .apps, .btns, .cont, .Contact, .Social-media, .top, .container-courses, .container-num, .num, .center-btns, .big-div, .form1, .all-forms, .contact-div')
      .css('background-color', '#F1F1F3');
      $('.content-top').css('background-color', '#FCFCFD')

    $('.content-center, .sections-header p, .top-left p, .top-left h2, .form-group label, .sections-header h3, .Contact a, footer, .Social-media, .top h1, .top p, .container-courses p, .container-num, .num, .num h1, .title, .form1')
      .css('color', 'black');

    $('.navbar a').css('color', 'black');
    $('.active a').css('background-color', '#e7e7e7');
  }

  if (localStorage.getItem('darkMode') === 'enabled') {
    enableDarkMode();
  }

  $('.click').on('click', function() {
    enableDarkMode();
    localStorage.setItem('darkMode', 'enabled'); 
  });

  $('.click').on('dblclick', function() {
    disableDarkMode();
    localStorage.setItem('darkMode', 'disabled');  
  });

});
$(document).ready(function() {
  function showBoxes() {
    $('.box').each(function(i) {
      let elementTop = $(this).offset().top;
      let windowBottom = $(window).scrollTop() + $(window).height();

      if (elementTop < windowBottom - 100) {
        setTimeout(() => {
          $(this).addClass('show');
        }, i * 400); 
      }
    });
  }

  $(window).on('scroll', showBoxes);
  showBoxes();
});
// $(document).ready(function() {
//   function showAboutDivs() {
//     $('.div-about').each(function(i) {
//       let elementTop = $(this).offset().top;
//       let windowBottom = $(window).scrollTop() + $(window).height();

//       if (elementTop < windowBottom - 100) {
//         setTimeout(() => {
//           $(this).addClass('show');
//         }, i * 100); // كل عنصر بعد 0.3 ثانية من اللي قبله
//       }
//     });
//   }

//   $(window).on('scroll', showAboutDivs);
//   showAboutDivs();
// });
// $(document).ready(function() {
//   function showThumbnails() {
//     $('.thumbnail').each(function(i) {
//       let elementTop = $(this).offset().top;
//       let windowBottom = $(window).scrollTop() + $(window).height();

//       if (elementTop < windowBottom - 100) {
//         setTimeout(() => {
//           $(this).addClass('show');
//         }, i * 100); // كل صورة بعد 0.3 ثانية من اللي قبلها
//       }
//     });
//   }

//   $(window).on('scroll', showThumbnails);
//   showThumbnails();
// });
// $(document).ready(function() {
//   function showPersons() {
//     $('.person').each(function(i) {
//       let elementTop = $(this).offset().top;
//       let windowBottom = $(window).scrollTop() + $(window).height();

//       if (elementTop < windowBottom - 100) {
//         setTimeout(() => {
//           $(this).addClass('show');
//         }, i * 100); // كل عنصر يظهر بعد 0.3 ثانية من اللي قبله
//       }
//     });
//   }

//   $(window).on('scroll', showPersons);
//   showPersons();
// });















