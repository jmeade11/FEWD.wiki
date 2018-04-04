$(document).ready(function(){
  $('head').append(`
<link rel="stylesheet" href="https://rawgit.com/wiki/jmeade11/FEWD/css/codepen-styles.css" type="text/css" />
<style>
html {
  min-height: 100vh;
  background: #eee;
}

#help {
  box-sizing: border-box;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 10vh;
  background-color: rgba(0,0,0,.9);
  color: white;
}

#btn-help {
  position: fixed;
  bottom: 0;
  right: 0;
  margin: 2vh;
  background-color: red;
  border-radius: 50%;
  height: 10vh;
  width: 10vh;
  color: white;
  font-weight: 900;
  font-size: 5vh;
  box-shadow: -5px -8px 0 rgba(0,0,0,.25) inset, 2px 5px 0 rgba(255,255,255,.25) inset;
  outline: none;
  cursor: pointer;
  border-color: transparent;
}

.tasks {
  text-align: left;
}

#logo {
  height: 10vh;
  position: absolute;
  top: 32vh;
  left: 65vh;
}

#lab-logo {
  height: 30vh;
}
a {
background-color: #eee;
}
/*Instruction Styles*/
body {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.exercise {
  padding: 1rem 0;
}
</style>
`);
  $('body').append(`
<section class="instructions" id="help">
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
