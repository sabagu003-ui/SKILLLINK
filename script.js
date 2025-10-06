// script.js - Basic interactions for SkillLink prototype
document.addEventListener('DOMContentLoaded', function(){
  // Redirect from splash to login after 3 seconds if on index.html
  if(window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')){
    setTimeout(function(){
      window.location.href = 'login.html';
    }, 3000);
  }

  // simple file preview on profile edit
  var fileInput = document.getElementById('profile-pic-input');
  if(fileInput){
    fileInput.addEventListener('change', function(e){
      var file = e.target.files[0];
      if(!file) return;
      var img = document.getElementById('profile-pic-preview');
      img.src = URL.createObjectURL(file);
    });
  }

  // search form on home/browse
  var searchForm = document.getElementById('search-form');
  if(searchForm){
    searchForm.addEventListener('submit', function(e){
      e.preventDefault();
      var q = document.getElementById('q').value.trim();
      if(!q) { alert('Type a skill or name to search'); return; }
      // navigate to browse with query param (prototype)
      window.location.href = 'browse.html?q=' + encodeURIComponent(q);
    });
  }
});
