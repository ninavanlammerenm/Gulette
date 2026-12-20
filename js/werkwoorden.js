// ══════════════════════════════════════════════════════
// WERKWOORDEN — welk werkwoord gebruik je?
// Veel Hazaragi-werkwoorden = een woord + een hulpwerkwoord:
//   kaar (werk) + mukunum (ik doe) = ik werk
//   khwab (slaap) + mi-shum (ik word) = ik ga slapen
// Dit tabblad traint welk hulpwerkwoord (of welk werkwoord) erbij hoort.
// Eigen voortgang in S.wwvocab (sleutel = Hazaragi-werkwoord, bijv. 'کار می‌کنم').
// Ids (ww_…) nooit wijzigen of hergebruiken.
// ══════════════════════════════════════════════════════
const WW_HELP={
  kardan:{nl:'doen / maken',ico:'🛠️',expl:'Voor dingen die je dóét: werken, wonen, helpen, denken, koken, vinden.',
    forms:{'1s':['می‌کنم','mukunum','ik doe'],'2s':['می‌کنی','mukuni','jij doet'],'3s':['می‌کنه','mukuna','het doet']},fams:['doen','doen (verleden)']},
  shudan:{nl:'worden',ico:'🌙',expl:'Voor een verandering: wakker worden, gaan slapen, je klaarmaken, naar buiten gaan, klaar zijn.',
    forms:{'1s':['می‌شم','mi-shum','ik word'],'2s':['می‌شی','mi-shi','jij wordt'],'3s':['می‌شه','mi-sha','het wordt']},fams:['worden']},
  dashtan:{nl:'hebben',ico:'🤲',expl:'Voor iets wat je hebt of voelt: tijd hebben, ergens van houden, werk te doen hebben.',
    forms:{'1s':['دارم','darum','ik heb'],'2s':['داری','dari','jij hebt'],'3s':['داره','daara','het heeft']},fams:['hebben']},
  zadan:{nl:'slaan → praten / dragen',ico:'💬',expl:'Voor praten (gap) en iets dragen, zoals een bril.',
    forms:{'1s':['می‌زنم','mi-zanum','ik sla'],'2s':['می‌زنی','mi-zani','jij slaat'],'3s':['می‌زنه','mi-zana','het slaat']},fams:['zanan (dragen/praten)']},
  dadan:{nl:'geven',ico:'🎁',expl:'Voor geven en betalen.',
    forms:{'1s':['می‌دم','me-dum','ik geef'],'2s':['می‌دی','me-di','jij geeft'],'3s':['می‌ده','me-da','het geeft']},fams:['geven']},
};
const WW_ORDER=['kardan','shudan','dashtan','zadan','dadan','','imp'];

