// Small helper for the contact form
function sendMessage(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const status = document.getElementById('status');
  if(!name || !email || !message){
    status.textContent = 'Please fill all fields.';
    return;
  }
  // For static sites, open mailto as a simple fallback
  const subject = encodeURIComponent('Portfolio contact from ' + name);
  const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
  window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
  status.textContent = 'Opening your mail client...';
}

// Set year in footer
document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();
});
