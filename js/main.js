
(function () {
  'use strict';

  var burger = document.getElementById('burger');
  if (!burger) return;

  
  var mobileNav = document.querySelector('.mobile-nav');
  if (!mobileNav) return;

  var anchorLinks = mobileNav.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = link.getAttribute('href');

      
      if (target && target.indexOf('#modal-') === 0) return;

      
      burger.checked = false;

      
      if (target && target !== '#') {
        e.preventDefault();
        var section = document.querySelector(target);
        if (section) {
          var headerHeight = document.querySelector('header')
            ? document.querySelector('header').offsetHeight
            : 0;
          var top = section.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });
})();