// Uitleg per groep: de logica achter het hulpwerkwoord
const WW_UITLEG={
  kardan:`<p><b>De logica:</b> het eerste woord is een <b>ding</b> (een zelfstandig naamwoord): <i>kaar</i> = werk, <i>zendagi</i> = leven, <i>kumak</i> = hulp, <i>fekr</i> = gedachte. Met <i>mukunum</i> (ik doe / ik maak) maak je van dat ding een actie. Jij bent zelf actief bezig.</p>
<p><b>Ezelsbrug:</b> kun je in het Nederlands zeggen <b>ik doe / ik maak [woord]</b>? Dan is het <i>mukunum</i>.<br>
<i>kaar mukunum</i> = ik doe werk = ik werk<br>
<i>kumak mukunum</i> = ik doe hulp = ik help<br>
<i>paida mukunum</i> = ik maak het gevonden = ik vind het</p>
<p><b>Net als in het Nederlands:</b> <i>farq nami-kuna</i> = het maakt geen verschil = maakt niet uit.</p>
<p><b>Vormen:</b> <i>mukunum</i> ik · <i>mukuni</i> jij · <i>mukuna</i> hij/zij · verleden: <i>kadum</i> ik heb gedaan (<i>paida kadum</i> = ik heb het gevonden).</p>`,
  shudan:`<p><b>De logica:</b> er <b>verandert</b> iets. Je gaat van de ene toestand naar de andere: van slapen naar wakker, van niet klaar naar klaar. Je doet het niet echt, het gebeurt met je. Het eerste woord is vaak een eigenschap: <i>bedar</i> (wakker), <i>tayar</i> (klaar), <i>khosh-hal</i> (blij), <i>gum</i> (kwijt).</p>
<p><b>Ezelsbrug:</b> past <b>worden</b> of <b>raken</b> in het Nederlands? Dan is het <i>mi-shum</i>.<br>
<i>bedar mi-shum</i> = ik word wakker<br>
<i>khwab mi-shum</i> = ik raak in slaap = ik ga slapen<br>
<i>berun mi-shum</i> = ik raak buiten = ik ga naar buiten<br>
<i>khosh-hal mi-sha</i> = hij/zij wordt blij</p>
<p><b>shuda</b> = is geworden, voor iets wat al gebeurd is: <i>gum shuda</i> = het is kwijtgeraakt, <i>tir shuda</i> = het is voorbij.</p>
<p><b>Vormen:</b> <i>mi-shum</i> ik · <i>mi-shi</i> jij · <i>mi-sha</i> hij/zij (je hoort ook <i>mayshum</i>).</p>`,
  dashtan:`<p><b>De logica:</b> geen actie en geen verandering, maar iets wat je <b>hebt</b>: tijd, werk, een gevoel, kennis. Het is een toestand.</p>
<p><b>Ezelsbrug:</b> past <b>ik heb</b> in de letterlijke vertaling? Dan is het <i>darum</i>.<br>
<i>wakht darum</i> = ik heb tijd<br>
<i>khosh darum</i> = ik heb het fijn ermee = ik hou ervan<br>
<i>khabar dari?</i> = heb jij nieuws? = weet jij ervan?</p>
<p><b>Grootste valkuil:</b><br>
<i>kaar mukunum</i> = ik werk (ik ben aan het werk)<br>
<i>kaar darum</i> = ik heb iets te doen (ik ben bezig, heb geen tijd)</p>
<p><b>En:</b> <i>khosh darum</i> = ik hou ervan (ik ben het onderwerp), maar <i>khosh me-ya</i> = het bevalt me (het ding is het onderwerp, het komt fijn bij mij aan).</p>
<p><b>Vormen:</b> <i>darum</i> ik · <i>dari</i> jij · <i>daara</i> hij/zij · niet: <i>nadarum</i>.</p>`,
  zadan:`<p><b>De logica:</b> <i>zadan</i> betekent letterlijk <b>slaan</b>. Je gebruikt het vaak voor een korte, snelle handeling of iets wat je ergens op zet of tegenaan doet: kloppen, aanraken, bellen, een bril opzetten. Het blijven vaste combinaties, die leer je per woord. In je bijles had je er tot nu toe vier:</p>
<p><i>gap mi-zanem</i> = wij praten / kletsen (vergelijk: een praatje maken)<br>
<i>aynak mi-zanum</i> = ik draag een bril (vergelijk: een bril opzetten)<br>
<i>qadam mi-zanan</i> = zij wandelen (letterlijk: stappen zetten)<br>
<i>zang mi-zanum</i> = ik bel (letterlijk: ik sla de bel)</p>
<p><b>Valkuil:</b> kleren dragen is <b>niet</b> <i>mi-zanum</i>, maar <i>mi-pushum</i>. Een bril zet je op (<i>mi-zanum</i>), kleren trek je aan (<i>mi-pushum</i>).</p>
<p><b>Vormen:</b> <i>mi-zanum</i> ik · <i>mi-zani</i> jij · <i>mi-zana</i> hij/zij · <i>mi-zanem</i> wij.</p>`,
  dadan:`<p><b>De logica:</b> iets gaat <b>van jou naar een ander</b>. <i>pisa me-dum</i> = ik geef geld = ik betaal.</p>
<p>Ook: <i>tarjih me-dum</i> = ik geef voorkeur = ik heb liever · <i>nazar me-dum</i> = ik geef mijn mening.</p>
<p><b>Vormen:</b> <i>me-dum</i> ik · <i>me-di</i> jij · <i>me-da</i> hij/zij.</p>`,
  '':`<p><b>De logica:</b> deze hebben <b>geen hulpwerkwoord</b> nodig. Het werkwoord zelf zegt al wat je doet. Vaak zijn het de basisacties: eten, gaan, komen, zien, kopen, willen, weten, aantrekken.</p>
<p><b>Herkennen:</b> het is één woord, meestal met <i>mi-</i> of <i>mu-</i> ervoor: <i>mi-khurum</i> (ik eet), <i>mubinum</i> (ik zie), <i>mi-kharum</i> (ik koop), <i>mi-pushum</i> (ik trek aan).</p>
<p><b>Ezelsbrug:</b> kun je het niet ombouwen tot <b>ik doe / ik word / ik heb [iets]</b>? Dan is het meestal een gewoon werkwoord.</p>
<p><b>De uitgang vertelt wie:</b> <i>-um</i> ik · <i>-i</i> jij · <i>-a</i> hij/zij · <i>-em</i> wij · <i>-ed</i> jullie/u · <i>-an</i> zij.<br>
<i>mi-</i> ervoor = nu / gewoonte. Zonder <i>mi-</i> en met <i>-d-</i> = verleden: <i>khurdum</i> (ik heb gegeten), <i>budum</i> (ik was).</p>
<p><b>Willen + werkwoord:</b> na <i>mi-khayum</i> (ik wil) of <i>ghasd darum</i> (ik ben van plan) komt de <b>be-vorm</b>, niet de <i>mi-</i>vorm:<br>
<i>ma ba supermarket mi-rum</i> = ik ga naar de supermarkt<br>
<i>ma mi-khayum ba supermarket be-rum</i> = ik wil naar de supermarkt gaan</p>`,
  imp:`<p><b>De logica:</b> zo zeg je dat iemand iets moet doen, of je biedt iets aan.</p>
<p><b>Herkennen:</b> geen <i>mi-</i>, maar <i>be-</i> of <i>bi-</i> ervoor: <i>bukhur</i> (eet!), <i>beger</i> (pak!), <i>biya</i> (kom!), <i>be-push</i> (trek aan!).</p>
<p><b>Beleefd of tegen meer mensen:</b> <i>-ed</i> of <i>-id</i> erachter: <i>biyared</i> (breng), <i>beshined</i> (ga zitten; tegen één persoon: <i>beshin</i>), <i>be-farmaeed</i> (alstublieft, ga uw gang).</p>
<p><b>Niet doen:</b> <i>na-</i> in plaats van <i>be-</i>: <i>zahmat nakashid</i> (doe geen moeite), <i>faramosh naku</i> (vergeet niet).</p>`
};

