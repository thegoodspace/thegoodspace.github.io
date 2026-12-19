// Intestazione e piè di pagina comuni a tutte le pagine (italiano e inglese)
(function () {
  var page = document.body.getAttribute('data-page');
  var en = document.documentElement.lang === 'en';
  var CALL = 'https://calendly.com/flaventura12/the-good-space-call-conoscitiva';
  var LOGO = 'https://images.squarespace-cdn.com/content/v1/6536a2c95c35ec2111c2f2e1/523e4642-6a30-42cb-b07a-d14bdbabb945/LOGOTIPOS_THEGOODSPACE_PRINCIPAL.png?format=750w';
  // pagina italiana -> pagina inglese
  var MAP = {
    'index.html': 'index.html', 'approccio.html': 'approach.html', 'chi-sono.html': 'about.html',
    'lavora-con-me.html': 'work-with-me.html', 'coaching-1-1.html': 'coaching-1-1.html',
    'coaching-di-gruppo.html': 'group-coaching.html', 'aziende.html': 'companies.html',
    'inizia-gratis.html': 'start-free.html', 'privacy.html': 'privacy.html',
    'cookie.html': 'cookie.html', 'termini.html': 'terms.html', '404.html': 'index.html'
  };
  var REV = {};
  Object.keys(MAP).forEach(function (k) { if (k !== '404.html') REV[MAP[k]] = k; });
  var itHref = en ? '../' + (REV[page] || 'index.html') : (page || 'index.html');
  var enHref = en ? (page || 'index.html') : 'en/' + (MAP[page] || 'index.html');
  var lang = '<span class="lang"><a href="' + itHref + '"' + (en ? '' : ' class="on"') + ' lang="it">IT</a><a href="' + enHref + '"' + (en ? ' class="on"' : '') + ' lang="en">EN</a></span>';

  var T = en ? {
    banner: 'Site under construction · preview version. Parts highlighted in yellow are still to be decided.',
    approach: ['approach.html', 'My approach'], work: 'Work with me',
    sub: [['work-with-me.html', 'All paths'], ['coaching-1-1.html', '1:1 coaching'], ['group-coaching.html', 'Group coaching'], ['companies.html', 'Companies & partners']],
    about: ['about.html', 'About me'], free: ['start-free.html', 'Start free'], book: 'Book a call',
    tagline: 'Somatic coaching for the leap you keep postponing.<br>Online and in Barcelona · italiano, español, english.',
    fWork: 'Work with me', fTGS: 'The Good Space', nl: 'The newsletter', nlText: 'I write when I have something real to tell you.',
    name: 'Your name', email: 'Your email', join: 'Subscribe', thanks: '<strong>Thank you!</strong> I’ve sent you an email to confirm your subscription.',
    note: 'By subscribing you agree to receive my emails. You can unsubscribe anytime.', legal: [['privacy.html', 'Privacy'], ['cookie.html', 'Cookies'], ['terms.html', 'Terms & conditions']],
    vat: 'VAT', todo: '[number]'
  } : {
    banner: 'Sito in costruzione · versione di prova. Le parti evidenziate in giallo sono ancora da decidere.',
    approach: ['approccio.html', 'Il mio approccio'], work: 'Lavora con me',
    sub: [['lavora-con-me.html', 'Tutte le strade'], ['coaching-1-1.html', 'Coaching 1:1'], ['coaching-di-gruppo.html', 'Coaching di gruppo'], ['aziende.html', 'Aziende e partner']],
    about: ['chi-sono.html', 'Chi sono'], free: ['inizia-gratis.html', 'Inizia gratis'], book: 'Prenota una call',
    tagline: 'Coaching somatico per il salto che continui a rimandare.<br>Online e a Barcellona · italiano, español, english.',
    fWork: 'Lavora con me', fTGS: 'The Good Space', nl: 'La newsletter', nlText: 'Scrivo quando ho qualcosa di vero da dirti.',
    name: 'Il tuo nome', email: 'La tua email', join: 'Iscriviti', thanks: '<strong>Grazie!</strong> Ti ho mandato un’email per confermare l’iscrizione: controlla anche promozioni e spam.',
    note: 'Iscrivendoti accetti di ricevere le mie email. Puoi cancellarti quando vuoi.', legal: [['privacy.html', 'Privacy'], ['cookie.html', 'Cookie'], ['termini.html', 'Termini e condizioni']],
    vat: 'P. IVA', todo: '[numero]'
  };
  var a = function (h, l) { return '<a href="' + h + '">' + l + '</a>'; };
  var subs = T.sub.map(function (x) { return a(x[0], x[1]); }).join('');
  var noBanner = ['fine-anno.html', 'coaching-di-gruppo.html'].indexOf(document.body.getAttribute('data-page')) !== -1;
  var header = (noBanner ? '' : '<div class="todo-banner">' + T.banner + '</div>') +
    '<header class="site-header"><div class="wrap">' +
    '<a class="logo" href="index.html" aria-label="The Good Space | Flavia Ventura, home"><img src="' + LOGO + '" alt="The Good Space"><span class="logo-name">| Flavia Ventura</span></a>' +
    '<button class="menu-toggle" aria-label="Menu" aria-expanded="false">☰</button>' +
    '<nav class="nav">' + a(T.approach[0], T.approach[1]) +
    '<div class="dropdown"><button type="button">' + T.work + '</button><div class="dropdown-menu"><div class="inner">' + subs + '</div></div></div>' +
    a(T.about[0], T.about[1]) + a(T.free[0], T.free[1]) +
    '<a class="btn btn--small" href="' + CALL + '" target="_blank" rel="noopener">' + T.book + '</a>' + lang + '</nav>' +
    '</div></header>';
  var footer = '<footer class="site-footer"><div class="wrap"><div class="footer-grid">' +
    '<div><a class="footer-logo" href="index.html"><img src="' + LOGO + '" alt="The Good Space"><span class="logo-name">| Flavia Ventura</span></a><p>' + T.tagline + '</p></div>' +
    '<div><h4>' + T.fWork + '</h4><ul>' + T.sub.slice(1).concat([T.free]).map(function (x) { return '<li>' + a(x[0], x[1]) + '</li>'; }).join('') + '</ul></div>' +
    '<div><h4>' + T.fTGS + '</h4><ul><li>' + a(T.approach[0], T.approach[1]) + '</li><li>' + a(T.about[0], T.about[1]) + '</li>' +
    '<li><a href="https://ritiriitineranti.it/" target="_blank" rel="noopener">Ritiri Itineranti</a></li><li><a href="mailto:hello@thegoodspace.it">hello@thegoodspace.it</a></li>' +
    '<li><a href="https://www.instagram.com/_the_good_space_/" target="_blank" rel="noopener">Instagram</a></li></ul></div>' +
    '<div id="footer-newsletter"><h4>' + T.nl + '</h4><p>' + T.nlText + '</p>' +
    '<form class="form" data-form="newsletter"><input type="text" name="name" placeholder="' + T.name + '" required><input type="email" name="email" placeholder="' + T.email + '" required><button class="btn btn--noarrow" type="submit">' + T.join + '</button></form>' +
    '<p class="form-msg">' + T.thanks + '</p><p class="form-note">' + T.note + ' ' + a(T.legal[0][0], 'Privacy policy') + '</p></div>' +
    '</div><div class="footer-bottom"><span>© <span id="year">2026</span> The Good Space · Flavia Ventura · ' + T.vat + ' <span class="todo">' + T.todo + '</span></span>' +
    '<span>' + T.legal.map(function (x) { return a(x[0], x[1]); }).join(' · ') + '</span></div></div></footer>';
  header = header.replace('href="' + page + '"', 'href="' + page + '" class="active"');
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
})();
