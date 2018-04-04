$(document).ready(function(){
  $('head').append(`
  <link rel="stylesheet" href="https://rawgit.com/wiki/jmeade11/FEWD/css/codepen-styles.css" type="text/css" />
  `);
  $('body').append(`
<section class="instructions" id="help">
  <img src="https://cdn.rawgit.com/wiki/jmeade11/FEWD/images/svg/ga-logo.svg" alt="Lab Logo" id="logo">
  <img src="https://cdn.rawgit.com/wiki/jmeade11/FEWD/images/svg/ga-lab-animated.svg" alt="Lab Logo" id="lab-logo">
  <h1>Learning jQuery Syntax</h1>
  <h4>Instructions</h4>
  <p>Use what you've to learned to accomplish each of the listed tasks below. Use any of the techniques we discussed, such as hide(), show(), slideUp(), slideDown(), and css(), or you can look in the <a href="https://api.jquery.com/" target="_blank">jQuery API documentation</a> for other methods that will work.</p>
  <h4 class="tasks">Tasks:</h4>
     <ol>
    <li>When clicking on the grow button, change the width of the <strong>first</strong> box to 10rem.</li>
    <li>Hide and show <strong>all</strong> the boxes with the HIDE and SHOW buttons.</li>
    <li>Change color of the reset button to orange.</li>
     <li><strong>BONUS</strong> Can you write some code to reset <strong>all</strong> of the properties you changed?</li>
  </ol>
</section>
<button id="btn-help">?</button>
  `);
  $('#btn-help').on('click', function(){
    $('#help').fadeToggle('slow');
  });
});