// Verleden tijd per groep (getoond in de uitleg)
const WW_VERLEDEN={
  'kardan':`<p>Het eerste woord blijft hetzelfde, alleen het hulpwerkwoord gaat naar de verleden tijd: <i>kad-</i> (gedaan).</p><table class="ww-vt"><tr><td>ik</td><td><i>kadum</i></td></tr><tr><td>jij</td><td><i>kadi</i></td></tr><tr><td>hij/zij</td><td><i>kad</i></td></tr><tr><td>wij</td><td><i>kadem</i></td></tr><tr><td>jullie/u</td><td><i>kaded</i></td></tr><tr><td>zij</td><td><i>kadan</i></td></tr></table><p><i>kaar kadum</i> = ik heb gewerkt · <i>paida kadum</i> = ik heb het gevonden · <i>kumak kadi?</i> = heb jij geholpen?</p>`,
  'shudan':`<p>Het eerste woord blijft hetzelfde, alleen het hulpwerkwoord gaat naar de verleden tijd: <i>shud-</i> (geworden).</p><table class="ww-vt"><tr><td>ik</td><td><i>shudum</i></td></tr><tr><td>jij</td><td><i>shudi</i></td></tr><tr><td>hij/zij</td><td><i>shud</i></td></tr><tr><td>wij</td><td><i>shudem</i></td></tr><tr><td>jullie/u</td><td><i>shuded</i></td></tr><tr><td>zij</td><td><i>shudan</i></td></tr></table><p><i>bedar shudum</i> = ik werd wakker · <i>khwab shudum</i> = ik ging slapen · <i>tayar shudi?</i> = was je klaar?<br>Let op: <i>shuda</i> (met -a) = is geworden, voor iets wat nu nog zo is: <i>gum shuda</i> = het is kwijt.</p>`,
  'dashtan':`<p>Het eerste woord blijft hetzelfde, alleen het hulpwerkwoord gaat naar de verleden tijd: <i>dasht-</i> (had).</p><table class="ww-vt"><tr><td>ik</td><td><i>dashtum</i></td></tr><tr><td>jij</td><td><i>dashti</i></td></tr><tr><td>hij/zij</td><td><i>dasht</i></td></tr><tr><td>wij</td><td><i>dashtem</i></td></tr><tr><td>jullie/u</td><td><i>dashted</i></td></tr><tr><td>zij</td><td><i>dashtan</i></td></tr></table><p><i>wakht dashtum</i> = ik had tijd · <i>kaar dashtum</i> = ik had iets te doen · <i>khosh dashtum</i> = ik vond het fijn</p>`,
  'zadan':`<p>Het eerste woord blijft hetzelfde, alleen het hulpwerkwoord gaat naar de verleden tijd: <i>zad-</i> (geslagen).</p><table class="ww-vt"><tr><td>ik</td><td><i>zadum</i></td></tr><tr><td>jij</td><td><i>zadi</i></td></tr><tr><td>hij/zij</td><td><i>zad</i></td></tr><tr><td>wij</td><td><i>zadem</i></td></tr><tr><td>jullie/u</td><td><i>zaded</i></td></tr><tr><td>zij</td><td><i>zadan</i></td></tr></table><p><i>gap zadem</i> = wij hebben gepraat · <i>aynak zadum</i> = ik had een bril op</p>`,
  'dadan':`<p>Het eerste woord blijft hetzelfde, alleen het hulpwerkwoord gaat naar de verleden tijd: <i>dad-</i> (gegeven).</p><table class="ww-vt"><tr><td>ik</td><td><i>dadum</i></td></tr><tr><td>jij</td><td><i>dadi</i></td></tr><tr><td>hij/zij</td><td><i>dad</i></td></tr><tr><td>wij</td><td><i>dadem</i></td></tr><tr><td>jullie/u</td><td><i>daded</i></td></tr><tr><td>zij</td><td><i>dadan</i></td></tr></table><p><i>pisa dadum</i> = ik heb betaald · <i>pisa dadi?</i> = heb jij betaald?</p>`,
  '':`<p>Haal <i>mi-</i> of <i>mu-</i> weg en gebruik de verleden stam. De uitgang blijft: <i>-um</i> ik · <i>-i</i> jij · niets bij hij/zij · <i>-em</i> wij · <i>-ed</i> jullie/u · <i>-an</i> zij.</p><table class="ww-vt"><tr><td>zijn: <i>astum</i></td><td><i>budum</i></td></tr><tr><td>eten: <i>mi-khurum</i></td><td><i>khurdum</i></td></tr><tr><td>gaan: <i>murum</i></td><td><i>raftum</i></td></tr><tr><td>komen: <i>mi-yum</i></td><td><i>amadum</i></td></tr><tr><td>zien: <i>mubinum</i></td><td><i>didum</i></td></tr><tr><td>kopen: <i>mi-kharum</i></td><td><i>kharidum</i></td></tr><tr><td>willen: <i>mi-khayum</i></td><td><i>khastum</i></td></tr><tr><td>zeggen: <i>mugum</i></td><td><i>guftum</i></td></tr><tr><td>aantrekken: <i>mi-pushum</i></td><td><i>pushidum</i></td></tr><tr><td>weten: <i>mi-danum</i></td><td><i>danistum</i></td></tr></table><p>Voorbeeld: <i>dirooz da dukan raftum</i> = gisteren ging ik naar de winkel.</p>`,
  'imp':`<p>Opdrachten hebben geen verleden tijd: je zegt iemand nu iets te doen.</p>`
};
const WW_KIES=`<p>Stel jezelf deze vragen, in deze volgorde:</p>
<ol>
<li><b>Is het een basisactie</b> (eten, gaan, komen, zien, kopen, willen, aantrekken)? → gewoon werkwoord, zonder hulpwerkwoord.</li>
<li><b>Doe of maak je actief iets</b> (werk, hulp, wonen, koken)? → <i>mukunum</i></li>
<li><b>Word of raak je iets</b> (wakker, klaar, blij, kwijt)? → <i>mi-shum</i></li>
<li><b>Heb je iets</b> (tijd, werk te doen, een gevoel)? → <i>darum</i></li>
<li><b>Praten of een bril</b>? → <i>mi-zanum</i> · <b>geven of betalen</b>? → <i>me-dum</i></li>
</ol>
<p>Het blijft taal: het klopt niet altijd 100%. Maar zo zit je meestal goed.</p>`;


