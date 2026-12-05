// Intestazione e piè di pagina comuni a tutte le pagine
(function(){
var page=document.body.getAttribute('data-page');
var CALL='https://calendly.com/flaventura12/the-good-space-call-conoscitiva';
var LOGO='https://images.squarespace-cdn.com/content/v1/6536a2c95c35ec2111c2f2e1/523e4642-6a30-42cb-b07a-d14bdbabb945/LOGOTIPOS_THEGOODSPACE_PRINCIPAL.png?format=750w';
var css='<style>.nav a.btn,.nav a.btn:hover{color:#fff}</style>';
var header=css+'<div class="todo-banner">Sito in costruzione · versione di prova. Le parti evidenziate in giallo sono ancora da decidere.</div>'+
'<header class="site-header"><div class="wrap">'+
'<a class="logo" href="index.html" aria-label="The Good Space, home"><img src="'+LOGO+'" alt="The Good Space"></a>'+
'<button class="menu-toggle" aria-label="Apri il menu" aria-expanded="false">☰</button>'+
'<nav class="nav"><a href="approccio.html">Il mio approccio</a>'+
'<div class="dropdown"><button type="button">Lavora con me</button><div class="dropdown-menu"><div class="inner"><a href="lavora-con-me.html">Tutte le strade</a><a href="coaching-1-1.html">Coaching 1:1</a><a href="coaching-di-gruppo.html">Coaching di gruppo</a><a href="aziende.html">Aziende e partner</a></div></div></div>'+
'<a href="chi-sono.html">Chi sono</a><a href="inizia-gratis.html">Inizia gratis</a>'+
'<a class="btn btn--small" href="'+CALL+'" target="_blank" rel="noopener">Prenota una call</a></nav>'+
'</div></header>';
var footer='<footer class="site-footer"><div class="wrap"><div class="footer-grid">'+
'<div><a class="footer-logo" href="index.html"><img src="'+LOGO+'" alt="The Good Space"></a>'+
'<p>Coaching somatico per il salto che continui a rimandare.<br>Online e a Barcellona · italiano, español, english.</p></div>'+
'<div><h4>Lavora con me</h4><ul><li><a href="coaching-1-1.html">Coaching 1:1</a></li><li><a href="coaching-di-gruppo.html">Coaching di gruppo</a></li><li><a href="aziende.html">Aziende e partner</a></li><li><a href="inizia-gratis.html">Inizia gratis</a></li></ul></div>'+
'<div><h4>The Good Space</h4><ul><li><a href="approccio.html">Il mio approccio</a></li><li><a href="chi-sono.html">Chi sono</a></li><li><a href="https://ritiriitineranti.it/" target="_blank" rel="noopener">Ritiri Itineranti</a></li><li><a href="mailto:hello@thegoodspace.it">hello@thegoodspace.it</a></li><li><a href="https://www.instagram.com/_the_good_space_/" target="_blank" rel="noopener">Instagram</a></li></ul></div>'+
'<div id="footer-newsletter"><h4>La newsletter</h4><p>Scrivo quando ho qualcosa di vero da dirti.</p>'+
'<form class="form" data-form="newsletter"><input type="text" name="name" placeholder="Il tuo nome" required><input type="email" name="email" placeholder="La tua email" required><button class="btn" type="submit">Iscriviti</button></form>'+
'<p class="form-msg">Grazie! Il modulo verrà collegato a MailerLite a breve.</p>'+
'<p class="form-note">Iscrivendoti accetti di ricevere le mie email. Puoi cancellarti quando vuoi. <a href="privacy.html">Privacy policy</a></p></div>'+
'</div><div class="footer-bottom"><span>© <span id="year">2026</span> The Good Space · Flavia Ventura · P. IVA <span class="todo">[numero]</span></span>'+
'<span><a href="privacy.html">Privacy</a> · <a href="cookie.html">Cookie</a> · <a href="termini.html">Termini e condizioni</a></span></div></div></footer>';
header=header.replace('href="'+page+'"','href="'+page+'" class="active"');
document.body.insertAdjacentHTML('afterbegin',header);
document.body.insertAdjacentHTML('beforeend',footer);
})();
