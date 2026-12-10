/* Frise commune (page d'accueil, piste e) : une entrée par satellite ou série, tirée du registre MISSIONS.
   Lu seulement par socle/data/timeline.js au moment de la construction (écrit data/timeline.json) ; pas chargé par la page. */
function TIMELINE(){
  var EV = { orbit:'Mise en service', add:'Lancement d\'un satellite de la série', loss:'Perte d\'un satellite ou d\'un instrument', note:'Autre étape' };
  return MISSIONS.map(function(m){
    var ev = m.events || [], L = ev.filter(function(e){ return e.type === 'launch'; })[0], E = ev.filter(function(e){ return e.type === 'end'; })[0];
    return { id:m.id, name:m.name, short:m.short, start:L.date, end:E ? E.date : null, src:m.refs[L.ref], endSrc:E ? m.refs[E.ref] : null,
      agency:m.agency, targets:['earth'],
      events:ev.filter(function(e){ return EV[e.type]; }).map(function(e){ return { date:e.date, label:OBS_T(e.label || EV[e.type]), src:m.refs[e.ref] }; }) };
  });
}