const WW_RAW=[
  // woord + mukunum (doen)
  {id:'ww_kaar',nl:'werken',say:'ik werk',h:'kardan',core:['کار','kaar','werk']},
  {id:'ww_zendagi',nl:'wonen',say:'ik woon',h:'kardan',core:['زندگی','zendagi','leven']},
  {id:'ww_kumak',nl:'helpen',say:'ik help',h:'kardan',core:['کمک','kumak','hulp']},
  {id:'ww_fekr',nl:'denken',say:'ik denk',h:'kardan',core:['فکر','fekr','gedachte']},
  {id:'ww_pukhta',nl:'koken',say:'ik kook',h:'kardan',core:['پخته','pukhta','gekookt']},
  {id:'ww_paida',nl:'vinden',say:'ik vind (iets terug)',h:'kardan',core:['پیدا','paida','gevonden']},
  {id:'ww_tarif',nl:'een compliment geven',say:'jij geeft een compliment',h:'kardan',p:'2s',core:['تعریف','tarif','lof']},
  {id:'ww_faramosh',nl:'vergeten (iets)',say:'ik vergeet het',h:'kardan',core:['فراموش','faramosh','vergeten']},
  {id:'ww_safar',nl:'reizen',say:'wij reizen',h:'kardan',p:'1p',hf:['می‌کنیم','mukunem','wij doen'],core:['سفر','safar','reis']},
  {id:'ww_imtehan',nl:'passen (kleding)',say:'ik pas het',h:'kardan',core:['امتحان','imtehan','proef']},
  {id:'ww_fietsen',nl:'fietsen',say:'ik fiets',h:'kardan',core:['بایسکل‌دوانی','bicycle-dawani','fietsen']},
  {id:'ww_kansel',nl:'afzeggen',say:'ik zeg het af',h:'kardan',core:['کنسل','kansel','afgezegd']},
  {id:'ww_rest',nl:'uitrusten',say:'ik rust uit',h:'kardan',core:['رست','rest','rust']},
  {id:'ww_fix',nl:'een tijd afspreken',say:'wij spreken een tijd af',h:'kardan',p:'1p',hf:['می‌کنیم','mukunem','wij doen'],core:['فیکس','fix','vast']},
  {id:'ww_hamaahang',nl:'afstemmen',say:'wij stemmen af',h:'kardan',p:'1p',hf:['می‌کنیم','mukunem','wij doen'],core:['هماهنگ','ham-aahang','afgestemd']},
  {id:'ww_tayarkardan',nl:'klaarmaken (iets)',say:'ik maak het klaar',h:'kardan',core:['تیار','tayar','klaar'],note:'vergelijk: tayar mi-shum = ik maak me klaar'},
  {id:'ww_dawat',nl:'uitnodigen',say:'ik nodig uit',h:'kardan',core:['دعوت','dawat','uitnodiging']},
  {id:'ww_varzesh',nl:'sporten',say:'ik sport',h:'kardan',core:['ورزش','varzesh','sport']},
  {id:'ww_book',nl:'boeken / reserveren',say:'ik boek',h:'kardan',core:['بوک','book','boeking']},
  {id:'ww_kharid',nl:'boodschappen doen',say:'ik doe boodschappen',h:'kardan',core:['خرید','kharid','aankoop']},
  {id:'ww_tamasha',nl:'kijken (tv)',say:'hij/zij kijkt tv',h:'kardan',p:'3s',core:['تماشا','tamasha','het kijken']},
  {id:'ww_piyadarawi',nl:'een wandeling maken',say:'ik wandel',h:'kardan',core:['پیاده‌روی','piyada-rawi','wandeling']},
  {id:'ww_tawsif',nl:'beschrijven',say:'ik beschrijf',h:'kardan',core:['توصیف','tawsif','beschrijving']},
  {id:'ww_muqayesa',nl:'vergelijken',say:'ik vergelijk',h:'kardan',core:['مقایسه','muqayesa','vergelijking']},
  {id:'ww_ehsaas',nl:'voelen',say:'ik voel',h:'kardan',core:['احساس','ehsaas','gevoel']},
  {id:'ww_tamrin',nl:'oefenen',say:'ik oefen',h:'kardan',core:['تمرین','tamrin','oefening']},
  {id:'ww_nega',nl:'kijken (naar)',say:'ik kijk',h:'kardan',core:['نگاه','nega','blik']},
  {id:'ww_suhbat',nl:'praten (een gesprek voeren)',say:'ik praat',h:'kardan',core:['صحبت','suhbat','gesprek'],note:'vergelijk: gap mi-zanum = kletsen'},
  {id:'ww_pishnihad',nl:'voorstellen',say:'ik stel voor',h:'kardan',core:['پیشنهاد','pishnihad','voorstel']},
  {id:'ww_entikhab',nl:'kiezen',say:'ik kies',h:'kardan',core:['انتخاب','entikhab','keuze']},
  {id:'ww_farq',nl:'uitmaken',say:'het maakt niet uit',h:'kardan',p:'3s',hf:['نمی‌کنه','nami-kuna','het doet niet'],core:['فرق','farq','verschil']},
  // woord + mi-shum (worden)
  {id:'ww_khwab',nl:'gaan slapen',say:'ik ga slapen',h:'shudan',core:['خواب','khwab','slaap']},
  {id:'ww_bedar',nl:'wakker worden',say:'ik word wakker',h:'shudan',core:['بیدار','bedar','wakker']},
  {id:'ww_tayar',nl:'je klaarmaken',say:'ik maak me klaar',h:'shudan',core:['تیار','tayar','klaar']},
  {id:'ww_berun',nl:'naar buiten gaan',say:'ik ga naar buiten',h:'shudan',core:['بیرون','berun','buiten']},
  {id:'ww_khalas',nl:'klaar / afgelopen zijn',say:'het is afgelopen',h:'shudan',p:'3s',core:['خلاص','khalas','klaar, op']},
  {id:'ww_khoshhal',nl:'blij worden',say:'hij/zij wordt blij',h:'shudan',p:'3s',core:['خوشحال','khosh-hal','blij']},
  {id:'ww_baaz',nl:'opengaan',say:'het gaat open',h:'shudan',p:'3s',core:['باز','baaz','open']},
  {id:'ww_sardshudan',nl:'koud worden',say:'het wordt koud',h:'shudan',p:'3s',core:['سرد','sard','koud']},
  {id:'ww_sawar',nl:'instappen',say:'ik stap in',h:'shudan',core:['سوار','sawar','opgestapt']},
  {id:'ww_shuru',nl:'beginnen',say:'het begint',h:'shudan',p:'3s',core:['شروع','shuru','begin']},
  {id:'ww_dilgaram',nl:'bemoedigd worden',say:'ik word bemoedigd',h:'shudan',core:['دلگرم','dil-garam','bemoedigd']},
  {id:'ww_diltang',nl:'heimwee krijgen',say:'ik krijg heimwee',h:'shudan',core:['دلتنگ','diltang','heimwee']},
  {id:'ww_manda',nl:'moe worden',say:'ik word moe',h:'shudan',core:['مانده','manda','moe']},
  {id:'ww_gum',nl:'kwijt zijn',say:'het is kwijt',h:'shudan',p:'3s',hf:['شده','shuda','is geworden'],core:['گم','gum','kwijt']},
  {id:'ww_tir',nl:'voorbij zijn (tijd)',say:'het is over (vijf over…)',h:'shudan',p:'3s',hf:['شده','shuda','is geworden'],core:['تیر','tir','voorbij']},
  // woord + darum (hebben)
  {id:'ww_khosh',nl:'houden van',say:'ik hou van / vind lekker',h:'dashtan',core:['خوش','khosh','fijn']},
  {id:'ww_wakht',nl:'tijd hebben',say:'ik heb tijd',h:'dashtan',core:['وقت','wakht','tijd']},
  {id:'ww_kaardarum',nl:'werk te doen hebben',say:'ik heb werk te doen',h:'dashtan',core:['کار','kaar','werk']},
  {id:'ww_ghasd',nl:'van plan zijn',say:'ik ben van plan',h:'dashtan',core:['قصد','ghasd','plan']},
  {id:'ww_zaroorat',nl:'nodig hebben',say:'ik heb het nodig',h:'dashtan',core:['ضرورت','zaroorat','behoefte']},
  {id:'ww_lazim',nl:'echt nodig hebben',say:'ik heb het echt nodig',h:'dashtan',core:['لازم','lazim','nodig']},
  {id:'ww_tab',nl:'koorts hebben',say:'ik heb koorts',h:'dashtan',core:['تب','tab','koorts']},
  {id:'ww_angeza',nl:'zin hebben / gemotiveerd zijn',say:'ik heb zin',h:'dashtan',core:['انگیزه','angeza','motivatie']},
  {id:'ww_khabar',nl:'ervan weten',say:'weet jij ervan?',h:'dashtan',p:'2s',core:['خبر','khabar','nieuws']},
  {id:'ww_khoshmeya',nl:'heerlijk vinden',say:'ik vind het heerlijk (het bevalt me)',h:'dashtan',p:'3s',hf:['میایه','me-ya','het komt'],fams:['komen'],avoid:['dashtan'],core:['خوش','khosh','fijn'],note:'qahwa khosh-am me-ya = ik vind koffie lekker · khosh-e tu me-ya = jij · khosh-esh me-ya = hij/zij — vergelijk: khosh darum = ik hou van'},
  // woord + mi-zanum (slaan)
  {id:'ww_gap',nl:'praten',say:'ik praat',h:'zadan',core:['گپ','gap','gesprek']},
  {id:'ww_aynak',nl:'een bril dragen',say:'ik draag een bril',h:'zadan',core:['عینک','aynak','bril']},
  // woord + me-dum (geven)
  {id:'ww_qadam',nl:'wandelen',say:'zij wandelen',h:'zadan',p:'3p',hf:['می‌زنن','mi-zanan','zij slaan'],core:['قدم','qadam','stap']},
  {id:'ww_zang',nl:'bellen',say:'ik bel',h:'zadan',core:['زنگ','zang','bel']},
  {id:'ww_tarjih',nl:'liever hebben',say:'ik heb liever',h:'dadan',core:['ترجیح','tarjih','voorkeur']},
  {id:'ww_nazar',nl:'je mening geven',say:'ik geef mijn mening',h:'dadan',core:['نظر','nazar','mening']},
  {id:'ww_pisa',nl:'betalen',say:'ik betaal',h:'dadan',core:['پیسه','pisa','geld']},
  // gewone werkwoorden (zonder hulpwerkwoord)
  {id:'ww_khastan',nl:'willen',say:'ik wil',hz:'می‌خایم',tr:'mi-khayum',fam:'willen'},
  {id:'ww_khurdan',nl:'eten / drinken',say:'ik eet / drink',hz:'می‌خورم',tr:'mi-khurum',fam:'eten/drinken'},
  {id:'ww_didan',nl:'zien / kijken',say:'ik zie / kijk',hz:'می‌بینم',tr:'mi-binum',fam:'zien'},
  {id:'ww_amadan',nl:'komen',say:'ik kom',hz:'می‌آیم',tr:'mi-yum',fam:'komen'},
  {id:'ww_raftan',nl:'gaan',say:'wij gaan',hz:'می‌ریم',tr:'murem',fam:'gaan'},
  {id:'ww_khandan',nl:'lezen / studeren',say:'ik lees / studeer',hz:'می‌خوانم',tr:'mi-khanum',fam:'studeren'},
  {id:'ww_shustan',nl:'(je) wassen',say:'ik was (me)',hz:'می‌شویم',tr:'mi-shoyam',fam:'wassen'},
  {id:'ww_kharidan',nl:'kopen',say:'ik koop',hz:'می‌خرم',tr:'mi-kharum',fam:'kopen'},
  {id:'ww_budan',nl:'zijn',say:'ik ben',hz:'استم',tr:'astum',fam:'zijn'},
  {id:'ww_danistan',nl:'(niet) weten',say:'ik weet het niet',hz:'نمی‌دانم',tr:'nami-danom',fam:'weten'},
  {id:'ww_fahmidan',nl:'(niet) begrijpen',say:'ik begrijp het niet',hz:'نمی‌فهمم',tr:'nami-famum',fam:'weten'},
  {id:'ww_dashtan',nl:'hebben',say:'ik heb',hz:'دارم',tr:'darum',fam:'hebben'},
  {id:'ww_budum',nl:'zijn (verleden)',say:'ik was',hz:'بودم',tr:'budum',fam:'zijn (verleden)'},
  {id:'ww_baridan',nl:'regenen',say:'het regent',hz:'می‌باره',tr:'mubaara',fam:'regenen'},
  {id:'ww_guftan',nl:'zeggen',say:'ze zeggen',hz:'می‌گن',tr:'mugan',fam:'zeggen'},
  {id:'ww_guzashtan',nl:'leggen / neerzetten',say:'jij hebt het gelegd',hz:'گذاشتی',tr:'guzashti',fam:'leggen'},
  {id:'ww_pushidan',nl:'aantrekken / dragen (kleding)',say:'ik trek aan',hz:'می‌پوشم',tr:'mi-pushum',fam:'aantrekken'},
  {id:'ww_darawardan',nl:'uittrekken',say:'ik heb het uitgetrokken',hz:'در آوردم',tr:'dar awardum',fam:'uittrekken'},
  {id:'ww_pichidan',nl:'afslaan (links/rechts)',say:'wij slaan af',hz:'می‌پیچیم',tr:'mi-pichem',fam:'afslaan'},
  {id:'ww_shishtan',nl:'zitten',say:'wij zitten',hz:'می‌شینیم',tr:'mi-shinem',fam:'zitten'},
  {id:'ww_giriftan',nl:'halen / nemen',say:'ik haal (een recept)',hz:'می‌گیرم',tr:'mi-girum',fam:'nemen'},
  {id:'ww_yad',nl:'vergeten',say:'ik ben het vergeten',hz:'یاد من رفته',tr:'yad-e ma rafta',fam:''},
  // opdrachten (gebiedende wijs)
  {id:'ww_neshined',nl:'gaan zitten',say:'ga zitten! (beleefd)',hz:'بشینید',tr:'beshined',fam:'',g:'imp'},
  {id:'ww_biya',nl:'komen (opdracht)',say:'kom!',hz:'بیا',tr:'biya',fam:'',g:'imp'},
  {id:'ww_beger',nl:'pakken',say:'pak het!',hz:'بگیر',tr:'beger',fam:'',g:'imp'},
  {id:'ww_biyared',nl:'brengen',say:'breng! (beleefd)',hz:'بیارید',tr:'biyared',fam:'',g:'imp'},
  {id:'ww_bukhur',nl:'eten (opdracht)',say:'eet!',hz:'بخور',tr:'bukhur',fam:'',g:'imp'},
  {id:'ww_bepich',nl:'afslaan (opdracht)',say:'sla af!',hz:'بپیچ',tr:'bepich',fam:'',g:'imp'},
  {id:'ww_boro',nl:'gaan (opdracht)',say:'ga!',hz:'برو',tr:'boro',fam:'',g:'imp'},
  {id:'ww_zahmat',nl:'moeite doen',say:'doe geen moeite!',hz:'زحمت نکشید',tr:'zahmat nakashid',fam:'',g:'imp'},
];
// Volledige vorm per werkwoord (woord + hulpwerkwoord in de juiste persoon)
const WW=WW_RAW.map(e=>{
  if(!e.h) return {...e,core:null,p:'1s',fams:e.fam?[e.fam]:[],grp:e.g||''};
  const p=e.p||'1s', f=e.hf||WW_HELP[e.h].forms[p];
  return {...e,p,hz:e.core[0]+' '+f[0],tr:e.core[1]+' '+f[1],core:{hz:e.core[0],tr:e.core[1],nl:e.core[2]},helper:{hz:f[0],tr:f[1],nl:f[2]},fams:e.fams||WW_HELP[e.h].fams,grp:e.h};
});

function _wwStore(){ if(!S.wwvocab) S.wwvocab={}; return S.wwvocab; }
function _wwLog(){ if(!S.wwLog) S.wwLog={mix:{}}; if(!S.wwLog.mix) S.wwLog.mix={}; return S.wwLog; }
function _wwV(e){
  const st=_wwStore();
  if(!st[e.hz]) st[e.hz]={id:e.id,nl:e.say,tr:e.tr,mastery:0,masteryLevel:1,nr:null,errors:0,firstSeen:null,typeCorrect:0,typeLast5:[],mcCorrect:0,intro:false};
  return st[e.hz];
}
function _wwIntro(e){ const v=_wwStore()[e.hz]; return !!v&&v.intro===true; }
function _wwDue(e){ const v=_wwStore()[e.hz]; return !!v&&v.intro===true&&isDue(v)&&!(v.snooze&&v.snooze>Date.now()); }
function _wwLvl(e){ const v=_wwStore()[e.hz]; return v?(v.masteryLevel||1):1; }

// Helper-verwarring: welk hulpwerkwoord kies je waar een ander hoort?
function _wwHelperOf(label){
  label=String(label||'').toLowerCase();
  for(const [k,h] of Object.entries(WW_HELP)) for(const f of Object.values(h.forms)) if(f[0]===label||f[1]===label) return k;
  return null;
}
function wwLogMix(correct,chosen){
  const a=_wwHelperOf(correct), b=_wwHelperOf(chosen); if(!a||!b||a===b) return;
  const log=_wwLog(), k=a+'|'+b; log.mix[k]=(log.mix[k]||0)+1; save();
}

// ── Invuloefening: alleen het werkwoord, alle keuzes in dezelfde vorm ──
const WW_PERS={'1s':'ik','2s':'jij','3s':'hij/zij','1p':'wij','2p':'jullie/u','3p':'zij'};
const WW_HELPFAMS=['doen','doen (verleden)','worden','hebben','zanan (dragen/praten)','geven'];
function _wwPast(f){
  if(/verleden/.test(f.fam)) return true;
  if(/^(mi|mu|me|may|nami|nemu)/.test(f.tr)) return false;
  if(f.fam==='zijn'||(f.fam==='hebben'&&!/dasht/.test(f.tr))) return false;
  return true;
}
function _wwFill(e,roman){
  const coreOf=t=>WW.some(x=>x.core&&(roman?x.core.tr:x.core.hz)===t);
  // Bij gewone werkwoorden geen zinnen waar het werkwoord deel is van een samenstelling (khosh me-ya)
  const sents=_wwSentences(e,roman).filter(s=>s.form&&s.form.hz&&s.form.p&&(e.core||s.vi===0||!coreOf(_bjCore(s.text.split(/\s+/)[s.vi-1]).toLowerCase())));
  if(!sents.length) return null;
  const s=sents[Math.floor(Math.random()*sents.length)];
  const f=s.form, past=_wwPast(f);
  const toks=s.text.split(/\s+/), correct=_bjCore(toks[s.vi]);
  const baseNl=x=>x.nl.replace(/\s*\(.*\)\s*/g,'').trim();
  let pool=_BJ_ALLFORMS.filter(x=>x.p===f.p&&_wwPast(x)===past&&!e.fams.includes(x.fam)&&x.fam!==f.fam&&baseNl(x)!==baseNl(f));
  if(e.core) pool=pool.filter(x=>WW_HELPFAMS.includes(x.fam)&&!(e.avoid||[]).some(k=>(WW_HELP[k].fams||[]).includes(x.fam)));
  const lab=x=>roman?x.tr:x.hz;
  const seen=new Set([correct]), opts=[];
  shuffle(pool).forEach(x=>{ const l=lab(x); if(opts.length<3&&!seen.has(l)){ seen.add(l); opts.push(x); } });
  if(opts.length<2) return null;
  // Uitspraak onder de keuzes, en het werkwoord in de Roman-regel wegstrepen
  const trs={}; if(!roman){ trs[correct]=f.tr; opts.forEach(x=>{trs[x.hz]=x.tr;}); }
  const trTok=(s.tr||'').split(/\s+/).map(_bjCore).find(t=>f.trs.includes(t.toLowerCase()))||f.tr;
  const pers=WW_PERS[f.p]||'';
  return {type:'cloze',title:'Vul het werkwoord in',key:e.hz,
    q:`Welk werkwoord past? Alle keuzes staan in de <b>${pers}-vorm</b>, ${past?'verleden tijd':'nu'}.`,trs,
    s:{hz:s.text,nl:s.nl,tr:roman?'':s.tr},w:{hz:correct,nl:`${f.tr} = ${f.nl}`,tr:roman?'':trTok},
    choices:shuffle([correct,...opts.map(lab)])};
}

// ── Zinnen uit je bijles waarin dit werkwoord voorkomt ──
function _wwSentences(e,roman){
  const out=[], seen=new Set();
  const R=roman?1:0;
  (typeof _bjList==='function'?_bjList():[]).forEach(l=>l.items.forEach(it=>{
    const text=(roman?(it.tr||''):it.hz).trim();
    if(!text||seen.has(text)) return;
    const toks=text.split(/\s+/); if(toks.length<3||toks.length>14||text.includes('…')) return;
    const cores=toks.map(t=>_bjCore(t).toLowerCase());
    for(let i=0;i<toks.length;i++){
      const f=_bjFormOf(cores[i]);
      if(!f||!e.fams.includes(f.fam)) continue;
      if(e.core){ if(i===0||cores[i-1]!==(R?e.core.tr:e.core.hz)) continue; }
      else if(f.fam==='weten'&&f.hz!==e.hz) continue;
      seen.add(text); out.push({text,nl:it.nl,tr:it.tr||'',form:f,vi:i}); return;
    }
    // Werkwoorden zonder familie in de werkwoordenlijst (opdrachten, uitdrukkingen): letterlijk zoeken
    if(!e.fams.length||e.hf){
      const want=(R?e.tr:e.hz).split(/\s+/).map(t=>_bjCore(t).toLowerCase());
      for(let i=0;i+want.length<=cores.length;i++){
        if(want.every((w,j)=>cores[i+j]===w)){ seen.add(text); out.push({text,nl:it.nl,tr:it.tr||'',form:{p:e.p},vi:i}); return; }
      }
    }
  }));
  return out;
}

// ── Oefeningen ──
function _wwLabel(hzTr,roman){ return roman?hzTr[1]:hzTr[0]; }
function _wwBuild(entries,roman){
  const r1=[],r2=[], extraWords=[];
  const show=e=>roman?e.tr:e.hz;
  const others=WW.filter(x=>!x.core);
  const othersFor=e=>{ const same=others.filter(x=>x!==e&&x.grp===e.grp&&x.say!==e.say); return same.length>=3?same:others.filter(x=>x!==e&&x.say!==e.say); };
  shuffle([...entries]).forEach(e=>{
    const v=_wwV(e);
    const lvl=Math.max(1,(v.masteryLevel||1)-(_bjDiff(v)>=0.5&&(v.masteryLevel||1)>1?1:0));
    const wd={hz:show(e),nl:e.say,tr:roman?'':e.tr};
    // 1. Welk werkwoord? (zelfde woord met andere hulpwerkwoorden als valkuil)
    let choices;
    if(e.core){
      const wrong=shuffle(Object.keys(WW_HELP).filter(k=>k!==e.h&&!(e.avoid||[]).includes(k))).slice(0,2).map(k=>{
        const f=WW_HELP[k].forms[e.p]||WW_HELP[k].forms['1s'];
        const lab=roman?e.core.tr+' '+f[1]:e.core.hz+' '+f[0];
        extraWords.push({hz:lab,nl:'',tr:roman?'':e.core.tr+' '+f[1]});
        return lab;
      });
      const other=shuffle(WW.filter(x=>x!==e&&x.say!==e.say)).slice(0,1).map(show);
      choices=shuffle([show(e),...wrong,...other]);
    } else {
      choices=shuffle([show(e),...shuffle(othersFor(e)).slice(0,3).map(show)]);
    }
    const which={type:'mc_hz',w:wd,choices};
    // 2. Welk hulpwerkwoord?
    let help=null;
    if(e.core){
      const keys=Object.keys(WW_HELP).filter(k=>k!==e.h&&!(e.avoid||[]).includes(k));
      const labs=[[e.helper.hz,e.helper.tr],...keys.map(k=>{const f=WW_HELP[k].forms[e.p]||WW_HELP[k].forms['1s'];return [f[0],f[1]];})];
      const correct=_wwLabel([e.helper.hz,e.helper.tr],roman);
      const opts=shuffle(labs.map(x=>_wwLabel(x,roman)).filter(x=>x!==correct)).slice(0,3);
      const trs={}; if(!roman) labs.forEach(x=>{trs[x[0]]=x[1];});
      help={type:'cloze',title:'Welk hulpwerkwoord?',q:`Welk hulpwerkwoord hoort bij <b>${e.core[roman?'tr':'hz']}</b> (${e.core.nl})?`,trs,
        s:{hz:show(e),nl:e.say,tr:roman?'':e.tr},w:{hz:correct,nl:`${e.helper.nl} — ${e.nl}`,tr:roman?'':e.helper.tr},choices:shuffle([correct,...opts])};
    }
    // 3. Vul het werkwoord in: zin uit je bijles, alle keuzes in dezelfde persoon en tijd
    const fill=_wwFill(e,roman);
    // 4. Zelf typen
    const type={type:'type',w:wd};
    const part=(hz,tr)=>roman?tr:`${hz} (${tr})`;
    const intro={type:'intro',w:{...wd,tip:e.core?`${part(e.core.hz,e.core.tr)} = ${e.core.nl}  +  ${part(e.helper.hz,e.helper.tr)} = ${e.helper.nl}`:`Gewoon werkwoord (zonder hulpwerkwoord): ${e.nl}`},ctxSentence:null};
    // Gemasterd (niveau 4+): alleen nog zelf uitschrijven
    if((v.masteryLevel||1)>=4){ r2.push(type); return; }
    if(lvl===1){ r1.push(intro,which); r2.push(help||which); }
    // Geen hele zinnen bouwen in deze tab: alleen het juiste werkwoord kiezen of typen
    else if(lvl===2){ r1.push(help||which); r2.push(fill||which); }
    else { r1.push(which); r2.push(type); if(fill) r2.push(fill); }
  });
  return {exs:[...r1,...shuffle(r2)],extraWords};
}

const WW_NEW_PER_SESSION=5;
function wwStartSession(list,title){
  if(!list.length){showToast('Alles herhaald — kom later terug');return;}
  const roman=_bjPracticeScript()==='roman';
  const alias={}; if(roman) WW.forEach(e=>{ if(!alias[e.tr]) alias[e.tr]=e.hz; });
  const now=new Date().toISOString();
  list.forEach(e=>{ const v=_wwV(e); if(!v.intro){ v.intro=true; v.firstSeen=now; } });
  save();
  const {exs,extraWords}=_wwBuild(list,roman);
  CL={
    id:'_ww',
    title:title||'Werkwoorden',
    xp:Math.min(60,list.length*4),
    // Alle werkwoorden (ook de foute keuzes) met uitspraak, zodat de uitspraakknop niets verraadt
    words:[...list.map(e=>({hz:roman?e.tr:e.hz,nl:e.say,tr:roman?'':e.tr})),...WW.filter(e=>!list.includes(e)).map(e=>({hz:roman?e.tr:e.hz,nl:e.say,tr:roman?'':e.tr})),...extraWords],
    sentences:[],
    _bjHz:new Set(list.map(e=>e.hz)),
    _bjAlias:alias,
    _bjRoman:roman
  };
  EXS=exs;
  _launchLesson();
}
// Herhaling: wat aan de beurt is (moeilijkste eerst, met afwisseling) + een paar nieuwe
function wwStartReview(group){
  const pool=WW.filter(e=>group===undefined||group===null||e.grp===group);
  const st=_wwStore(), now=Date.now();
  let due=pool.filter(_wwDue);
  const rested=due.filter(e=>!st[e.hz].seenAt||now-st[e.hz].seenAt>8*3600e3);
  if(rested.length>=Math.min(6,due.length)) due=rested;
  due=due.map(e=>({e,s:_bjDiff(st[e.hz])*1.5+Math.random()*1.5})).sort((a,b)=>b.s-a.s).slice(0,12).map(x=>x.e);
  const fresh=pool.filter(e=>!_wwIntro(e)).slice(0,WW_NEW_PER_SESSION);
  let list=[...due,...fresh];
  if(!list.length&&group!==undefined&&group!==null) list=shuffle(pool).slice(0,8); // groep al geleerd: gewoon oefenen
  wwStartSession(list,group!==undefined&&group!==null?(WW_HELP[group]?`Hulpwerkwoord: ${WW_HELP[group].forms['1s'][1]}`:group==='imp'?'Opdrachten':'Gewone werkwoorden'):'Werkwoorden');
}

// ── Scherm ──
function renderWW(){
  const wrap=document.getElementById('ww-content'); if(!wrap) return;
  const sc=_bjScript(); // zelfde schriftkeuze als de Bijles-tab
  const due=WW.filter(_wwDue).length, nw=Math.min(WW_NEW_PER_SESSION,WW.filter(e=>!_wwIntro(e)).length);
  const known=WW.filter(e=>_wwLvl(e)>=2&&_wwIntro(e)).length;
  document.getElementById('ww-sub').textContent=`${known} van ${WW.length} werkwoorden onder de knie`;
  const fmt=(hz,tr)=>sc==='roman'?`<b>${_bjEsc(tr)}</b>`:sc==='dari'?`<b class="ww-hz">${_bjEsc(hz)}</b>`:`<b class="ww-hz">${_bjEsc(hz)}</b> <span class="ww-tr">${_bjEsc(tr)}</span>`;
  // Inzicht: welk hulpwerkwoord verwar je?
  const mix=Object.entries(_wwLog().mix).filter(([,n])=>n>=2).sort((a,b)=>b[1]-a[1])[0];
  const mixLine=mix?(()=>{const [a,b]=mix[0].split('|');const fa=WW_HELP[a].forms['1s'],fb=WW_HELP[b].forms['1s'];
    return `<div class="bj-insights"><div class="bj-notes-lbl">Let op</div><div class="bj-ins-line">Je kiest vaak <b>${_bjEsc(fb[1])}</b> (${WW_HELP[b].nl}) waar <b>${_bjEsc(fa[1])}</b> (${WW_HELP[a].nl}) hoort (${mix[1]}×). Kijk nog eens naar de groep “${WW_HELP[a].nl}”.</div></div>`;})():'';
  const groups=WW_ORDER.map(k=>{
    const items=WW.filter(e=>e.grp===k);
    const h=WW_HELP[k]||null;
    const head=h?`<div class="ww-group-head"><span class="ww-ico">${h.ico}</span><div><div class="ww-group-ttl">… + ${fmt(h.forms['1s'][0],h.forms['1s'][1])} <span class="ww-group-nl">(${h.nl})</span></div><div class="ww-group-expl">${h.expl}</div></div></div>`
      :k==='imp'?`<div class="ww-group-head"><span class="ww-ico">👉</span><div><div class="ww-group-ttl">Opdrachten</div><div class="ww-group-expl">Als je iemand iets vraagt of aanbiedt: kom, ga zitten, pak, breng.</div></div></div>`
      :`<div class="ww-group-head"><span class="ww-ico">⭐</span><div><div class="ww-group-ttl">Gewone werkwoorden</div><div class="ww-group-expl">Zonder hulpwerkwoord: het werkwoord zelf draagt de betekenis.</div></div></div>`;
    const rows=items.map(e=>`<div class="ww-row" data-hz="${_bjEsc(e.hz)}" data-tr="${_bjEsc(e.tr)}" onclick="speakHz(this.dataset.hz,this.dataset.tr)">
        <div class="ww-row-nl">${_bjEsc(e.nl)}</div>
        <div class="ww-row-hz">${e.core?`${fmt(e.core.hz,e.core.tr)} <span class="ww-plus">+</span> ${fmt(e.helper.hz,e.helper.tr)}`:fmt(e.hz,e.tr)}${e.note?`<div class="bj-item-note">${_bjEsc(e.note)}</div>`:''}</div>
        <div class="m-pips">${masteryPips(_wwIntro(e)?_wwLvl(e):0)}</div>
      </div>`).join('');
    const uitleg=WW_UITLEG[k]?`<details class="ww-uitleg"><summary>Uitleg: wanneer gebruik je dit?</summary><div class="ww-uitleg-body">${WW_UITLEG[k]}${WW_VERLEDEN[k]?`<div class="ww-kop">Verleden tijd</div>${WW_VERLEDEN[k]}`:''}</div></details>`:'';
    return `<div class="ww-group">${head}${uitleg}${rows}<button class="bj-link-btn" style="margin:6px 0 0" onclick="wwStartReview('${k}')">Oefen deze groep →</button></div>`;
  }).join('');
  wrap.innerHTML=`
    <div class="ww-explain">
      <div class="bj-notes-lbl">Zo werkt het</div>
      Veel Hazaragi-werkwoorden zijn <b>een woord + een hulpwerkwoord</b>:<br>
      ${fmt('کار','kaar')} (werk) + ${fmt('می‌کنم','mukunum')} (ik doe) = <b>ik werk</b><br>
      ${fmt('خواب','khwab')} (slaap) + ${fmt('می‌شم','mi-shum')} (ik word) = <b>ik ga slapen</b><br>
      Welk hulpwerkwoord erbij hoort, volgt niet altijd uit het Nederlands — maar er zit wel een logica achter.
      <details class="ww-uitleg"><summary>Hoe kies je het goede werkwoord?</summary><div class="ww-uitleg-body">${WW_KIES}</div></details>
    </div>
    <div class="review-hero${due||nw?'':' done'}" style="margin:0 0 14px" onclick="${due||nw?'wwStartReview()':"showToast('Alles herhaald — kom later terug')"}">
      <div class="rh-deco">🔤</div>
      <div class="rh-title">Werkwoorden oefenen</div>
      <div class="rh-count">${due}</div>
      <div class="rh-label">te herhalen${nw?` · ${nw} nieuw`:''}</div>
      <div class="rh-btn">${due||nw?'Begin →':'Alles herhaald ✓'}</div>
    </div>
    ${mixLine}
    ${_bjScriptBar().replace(/bjSetScript\(/g,'wwSetScript(')}
    <div class="bj-daily-row"><span>Oefenen in</span><span style="display:flex;gap:6px">
      <button class="fc${_bjPracticeScript()==='dari'?' on':''}" onclick="wwSetPractice('dari')">دری Dari</button>
      <button class="fc${_bjPracticeScript()==='roman'?' on':''}" onclick="wwSetPractice('roman')">Roman</button></span></div>
    ${groups}`;
}
function wwSetScript(m){ S.bjScript=m; save(); renderWW(); }
function wwSetPractice(m){ S.bjPracticeScript=m; save(); renderWW(); }
