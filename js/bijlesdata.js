// ══════════════════════════════════════════════════════
// BIJLES-PRESETS — verwerkte bijles-PDF's
// Elk item heeft een permanent `id` (bl{les}_w{index}) — NOOIT wijzigen of
// hergebruiken, daar hangt de voortgang aan. Tekst (hz/tr/nl/note) mag wel
// aangepast worden: bijles.js zet die wijziging door zonder voortgang te verliezen.
// ══════════════════════════════════════════════════════
// Items die uit een bijles zijn gehaald — ids nooit hergebruiken
const BIJLES_RETIRED=['bl4_w16','bl12_w37','bl14_w18','bl14_w26','bl16_w0','bl16_w1','bl16_w2','bl16_w3','bl16_w4','bl16_w5','bl16_w6','bl16_w7','bl16_w8','bl16_w9','bl16_w10','bl16_w11','bl16_w12','bl16_w13','bl16_w16','bl16_w17'];
const BIJLES_PRESET=[
{
  id:'bl1',
  title:'Proefles: kennismaking',
  date:'2026-09-25',
  notes:`Proefles met vier onderwerpen: groeten, jezelf voorstellen, familie en het weer.

Werkwoorduitgangen:
• -um = ik (astum, mukunum)
• -i = jij (asti, mukuni)
• -a = hij/zij/het (asta, mukuna)
• -ed = u of jullie (asted)

“is” = ast / asta
Ik heb … = (ma) … daram · Ik heb geen … = (ma) … nadaram · Nog niet = hanuz na
Wanneer: “kai” in een vraag, “waqti” in een bijzin (als/wanneer …).

Groet voor iemand die gewerkt heeft: Manda nabashid! → antwoord: Zinda bashid!

“Waqti khaba astoom” is waarschijnlijk een typfout voor “waqti (da) khana astum” = als ik thuis ben (de b en n liggen naast elkaar op het toetsenbord).`,
  items:[
    // ── Groeten ──
    {id:'bl1_w0', section:'Groeten', hz:'سلام', tr:'salaam', nl:'Hallo'},
    {id:'bl1_w1', section:'Groeten', hz:'چطور استی؟', tr:'chetor asti?', nl:'Hoe gaat het met je?', note:'Informeel: tegen vrienden en familie'},
    {id:'bl1_w2', section:'Groeten', hz:'چطور استید؟', tr:'chetor asted?', nl:'Hoe gaat het met u?', note:'Beleefd: tegen ouderen of meerdere mensen'},
    {id:'bl1_w3', section:'Groeten', hz:'خوب استی؟', tr:'khub asti?', nl:'Gaat het goed met je?'},
    {id:'bl1_w4', section:'Groeten', hz:'خوب استم، خدا را شکر', tr:'khub astum, khoda ra shukr', nl:'Het gaat goed, God zij dank'},
    {id:'bl1_w5', section:'Groeten', hz:'تو چطور استی؟', tr:'tu chetor asti?', nl:'En hoe gaat het met jou?'},
    {id:'bl1_w6', section:'Groeten', hz:'من هم خوب استم', tr:'ma ham khub astum', nl:'Met mij gaat het ook goed', note:'Snel uitgesproken klinkt “ma ham” als “mam”'},
    {id:'bl1_w7', section:'Groeten', hz:'حال تو چطوره؟', tr:'hal-e tu chetora?', nl:'Hoe is het met je?', note:'Beleefd: حال شمو چطوره؟ (hal-e shumo chetora?)'},
    {id:'bl1_w8', section:'Groeten', hz:'چه خبر؟', tr:'che khabar?', nl:'Hoe is het? / Wat is het nieuws?'},
    {id:'bl1_w9', section:'Groeten', hz:'خیر و خیریت', tr:'khair o khairiyat', nl:'Alles goed', note:'Antwoord op چه خبر؟'},
    {id:'bl1_w10', section:'Groeten', hz:'هیچی!', tr:'hichi!', nl:'Niks bijzonders!', note:'Antwoord op چه خبر؟'},
    {id:'bl1_w11', section:'Groeten', hz:'خبر خاص نیست', tr:'khabar-e khas nest', nl:'Niets bijzonders'},
    {id:'bl1_w12', section:'Groeten', hz:'همه خوب استه', tr:'hama khub asta', nl:'Alles is goed'},
    {id:'bl1_w13', section:'Groeten', hz:'مانده نباشید', tr:'manda nabashid', nl:'Goed gewerkt! (letterlijk: moge je niet moe zijn)', note:'Groet voor iemand die gewerkt heeft · zelfde als khasta nabashed'},
    {id:'bl1_w14', section:'Groeten', hz:'زنده باشید', tr:'zinda bashid', nl:'Dank je (letterlijk: moge je lang leven)', note:'Vaste reactie op مانده نباشید'},
    {id:'bl1_w15', section:'Groeten', hz:'تشکر', tr:'tashakkur', nl:'Dank je'},
    {id:'bl1_w16', section:'Groeten', hz:'رحمت', tr:'rahmat', nl:'Bedankt (ander woord dan tashakkur)', note:'Je docent gebruikt liever tashakkur of khair bebini'},
    {id:'bl1_w17', section:'Groeten', hz:'استاد', tr:'ustaad', nl:'Leraar / meester'},
    {id:'bl1_w18', section:'Groeten', hz:'جان', tr:'jaan', nl:'Lieve (achter een naam)', note:'Nina jaan = lieve Nina'},
    // ── Kennismaking ──
    {id:'bl1_w19', section:'Kennismaking', hz:'نام تو چی استه؟', tr:'naam-e tu che asta?', nl:'Hoe heet je?'},
    {id:'bl1_w20', section:'Kennismaking', hz:'نام من نینا استه', tr:'naam-e ma Nina asta', nl:'Ik heet Nina'},
    {id:'bl1_w21', section:'Kennismaking', hz:'تو از کجا استی؟', tr:'tu az kuja asti?', nl:'Waar kom je vandaan?'},
    {id:'bl1_w22', section:'Kennismaking', hz:'من از هالند استم', tr:'ma az Holland astum', nl:'Ik kom uit Nederland'},
    {id:'bl1_w23', section:'Kennismaking', hz:'کجا زندگی می‌کنی؟', tr:'kuja zendagi mukuni?', nl:'Waar woon je?'},
    {id:'bl1_w24', section:'Kennismaking', hz:'من دَ هالند زندگی می‌کنم', tr:'ma da Holland zendagi mukunum', nl:'Ik woon in Nederland', note:'In de PDF staat “dar”; in gesproken Hazaragi zeg je meestal “da”'},
    {id:'bl1_w25', section:'Kennismaking', hz:'تو کار می‌کنی یا درس می‌خوانی؟', tr:'tu kaar mukuni ya dars mukhani?', nl:'Werk je of studeer je?'},
    {id:'bl1_w26', section:'Kennismaking', hz:'من کار می‌کنم', tr:'ma kaar mukunum', nl:'Ik werk'},
    {id:'bl1_w27', section:'Kennismaking', hz:'من درس می‌خوانم', tr:'ma dars mi-khanum', nl:'Ik studeer'},
    {id:'bl1_w28', section:'Kennismaking', hz:'فکر', tr:'fekr', nl:'Gedachte / denken', note:'فکر می‌کنم = ik denk'},
    {id:'bl1_w29', section:'Kennismaking', hz:'نامزد', tr:'namzad', nl:'Verloofde'},
    // ── Familie ──
    {id:'bl1_w30', section:'Familie', hz:'آته', tr:'ata', nl:'Vader (Hazaragi-woord)', note:'Typisch Hazaragi'},
    {id:'bl1_w31', section:'Familie', hz:'پدر', tr:'pedar', nl:'Vader'},
    {id:'bl1_w32', section:'Familie', hz:'بابه', tr:'baba', nl:'Papa', note:'Ook: babai'},
    {id:'bl1_w33', section:'Familie', hz:'آیه', tr:'aya', nl:'Moeder (Hazaragi-woord)', note:'Typisch Hazaragi'},
    {id:'bl1_w34', section:'Familie', hz:'مادر', tr:'madar', nl:'Moeder'},
    {id:'bl1_w35', section:'Familie', hz:'ننه', tr:'nana', nl:'Mama', note:'Ook: nanai'},
    {id:'bl1_w36', section:'Familie', hz:'ننه و بابه', tr:'nana-baba', nl:'Ouders', note:'Je docent schreef ook “babai-ayai”. In de PDF: ata-aya'},
    {id:'bl1_w37', section:'Familie', hz:'برار', tr:'braar', nl:'Broer', note:'Ook: baradar (برادر)'},
    {id:'bl1_w38', section:'Familie', hz:'خوار', tr:'khuaar', nl:'Zus', note:'Ook: khahar (خواهر)'},
    {id:'bl1_w39', section:'Familie', hz:'شوهر', tr:'shohar', nl:'Echtgenoot', note:'In spreektaal ook: shoye'},
    {id:'bl1_w40', section:'Familie', hz:'زن', tr:'zan', nl:'Echtgenote / vrouw', note:'Ook: khatun (خاتون)'},
    {id:'bl1_w41', section:'Familie', hz:'بچه', tr:'bacha', nl:'Zoon / jongen'},
    {id:'bl1_w42', section:'Familie', hz:'دختر', tr:'dokhtar', nl:'Dochter / meisje'},
    {id:'bl1_w43', section:'Familie', hz:'فامیل', tr:'faamil', nl:'Familie (hele familiekring)'},
    {id:'bl1_w44', section:'Familie', hz:'خانواده', tr:'khanawada', nl:'Gezin / familie'},
    {id:'bl1_w45', section:'Familie', hz:'چند نفر دَ فامیل تو استه؟', tr:'chand nafar da faamil-e tu asta?', nl:'Uit hoeveel mensen bestaat je familie?'},
    {id:'bl1_w46', section:'Familie', hz:'دَ فامیل من چار نفر استه', tr:'da faamil-e ma char nafar asta', nl:'Mijn familie bestaat uit vier mensen'},
    {id:'bl1_w47', section:'Familie', hz:'تو برار یا خوار داری؟', tr:'tu braar ya khuaar dari?', nl:'Heb je broers of zussen?'},
    {id:'bl1_w48', section:'Familie', hz:'من یک برار و یک خوار دارم', tr:'ma yak braar wa yak khuaar darum', nl:'Ik heb één broer en één zus'},
    {id:'bl1_w49', section:'Familie', hz:'دارم', tr:'daram', nl:'Ik heb'},
    {id:'bl1_w50', section:'Familie', hz:'ندارم', tr:'nadaram', nl:'Ik heb geen / ik heb niet'},
    {id:'bl1_w51', section:'Familie', hz:'هنوز نه', tr:'hanuz na', nl:'Nog niet'},
    {id:'bl1_w52', section:'Familie', hz:'آته و آیه تو کجا زندگی می‌کنه؟', tr:'ata wa aya-e tu kuja zendagi mukuna?', nl:'Waar wonen je ouders?'},
    {id:'bl1_w53', section:'Familie', hz:'شوهر تو چی کار می‌کنه؟', tr:'shohar-e tu chi kaar mukuna?', nl:'Wat voor werk doet je man?'},
    // ── Weer ──
    {id:'bl1_w54', section:'Weer', hz:'آب و هوا', tr:'aab-o-hawa', nl:'Klimaat / weer'},
    {id:'bl1_w55', section:'Weer', hz:'هوا', tr:'hawa', nl:'Weer / lucht'},
    {id:'bl1_w56', section:'Weer', hz:'گرم', tr:'garm', nl:'Warm'},
    {id:'bl1_w57', section:'Weer', hz:'سرد', tr:'sard', nl:'Koud', note:'Je docent verving “yakh” (= ijs) door “sard”'},
    {id:'bl1_w58', section:'Weer', hz:'آفتابی', tr:'aftaabi', nl:'Zonnig'},
    {id:'bl1_w59', section:'Weer', hz:'ابری', tr:'abri', nl:'Bewolkt'},
    {id:'bl1_w60', section:'Weer', hz:'بارانی', tr:'baaraani', nl:'Regenachtig'},
    {id:'bl1_w61', section:'Weer', hz:'برفی', tr:'barfi', nl:'Met sneeuw'},
    {id:'bl1_w62', section:'Weer', hz:'توفانی', tr:'tufaani', nl:'Stormachtig'},
    {id:'bl1_w63', section:'Weer', hz:'آفتاب', tr:'aftaab', nl:'Zon'},
    {id:'bl1_w64', section:'Weer', hz:'باران', tr:'baaraan', nl:'Regen'},
    {id:'bl1_w65', section:'Weer', hz:'برف', tr:'barf', nl:'Sneeuw'},
    {id:'bl1_w66', section:'Weer', hz:'آسمان', tr:'aasmaan', nl:'Lucht / hemel'},
    {id:'bl1_w67', section:'Weer', hz:'خیلی گرم', tr:'kheili garm', nl:'Heel warm / heet'},
    {id:'bl1_w68', section:'Weer', hz:'خیلی سرد', tr:'kheili sard', nl:'Heel koud'},
    {id:'bl1_w69', section:'Weer', hz:'امروز', tr:'emrooz', nl:'Vandaag'},
    {id:'bl1_w70', section:'Weer', hz:'امروز هوا دَ شهر تو چطور استه؟', tr:'emrooz hawa da shahr-e tu chetor asta?', nl:'Hoe is het weer vandaag in jouw stad?'},
    {id:'bl1_w71', section:'Weer', hz:'امروز هوا یک‌کم سرد و ابری استه', tr:'emrooz hawa yak-kam sard wa abri asta', nl:'Vandaag is het een beetje koud en bewolkt'},
    {id:'bl1_w72', section:'Weer', hz:'باران هم می‌باره؟', tr:'baaraan ham mubaara?', nl:'Regent het ook?'},
    {id:'bl1_w73', section:'Weer', hz:'نه، امروز باران نمی‌باره، فقط ابری استه', tr:'ney, emrooz baaraan nemubaara, faqat abri asta', nl:'Nee, vandaag regent het niet, het is alleen bewolkt'},
    {id:'bl1_w74', section:'Weer', hz:'تو هوای گرم را خوش داری یا هوای سرد را؟', tr:'tu hawa-ye garm ra khosh dari ya hawa-ye sard ra?', nl:'Hou je van warm of van koud weer?'},
    {id:'bl1_w75', section:'Weer', hz:'من هوای آفتابی و گرم را خوش دارم', tr:'ma hawa-ye aftaabi wa garm ra khosh darum', nl:'Ik hou van zonnig en warm weer'},
    {id:'bl1_w76', section:'Weer', hz:'کی؟', tr:'kai?', nl:'Wanneer?', note:'Vraagwoord'},
    {id:'bl1_w77', section:'Weer', hz:'وقتی', tr:'waqti', nl:'Wanneer / als', note:'In een bijzin, niet in een vraag'}
  ]
},
{
  id:'bl2',
  title:'Les 2: eten, tijd en wensen',
  date:'2026-09-25',
  notes:`Eten, thee en gastvrijheid · getallen en tijd · wensen en hulp vragen.

Ik wil … = (ma) … mi-khayum · Ik wil niet … = (ma) … nami-khayum
Veel = ziad · weinig = kam · een beetje = yak-kam
Heel/erg = kheili (niet “sakht”)
Is = asta · was = bood: Emrooz hawa chetor asta? / Dirooz hawa chetor bood?
Tijd: 10:12 = da o dawazda dagha asta (dagha = minuut)
Vandaag = emrooz · morgen = farda · gisteren = dirooz
Ja (spreektaal) = aree

Huiswerk: beantwoord de 10 oefenvragen uit de PDF hardop, zonder te spieken.`,
  items:[
    {id:'bl2_w0', section:'Eten & thee', hz:'چای', tr:'chai', nl:'Thee'},
    {id:'bl2_w1', section:'Eten & thee', hz:'نان', tr:'naan', nl:'Brood / eten'},
    {id:'bl2_w2', section:'Eten & thee', hz:'آب', tr:'aab', nl:'Water'},
    {id:'bl2_w3', section:'Eten & thee', hz:'میوه', tr:'mewa', nl:'Fruit'},
    {id:'bl2_w4', section:'Eten & thee', hz:'زیاد', tr:'ziad', nl:'Veel'},
    {id:'bl2_w5', section:'Eten & thee', hz:'کم', tr:'kam', nl:'Weinig'},
    {id:'bl2_w6', section:'Eten & thee', hz:'یک‌کم', tr:'yak-kam', nl:'Een beetje'},
    {id:'bl2_w7', section:'Eten & thee', hz:'چای می‌خوری؟', tr:'chai mukhuri?', nl:'Wil je thee?'},
    {id:'bl2_w8', section:'Eten & thee', hz:'نان خوردید؟', tr:'naan khurdid?', nl:'Heb je gegeten?'},
    {id:'bl2_w9', section:'Eten & thee', hz:'آری، خوردم', tr:'aree, khurdam', nl:'Ja, ik heb gegeten'},
    {id:'bl2_w10', section:'Eten & thee', hz:'گشنه استی؟', tr:'gushna asti?', nl:'Heb je honger?'},
    {id:'bl2_w11', section:'Eten & thee', hz:'می‌خایم', tr:'mi-khayum', nl:'Ik wil', note:'(ma) … mi-khayum = ik wil …'},
    {id:'bl2_w12', section:'Eten & thee', hz:'نمی‌خایم', tr:'nami-khayum', nl:'Ik wil niet'},
    {id:'bl2_w13', section:'Eten & thee', hz:'چای می‌خایم', tr:'chai mi-khayum', nl:'Ik wil thee'},
    {id:'bl2_w14', section:'Eten & thee', hz:'آب می‌خایم', tr:'aab mi-khayum', nl:'Ik wil water'},
    {id:'bl2_w15', section:'Eten & thee', hz:'یک‌کم می‌خایم', tr:'yak-kam mi-khayum', nl:'Ik wil een beetje'},
    {id:'bl2_w16', section:'Eten & thee', hz:'بفرمایید!', tr:'be-farmaeed!', nl:'Ga je gang! / Neem wat!', note:'Als je iemand iets aanbiedt of binnenlaat'},
    {id:'bl2_w17', section:'Eten & thee', hz:'تشکر، سیر استم', tr:'tashakkur, seer astum', nl:'Dank je, ik zit vol'},
    {id:'bl2_w18', section:'Eten & thee', hz:'خیلی مزه‌دار استه!', tr:'kheili mazadar asta!', nl:'Het is heel lekker!'},
    {id:'bl2_w19', section:'Eten & thee', hz:'من یک‌کم چای می‌خایم', tr:'ma yak-kam chai mi-khayum', nl:'Ik wil graag een beetje thee'},
    {id:'bl2_w20', section:'Eten & thee', hz:'میوه هم استه، یک‌کم میوه بخور!', tr:'mewa ham asta, yak-kam mewa bukhur!', nl:'Er is ook fruit, eet een beetje fruit!'},
    {id:'bl2_w21', section:'Eten & thee', hz:'تشکر استاد! نان و میوه شما خیلی مزه‌دار استه', tr:'tashakkur ustaad! naan wa mewa-ye shuma kheili mazadar asta', nl:'Dank u, leraar! Uw eten en fruit zijn heel lekker'},
    {id:'bl2_w22', section:'Getallen', hz:'یک', tr:'yak', nl:'1 (een)'},
    {id:'bl2_w23', section:'Getallen', hz:'دو', tr:'do', nl:'2 (twee)'},
    {id:'bl2_w24', section:'Getallen', hz:'سه', tr:'se', nl:'3 (drie)'},
    {id:'bl2_w25', section:'Getallen', hz:'چار', tr:'char', nl:'4 (vier)'},
    {id:'bl2_w26', section:'Getallen', hz:'پنج', tr:'panj', nl:'5 (vijf)'},
    {id:'bl2_w27', section:'Getallen', hz:'شش', tr:'shash', nl:'6 (zes)'},
    {id:'bl2_w28', section:'Getallen', hz:'هفت', tr:'haft', nl:'7 (zeven)'},
    {id:'bl2_w29', section:'Getallen', hz:'هشت', tr:'hasht', nl:'8 (acht)'},
    {id:'bl2_w30', section:'Getallen', hz:'نه', tr:'noh', nl:'9 (negen)'},
    {id:'bl2_w31', section:'Getallen', hz:'ده', tr:'da', nl:'10 (tien)'},
    {id:'bl2_w32', section:'Getallen', hz:'یازده', tr:'yazda', nl:'11 (elf)'},
    {id:'bl2_w33', section:'Getallen', hz:'دوازده', tr:'dawazda', nl:'12 (twaalf)'},
    {id:'bl2_w34', section:'Getallen', hz:'سیزده', tr:'sizda', nl:'13 (dertien)'},
    {id:'bl2_w35', section:'Getallen', hz:'چارده', tr:'charda', nl:'14 (veertien)'},
    {id:'bl2_w36', section:'Getallen', hz:'پانزده', tr:'panzda', nl:'15 (vijftien)'},
    {id:'bl2_w37', section:'Getallen', hz:'شانزده', tr:'shanzda', nl:'16 (zestien)'},
    {id:'bl2_w38', section:'Getallen', hz:'هفده', tr:'hafda', nl:'17 (zeventien)'},
    {id:'bl2_w39', section:'Getallen', hz:'هژده', tr:'hazhda', nl:'18 (achttien)'},
    {id:'bl2_w40', section:'Getallen', hz:'نزده', tr:'nuzda', nl:'19 (negentien)'},
    {id:'bl2_w41', section:'Getallen', hz:'بیست', tr:'bist', nl:'20 (twintig)'},
    {id:'bl2_w42', section:'Tijd & dagen', hz:'ساعت', tr:'saat', nl:'Klok / uur / tijd'},
    {id:'bl2_w43', section:'Tijd & dagen', hz:'ساعت چند استه؟', tr:'saat chand asta?', nl:'Hoe laat is het?'},
    {id:'bl2_w44', section:'Tijd & dagen', hz:'ساعت چار استه', tr:'saat char asta', nl:'Het is vier uur'},
    {id:'bl2_w45', section:'Tijd & dagen', hz:'دقیقه', tr:'dagha (daghigha)', nl:'Minuut'},
    {id:'bl2_w46', section:'Tijd & dagen', hz:'ده و دوازده دقیقه استه', tr:'da o dawazda dagha asta', nl:'Het is 10:12 (twaalf over tien)'},
    {id:'bl2_w47', section:'Tijd & dagen', hz:'امروز', tr:'emrooz', nl:'Vandaag'},
    {id:'bl2_w48', section:'Tijd & dagen', hz:'فردا', tr:'farda', nl:'Morgen'},
    {id:'bl2_w49', section:'Tijd & dagen', hz:'دیروز', tr:'dirooz', nl:'Gisteren'},
    {id:'bl2_w50', section:'Tijd & dagen', hz:'امروز هوا چطور استه؟', tr:'emrooz hawa chetor asta?', nl:'Hoe is het weer vandaag?', note:'asta = is'},
    {id:'bl2_w51', section:'Tijd & dagen', hz:'دیروز هوا چطور بود؟', tr:'dirooz hawa chetor bood?', nl:'Hoe was het weer gisteren?', note:'bood = was'},
    {id:'bl2_w52', section:'Tijd & dagen', hz:'فردا وقت داری؟', tr:'farda wakht dari?', nl:'Heb je morgen tijd?'},
    {id:'bl2_w53', section:'Tijd & dagen', hz:'فردا ساعت دو وقت دارم', tr:'farda saat do wakht darum', nl:'Morgen om twee uur heb ik tijd'},
    {id:'bl2_w54', section:'Tijd & dagen', hz:'خبر داری؟', tr:'khabar dari?', nl:'Weet je het? / Ben je op de hoogte?'},
    {id:'bl2_w55', section:'Tijd & dagen', hz:'خیلی خوب!', tr:'kheili khub!', nl:'Heel goed!'},
    {id:'bl2_w56', section:'Tijd & dagen', hz:'من خیلی خوشحال استم', tr:'ma kheili khushhal astum', nl:'Ik ben heel blij'},
    {id:'bl2_w57', section:'Wensen & hulp', hz:'کمک می‌کنی؟', tr:'kumak mukuni?', nl:'Kun je helpen?'},
    {id:'bl2_w58', section:'Wensen & hulp', hz:'کمک می‌خایم', tr:'kumak mi-khayum', nl:'Ik heb hulp nodig'},
    {id:'bl2_w59', section:'Wensen & hulp', hz:'زحمت نکشید!', tr:'zahmat nakashid!', nl:'Doe geen moeite!'},
    {id:'bl2_w60', section:'Wensen & hulp', hz:'مشکل نیه', tr:'moshkel neya', nl:'Geen probleem'},
    {id:'bl2_w61', section:'Wensen & hulp', hz:'گپی نیه', tr:'gapi neya', nl:'Maakt niet uit / geen probleem'},
    {id:'bl2_w62', section:'Wensen & hulp', hz:'کار دارم', tr:'kaar darum', nl:'Ik heb werk te doen'},
    {id:'bl2_w63', section:'Wensen & hulp', hz:'نمی‌دانم', tr:'nami-danom', nl:'Ik weet het niet'},
    {id:'bl2_w64', section:'Wensen & hulp', hz:'نمی‌فهمم', tr:'nami-famum', nl:'Ik begrijp het niet'},
    {id:'bl2_w65', section:'Wensen & hulp', hz:'فکر می‌کنم', tr:'fekr mi-konam', nl:'Ik denk'},
    {id:'bl2_w66', section:'Wensen & hulp', hz:'فامیل تو چطور استه؟', tr:'famil-e tu chetor asta?', nl:'Hoe gaat het met je familie?'}
  ]
},
{
  id:'bl3',
  title:'Les 3: uiterlijk',
  date:'2026-10-04',
  notes:`Uiterlijk beschrijven: lengte en postuur, haar, ogen en gezicht, kenmerken.

Patroon: (ma) … darum = ik heb … · (oo) … daara = hij/zij heeft …
Kleur vragen: Tu che rang … daari? (moo = haar, cheshm = ogen)
moo-ye + kleur/soort: moo-ye siaah = zwart haar · cheshm-e aabi = blauwe ogen
Heel = kheili (niet “sakht”)

Schoonfamilie: khusoor = schoonvader · khoshoo / khusoor madar = schoonmoeder
Wie = ki · wie nog meer = diga ki · welke = kudam

Huiswerk: beantwoord de vier oefenvragen-sets uit de PDF hardop en speel rollenspel A, B en C met je docent (ook met de rollen omgedraaid).`,
  items:[
    {id:'bl3_w0', section:'Lengte & postuur', hz:'قد بلند', tr:'ghad-boland', nl:'Lang (van lengte)'},
    {id:'bl3_w1', section:'Lengte & postuur', hz:'قد کوتاه', tr:'ghad-kootah', nl:'Klein (van lengte)'},
    {id:'bl3_w2', section:'Lengte & postuur', hz:'قد متوسط', tr:'ghad-motevaset', nl:'Gemiddelde lengte'},
    {id:'bl3_w3', section:'Lengte & postuur', hz:'لاغر', tr:'laaghar', nl:'Dun / slank'},
    {id:'bl3_w4', section:'Lengte & postuur', hz:'چاق', tr:'chaaq', nl:'Mollig / dik'},
    {id:'bl3_w5', section:'Lengte & postuur', hz:'خوش‌اندام', tr:'khosh-andaam', nl:'Goed gebouwd / fit'},
    {id:'bl3_w6', section:'Lengte & postuur', hz:'قد تو چطور استه؟', tr:'ghad-e tu chetor asta?', nl:'Hoe lang ben je?'},
    {id:'bl3_w7', section:'Lengte & postuur', hz:'تو قد بلند استی یا قد کوتاه؟', tr:'tu ghad-boland asti ya ghad-kootah?', nl:'Ben je lang of klein?'},
    {id:'bl3_w8', section:'Lengte & postuur', hz:'من قد بلند استم', tr:'ma ghad-boland astum', nl:'Ik ben lang'},
    {id:'bl3_w9', section:'Lengte & postuur', hz:'من قد متوسط استم، نه قد بلند و نه قد کوتاه', tr:'ma ghad-motevaset astum, na ghad-boland wa na ghad-kootah', nl:'Ik ben gemiddeld lang, niet lang en niet klein'},
    {id:'bl3_w10', section:'Lengte & postuur', hz:'برار من لاغر استه', tr:'braar-e ma laaghar asta', nl:'Mijn broer is dun'},
    {id:'bl3_w11', section:'Lengte & postuur', hz:'آته من خیلی قد بلند و خوش‌اندام استه', tr:'ata-e ma kheili ghad-boland wa khosh-andaam asta', nl:'Mijn vader is heel lang en goed gebouwd'},
    {id:'bl3_w12', section:'Haar', hz:'مو', tr:'moo', nl:'Haar'},
    {id:'bl3_w13', section:'Haar', hz:'رنگ', tr:'rang', nl:'Kleur'},
    {id:'bl3_w14', section:'Haar', hz:'موی سیاه', tr:'moo-ye siaah', nl:'Zwart haar'},
    {id:'bl3_w15', section:'Haar', hz:'موی بور', tr:'moo-ye boor', nl:'Blond haar'},
    {id:'bl3_w16', section:'Haar', hz:'موی قهوه‌ای', tr:'moo-ye ghahve-i', nl:'Bruin haar'},
    {id:'bl3_w17', section:'Haar', hz:'موی بلند', tr:'moo-ye boland', nl:'Lang haar'},
    {id:'bl3_w18', section:'Haar', hz:'موی کوتاه', tr:'moo-ye kootah', nl:'Kort haar'},
    {id:'bl3_w19', section:'Haar', hz:'موی صاف', tr:'moo-ye saaf', nl:'Steil haar'},
    {id:'bl3_w20', section:'Haar', hz:'موی موج‌دار', tr:'moo-ye moj-daar', nl:'Golvend haar'},
    {id:'bl3_w21', section:'Haar', hz:'موی فری', tr:'moo-ye feri', nl:'Krullend haar', note:'Ook: koshk'},
    {id:'bl3_w22', section:'Haar', hz:'کچل', tr:'kachal', nl:'Kaal'},
    {id:'bl3_w23', section:'Haar', hz:'تو چه رنگ مو داری؟', tr:'tu che rang moo daari?', nl:'Welke kleur haar heb je?'},
    {id:'bl3_w24', section:'Haar', hz:'من موی قهوه‌ای دارم', tr:'ma moo-ye ghahve-i darum', nl:'Ik heb bruin haar'},
    {id:'bl3_w25', section:'Haar', hz:'من موی قهوه‌ای و موج‌دار دارم', tr:'ma moo-ye ghahve-i wa moj-daar darum', nl:'Ik heb bruin, golvend haar'},
    {id:'bl3_w26', section:'Haar', hz:'آیه من موی بور و صاف داره', tr:'aya-e ma moo-ye boor wa saaf daara', nl:'Mijn moeder heeft blond, steil haar'},
    {id:'bl3_w27', section:'Haar', hz:'برار من موی سیاه و کوتاه داره', tr:'braar-e ma moo-ye siaah wa kootah daara', nl:'Mijn broer heeft zwart, kort haar'},
    {id:'bl3_w28', section:'Ogen & gezicht', hz:'چشم', tr:'cheshm', nl:'Oog / ogen'},
    {id:'bl3_w29', section:'Ogen & gezicht', hz:'چشم قهوه‌ای', tr:'cheshm-e ghahve-i', nl:'Bruine ogen'},
    {id:'bl3_w30', section:'Ogen & gezicht', hz:'چشم آبی', tr:'cheshm-e aabi', nl:'Blauwe ogen'},
    {id:'bl3_w31', section:'Ogen & gezicht', hz:'چشم سبز', tr:'cheshm-e sabz', nl:'Groene ogen'},
    {id:'bl3_w32', section:'Ogen & gezicht', hz:'چشم سیاه', tr:'cheshm-e siaah', nl:'Donkere ogen'},
    {id:'bl3_w33', section:'Ogen & gezicht', hz:'صورت', tr:'soorat', nl:'Gezicht'},
    {id:'bl3_w34', section:'Ogen & gezicht', hz:'صورت گرد', tr:'soorat-e gerd', nl:'Rond gezicht'},
    {id:'bl3_w35', section:'Ogen & gezicht', hz:'صورت کشیده', tr:'soorat-e keshide', nl:'Ovaal / lang gezicht'},
    {id:'bl3_w36', section:'Ogen & gezicht', hz:'پوست', tr:'poost', nl:'Huid'},
    {id:'bl3_w37', section:'Ogen & gezicht', hz:'پوست روشن', tr:'poost-e rooshan', nl:'Lichte huid'},
    {id:'bl3_w38', section:'Ogen & gezicht', hz:'پوست گندم‌گون', tr:'poost-e gandum-gun', nl:'Getinte huid', note:'Letterlijk: tarwekleurig'},
    {id:'bl3_w39', section:'Ogen & gezicht', hz:'تو چه رنگ چشم داری؟', tr:'tu che rang cheshm daari?', nl:'Welke kleur ogen heb je?'},
    {id:'bl3_w40', section:'Ogen & gezicht', hz:'من چشم آبی دارم', tr:'ma cheshm-e aabi darum', nl:'Ik heb blauwe ogen'},
    {id:'bl3_w41', section:'Ogen & gezicht', hz:'صورت من گرد استه', tr:'soorat-e ma gerd asta', nl:'Mijn gezicht is rond'},
    {id:'bl3_w42', section:'Ogen & gezicht', hz:'شبیه', tr:'shabi', nl:'Lijkend op'},
    {id:'bl3_w43', section:'Ogen & gezicht', hz:'همه می‌گن، من شبیه مادرم استم', tr:'hama mugan, ma shabi-ye madaram astum', nl:'Iedereen zegt dat ik op mijn moeder lijk'},
    {id:'bl3_w44', section:'Uiterlijk', hz:'زیبا', tr:'ziba', nl:'Mooi'},
    {id:'bl3_w45', section:'Uiterlijk', hz:'مقبول', tr:'maqbool', nl:'Knap / aantrekkelijk', note:'Ook: khosh-shakl'},
    {id:'bl3_w46', section:'Uiterlijk', hz:'خوش‌تیپ', tr:'khosh-tip', nl:'Stijlvol / goed gekleed'},
    {id:'bl3_w47', section:'Uiterlijk', hz:'خوش‌خنده', tr:'khosh-khanda', nl:'Vrolijk / lacht graag'},
    {id:'bl3_w48', section:'Uiterlijk', hz:'عینکی', tr:'aynaki', nl:'Met bril'},
    {id:'bl3_w49', section:'Uiterlijk', hz:'ریش‌دار', tr:'reesh-daar', nl:'Met baard'},
    {id:'bl3_w50', section:'Uiterlijk', hz:'جوان', tr:'jawan', nl:'Jong'},
    {id:'bl3_w51', section:'Uiterlijk', hz:'پیر', tr:'peer', nl:'Oud (van een persoon)'},
    {id:'bl3_w52', section:'Uiterlijk', hz:'مهربان', tr:'mehrabaan', nl:'Lief / vriendelijk'},
    {id:'bl3_w53', section:'Uiterlijk', hz:'نادر', tr:'nader', nl:'Zeldzaam'},
    {id:'bl3_w54', section:'Uiterlijk', hz:'شوهر تو عینکی استه؟', tr:'shohar-e tu aynaki asta?', nl:'Draagt je man een bril?'},
    {id:'bl3_w55', section:'Uiterlijk', hz:'بله، او عینکی استه', tr:'bale, oo aynaki asta', nl:'Ja, hij draagt een bril'},
    {id:'bl3_w56', section:'Uiterlijk', hz:'او همیشه خوش‌خنده استه', tr:'oo hamesha khosh-khanda asta', nl:'Hij/zij lacht altijd'},
    {id:'bl3_w57', section:'Mensen & vragen', hz:'کی', tr:'ki', nl:'Wie?', note:'Zelfde letters als kai (wanneer), andere uitspraak'},
    {id:'bl3_w58', section:'Mensen & vragen', hz:'دیگه کی؟', tr:'diga ki?', nl:'Wie nog meer?'},
    {id:'bl3_w59', section:'Mensen & vragen', hz:'کدام', tr:'kudam', nl:'Welke'},
    {id:'bl3_w60', section:'Mensen & vragen', hz:'همه', tr:'hama', nl:'Iedereen / alles'},
    {id:'bl3_w61', section:'Mensen & vragen', hz:'خسر', tr:'khusoor', nl:'Schoonvader'},
    {id:'bl3_w62', section:'Mensen & vragen', hz:'خشو', tr:'khoshoo', nl:'Schoonmoeder', note:'Ook: khusoor madar'},
    {id:'bl3_w63', section:'Mensen & vragen', hz:'دوست پسر', tr:'dust pesar', nl:'Vriend (relatie)', note:'Mijn vriend = dust pesar-am'},
    {id:'bl3_w64', section:'Mensen & vragen', hz:'رفیق', tr:'rafeeq', nl:'Vriend / vriendin'},
    {id:'bl3_w65', section:'Mensen & vragen', hz:'پسر', tr:'pesar', nl:'Jongen'},
    {id:'bl3_w66', section:'Mensen & vragen', hz:'آفرین!', tr:'aafarin!', nl:'Goed zo!'},
    {id:'bl3_w67', section:'Mensen & vragen', hz:'دقیق استه', tr:'daqeeq asta', nl:'Precies / dat klopt'},
    {id:'bl3_w68', section:'Mensen & vragen', hz:'گم شده', tr:'gum shuda', nl:'Verdwaald / kwijt'}
  ]
},
{
  id:'bl4',
  title:'Les 4: tijd, dagen en planning',
  date:'2026-10-07',
  notes:`Tijd, dagen van de week en planning.

Hoe laat? Saat chand (baja) asta? → saat char-e baja asta = het is vier uur
Half = nim · 2:30 = do wa nim of do o si
Kwart over drie = se o panzda · kwart voor vijf = panzda kam panj
Minuten: da daqiqa kam do = tien voor twee · panj daqiqa tir shuda = vijf over

Hebben: emrooz … darum (vandaag heb ik) · farda … darum (morgen heb ik) · dirooz … dashtum (gisteren had ik)
Ik wil = mi-khaam (ook: mi-khayum) · Ik ben blij = khoshum / khosh-halum
Shanba (zaterdag) is de eerste dag van de Afghaanse week; juma (vrijdag) is de familiedag.

Huiswerk: beantwoord de drie sets oefenvragen hardop en oefen dialoog A, B en C met je docent (ook met de rollen omgedraaid).`,
  items:[
    {id:'bl4_w0', section:'Hoe laat is het?', hz:'ساعت چند بجه استه؟', tr:'saat chand baja asta?', nl:'Hoe laat is het nu?'},
    {id:'bl4_w1', section:'Hoe laat is het?', hz:'بجه', tr:'baja', nl:'Uur (bij het noemen van de tijd)', note:'saat char-e baja = vier uur'},
    {id:'bl4_w2', section:'Hoe laat is het?', hz:'ساعت چار بجه استه', tr:'saat char-e baja asta', nl:'Het is vier uur (met baja)'},
    {id:'bl4_w3', section:'Hoe laat is het?', hz:'نیم', tr:'nim', nl:'Half'},
    {id:'bl4_w4', section:'Hoe laat is het?', hz:'ساعت دو و نیم استه', tr:'saat do wa nim asta', nl:'Het is half drie (2:30)', note:'Ook: do o si (twee en dertig)'},
    {id:'bl4_w5', section:'Hoe laat is het?', hz:'دو و سی', tr:'do o si', nl:'2:30 (twee en dertig)'},
    {id:'bl4_w6', section:'Hoe laat is het?', hz:'ساعت سه و پانزده استه', tr:'saat se o panzda asta', nl:'Het is kwart over drie (3:15)'},
    {id:'bl4_w7', section:'Hoe laat is het?', hz:'پانزده کم پنج استه', tr:'panzda kam panj asta', nl:'Het is kwart voor vijf (4:45)'},
    {id:'bl4_w8', section:'Hoe laat is het?', hz:'ده دقیقه کم دو استه', tr:'da daqiqa kam do asta', nl:'Het is tien voor twee (1:50)'},
    {id:'bl4_w9', section:'Hoe laat is het?', hz:'پنج دقیقه تیر شده', tr:'panj daqiqa tir shuda', nl:'Het is vijf over (vijf minuten voorbij)'},
    {id:'bl4_w10', section:'Hoe laat is het?', hz:'تیر شده', tr:'tir shuda', nl:'Voorbij / over (bij de tijd)'},
    {id:'bl4_w11', section:'Hoe laat is het?', hz:'صبح', tr:'subh', nl:'Ochtend', note:'Ook: sabh'},
    {id:'bl4_w12', section:'Hoe laat is het?', hz:'چاشت', tr:'chasht', nl:'Middag (rond twaalf uur)', note:'Ook: zohr'},
    {id:'bl4_w13', section:'Hoe laat is het?', hz:'پیشین', tr:'peshin', nl:'Namiddag', note:'Ook: bad az chasht'},
    {id:'bl4_w14', section:'Hoe laat is het?', hz:'شب', tr:'shab', nl:'Avond / nacht', note:'Ook: shaw'},
    {id:'bl4_w15', section:'Hoe laat is het?', hz:'وقت چای استه!', tr:'wakht-e chai asta!', nl:'Het is theetijd!'},
    {id:'bl4_w17', section:'Dagen van de week', hz:'روز', tr:'roz', nl:'Dag'},
    {id:'bl4_w18', section:'Dagen van de week', hz:'هفته', tr:'hafta', nl:'Week'},
    {id:'bl4_w19', section:'Dagen van de week', hz:'شنبه', tr:'shanba', nl:'Zaterdag', note:'Eerste dag van de Afghaanse week'},
    {id:'bl4_w20', section:'Dagen van de week', hz:'یکشنبه', tr:'yak-shanba', nl:'Zondag'},
    {id:'bl4_w21', section:'Dagen van de week', hz:'دوشنبه', tr:'do-shanba', nl:'Maandag'},
    {id:'bl4_w22', section:'Dagen van de week', hz:'سه‌شنبه', tr:'se-shanba', nl:'Dinsdag'},
    {id:'bl4_w23', section:'Dagen van de week', hz:'چارشنبه', tr:'char-shanba', nl:'Woensdag'},
    {id:'bl4_w24', section:'Dagen van de week', hz:'پنجشنبه', tr:'panj-shanba', nl:'Donderdag'},
    {id:'bl4_w25', section:'Dagen van de week', hz:'جمعه', tr:'juma', nl:'Vrijdag', note:'Weekend en familiedag'},
    {id:'bl4_w26', section:'Dagen van de week', hz:'پس‌فردا', tr:'pas-farda', nl:'Overmorgen'},
    {id:'bl4_w27', section:'Dagen van de week', hz:'پری دیروز', tr:'pari-dirooz', nl:'Eergisteren'},
    {id:'bl4_w28', section:'Dagen van de week', hz:'این هفته', tr:'in hafta', nl:'Deze week'},
    {id:'bl4_w29', section:'Dagen van de week', hz:'هفته بعدی', tr:'hafta-ye badi', nl:'Volgende week'},
    {id:'bl4_w30', section:'Dagen van de week', hz:'امروز چه روز استه؟', tr:'emrooz che roz asta?', nl:'Welke dag is het vandaag?'},
    {id:'bl4_w31', section:'Dagen van de week', hz:'امروز دوشنبه استه', tr:'emrooz do-shanba asta', nl:'Vandaag is het maandag'},
    {id:'bl4_w32', section:'Dagen van de week', hz:'فردا سه‌شنبه استه', tr:'farda se-shanba asta', nl:'Morgen is het dinsdag'},
    {id:'bl4_w33', section:'Dagen van de week', hz:'جمعه ساعت پنج می‌ریم خانه فامیل', tr:'juma saat-e panj murem khana-ye faamil', nl:'Vrijdag om vijf uur gaan we naar de familie'},
    {id:'bl4_w34', section:'Dagen van de week', hz:'خوب استه! جمعه فامیل را می‌بینم، خیلی خوشحالم', tr:'khub asta! juma faamil ra mubinum, kheili khosh-halum', nl:'Fijn! Vrijdag zie ik de familie, ik ben heel blij'},
    {id:'bl4_w35', section:'Dagen van de week', hz:'خوشم', tr:'khoshum', nl:'Ik ben blij', note:'Ook: khosh-halum'},
    {id:'bl4_w36', section:'Dagen van de week', hz:'مکتب', tr:'maktab', nl:'School'},
    {id:'bl4_w37', section:'Dagen van de week', hz:'هیچ کار نمی‌کنم', tr:'hich kaar nami-konam', nl:'Ik doe niets'},
    {id:'bl4_w38', section:'Dagen van de week', hz:'امروز وقت دارم', tr:'emrooz wakht darum', nl:'Vandaag heb ik tijd'},
    {id:'bl4_w39', section:'Dagen van de week', hz:'فردا کار دارم', tr:'farda kaar darum', nl:'Morgen heb ik werk'},
    {id:'bl4_w40', section:'Dagen van de week', hz:'دیروز وقت داشتم', tr:'dirooz wakht dashtum', nl:'Gisteren had ik tijd', note:'dashtum = ik had'},
    {id:'bl4_w41', section:'Planning & tijdsduur', hz:'از … تا …', tr:'az … ta …', nl:'Van … tot …'},
    {id:'bl4_w42', section:'Planning & tijdsduur', hz:'چند ساعت؟', tr:'chand saat?', nl:'Hoeveel uur?'},
    {id:'bl4_w43', section:'Planning & tijdsduur', hz:'یک ساعت', tr:'yak saat', nl:'Eén uur (tijdsduur)'},
    {id:'bl4_w44', section:'Planning & tijdsduur', hz:'دو ساعت', tr:'do saat', nl:'Twee uur (tijdsduur)'},
    {id:'bl4_w45', section:'Planning & tijdsduur', hz:'خیلی وقت', tr:'kheili wakht', nl:'Lange tijd / veel tijd'},
    {id:'bl4_w46', section:'Planning & tijdsduur', hz:'وقت دارم', tr:'wakht darum', nl:'Ik heb tijd'},
    {id:'bl4_w47', section:'Planning & tijdsduur', hz:'وقت ندارم', tr:'wakht nadarum', nl:'Ik heb geen tijd'},
    {id:'bl4_w48', section:'Planning & tijdsduur', hz:'از ساعت هشت تا چار', tr:'az saat-e hasht ta char', nl:'Van acht tot vier uur'},
    {id:'bl4_w49', section:'Planning & tijdsduur', hz:'ساعت چند می‌ریم؟', tr:'saat-e chand murem?', nl:'Hoe laat gaan we?'},
    {id:'bl4_w50', section:'Planning & tijdsduur', hz:'از ساعت چند تا ساعت چند کار می‌کنی؟', tr:'az saat-e chand ta saat-e chand kaar mukuni?', nl:'Van hoe laat tot hoe laat werk je?'},
    {id:'bl4_w51', section:'Planning & tijdsduur', hz:'من از ساعت هشت صبح تا ساعت چار پیشین کار می‌کنم', tr:'ma az saat-e hasht-e subh ta saat-e char-e peshin kaar mukunum', nl:'Ik werk van acht uur in de ochtend tot vier uur in de middag'},
    {id:'bl4_w52', section:'Planning & tijdsduur', hz:'چند ساعت کار می‌کنی؟', tr:'chand saat kaar mukuni?', nl:'Hoeveel uur werk je?'},
    {id:'bl4_w53', section:'Planning & tijdsduur', hz:'بعد از کار', tr:'bad az kaar', nl:'Na het werk'},
    {id:'bl4_w54', section:'Planning & tijdsduur', hz:'چه پروگرام استه؟', tr:'che programa asta?', nl:'Wat is het plan?'},
    {id:'bl4_w55', section:'Planning & tijdsduur', hz:'تیار', tr:'tayar', nl:'Klaar / gereed'},
    {id:'bl4_w56', section:'Dagritme', hz:'هر روز', tr:'har roz', nl:'Elke dag'},
    {id:'bl4_w57', section:'Dagritme', hz:'از خواب بیدار می‌شم', tr:'az khwab bedar mi-shum', nl:'Ik word wakker', note:'mi-shum: de klinker na de m spreek je nauwelijks uit (klinkt als m’shum)'},
    {id:'bl4_w58', section:'Dagritme', hz:'من هر روز ساعت هفت صبح از خواب بیدار می‌شم', tr:'ma har roz saat-e haft-e subh az khwab bedar mi-shum', nl:'Ik word elke dag om zeven uur wakker'},
    {id:'bl4_w59', section:'Dagritme', hz:'صبحانه', tr:'sobhana', nl:'Ontbijt'},
    {id:'bl4_w60', section:'Dagritme', hz:'نان پیشین', tr:'naan-e peshin', nl:'Lunch'},
    {id:'bl4_w61', section:'Dagritme', hz:'کار من خلاص می‌شه', tr:'kaar-e ma khalas mi-sha', nl:'Mijn werk is klaar'},
    {id:'bl4_w62', section:'Dagritme', hz:'مرکز خرید', tr:'markaz-e kharid', nl:'Winkelcentrum'},
    {id:'bl4_w63', section:'Dagritme', hz:'خوش بگذره!', tr:'khosh bogzara!', nl:'Veel plezier!'}
  ]
},
{
  id:'bl5',
  title:'Les 5: dagelijkse routine',
  date:'2026-10-10',
  notes:`Dagelijkse routine (ochtend, werk, avond) en het werkwoord zijn.

Zinsvolgorde: onderwerp + rest + werkwoord — het werkwoord staat altijd achteraan.
Ma khoshhal astum = ik ben blij · Dirooz ma da kaar budum = gisteren was ik op het werk

Zijn (nu): ma astum · tu asti · oo asta · mo astem · shuma asted · ona astan
Zijn (verleden): ma budum · tu budi · oo bud · mo budim · shuma budin · ona budan

Voor = qabl az · na = bad az · daarna = bad · meestal = mamullan
Met mi-: mi-shoyam (ik was) · mi-khurum (ik eet) · mi-binum (ik kijk) · mi-shum (ik word)
Bij mi-shum / mi-sha spreek je de klinker na de m nauwelijks uit: het klinkt als m’shum / m’sha.
In/op = da (niet dar): da khana = thuis · da kaar = op het werk

Huiswerk: beantwoord de zes oefenvragen en vertel je eigen dagritme (dialoog A en B).`,
  items:[
    {id:'bl5_w0', section:'Ochtend', hz:'بیدار می‌شم', tr:'bedar mi-shum', nl:'Ik word wakker (korte vorm)'},
    {id:'bl5_w1', section:'Ochtend', hz:'ساعت چند از خواب بیدار می‌شی؟', tr:'saat-e chand az khwab bedar mi-shi?', nl:'Hoe laat word je wakker?'},
    {id:'bl5_w2', section:'Ochtend', hz:'دندان', tr:'dandan', nl:'Tand / tanden'},
    {id:'bl5_w3', section:'Ochtend', hz:'صورت و دندان خود را می‌شویم', tr:'soorat wa dandan-e khud ra mi-shoyam', nl:'Ik was mijn gezicht en poets mijn tanden'},
    {id:'bl5_w4', section:'Ochtend', hz:'نان صبح', tr:'naan-e subh', nl:'Ochtendmaaltijd'},
    {id:'bl5_w5', section:'Ochtend', hz:'چای و نان صبح می‌خورم', tr:'chai wa naan-e subh mi-khurum', nl:'Ik drink thee en eet mijn ontbijt'},
    {id:'bl5_w6', section:'Ochtend', hz:'پنیر', tr:'paneer', nl:'Kaas'},
    {id:'bl5_w7', section:'Ochtend', hz:'من چای گرم، پنیر و نان می‌خورم', tr:'ma chai-ye garm, paneer wa naan mi-khurum', nl:'Ik drink warme thee en eet kaas en brood'},
    {id:'bl5_w8', section:'Ochtend', hz:'تیار می‌شم', tr:'tayar mi-shum', nl:'Ik maak me klaar'},
    {id:'bl5_w9', section:'Ochtend', hz:'از خانه بیرون می‌شم', tr:'az khana berun mi-shum', nl:'Ik ga de deur uit'},
    {id:'bl5_w10', section:'Ochtend', hz:'قبل از', tr:'qabl az', nl:'Voor (in tijd)'},
    {id:'bl5_w11', section:'Ochtend', hz:'بعد از', tr:'bad az', nl:'Na (in tijd)'},
    {id:'bl5_w12', section:'Ochtend', hz:'بعد', tr:'bad', nl:'Daarna / volgende'},
    {id:'bl5_w13', section:'Werk & lunch', hz:'از ساعت هشت تا چار کار می‌کنم', tr:'az saat-e hasht ta char kaar mukunum', nl:'Ik werk van acht tot vier'},
    {id:'bl5_w14', section:'Werk & lunch', hz:'نان چاشت', tr:'naan-e chasht', nl:'Middageten'},
    {id:'bl5_w15', section:'Werk & lunch', hz:'همراه', tr:'hamra-ye', nl:'Met (samen met)'},
    {id:'bl5_w16', section:'Werk & lunch', hz:'همکار', tr:'hamkaar', nl:'Collega'},
    {id:'bl5_w17', section:'Werk & lunch', hz:'همراه همکارها نان می‌خورم', tr:'hamra-ye hamkaar-ho naan mi-khurum', nl:'Ik eet samen met mijn collega’s'},
    {id:'bl5_w18', section:'Werk & lunch', hz:'کار تو ساعت چند خلاص می‌شه؟', tr:'kaar-e tu saat-e chand khalas mi-sha?', nl:'Hoe laat is jouw werk klaar?'},
    {id:'bl5_w19', section:'Werk & lunch', hz:'خانه می‌آیم', tr:'khana mi-yum', nl:'Ik kom thuis'},
    {id:'bl5_w20', section:'Werk & lunch', hz:'ساعت چند خانه می‌آیی؟', tr:'saat-e chand khana mi-yayi?', nl:'Hoe laat kom je thuis?'},
    {id:'bl5_w21', section:'Werk & lunch', hz:'دیروز من دَ کار بودم', tr:'dirooz ma da kaar budum', nl:'Gisteren was ik op het werk'},
    {id:'bl5_w22', section:'Werk & lunch', hz:'فرق نمی‌کنه', tr:'farq nami-kuna', nl:'Maakt niet uit / kan me niet schelen'},
    {id:'bl5_w23', section:'Avond & weekend', hz:'نان شب', tr:'naan-e shab', nl:'Avondeten'},
    {id:'bl5_w24', section:'Avond & weekend', hz:'همراه فامیل نان می‌خوریم', tr:'hamra-ye faamil naan mi-khurem', nl:'We eten samen met de familie'},
    {id:'bl5_w25', section:'Avond & weekend', hz:'تی‌وی می‌بینم', tr:'TV mi-binum', nl:'Ik kijk tv'},
    {id:'bl5_w26', section:'Avond & weekend', hz:'کتاب می‌خوانم', tr:'kitab mi-khanum', nl:'Ik lees een boek'},
    {id:'bl5_w27', section:'Avond & weekend', hz:'همراه فامیل گپ می‌زنیم', tr:'hamra-ye faamil gap mi-zanem', nl:'We praten met de familie', note:'gap = praatje / gesprek'},
    {id:'bl5_w28', section:'Avond & weekend', hz:'خواب می‌شم', tr:'khwab mi-shum', nl:'Ik ga slapen'},
    {id:'bl5_w29', section:'Avond & weekend', hz:'معمولاً', tr:'mamullan', nl:'Meestal / gewoonlijk'},
    {id:'bl5_w30', section:'Avond & weekend', hz:'من معمولاً ساعت ده یا یازده شب خواب می‌شم', tr:'ma mamullan saat-e da ya yazda-e shab khwab mi-shum', nl:'Ik ga meestal om tien of elf uur slapen'},
    {id:'bl5_w31', section:'Avond & weekend', hz:'پیش از خواب چه می‌کنی؟', tr:'pesh az khwab che mukuni?', nl:'Wat doe je voor het slapen?'},
    {id:'bl5_w32', section:'Avond & weekend', hz:'آخر هفته', tr:'aakhir-e hafta', nl:'Weekend'},
    {id:'bl5_w33', section:'Zijn: nu en verleden', hz:'من دَ خانه استم', tr:'ma da khana astum', nl:'Ik ben thuis'},
    {id:'bl5_w34', section:'Zijn: nu en verleden', hz:'تو خوشحال استی', tr:'tu khoshhal asti', nl:'Jij bent blij'},
    {id:'bl5_w35', section:'Zijn: nu en verleden', hz:'او دَ کار استه', tr:'oo da kaar asta', nl:'Hij/zij is op het werk'},
    {id:'bl5_w36', section:'Zijn: nu en verleden', hz:'مو تیار استیم', tr:'mo tayar astem', nl:'Wij zijn klaar'},
    {id:'bl5_w37', section:'Zijn: nu en verleden', hz:'شما خوب استید', tr:'shuma khub asted', nl:'Het gaat goed met u / jullie'},
    {id:'bl5_w38', section:'Zijn: nu en verleden', hz:'اونا', tr:'ona', nl:'Zij (meervoud)'},
    {id:'bl5_w39', section:'Zijn: nu en verleden', hz:'اونا دَ شهر استن', tr:'ona da shahr astan', nl:'Zij zijn in de stad'},
    {id:'bl5_w40', section:'Zijn: nu en verleden', hz:'دیروز من دَ خانه بودم', tr:'dirooz ma da khana budum', nl:'Gisteren was ik thuis'},
    {id:'bl5_w41', section:'Zijn: nu en verleden', hz:'تو دیروز خسته بودی', tr:'tu dirooz khasta budi', nl:'Jij was gisteren moe'},
    {id:'bl5_w42', section:'Zijn: nu en verleden', hz:'او دیروز دَ دفتر بود', tr:'oo dirooz da daftar bud', nl:'Hij/zij was gisteren op kantoor'},
    {id:'bl5_w43', section:'Zijn: nu en verleden', hz:'دیروز مو دَ مهمانی بودیم', tr:'dirooz mo da mehmani budim', nl:'Gisteren waren we op een feest'},
    {id:'bl5_w44', section:'Zijn: nu en verleden', hz:'شما دیروز تیار بودین', tr:'shuma dirooz tayar budin', nl:'Jullie waren gisteren klaar'},
    {id:'bl5_w45', section:'Zijn: nu en verleden', hz:'اونا دیروز دَ شهر بودن', tr:'ona dirooz da shahr budan', nl:'Zij waren gisteren in de stad'}
  ]
},
{
  id:'bl6',
  title:'Les 6: thuis en kamers',
  date:'2026-10-20',
  notes:`Je huis beschrijven, meubels en waar iets staat, en gasten ontvangen.

Groot = kalaan / buzurg · klein = khurd / kuchak · hoog = buland · hoeveel = chand
Open = baaz · dicht = basta · verdieping = tabagha · boven = tabagh-e bala
Waar staat het? rooye (op) · zir-e (onder) · pesh-e (voor) · pusht-e (achter) · paloo-ye (naast) · gusha-e (in de hoek van)
Zitkamer = otagh-e nesheman · plafond = saghf · bed = takht · knus = danj

Huiswerk: geef een rondleiding door je huis (dialoog A) en oefen het ontvangen van gasten (dialoog B).`,
  items:[
    {id:'bl6_w0', section:'Huis & kamers', hz:'خانه', tr:'khana', nl:'Huis / thuis'},
    {id:'bl6_w1', section:'Huis & kamers', hz:'اتاق', tr:'otagh', nl:'Kamer'},
    {id:'bl6_w2', section:'Huis & kamers', hz:'اتاق خواب', tr:'otagh-e khwab', nl:'Slaapkamer'},
    {id:'bl6_w3', section:'Huis & kamers', hz:'اتاق مهمان', tr:'otagh-e mehmaan', nl:'Gastenkamer / woonkamer'},
    {id:'bl6_w4', section:'Huis & kamers', hz:'اتاق نشیمن', tr:'otagh-e nesheman', nl:'Zitkamer'},
    {id:'bl6_w5', section:'Huis & kamers', hz:'آشپزخانه', tr:'ashpaz-khana', nl:'Keuken'},
    {id:'bl6_w6', section:'Huis & kamers', hz:'تشناب', tr:'tashnaab', nl:'Badkamer / toilet', note:'Ook: hammam'},
    {id:'bl6_w7', section:'Huis & kamers', hz:'باغچه', tr:'baghcha', nl:'Tuin'},
    {id:'bl6_w8', section:'Huis & kamers', hz:'حیاط', tr:'hayat', nl:'Binnenplaats / erf'},
    {id:'bl6_w9', section:'Huis & kamers', hz:'بام', tr:'baam', nl:'Dak'},
    {id:'bl6_w10', section:'Huis & kamers', hz:'سقف', tr:'saghf', nl:'Plafond'},
    {id:'bl6_w11', section:'Huis & kamers', hz:'دروازه', tr:'darwaza', nl:'Deur / poort', note:'Ook: dar'},
    {id:'bl6_w12', section:'Huis & kamers', hz:'کلکین', tr:'kalkin', nl:'Raam', note:'Ook: panjara'},
    {id:'bl6_w13', section:'Huis & kamers', hz:'طبقه', tr:'tabagha', nl:'Verdieping'},
    {id:'bl6_w14', section:'Huis & kamers', hz:'طبقه بالا', tr:'tabagh-e bala', nl:'Bovenverdieping'},
    {id:'bl6_w15', section:'Huis & kamers', hz:'کلان', tr:'kalaan', nl:'Groot', note:'Ook: buzurg'},
    {id:'bl6_w16', section:'Huis & kamers', hz:'خورد', tr:'khurd', nl:'Klein', note:'Ook: kuchak'},
    {id:'bl6_w17', section:'Huis & kamers', hz:'بلند', tr:'buland', nl:'Hoog'},
    {id:'bl6_w18', section:'Huis & kamers', hz:'باز', tr:'baaz', nl:'Open'},
    {id:'bl6_w19', section:'Huis & kamers', hz:'بسته', tr:'basta', nl:'Dicht / gesloten'},
    {id:'bl6_w20', section:'Huis & kamers', hz:'چند', tr:'chand', nl:'Hoeveel'},
    {id:'bl6_w21', section:'Huis & kamers', hz:'درخت', tr:'derakht', nl:'Boom'},
    {id:'bl6_w22', section:'Huis & kamers', hz:'خانه تو چطور استه؟ کلان استه یا خورد؟', tr:'khana-ye tu chetor asta? kalaan asta ya khurd?', nl:'Hoe is je huis? Is het groot of klein?'},
    {id:'bl6_w23', section:'Huis & kamers', hz:'خانه من یک‌کم کلان و خیلی مقبول استه', tr:'khana-ye ma yak-kam kalaan wa kheili maqbool asta', nl:'Mijn huis is vrij groot en heel mooi'},
    {id:'bl6_w24', section:'Huis & kamers', hz:'خانه تو چند اتاق خواب داره؟', tr:'khana-ye tu chand otagh-e khwab daara?', nl:'Hoeveel slaapkamers heeft je huis?'},
    {id:'bl6_w25', section:'Huis & kamers', hz:'خانه من سه اتاق خواب و دو تشناب داره', tr:'khana-ye ma se otagh-e khwab wa do tashnaab daara', nl:'Mijn huis heeft drie slaapkamers en twee badkamers'},
    {id:'bl6_w26', section:'Huis & kamers', hz:'من یک باغچه خورد و مقبول هم دارم', tr:'ma yak baghcha-ye khurd wa maqbool ham darum', nl:'Ik heb ook een kleine, mooie tuin'},
    {id:'bl6_w27', section:'Huis & kamers', hz:'خانه من دَ طبقه دوم استه', tr:'khana-ye ma da tabagha-ye dowum asta', nl:'Mijn huis is op de tweede verdieping'},
    {id:'bl6_w28', section:'Meubels & waar iets staat', hz:'روی', tr:'rooye', nl:'Op (bovenop)', note:'Ook: bala-ye'},
    {id:'bl6_w29', section:'Meubels & waar iets staat', hz:'زیر', tr:'zir-e', nl:'Onder'},
    {id:'bl6_w30', section:'Meubels & waar iets staat', hz:'پیش', tr:'pesh-e', nl:'Voor (vóór iets)'},
    {id:'bl6_w31', section:'Meubels & waar iets staat', hz:'پشت', tr:'pusht-e', nl:'Achter'},
    {id:'bl6_w32', section:'Meubels & waar iets staat', hz:'پهلوی', tr:'paloo-ye', nl:'Naast', note:'Ook: kenaar-e'},
    {id:'bl6_w33', section:'Meubels & waar iets staat', hz:'میان', tr:'miyan-e', nl:'Tussen / in het midden'},
    {id:'bl6_w34', section:'Meubels & waar iets staat', hz:'گوشه', tr:'gusha-e', nl:'In de hoek van'},
    {id:'bl6_w35', section:'Meubels & waar iets staat', hz:'میز', tr:'mez', nl:'Tafel'},
    {id:'bl6_w36', section:'Meubels & waar iets staat', hz:'چوکی', tr:'chawkai', nl:'Stoel', note:'Ook: sanli'},
    {id:'bl6_w37', section:'Meubels & waar iets staat', hz:'کوپ', tr:'kope', nl:'Bank (om op te zitten)'},
    {id:'bl6_w38', section:'Meubels & waar iets staat', hz:'تخت', tr:'takht', nl:'Bed'},
    {id:'bl6_w39', section:'Meubels & waar iets staat', hz:'گلیم', tr:'gilaam', nl:'Kleed / tapijt', note:'Ook: farsh'},
    {id:'bl6_w40', section:'Meubels & waar iets staat', hz:'بخاری', tr:'bukhari', nl:'Kachel'},
    {id:'bl6_w41', section:'Meubels & waar iets staat', hz:'صفا و روشن', tr:'safa wa rooshan', nl:'Schoon en licht'},
    {id:'bl6_w42', section:'Meubels & waar iets staat', hz:'جابه‌جا', tr:'jaa-ba-jaa', nl:'Opgeruimd / op zijn plek'},
    {id:'bl6_w43', section:'Meubels & waar iets staat', hz:'دَ اتاق نشیمن کوپ‌ها پیش میز استه', tr:'da otagh-e nesheman kope-ho pesh-e mez asta', nl:'In de zitkamer staan de banken voor de tafel'},
    {id:'bl6_w44', section:'Meubels & waar iets staat', hz:'همه چیز جابه‌جا استه', tr:'hama chiz jaa-ba-jaa asta', nl:'Alles staat op zijn plek'},
    {id:'bl6_w45', section:'Meubels & waar iets staat', hz:'تخت دَ گوشه اتاق استه', tr:'takht da gusha-e otagh asta', nl:'Het bed staat in de hoek van de kamer'},
    {id:'bl6_w46', section:'Gasten ontvangen', hz:'خوش آمدید', tr:'khush amadid', nl:'Welkom'},
    {id:'bl6_w47', section:'Gasten ontvangen', hz:'خانه خود تو استه!', tr:'khana-ye khud-e tu asta!', nl:'Doe alsof je thuis bent!'},
    {id:'bl6_w48', section:'Gasten ontvangen', hz:'جای تو دَ قلب مو استه', tr:'jaa-ye tu da qalb-e mo asta', nl:'Je hebt een plek in ons hart', note:'Ook: dil (hart)'},
    {id:'bl6_w49', section:'Gasten ontvangen', hz:'بفرمایید بشینید، زحمت نکشید!', tr:'be-farmaeed beshined, zahmat nakashid!', nl:'Ga zitten, doe geen moeite!'},
    {id:'bl6_w50', section:'Gasten ontvangen', hz:'پیش بخاری بشینید، سرد استه!', tr:'pesh-e bukhari beshined, sard asta!', nl:'Ga bij de kachel zitten, het is koud!'},
    {id:'bl6_w51', section:'Gasten ontvangen', hz:'خانه مو را روشن کدید!', tr:'khana-ye mo ra rooshan kadid!', nl:'Jullie brengen licht in ons huis!', note:'Om gasten welkom te heten'},
    {id:'bl6_w52', section:'Gasten ontvangen', hz:'هر وقت بیایید، خوش آمدید!', tr:'har wakht biyaid, khush amadid!', nl:'Kom wanneer je wilt, je bent altijd welkom!'},
    {id:'bl6_w53', section:'Gasten ontvangen', hz:'آب و چای تیار استه!', tr:'aab wa chai tayar asta!', nl:'Water en thee staan klaar!'},
    {id:'bl6_w54', section:'Gasten ontvangen', hz:'خانه دنج و گرم', tr:'khana-ye danj wa garm', nl:'Een knus en warm huis'},
    {id:'bl6_w55', section:'Gasten ontvangen', hz:'خانه شما آباد باشه!', tr:'khana-ye shuma aabaad basha!', nl:'Moge uw huis bloeien!', note:'Zegen bij het weggaan'}
  ]
},
{
  id:'bl7',
  title:'Les 7: spullen zoeken',
  date:'2026-10-20',
  notes:`Spullen in huis, vragen waar iets is en zeggen dat je iets kwijt bent of gevonden hebt.

Waar is mijn …? = … -e ma kojast? · Van wie is dit? = in … az ki asta? → in … az ma asta (van mij)
Dit / dat = in / aan · deze / die (meervoud) = inha (inaa) / aanha (oona)
Bril dragen: aynak mi-zanum (ik) · aynak mi-zana (hij/zij)
Iets kwijt: … gum shuda · gevonden: paida kadum · waar heb je het gelegd? kuja guzashti?
Ra staat achter het lijdend voorwerp: mobile-e khud ra (je eigen telefoon)

Let op: de PDF was deels verkeerd afgedrukt (de dialogen vallen van de pagina af).`,
  items:[
    {id:'bl7_w0', section:'Spullen', hz:'کلید', tr:'kelid', nl:'Sleutel'},
    {id:'bl7_w1', section:'Spullen', hz:'پیسه', tr:'pisa', nl:'Geld', note:'Ook: pool'},
    {id:'bl7_w2', section:'Spullen', hz:'پولدار', tr:'pool-daar', nl:'Rijk'},
    {id:'bl7_w3', section:'Spullen', hz:'کیف', tr:'keef', nl:'Tas / portemonnee'},
    {id:'bl7_w4', section:'Spullen', hz:'پاسپورت', tr:'passport', nl:'Paspoort'},
    {id:'bl7_w5', section:'Spullen', hz:'موبایل', tr:'mobile', nl:'Mobiele telefoon'},
    {id:'bl7_w6', section:'Spullen', hz:'عینک', tr:'aynak', nl:'Bril'},
    {id:'bl7_w7', section:'Spullen', hz:'عینک می‌زنم', tr:'aynak mi-zanum', nl:'Ik draag een bril'},
    {id:'bl7_w8', section:'Spullen', hz:'عینک می‌زنه', tr:'aynak mi-zana', nl:'Hij/zij draagt een bril'},
    {id:'bl7_w9', section:'Spullen', hz:'کتاب', tr:'kitaab', nl:'Boek'},
    {id:'bl7_w10', section:'Spullen', hz:'قلم', tr:'qalam', nl:'Pen'},
    {id:'bl7_w11', section:'Spullen', hz:'ریموت', tr:'remot', nl:'Afstandsbediening'},
    {id:'bl7_w12', section:'Spullen', hz:'این', tr:'in', nl:'Dit / deze'},
    {id:'bl7_w13', section:'Spullen', hz:'آن', tr:'aan', nl:'Dat / die'},
    {id:'bl7_w14', section:'Spullen', hz:'اینها', tr:'inha', nl:'Deze (meervoud)', note:'Ook: inaa'},
    {id:'bl7_w15', section:'Spullen', hz:'آنها', tr:'aanha', nl:'Die (meervoud)', note:'Ook: oona'},
    {id:'bl7_w16', section:'Spullen', hz:'هر کس', tr:'har kas', nl:'Ieder persoon', note:'Ook: hama'},
    {id:'bl7_w17', section:'Spullen', hz:'را', tr:'ra', nl:'Woordje achter het lijdend voorwerp', note:'Bijv. mobile-e khud ra = je (eigen) telefoon'},
    {id:'bl7_w18', section:'Waar is…?', hz:'داخل', tr:'daakhil-e', nl:'In / binnenin'},
    {id:'bl7_w19', section:'Waar is…?', hz:'کلید من کجاست؟', tr:'kelid-e ma kojast?', nl:'Waar is mijn sleutel?'},
    {id:'bl7_w20', section:'Waar is…?', hz:'موبایل تو کجاست؟', tr:'mobile-e tu kojast?', nl:'Waar is jouw telefoon?'},
    {id:'bl7_w21', section:'Waar is…?', hz:'این کیف از کی استه؟', tr:'in keef az ki asta?', nl:'Van wie is deze tas?'},
    {id:'bl7_w22', section:'Waar is…?', hz:'این کیف از من استه', tr:'in keef az ma asta', nl:'Deze tas is van mij'},
    {id:'bl7_w23', section:'Waar is…?', hz:'نه، این از من نیست', tr:'ney, in az ma nest', nl:'Nee, dit is niet van mij'},
    {id:'bl7_w24', section:'Waar is…?', hz:'روی میز استه', tr:'rooye mez asta', nl:'Het ligt op tafel'},
    {id:'bl7_w25', section:'Waar is…?', hz:'داخل کیف تو استه', tr:'daakhil-e keef-e tu asta', nl:'Het zit in jouw tas'},
    {id:'bl7_w26', section:'Waar is…?', hz:'پهلوی موبایل استه', tr:'paloo-ye mobile asta', nl:'Het ligt naast de telefoon'},
    {id:'bl7_w27', section:'Waar is…?', hz:'گوشه اتاق استه', tr:'gusha-e otagh asta', nl:'Het staat in de hoek van de kamer'},
    {id:'bl7_w28', section:'Kwijt en gevonden', hz:'کلید من گم شده!', tr:'kelid-e ma gum shuda!', nl:'Mijn sleutel is kwijt!'},
    {id:'bl7_w29', section:'Kwijt en gevonden', hz:'کجا گذاشتی؟', tr:'kuja guzashti?', nl:'Waar heb je het gelegd?'},
    {id:'bl7_w30', section:'Kwijt en gevonden', hz:'یاد من رفته!', tr:'yad-e ma rafta!', nl:'Ik ben het vergeten!'},
    {id:'bl7_w31', section:'Kwijt en gevonden', hz:'خبر داری کجا استه؟', tr:'khabar dari kuja asta?', nl:'Weet je waar het is?'},
    {id:'bl7_w32', section:'Kwijt en gevonden', hz:'من پیدا کدم!', tr:'ma paida kadum!', nl:'Ik heb het gevonden!'},
    {id:'bl7_w33', section:'Kwijt en gevonden', hz:'اینجا استه، بیا بگیر!', tr:'inja asta, biya beger!', nl:'Hier is het, kom het pakken!'},
    {id:'bl7_w34', section:'Kwijt en gevonden', hz:'کمک می‌کنی پیدا کنیم؟', tr:'kumak mukuni paida kunem?', nl:'Help je mee zoeken?'}
  ]
},
{
  id:'bl8',
  title:'Les 8: eten en smaak',
  date:'2026-10-28',
  notes:`Wat je lekker vindt, Afghaanse en Hazaragi gerechten, ingrediënten en smaak.

Ik hou van … = ma … ra khosh darum · ik hou niet van … = ma … ra khosh nadarum
Ik vind … heerlijk = maana … khosh me-ya · hou jij van …? = tu … ra khosh dari?
Smaak: tund (pittig) · shor (te zout) · namakin (hartig) · shirin (zoet) · tursh (zuur) · bimaza (flauw)

Deze PDF had (nog) geen aantekeningen van je docent. Vaste verbeteringen zijn toegepast (kheili, gushna, sard, mi-khurem).
Weggelaten: de zinnen met me-soorem (erin doen / opdienen) — dat werkwoord heeft je docent eerder vervangen; vraag na wat het moet zijn.

Huiswerk: beantwoord de vijf huiswerkvragen hardop en oefen dialoog 1 tot en met 4.`,
  items:[
    {id:'bl8_w0', section:'Lekker of niet', hz:'غذا', tr:'ghaza', nl:'Eten / maaltijd'},
    {id:'bl8_w1', section:'Lekker of niet', hz:'خوش دارم', tr:'khosh darum', nl:'Ik hou van / ik vind lekker', note:'ma … ra khosh darum'},
    {id:'bl8_w2', section:'Lekker of niet', hz:'خوش ندارم', tr:'khosh nadarum', nl:'Ik hou niet van / ik vind niet lekker'},
    {id:'bl8_w3', section:'Lekker of niet', hz:'خوش داری؟', tr:'khosh dari?', nl:'Vind jij het lekker?'},
    {id:'bl8_w4', section:'Lekker of niet', hz:'غذای مزه‌دار', tr:'ghaza-ye mazadar', nl:'Lekker eten'},
    {id:'bl8_w5', section:'Lekker of niet', hz:'تند', tr:'tund', nl:'Pittig / scherp'},
    {id:'bl8_w6', section:'Lekker of niet', hz:'شور', tr:'shor', nl:'Te zout'},
    {id:'bl8_w7', section:'Lekker of niet', hz:'گشنه استم', tr:'gushna astum', nl:'Ik heb honger'},
    {id:'bl8_w8', section:'Lekker of niet', hz:'سیر استم', tr:'seer astum', nl:'Ik zit vol'},
    {id:'bl8_w9', section:'Lekker of niet', hz:'تو چه غذا را خوش داری؟', tr:'tu che ghaza ra khosh dari?', nl:'Wat voor eten vind je lekker?'},
    {id:'bl8_w10', section:'Lekker of niet', hz:'من غذای مزه‌دار و گرم را خوش دارم', tr:'ma ghaza-ye mazadar wa garm ra khosh darum', nl:'Ik hou van lekker, warm eten'},
    {id:'bl8_w11', section:'Lekker of niet', hz:'من غذای تند را خوش ندارم', tr:'ma ghaza-ye tund ra khosh nadarum', nl:'Ik hou niet van pittig eten'},
    {id:'bl8_w12', section:'Lekker of niet', hz:'نان افغانی خیلی مزه‌دار استه', tr:'naan-e afghani kheili mazadar asta', nl:'Afghaans brood is heel lekker'},
    {id:'bl8_w13', section:'Lekker of niet', hz:'مانه غذای گرم خوش میایه', tr:'maana ghaza-ye garm khosh me-ya', nl:'Ik geniet van warm eten', note:'maana … khosh me-ya = ik vind … heerlijk'},
    {id:'bl8_w14', section:'Gerechten', hz:'قروتی', tr:'qorooti', nl:'Qorooti (Hazaragi gerecht met gedroogde yoghurt en brood)'},
    {id:'bl8_w15', section:'Gerechten', hz:'آشک', tr:'ashak', nl:'Ashak (pasteitjes met prei)'},
    {id:'bl8_w16', section:'Gerechten', hz:'منتو', tr:'manto', nl:'Manto (pasteitjes met gehakt)'},
    {id:'bl8_w17', section:'Gerechten', hz:'شوربا', tr:'shorba', nl:'Soep (shorba)'},
    {id:'bl8_w18', section:'Gerechten', hz:'کچری قروت', tr:'kichiri qoroot', nl:'Kichiri (rijst met mungbonen en qoroot)'},
    {id:'bl8_w19', section:'Gerechten', hz:'قابلی پلو', tr:'qabili palaw', nl:'Qabili palaw (rijst met wortel en rozijnen)', note:'In de PDF: pulao'},
    {id:'bl8_w20', section:'Gerechten', hz:'نان افغانی', tr:'naan-e afghani', nl:'Afghaans brood'},
    {id:'bl8_w21', section:'Gerechten', hz:'سبزی', tr:'sabzi', nl:'Spinaziegerecht', note:'Ook: palak'},
    {id:'bl8_w22', section:'Gerechten', hz:'سیخ کباب', tr:'seekh-kabaab', nl:'Kebab aan een spies'},
    {id:'bl8_w23', section:'Gerechten', hz:'من قروتی و منتو خوردم، خیلی مزه‌دار بود!', tr:'ma qorooti wa manto khurdam, kheili mazadar bud!', nl:'Ik heb qorooti en manto gegeten, het was heel lekker!'},
    {id:'bl8_w24', section:'Gerechten', hz:'مانه قروتی همراه نان گرم خوش میایه', tr:'maana qorooti hamra-ye naan-e garm khosh me-ya', nl:'Ik vind qorooti met warm brood heerlijk'},
    {id:'bl8_w25', section:'Gerechten', hz:'جمعه بعدی بیا خانه مو، آشک و شوربا می‌خوریم', tr:'juma-ye badi biya khana-ye mo, ashak wa shorba mi-khurem', nl:'Kom volgende vrijdag bij ons, we eten ashak en soep'},
    {id:'bl8_w26', section:'Ingrediënten & smaak', hz:'گوشت گوسفند', tr:'goosht-e gospand', nl:'Lamsvlees'},
    {id:'bl8_w27', section:'Ingrediënten & smaak', hz:'گوشت مرغ', tr:'goosht-e murgh', nl:'Kip (vlees)'},
    {id:'bl8_w28', section:'Ingrediënten & smaak', hz:'گوشت گاو', tr:'goosht-e gow', nl:'Rundvlees'},
    {id:'bl8_w29', section:'Ingrediënten & smaak', hz:'سبزیجات', tr:'sabzijat', nl:'Groenten'},
    {id:'bl8_w30', section:'Ingrediënten & smaak', hz:'پیاز', tr:'piaaz', nl:'Ui'},
    {id:'bl8_w31', section:'Ingrediënten & smaak', hz:'سیر', tr:'seer', nl:'Knoflook', note:'Zelfde schrijfwijze als seer = vol'},
    {id:'bl8_w32', section:'Ingrediënten & smaak', hz:'روغن', tr:'roghan', nl:'Olie'},
    {id:'bl8_w33', section:'Ingrediënten & smaak', hz:'نمک', tr:'namak', nl:'Zout (het product)'},
    {id:'bl8_w34', section:'Ingrediënten & smaak', hz:'زردچوبه', tr:'zarchuba', nl:'Kurkuma'},
    {id:'bl8_w35', section:'Ingrediënten & smaak', hz:'مصاله', tr:'masala', nl:'Kruiden'},
    {id:'bl8_w36', section:'Ingrediënten & smaak', hz:'کچالو', tr:'kachalo', nl:'Aardappel'},
    {id:'bl8_w37', section:'Ingrediënten & smaak', hz:'نخود', tr:'nakhod', nl:'Kikkererwten'},
    {id:'bl8_w38', section:'Ingrediënten & smaak', hz:'نمکین', tr:'namakin', nl:'Hartig / zoutig'},
    {id:'bl8_w39', section:'Ingrediënten & smaak', hz:'شیرین', tr:'shirin', nl:'Zoet'},
    {id:'bl8_w40', section:'Ingrediënten & smaak', hz:'ترش', tr:'tursh', nl:'Zuur'},
    {id:'bl8_w41', section:'Ingrediënten & smaak', hz:'بی‌مزه', tr:'bimaza', nl:'Smakeloos / flauw'},
    {id:'bl8_w42', section:'Ingrediënten & smaak', hz:'من غذای نمکین را خوش دارم، اما میوه شیرین را هم خوش دارم', tr:'ma ghaza-ye namakin ra khosh darum, amma mewa-ye shirin ra ham khosh darum', nl:'Ik hou van hartig eten, maar ook van zoet fruit'},
    {id:'bl8_w43', section:'Koken & gasten', hz:'پخته می‌کنم', tr:'pukhta mukunum', nl:'Ik kook'},
    {id:'bl8_w44', section:'Koken & gasten', hz:'من قابلی پلو، منتو و سبزی پخته می‌کنم', tr:'ma qabili palaw, manto wa sabzi pukhta mukunum', nl:'Ik kook qabili palaw, manto en spinazie'},
    {id:'bl8_w45', section:'Koken & gasten', hz:'نان گرم هم می‌خرم', tr:'naan-e garm ham mi-kharum', nl:'Ik koop ook warm brood'},
    {id:'bl8_w46', section:'Koken & gasten', hz:'چای سبز', tr:'chai-ye sabz', nl:'Groene thee'}
  ]
},
{
  id:'bl9',
  title:'Les 9: café en thee',
  date:'2026-10-29',
  notes:`Bestellen in een theehuis of café, iets zoets erbij en de rekening betalen.

Ik wil … = ma … mi-khayum (of mi-khaam) · breng … = … biyar / beleefd: biyared
Ik ook = man ham (manam, maam) · alleen = faghat · met = ba (baa)
Zoet of bitter: shirin / talkh (zonder suiker) · suiker = ghand
Betalen: ma pisa me-dum (ik betaal / ik geef het geld)
Bedanken: khair bebini · khana aabaad! (in plaats van rahmat)

Huiswerk: beantwoord de vijf huiswerkvragen hardop en speel het rollenspel in het theehuis.`,
  items:[
    {id:'bl9_w0', section:'Drankjes & iets zoets', hz:'چای سیاه', tr:'chai-ye siaah', nl:'Zwarte thee'},
    {id:'bl9_w1', section:'Drankjes & iets zoets', hz:'شیرچای', tr:'shir-chai', nl:'Melkthee'},
    {id:'bl9_w2', section:'Drankjes & iets zoets', hz:'قهوه', tr:'qahwa', nl:'Koffie'},
    {id:'bl9_w3', section:'Drankjes & iets zoets', hz:'آب معدنی', tr:'aab-e madani', nl:'Mineraalwater'},
    {id:'bl9_w4', section:'Drankjes & iets zoets', hz:'آب یخ', tr:'aab-e yakh', nl:'Koud water / ijswater'},
    {id:'bl9_w5', section:'Drankjes & iets zoets', hz:'جلیبی', tr:'jalabi', nl:'Jalebi (zoete lekkernij)'},
    {id:'bl9_w6', section:'Drankjes & iets zoets', hz:'شیرینی', tr:'shirini', nl:'Zoetigheden / gebak'},
    {id:'bl9_w7', section:'Drankjes & iets zoets', hz:'کلچه و کیک', tr:'kolcha wa kak', nl:'Koekjes en cake', note:'Je docent markeerde de laatste a van kaka'},
    {id:'bl9_w8', section:'Drankjes & iets zoets', hz:'میوه خشک', tr:'mewa-ye khushk', nl:'Gedroogd fruit en noten'},
    {id:'bl9_w9', section:'Drankjes & iets zoets', hz:'چایخانه', tr:'chai-khana', nl:'Theehuis'},
    {id:'bl9_w10', section:'Drankjes & iets zoets', hz:'نوشیدنی', tr:'nowshidani', nl:'Drankje'},
    {id:'bl9_w11', section:'Drankjes & iets zoets', hz:'نوشیدن', tr:'nowshidan', nl:'Drinken'},
    {id:'bl9_w12', section:'Drankjes & iets zoets', hz:'پیاله', tr:'piyaala', nl:'Kop (theekop)'},
    {id:'bl9_w13', section:'Drankjes & iets zoets', hz:'فنجان', tr:'fenjan', nl:'Kopje (koffiekop)'},
    {id:'bl9_w14', section:'Drankjes & iets zoets', hz:'قند', tr:'ghand', nl:'Suiker'},
    {id:'bl9_w15', section:'Drankjes & iets zoets', hz:'تلخ', tr:'talkh', nl:'Bitter / zonder suiker'},
    {id:'bl9_w16', section:'Bestellen', hz:'لطفاً', tr:'lotfan', nl:'Alstublieft'},
    {id:'bl9_w17', section:'Bestellen', hz:'بیار', tr:'biyar', nl:'Breng! (tegen één persoon)', note:'Ook: biyaresh'},
    {id:'bl9_w18', section:'Bestellen', hz:'بیارید', tr:'biyared', nl:'Breng! (beleefd)'},
    {id:'bl9_w19', section:'Bestellen', hz:'با', tr:'ba', nl:'Met (kort woord)', note:'Ook: baa'},
    {id:'bl9_w20', section:'Bestellen', hz:'فقط', tr:'faghat', nl:'Alleen / maar'},
    {id:'bl9_w21', section:'Bestellen', hz:'من هم', tr:'man ham', nl:'Ik ook', note:'Ook: manam, maam'},
    {id:'bl9_w22', section:'Bestellen', hz:'عجیبه', tr:'ajeeba', nl:'Het is vreemd'},
    {id:'bl9_w23', section:'Bestellen', hz:'من یک فنجان قهوه می‌خایم', tr:'ma yak fenjan qahwa mi-khayum', nl:'Ik wil graag een kopje koffie'},
    {id:'bl9_w24', section:'Bestellen', hz:'من یک پیاله چای سبز و یک‌کم جلیبی می‌خایم', tr:'ma yak piyaala chai-ye sabz wa yak-kam jalabi mi-khayum', nl:'Ik wil een kop groene thee en een beetje jalebi'},
    {id:'bl9_w25', section:'Bestellen', hz:'لطفاً چای سبز گرم بیارید', tr:'lotfan chai-ye sabz-e garm biyared', nl:'Breng alstublieft warme groene thee'},
    {id:'bl9_w26', section:'Bestellen', hz:'ببخشید، آب یخ داری؟', tr:'bebakhshid, aab-e yakh dari?', nl:'Pardon, heeft u koud water?'},
    {id:'bl9_w27', section:'Bestellen', hz:'قهوه تو شیرین استه یا تلخ؟', tr:'qahwa-ye tu shirin asta ya talkh?', nl:'Is je koffie zoet of zonder suiker?'},
    {id:'bl9_w28', section:'Bestellen', hz:'من یک‌کم قند می‌خایم', tr:'ma yak-kam ghand mi-khayum', nl:'Ik wil een beetje suiker'},
    {id:'bl9_w29', section:'Bestellen', hz:'تشکر، من هم قهوه شیرین می‌خایم', tr:'tashakkur, man ham qahwa-ye shirin mi-khayum', nl:'Dank je, ik wil ook zoete koffie'},
    {id:'bl9_w30', section:'Bestellen', hz:'قند و میوه خشک بفرمایید!', tr:'ghand wa mewa-ye khushk be-farmaeed!', nl:'Neem wat suiker en gedroogd fruit!'},
    {id:'bl9_w31', section:'De rekening', hz:'حساب', tr:'hisab', nl:'De rekening'},
    {id:'bl9_w32', section:'De rekening', hz:'ببخشید، حساب چند استه؟', tr:'bebakhshid, hisab chand asta?', nl:'Pardon, hoeveel is de rekening?'},
    {id:'bl9_w33', section:'De rekening', hz:'این حساب بیست یورو استه', tr:'in hisab bist yuro asta', nl:'Deze rekening is twintig euro'},
    {id:'bl9_w34', section:'De rekening', hz:'زحمت نکشید، من پیسه می‌دم!', tr:'zahmat nakashid, ma pisa me-dum!', nl:'Doe geen moeite, ik betaal!'},
    {id:'bl9_w35', section:'De rekening', hz:'نه استاد، امروز من پیسه می‌دم!', tr:'ney ustaad, emrooz ma pisa me-dum!', nl:'Nee leraar, vandaag betaal ik!'},
    {id:'bl9_w36', section:'De rekening', hz:'خانه آباد!', tr:'khana aabaad!', nl:'Dankjewel! (letterlijk: moge je huis bloeien)'},
    {id:'bl9_w37', section:'De rekening', hz:'خیر ببینی', tr:'khair bebini', nl:'Dank je (letterlijk: moge je het goede zien)', note:'Je docent gebruikt dit in plaats van rahmat'}
  ]
},
{
  id:'bl10',
  title:'Les 10: kleding',
  date:'2026-11-05',
  notes:`Kleren, kleuren, maten, aankleden en complimenten over iemands kleding.

Aantrekken / dragen = pushidan · ik trek aan = ma mi-pushum · ik heb aan = ma pushidum
Uittrekken: dar awardum (ik heb het uitgetrokken)
Het staat je goed = ba tu khub miga · je kleren zijn heel mooi = lebas-e tu kheili maqbool asta
Man = mard · vrouw = zan · mensen = mardoom · alleen = faghat · tot nu toe = ta hala
Kauwgom = adams

Huiswerk: beantwoord de zes huiswerkvragen hardop en oefen de gesprekken in de kledingwinkel en op het familiefeest.

Uit de oefenplaten (Tamrin) kwamen erbij: passen (tang / gashad, imtehan mukunum), feestkleding, sportschoenen, paraplu en duur / goedkoop.`,
  items:[
    {id:'bl10_w0', section:'Kleding', hz:'لباس', tr:'lebas', nl:'Kleren / kleding'},
    {id:'bl10_w1', section:'Kleding', hz:'پیراهن', tr:'peraahan', nl:'Overhemd / shirt'},
    {id:'bl10_w2', section:'Kleding', hz:'تی‌شرت', tr:'t-shirt', nl:'T-shirt'},
    {id:'bl10_w3', section:'Kleding', hz:'پتلون', tr:'patloon', nl:'Broek', note:'Ook: sholwaar'},
    {id:'bl10_w4', section:'Kleding', hz:'شلوار جین', tr:'sholwaar-e jeans', nl:'Spijkerbroek'},
    {id:'bl10_w5', section:'Kleding', hz:'دامن', tr:'daman', nl:'Rok'},
    {id:'bl10_w6', section:'Kleding', hz:'لباس زنانه', tr:'lebas-e zanana', nl:'Jurk'},
    {id:'bl10_w7', section:'Kleding', hz:'کوت و شلوار', tr:'kot wa sholwaar', nl:'Kostuum (pak)'},
    {id:'bl10_w8', section:'Kleding', hz:'واسکت', tr:'wasokat', nl:'Gilet'},
    {id:'bl10_w9', section:'Kleding', hz:'کوت', tr:'kot', nl:'Colbert / jasje'},
    {id:'bl10_w10', section:'Traditionele kleding', hz:'پیراهن تنبان', tr:'perahan tumban', nl:'Traditioneel hemd met wijde broek'},
    {id:'bl10_w11', section:'Traditionele kleding', hz:'واسکت گلدوزی', tr:'wasokat-e gilaam-dozi', nl:'Geborduurd gilet', note:'In de PDF: gilaam-dozi — vraag of het gul-dozi is'},
    {id:'bl10_w12', section:'Traditionele kleding', hz:'لباس هزارگی', tr:'lebas-e Hazaragi', nl:'Hazaragi jurk (geborduurd)'},
    {id:'bl10_w13', section:'Traditionele kleding', hz:'چپن', tr:'chapan', nl:'Chapan (lange gewatteerde mantel)'},
    {id:'bl10_w14', section:'Traditionele kleding', hz:'پتو', tr:'patoo', nl:'Wollen omslagdoek'},
    {id:'bl10_w15', section:'Traditionele kleding', hz:'دستمال سر', tr:'dastmal-e sar', nl:'Hoofddoek'},
    {id:'bl10_w16', section:'Traditionele kleding', hz:'چادر', tr:'chador', nl:'Lange sjaal / chador'},
    {id:'bl10_w17', section:'Winterkleding', hz:'کوت گرم', tr:'kot-e garm', nl:'Warme winterjas'},
    {id:'bl10_w18', section:'Winterkleding', hz:'سویتر', tr:'sweter', nl:'Trui'},
    {id:'bl10_w19', section:'Winterkleding', hz:'جاکت', tr:'jaakat', nl:'Jack', note:'Je docent: jaakat in plaats van sertuk'},
    {id:'bl10_w20', section:'Winterkleding', hz:'دستکش', tr:'dast-kash', nl:'Handschoenen'},
    {id:'bl10_w21', section:'Winterkleding', hz:'کلاه گرم', tr:'kolah-e garm', nl:'Warme muts'},
    {id:'bl10_w22', section:'Winterkleding', hz:'روسری', tr:'roo-sari', nl:'Sjaal', note:'Je docent: roo-sari in plaats van maqnaa'},
    {id:'bl10_w23', section:'Winterkleding', hz:'جوراب پشمی', tr:'joorab-e pashmi', nl:'Wollen sokken'},
    {id:'bl10_w24', section:'Schoenen & accessoires', hz:'کفش', tr:'kafsh', nl:'Schoenen', note:'Je docent: kafsh in plaats van payza'},
    {id:'bl10_w25', section:'Schoenen & accessoires', hz:'چپلی', tr:'chappli', nl:'Sandalen'},
    {id:'bl10_w26', section:'Schoenen & accessoires', hz:'بوت چرمی', tr:'boot-e charmi', nl:'Leren laarzen'},
    {id:'bl10_w27', section:'Schoenen & accessoires', hz:'کمربند', tr:'kamarband', nl:'Riem'},
    {id:'bl10_w28', section:'Schoenen & accessoires', hz:'نکتایی', tr:'necktie', nl:'Stropdas', note:'Je docent schrijft gewoon het Engelse woord'},
    {id:'bl10_w29', section:'Schoenen & accessoires', hz:'کیف دستی', tr:'keef-e dasti', nl:'Handtas'},
    {id:'bl10_w30', section:'Schoenen & accessoires', hz:'ساعت دستی', tr:'saat-e dasti', nl:'Polshorloge'},
    {id:'bl10_w31', section:'Kleuren & maten', hz:'رنگ لباس تو چی استه؟', tr:'rang-e lebas-e tu che asta?', nl:'Welke kleur hebben je kleren?'},
    {id:'bl10_w32', section:'Kleuren & maten', hz:'سیاه', tr:'siyah', nl:'Zwart'},
    {id:'bl10_w33', section:'Kleuren & maten', hz:'سفید', tr:'safed', nl:'Wit'},
    {id:'bl10_w34', section:'Kleuren & maten', hz:'سرخ', tr:'soorkh', nl:'Rood'},
    {id:'bl10_w35', section:'Kleuren & maten', hz:'آبی', tr:'aabi', nl:'Blauw'},
    {id:'bl10_w36', section:'Kleuren & maten', hz:'سبز', tr:'sabz', nl:'Groen'},
    {id:'bl10_w37', section:'Kleuren & maten', hz:'زرد', tr:'zard', nl:'Geel'},
    {id:'bl10_w38', section:'Kleuren & maten', hz:'صورتی', tr:'soorati', nl:'Roze'},
    {id:'bl10_w39', section:'Kleuren & maten', hz:'قهوه‌یی', tr:'qahwa-i', nl:'Bruin'},
    {id:'bl10_w40', section:'Kleuren & maten', hz:'خاکستری', tr:'khakestari', nl:'Grijs'},
    {id:'bl10_w41', section:'Kleuren & maten', hz:'سرمه‌یی', tr:'soormay-i', nl:'Donkerblauw'},
    {id:'bl10_w42', section:'Kleuren & maten', hz:'سایز', tr:'saiz', nl:'Maat (kleding)'},
    {id:'bl10_w43', section:'Kleuren & maten', hz:'سایز خورد', tr:'saiz-e khurd', nl:'Maat S'},
    {id:'bl10_w44', section:'Kleuren & maten', hz:'سایز متوسط', tr:'saiz-e motevaset', nl:'Maat M'},
    {id:'bl10_w45', section:'Kleuren & maten', hz:'سایز کلان', tr:'saiz-e kalaan', nl:'Maat L', note:'In de PDF: koochak / bozorg — in je eerdere bijles khurd / kalaan'},
    {id:'bl10_w46', section:'Losse woorden', hz:'مرد', tr:'mard', nl:'Man'},
    {id:'bl10_w47', section:'Losse woorden', hz:'مردم', tr:'mardoom', nl:'Mensen'},
    {id:'bl10_w48', section:'Losse woorden', hz:'بعضی‌ها', tr:'bazi-ha', nl:'Sommigen / iemand', note:'Je docent: someone = bazi-ha'},
    {id:'bl10_w49', section:'Losse woorden', hz:'تا حالا', tr:'ta hala', nl:'Tot nu toe'},
    {id:'bl10_w50', section:'Losse woorden', hz:'ادامس', tr:'adams', nl:'Kauwgom'},
    {id:'bl10_w51', section:'Aankleden', hz:'پوشیدن', tr:'pushidan', nl:'Aantrekken / dragen (kleding)'},
    {id:'bl10_w52', section:'Aankleden', hz:'می‌پوشم', tr:'mi-pushum', nl:'Ik trek aan / ik draag', note:'Je docent schreef: man mi pusham'},
    {id:'bl10_w53', section:'Aankleden', hz:'پوشیدم', tr:'pushidum', nl:'Ik heb aangetrokken (ik heb aan)', note:'Je docent schreef: ma posidim'},
    {id:'bl10_w54', section:'Aankleden', hz:'در آوردم', tr:'dar awardum', nl:'Ik heb uitgetrokken', note:'Je docent schreef: dar awardam'},
    {id:'bl10_w55', section:'Aankleden', hz:'لباس گرم بپوش، سرد استه!', tr:'lebas-e garm be-push, sard asta!', nl:'Trek warme kleren aan, het is koud!'},
    {id:'bl10_w56', section:'Aankleden', hz:'سایز متوسط می‌پوشم', tr:'saiz-e motevaset mi-pushum', nl:'Ik draag maat M'},
    {id:'bl10_w57', section:'Aankleden', hz:'این سایز تو استه؟', tr:'in saiz-e tu asta?', nl:'Is dit jouw maat?'},
    {id:'bl10_w58', section:'Aankleden', hz:'سایز تو چی استه؟', tr:'saiz-e tu che asta?', nl:'Wat is jouw maat?'},
    {id:'bl10_w59', section:'Aankleden', hz:'سایز من متوسط استه', tr:'saiz-e ma motevaset asta', nl:'Mijn maat is M'},
    {id:'bl10_w60', section:'Complimenten', hz:'لباس تو خیلی مقبول استه!', tr:'lebas-e tu kheili maqbool asta!', nl:'Je kleren zijn heel mooi!'},
    {id:'bl10_w61', section:'Complimenten', hz:'به تو خوب میگه', tr:'ba tu khub miga', nl:'Het staat je goed', note:'Je docent: khub miga in plaats van me-yaya'},
    {id:'bl10_w62', section:'Complimenten', hz:'لباس اوشو را چطور تعریف می‌کنی؟', tr:'lebas-e osho ra chetor tarif mukuni?', nl:'Hoe geef je een compliment over hun kleren?'},
    {id:'bl10_w63', section:'Complimenten', hz:'فامیل خیلی خوشحال می‌شه', tr:'faamil kheili khosh-hal mi-sha', nl:'De familie wordt heel blij'},
    {id:'bl10_w64', section:'Gesprekken', hz:'امروز چه لباس پوشیدی؟', tr:'emrooz che lebas pushidi?', nl:'Wat heb je vandaag aan?'},
    {id:'bl10_w65', section:'Gesprekken', hz:'من امروز پیراهن آبی و شلوار جین پوشیدم', tr:'ma emrooz peraahan-e aabi wa sholwaar-e jeans pushidum', nl:'Ik heb vandaag een blauw shirt en een spijkerbroek aan'},
    {id:'bl10_w66', section:'Gesprekken', hz:'دَ مهمانی فامیل لباس هزارگی می‌پوشی؟', tr:'da mehmani-ye faamil lebas-e Hazaragi mi-pushi?', nl:'Draag je een Hazaragi jurk op familiefeesten?'},
    {id:'bl10_w67', section:'Gesprekken', hz:'من لباس هزارگی و واسکت گلدوزی را خوش دارم', tr:'ma lebas-e Hazaragi wa wasokat-e gilaam-dozi ra khosh darum', nl:'Ik hou van de Hazaragi jurk en het geborduurde gilet'},
    {id:'bl10_w68', section:'Gesprekken', hz:'هوا سرد استه! چه می‌پوشی؟', tr:'hawa sard asta! che mi-pushi?', nl:'Het is koud! Wat trek je aan?'},
    {id:'bl10_w69', section:'Gesprekken', hz:'من کوت گرم، روسری و کلاه گرم می‌پوشم', tr:'ma kot-e garm, roo-sari wa kolah-e garm mi-pushum', nl:'Ik trek een warme jas, sjaal en muts aan'},
    {id:'bl10_w70', section:'Gesprekken', hz:'دستکش هم فراموش نکو!', tr:'dast-kash ham faramosh naku!', nl:'Vergeet je handschoenen ook niet!', note:'In de PDF stond dit woord in Dari-schrift dat niet goed werd weergegeven — controleer'},
    {id:'bl10_w71', section:'Gesprekken', hz:'فردا مو دَ دکان لباس می‌ریم', tr:'farda mo da dukan-e lebas murem', nl:'Morgen gaan we naar de kledingwinkel'},
    {id:'bl10_w72', section:'Gesprekken', hz:'تو چه لباس می‌خایی؟', tr:'tu che lebas mi-khayi?', nl:'Welke kleren wil jij?'},
    {id:'bl10_w73', section:'Gesprekken', hz:'من یک کوت گرم سیاه می‌خایم', tr:'ma yak kot-e garm-e siyah mi-khayum', nl:'Ik wil een warme zwarte jas'},
    {id:'bl10_w74', section:'Gesprekken', hz:'عینک و کفش گرم هم می‌خایم', tr:'aynak wa kafsh-e garm ham mi-khayum', nl:'Ik wil ook een bril en warme schoenen'},
    {id:'bl10_w75', section:'Gesprekken', hz:'ببخشید دکاندار، این جاکت چند دالر استه؟', tr:'bebakhshid dukan-dar, in jaakat chand dollar asta?', nl:'Pardon winkelier, hoeveel dollar kost deze jas?'},
    {id:'bl10_w76', section:'Schoenen & accessoires', hz:'موزه بارانی', tr:'moza-ye baaraani', nl:'Regenlaarzen'},
    {id:'bl10_w77', section:'Schoenen & accessoires', hz:'کفش ورزشی', tr:'kafsh-e varzeshi', nl:'Sportschoenen / sneakers', note:'In de PDF: payza-ye varzeshi'},
    {id:'bl10_w78', section:'Schoenen & accessoires', hz:'سایز کفش', tr:'saiz-e kafsh', nl:'Schoenmaat'},
    {id:'bl10_w79', section:'Schoenen & accessoires', hz:'قسم', tr:'qesm', nl:'Soort'},
    {id:'bl10_w80', section:'Schoenen & accessoires', hz:'تو چه قسم کفش را خوش داری؟', tr:'tu che qesm kafsh ra khosh dari?', nl:'Van wat voor schoenen hou jij?'},
    {id:'bl10_w81', section:'Schoenen & accessoires', hz:'چتر', tr:'chatr', nl:'Paraplu'},
    {id:'bl10_w82', section:'Schoenen & accessoires', hz:'زیور', tr:'zewar', nl:'Sieraden'},
    {id:'bl10_w83', section:'Traditionele kleding', hz:'لباس رسمی', tr:'lebas-e rasmi', nl:'Nette kleding'},
    {id:'bl10_w84', section:'Traditionele kleding', hz:'لباس مهمانی', tr:'lebas-e mehmani', nl:'Feestkleding'},
    {id:'bl10_w85', section:'Traditionele kleding', hz:'چادر زری', tr:'chador-e zari', nl:'Sjaal met gouddraad'},
    {id:'bl10_w86', section:'Passen & prijs', hz:'تنگ', tr:'tang', nl:'Strak / te klein'},
    {id:'bl10_w87', section:'Passen & prijs', hz:'گشاد', tr:'gashad', nl:'Wijd / te ruim'},
    {id:'bl10_w88', section:'Passen & prijs', hz:'این لباس به تو تنگ استه یا گشاد؟', tr:'in lebas ba tu tang asta ya gashad?', nl:'Zit deze kleding je te strak of te wijd?'},
    {id:'bl10_w89', section:'Passen & prijs', hz:'امتحان می‌کنم', tr:'imtehan mukunum', nl:'Ik pas het (kleding)', note:'In de PDF: imtehan kaddun'},
    {id:'bl10_w90', section:'Passen & prijs', hz:'قیمت', tr:'qimat', nl:'Duur / prijs'},
    {id:'bl10_w91', section:'Passen & prijs', hz:'ارزان', tr:'arzan', nl:'Goedkoop'}
  ]
},
{
  id:'bl11',
  title:'Les 11: weer, seizoenen en vervoer',
  date:'2026-11-12',
  notes:`Het weer, de vier seizoenen, met de auto, bus of fiets gaan en de weg vragen.

Iets leuk vinden = khosh amadan: qahwa khosh-am me-ya (ik vind koffie lekker) · khosh-e tu me-ya (jij) · khosh-esh me-ya (hij/zij)
Komen (amadan): mi-yum ik · mi-yayi jij · me-ya hij/zij · mi-yem wij · mi-yan zij
Met de auto/fiets/het vliegtuig = ba motar / ba bicycle / ba tayyara mi-rum
Winderig = baadi asta · dichtbij = nazdik · alles zoals altijd = karai-ye hamishagi

Huiswerk: beantwoord de zes huiswerkvragen hardop en speel het rollenspel in de auto naar je schoonfamilie.

Uit de oefenplaten (Tamrin) kwamen erbij: tram en trein, instappen (sawar mi-shum), fietsen, wandelen (qadam mi-zanan), van … tot (az … taa … chand asta?) en echtpaar (zan-o shawhar).`,
  items:[
    {id:'bl11_w0', section:'Weer', hz:'هوا گرم استه', tr:'hawa garm asta', nl:'Het is warm (weer)'},
    {id:'bl11_w1', section:'Weer', hz:'امروز هوا سرد استه', tr:'emrooz hawa sard asta', nl:'Vandaag is het koud'},
    {id:'bl11_w2', section:'Weer', hz:'هوا آفتابی استه', tr:'hawa aftaabi asta', nl:'Het is zonnig'},
    {id:'bl11_w3', section:'Weer', hz:'هوا ابری استه', tr:'hawa abri asta', nl:'Het is bewolkt'},
    {id:'bl11_w4', section:'Weer', hz:'باران می‌باره', tr:'baaraan mubaara', nl:'Het regent'},
    {id:'bl11_w5', section:'Weer', hz:'برف می‌باره', tr:'barf mubaara', nl:'Het sneeuwt'},
    {id:'bl11_w6', section:'Weer', hz:'بادی استه', tr:'baadi asta', nl:'Het waait', note:'Je docent: baadi asta voor winderig'},
    {id:'bl11_w7', section:'Weer', hz:'هوا طوفانی استه', tr:'hawa toofaani asta', nl:'Het stormt'},
    {id:'bl11_w8', section:'Weer', hz:'درجه', tr:'daraja', nl:'Graad (temperatuur)'},
    {id:'bl11_w9', section:'Weer', hz:'درجه هوا بیست و پنج استه', tr:'daraja-ye hawa bist o panj asta', nl:'Het is 25 graden'},
    {id:'bl11_w10', section:'Weer', hz:'کارای همیشگی', tr:'karai-ye hamishagi', nl:'Alles zoals altijd', note:'Je docent schreef: karaiee hamishagi — controleer de spelling'},
    {id:'bl11_w11', section:'Iets leuk vinden', hz:'خوش آمدن', tr:'khosh amadan', nl:'Leuk vinden / bevallen'},
    {id:'bl11_w12', section:'Iets leuk vinden', hz:'دوست داشتن', tr:'dost dashtan', nl:'Houden van (dost dashtan)'},
    {id:'bl11_w13', section:'Iets leuk vinden', hz:'قهوه خوشم میایه', tr:'qahwa khosh-am me-ya', nl:'Ik vind koffie lekker', note:'Je docent: caffee khusham mi aya'},
    {id:'bl11_w14', section:'Iets leuk vinden', hz:'قهوه خوش تو میایه', tr:'qahwa khosh-e tu me-ya', nl:'Jij vindt koffie lekker'},
    {id:'bl11_w15', section:'Iets leuk vinden', hz:'قهوه خوش حسیب میایه', tr:'qahwa khosh-e Hasib me-ya', nl:'Hasib vindt koffie lekker'},
    {id:'bl11_w16', section:'Iets leuk vinden', hz:'سارا جینز خوشش میایه', tr:'Sara jeans khosh-esh me-ya', nl:'Sara vindt jeans leuk'},
    {id:'bl11_w17', section:'Seizoenen', hz:'فصل', tr:'fasl', nl:'Seizoen'},
    {id:'bl11_w18', section:'Seizoenen', hz:'بهار', tr:'bahaar', nl:'Lente'},
    {id:'bl11_w19', section:'Seizoenen', hz:'تابستان', tr:'taabestan', nl:'Zomer'},
    {id:'bl11_w20', section:'Seizoenen', hz:'خزان', tr:'khazaan', nl:'Herfst'},
    {id:'bl11_w21', section:'Seizoenen', hz:'زمستان', tr:'zamestan', nl:'Winter'},
    {id:'bl11_w22', section:'Seizoenen', hz:'گل‌ها باز می‌شه', tr:'gul-ho baaz mi-sha', nl:'De bloemen gaan open', note:'In de PDF: baas maysha'},
    {id:'bl11_w23', section:'Seizoenen', hz:'برگ‌ها زرد می‌شه', tr:'barg-ho zard mi-sha', nl:'De bladeren worden geel'},
    {id:'bl11_w24', section:'Seizoenen', hz:'تو چه فصل را خوش داری؟', tr:'tu che fasl ra khosh dari?', nl:'Welk seizoen vind jij fijn?'},
    {id:'bl11_w25', section:'Seizoenen', hz:'من بهار را خیلی خوش دارم', tr:'ma bahaar ra kheili khosh darum', nl:'Ik hou heel erg van de lente'},
    {id:'bl11_w26', section:'Seizoenen', hz:'چون', tr:'chun', nl:'Omdat / want'},
    {id:'bl11_w27', section:'Seizoenen', hz:'مو فصل بهار را خیلی خوش داریم، چون هوا نه گرم استه نه سرد', tr:'mo fasl-e bahaar ra kheili khosh darem, chun hawa na garm asta na sard', nl:'Wij houden van de lente, want het is niet warm en niet koud'},
    {id:'bl11_w28', section:'Seizoenen', hz:'دَ زمستان چه می‌کنید وقتی هوا خیلی سرد می‌شه؟', tr:'da zamestan che mukuned waqti hawa kheili sard mi-sha?', nl:'Wat doen jullie in de winter als het heel koud wordt?'},
    {id:'bl11_w29', section:'Seizoenen', hz:'مو دَ خانه پیش بخاری می‌شینیم', tr:'mo da khana pesh-e bukhari mi-shinem', nl:'Thuis zitten we bij de kachel', note:'In de PDF: neshinem'},
    {id:'bl11_w30', section:'Seizoenen', hz:'چای گرم می‌خوریم', tr:'chai-ye garm mi-khurem', nl:'We drinken warme thee'},
    {id:'bl11_w31', section:'Vervoer', hz:'موتر', tr:'motar', nl:'Auto'},
    {id:'bl11_w32', section:'Vervoer', hz:'تکسی', tr:'taxi', nl:'Taxi'},
    {id:'bl11_w33', section:'Vervoer', hz:'بس', tr:'bus', nl:'Bus'},
    {id:'bl11_w34', section:'Vervoer', hz:'ایستگاه', tr:'istgah', nl:'Halte / station'},
    {id:'bl11_w35', section:'Vervoer', hz:'پیاده', tr:'piyada', nl:'Te voet / lopend'},
    {id:'bl11_w36', section:'Vervoer', hz:'طیاره', tr:'tayyara', nl:'Vliegtuig'},
    {id:'bl11_w37', section:'Vervoer', hz:'بایسکل', tr:'bicycle', nl:'Fiets'},
    {id:'bl11_w38', section:'Vervoer', hz:'سفر', tr:'safar', nl:'Reis'},
    {id:'bl11_w39', section:'Vervoer', hz:'کرایه', tr:'keraya', nl:'Ritprijs / huurprijs'},
    {id:'bl11_w40', section:'Vervoer', hz:'من با موتر می‌رم', tr:'ma ba motar mi-rum', nl:'Ik ga met de auto', note:'Je docent: ba motar mi room'},
    {id:'bl11_w41', section:'Vervoer', hz:'من با بایسکل می‌رم', tr:'ma ba bicycle mi-rum', nl:'Ik ga met de fiets'},
    {id:'bl11_w42', section:'Vervoer', hz:'من پیاده می‌رم', tr:'ma piyada mi-rum', nl:'Ik ga lopend'},
    {id:'bl11_w43', section:'Vervoer', hz:'مو با طیاره سفر می‌کنیم', tr:'mo ba tayyara safar mukunem', nl:'Wij reizen met het vliegtuig'},
    {id:'bl11_w44', section:'Vervoer', hz:'کرایه تکسی چند می‌شه؟', tr:'keraya-ye taxi chand mi-sha?', nl:'Hoeveel kost de taxi?'},
    {id:'bl11_w45', section:'Vervoer', hz:'تو هر روز چطور دَ کار می‌ری؟', tr:'tu har rooz chetor da kaar mi-ri?', nl:'Hoe ga jij elke dag naar je werk?'},
    {id:'bl11_w46', section:'Vervoer', hz:'من معمولاً با موتر خود می‌رم، چون خیلی آسان استه', tr:'ma mamoolan ba motar-e khud mi-rum, chun kheili aasaan asta', nl:'Meestal ga ik met mijn eigen auto, want dat is heel makkelijk'},
    {id:'bl11_w47', section:'Vervoer', hz:'ایستگاه بس پالوی خانه مو استه', tr:'istgah-e bus paloo-ye khana-ye mo asta', nl:'De bushalte is naast ons huis'},
    {id:'bl11_w48', section:'De weg vragen', hz:'راست برو', tr:'rast boro', nl:'Ga rechtdoor'},
    {id:'bl11_w49', section:'De weg vragen', hz:'به دست راست بپیچ', tr:'ba dast-e raast bepich', nl:'Sla rechtsaf'},
    {id:'bl11_w50', section:'De weg vragen', hz:'به دست چپ بپیچ', tr:'ba dast-e chap bepich', nl:'Sla linksaf'},
    {id:'bl11_w51', section:'De weg vragen', hz:'آسان', tr:'aasaan', nl:'Makkelijk'},
    {id:'bl11_w52', section:'De weg vragen', hz:'کنار', tr:'kenaar-e', nl:'Naast / langs'},
    {id:'bl11_w53', section:'De weg vragen', hz:'نزدیک', tr:'nazdik', nl:'Dichtbij', note:'Je docent: nazdik in plaats van kardik'},
    {id:'bl11_w54', section:'De weg vragen', hz:'دور', tr:'door', nl:'Ver weg'},
    {id:'bl11_w55', section:'De weg vragen', hz:'خیلی نزدیک استه', tr:'kheili nazdik asta', nl:'Het is heel dichtbij'},
    {id:'bl11_w56', section:'De weg vragen', hz:'خیلی دور استه', tr:'kheili door asta', nl:'Het is heel ver'},
    {id:'bl11_w57', section:'De weg vragen', hz:'خانه مو خیلی دور استه یا نزدیک؟', tr:'khana-ye mo kheili door asta ya nazdik?', nl:'Is ons huis ver of dichtbij?'},
    {id:'bl11_w58', section:'De weg vragen', hz:'خانه مو پالوی دکان نان استه', tr:'khana-ye mo paloo-ye dukan-e naan asta', nl:'Ons huis is naast de bakkerij'},
    {id:'bl11_w59', section:'Onderweg', hz:'با موتر می‌ریم یا با بس؟', tr:'ba motar murem ya ba bus?', nl:'Gaan we met de auto of met de bus?'},
    {id:'bl11_w60', section:'Onderweg', hz:'پیش آته و آیه تو می‌ریم', tr:'pesh-e ata wa aya-e tu murem', nl:'We gaan naar jouw ouders'},
    {id:'bl11_w61', section:'Onderweg', hz:'بلد', tr:'balad', nl:'De weg weten / bekend met'},
    {id:'bl11_w62', section:'Onderweg', hz:'آدرس خانه اوشو را بلد استی؟', tr:'aadres-e khana-ye osho ra balad asti?', nl:'Weet je de weg naar hun huis?', note:'In de PDF stonden hier blokjes; uit de lengte afgeleid: balad asti'},
    {id:'bl11_w63', section:'Onderweg', hz:'راست می‌ریم، بعد به دست چپ می‌پیچیم', tr:'rast murem, bad ba dast-e chap mi-pichem', nl:'We gaan rechtdoor en dan slaan we linksaf'},
    {id:'bl11_w64', section:'Onderweg', hz:'خانه اوشو پالوی پارک استه', tr:'khana-ye osho paloo-ye park asta', nl:'Hun huis is naast het park'},
    {id:'bl11_w65', section:'Weer', hz:'هوا بارانی استه', tr:'hawa baaraani asta', nl:'Het is regenachtig'},
    {id:'bl11_w66', section:'Weer', hz:'هوا برفی و سرد استه', tr:'hawa barfi wa sard asta', nl:'Het is besneeuwd en koud', note:'In de PDF: barfi wa yakh'},
    {id:'bl11_w67', section:'Weer', hz:'هوا آفتابی و شیرین استه', tr:'hawa aftaabi wa shirin asta', nl:'Het is heerlijk zonnig'},
    {id:'bl11_w68', section:'Seizoenen', hz:'گل‌های تولیپ', tr:'gul-ho-ye tulip', nl:'Tulpen'},
    {id:'bl11_w69', section:'Onderweg', hz:'دریا', tr:'derya', nl:'Gracht', note:'Eigenlijk rivier; in de oefenplaten voor de gracht'},
    {id:'bl11_w70', section:'Onderweg', hz:'پل', tr:'pul', nl:'Brug'},
    {id:'bl11_w71', section:'Onderweg', hz:'قدم می‌زنن', tr:'qadam mi-zanan', nl:'Zij wandelen', note:'Je docent: they walk = qadam mi zanan'},
    {id:'bl11_w72', section:'Onderweg', hz:'زن و شوهر', tr:'zan-o shawhar', nl:'Echtpaar / man en vrouw', note:'Je docent: ook zawj'},
    {id:'bl11_w73', section:'Onderweg', hz:'زوج', tr:'zawj', nl:'Stel / paar'},
    {id:'bl11_w74', section:'Onderweg', hz:'فامیل مهربان', tr:'faamil-e mehriban', nl:'Lieve familie'},
    {id:'bl11_w75', section:'Vervoer', hz:'ترام', tr:'tram', nl:'Tram'},
    {id:'bl11_w76', section:'Vervoer', hz:'ایستگاه ترام', tr:'istgah-e tram', nl:'Tramhalte'},
    {id:'bl11_w77', section:'Vervoer', hz:'استیشن ترین', tr:'station-e train', nl:'Treinstation'},
    {id:'bl11_w78', section:'Vervoer', hz:'سوار می‌شم', tr:'sawar mi-shum', nl:'Ik stap in', note:'In de PDF: swar shudun'},
    {id:'bl11_w79', section:'Vervoer', hz:'بایسکل‌دوانی می‌کنم', tr:'bicycle-dawani mukunum', nl:'Ik fiets', note:'In de PDF: baiskel-dawani'},
    {id:'bl11_w80', section:'Vervoer', hz:'دریور تکسی', tr:'driver-e taxi', nl:'Taxichauffeur'},
    {id:'bl11_w81', section:'Vervoer', hz:'تا', tr:'taa', nl:'Tot (van … tot …)'},
    {id:'bl11_w82', section:'Vervoer', hz:'از استیشن تا خانه چند استه؟', tr:'az station taa khana chand asta?', nl:'Hoeveel kost het van het station naar huis?', note:'Je docent: … taa … chand ast?'}
  ]
},
{
  id:'bl12',
  title:'Les 12: plannen en afspraken',
  date:'2026-11-19',
  notes:`Plannen maken, afspreken, afzeggen en beleefd bedanken.

Willen + werkwoord: na mi-khayum komt de be-vorm, niet de mi-vorm.
ma ba supermarket mi-rum = ik ga naar de supermarkt
ma mi-khayum ba supermarket be-rum = ik wil naar de supermarkt gaan
Ook: ghasd darum (ik ben van plan) + be-vorm · gharar asta (het is afgesproken)

Druk = masroof · vrij = bekaar · geschikt = mosaid of munaseb · uit wandelen = safa raftan · afspraak = gharar-o-madaar · afspraak maken = gharar mandan
Bedanken: tashakkur fawq-ul-ada · khair bebined · lutf dared · manda nabashid of khasta nabashed (dank voor je moeite, allebei hetzelfde — staat in les 1)

Let op: deze PDF was in Kabul-Dari geschreven (astam, me-konam, shoma). In de app staat het in dezelfde vorm als je andere lessen (astum, mukunum, mi-rum).

Huiswerk: beantwoord de vijf huiswerkvragen hardop.

Uit de oefenplaten (visual practice) kwamen erbij: reizen en boeken, dokter en kapper, sporten, gasten en verjaardag, winkelen, vrije dag en een afspraak verzetten (diga wakht).
Let op: tayar mukunum = iets klaarmaken · tayar mi-shum = jezelf klaarmaken.`,
  items:[
    {id:'bl12_w0', section:'Plannen & tijd', hz:'برنامه', tr:'barnama', nl:'Plan / programma', note:'Ook: program'},
    {id:'bl12_w1', section:'Plannen & tijd', hz:'فرصت', tr:'fursat', nl:'Tijd / gelegenheid'},
    {id:'bl12_w2', section:'Plannen & tijd', hz:'قرار و مدار', tr:'gharar-o-madaar', nl:'Afspraak', note:'Je docent: madaar'},
    {id:'bl12_w3', section:'Plannen & tijd', hz:'بیکار', tr:'bekaar', nl:'Vrij / niets te doen', note:'Je docent: bekaar in plaats van free / khali'},
    {id:'bl12_w4', section:'Plannen & tijd', hz:'مصروف', tr:'masroof', nl:'Druk / bezet', note:'Je docent: masroof in plaats van shulugh'},
    {id:'bl12_w5', section:'Plannen & tijd', hz:'امروز شب', tr:'emrooz shaw', nl:'Vanavond'},
    {id:'bl12_w6', section:'Plannen & tijd', hz:'فردا پیشین', tr:'farda peshin', nl:'Morgenmiddag'},
    {id:'bl12_w7', section:'Plannen & tijd', hz:'چکر', tr:'chakkar', nl:'Uitje / rondje lopen'},
    {id:'bl12_w8', section:'Plannen & tijd', hz:'پیکنیک', tr:'picnic', nl:'Picknick / dagje uit'},
    {id:'bl12_w9', section:'Plannen & tijd', hz:'قرار ماندن', tr:'gharar mandan', nl:'Een afspraak maken', note:'Je docent: mandan'},
    {id:'bl12_w10', section:'Plannen & tijd', hz:'کنسل کردن', tr:'kansel kardan', nl:'Afzeggen / annuleren'},
    {id:'bl12_w11', section:'Plannen & tijd', hz:'مناسب', tr:'munaseb', nl:'Geschikt / komt goed uit', note:'Ook: mosaid'},
    {id:'bl12_w12', section:'Plannen & tijd', hz:'هماهنگ شدن', tr:'ham-aahang shudan', nl:'Afstemmen / contact houden'},
    {id:'bl12_w13', section:'Plannen & tijd', hz:'کار و بار', tr:'kaar-o-bar', nl:'Dagelijkse klusjes'},
    {id:'bl12_w14', section:'Plannen & tijd', hz:'با هم', tr:'ba ham', nl:'Samen'},
    {id:'bl12_w15', section:'Plannen & tijd', hz:'یک سر', tr:'yak sar', nl:'Even (langskomen)'},
    {id:'bl12_w16', section:'Plannen & tijd', hz:'دمه', tr:'damma-ye', nl:'Vlak voor / bij (een plek)'},
    {id:'bl12_w17', section:'Willen + werkwoord', hz:'من به سوپرمارکیت می‌رم', tr:'ma ba supermarket mi-rum', nl:'Ik ga naar de supermarkt', note:'Je docent: ma ba supermarket me ram'},
    {id:'bl12_w18', section:'Willen + werkwoord', hz:'من می‌خایم به سوپرمارکیت بروم', tr:'ma mi-khayum ba supermarket be-rum', nl:'Ik wil naar de supermarkt gaan', note:'Je docent: na mi-khayum komt be-rum (niet mi-rum)'},
    {id:'bl12_w19', section:'Willen + werkwoord', hz:'من فردا می‌خایم بروم', tr:'ma farda mi-khayum be-rum', nl:'Ik wil morgen gaan'},
    {id:'bl12_w20', section:'Willen + werkwoord', hz:'قصد دارم', tr:'ghasd darum', nl:'Ik ben van plan'},
    {id:'bl12_w21', section:'Willen + werkwoord', hz:'قرار استه', tr:'gharar asta', nl:'Het is afgesproken / gepland'},
    {id:'bl12_w22', section:'Willen + werkwoord', hz:'دوست دارم دَ خانه باشم', tr:'dost darum da khana bashum', nl:'Ik ben graag thuis', note:'Je docent: dust daroom dar khana bashoom'},
    {id:'bl12_w23', section:'Willen + werkwoord', hz:'رست می‌کنم', tr:'rest mukunum', nl:'Ik rust uit'},
    {id:'bl12_w24', section:'Afspreken', hz:'فردا پیشین وقت دارم، می‌تانیم ببینیم', tr:'farda peshin wakht darum, mi-tanem bebinem', nl:'Morgenmiddag heb ik tijd, dan kunnen we afspreken', note:'In de PDF: me-tonim be-binim'},
    {id:'bl12_w25', section:'Afspreken', hz:'برنامه آخر هفته من پر استه، بعداً هماهنگ می‌کنیم', tr:'barnama-ye aakhir-e hafta-ye ma pur asta, badan ham-aahang mukunem', nl:'Mijn weekend zit vol, we stemmen later af', note:'Je docent markeerde pur ast rood — vraag na'},
    {id:'bl12_w26', section:'Afspreken', hz:'هر وقتی که برای تو مساعد بود، من دَ خدمت استم', tr:'har waqti ki ba tu mosaid bud, ma da khedmat astum', nl:'Wanneer het jou uitkomt, sta ik klaar'},
    {id:'bl12_w27', section:'Afspreken', hz:'ساعت چار دمه کافی فیکس می‌کنیم', tr:'saat-e char damma-ye cafe fix mukunem', nl:'We spreken om vier uur af voor het café'},
    {id:'bl12_w28', section:'Afspreken', hz:'مجبور استم', tr:'majboor astum', nl:'Ik moet wel / ik ben gedwongen'},
    {id:'bl12_w29', section:'Afspreken', hz:'ببخشید، قرار امروز را مجبور استم کنسل کنم', tr:'bebakhshed, gharar-e emrooz ra majboor astum kansel kunum', nl:'Sorry, ik moet de afspraak van vandaag afzeggen'},
    {id:'bl12_w30', section:'Afspreken', hz:'اگر وقت داشتید، یک سر خانه مو بیایید', tr:'agar wakht dashted, yak sar khana-ye mo biyaid', nl:'Als u tijd heeft, kom even langs bij ons'},
    {id:'bl12_w31', section:'Afspreken', hz:'هر چه که شما بفرمایید، مو راضی استیم', tr:'har che ki shuma be-farmaeed, mo razi astem', nl:'Wat u voorstelt, vinden wij goed'},
    {id:'bl12_w32', section:'Afspreken', hz:'آخر هفته دَ خانه استم و رست می‌کنم', tr:'aakhir-e hafta da khana astum wa rest mukunum', nl:'In het weekend ben ik thuis en rust ik uit'},
    {id:'bl12_w33', section:'Bedanken & wensen', hz:'تشکر فوق‌العاده', tr:'tashakkur fawq-ul-ada', nl:'Heel erg bedankt'},
    {id:'bl12_w34', section:'Bedanken & wensen', hz:'تشکر فراوان', tr:'tashakkur-e frawan', nl:'Hartelijk dank'},
    {id:'bl12_w35', section:'Bedanken & wensen', hz:'خیر ببینید', tr:'khair bebined', nl:'Het ga u goed (bedankje, beleefd)', note:'Beleefde vorm van khair bebini'},
    {id:'bl12_w36', section:'Bedanken & wensen', hz:'لطف دارید', tr:'lutf dared', nl:'U bent heel vriendelijk'},
    {id:'bl12_w37', section:'Bedanken & wensen', hz:'خسته نباشید', tr:'khasta nabashed', nl:'Dank voor je moeite (wees niet moe)', note:'Je docent: khasta na bashid'},
    {id:'bl12_w38', section:'Bedanken & wensen', hz:'به امید دیدار', tr:'ba omed-e didar', nl:'Hopelijk tot snel'},
    {id:'bl12_w39', section:'Bedanken & wensen', hz:'به چشم', tr:'ba chashm', nl:'Komt goed / met plezier'},
    {id:'bl12_w40', section:'Bedanken & wensen', hz:'خیلی عالی', tr:'kheili aali', nl:'Heel goed / geweldig'},
    {id:'bl12_w41', section:'Gesprek', hz:'آخر هفته چه برنامه داری؟', tr:'aakhir-e hafta che barnama dari?', nl:'Wat zijn je plannen voor het weekend?'},
    {id:'bl12_w42', section:'Gesprek', hz:'فردا پیشین مصروف استی یا بیکار؟', tr:'farda peshin masroof asti ya bekaar?', nl:'Ben je morgenmiddag druk of vrij?'},
    {id:'bl12_w43', section:'Gesprek', hz:'کی وقت داری که با هم یک چای بخوریم؟', tr:'kay wakht dari ki ba ham yak chai bukhurem?', nl:'Wanneer heb je tijd om samen thee te drinken?'},
    {id:'bl12_w44', section:'Gesprek', hz:'امروز شب می‌خایم همراه فامیل خانه خاله خود بروم', tr:'emrooz shaw mi-khayum hamra-ye faamil khana-ye khaala-ye khud be-rum', nl:'Vanavond wil ik met de familie naar mijn tante gaan'},
    {id:'bl12_w45', section:'Reizen', hz:'سفر خارج', tr:'safar-e kharej', nl:'Reis naar het buitenland'},
    {id:'bl12_w46', section:'Reizen', hz:'سفر ترین', tr:'safar-e train', nl:'Treinreis'},
    {id:'bl12_w47', section:'Reizen', hz:'بلیت', tr:'bilit', nl:'Kaartje / ticket'},
    {id:'bl12_w48', section:'Reizen', hz:'بلیت طیاره', tr:'bilit-e tayyara', nl:'Vliegticket'},
    {id:'bl12_w49', section:'Reizen', hz:'بوک می‌کنم', tr:'book mukunum', nl:'Ik boek / reserveer'},
    {id:'bl12_w50', section:'Reizen', hz:'هفته بعدی قصد دارم به سفر خارج بروم', tr:'hafta-ye badi ghasd darum ba safar-e kharej be-rum', nl:'Volgende week ben ik van plan naar het buitenland te gaan'},
    {id:'bl12_w51', section:'Reizen', hz:'ایستگاه مرکزی', tr:'istgah-e markazi', nl:'Centraal station'},
    {id:'bl12_w52', section:'Reizen', hz:'سفر روزانه', tr:'safar-e rozana', nl:'Dagtochtje'},
    {id:'bl12_w53', section:'Reizen', hz:'فردا می‌خایم با ترین به ایستگاه مرکزی بروم', tr:'farda mi-khayum ba train ba istgah-e markazi be-rum', nl:'Morgen wil ik met de trein naar het centraal station'},
    {id:'bl12_w54', section:'Afspraken', hz:'قرار داکتر', tr:'gharar-e daktor', nl:'Afspraak bij de dokter'},
    {id:'bl12_w55', section:'Afspraken', hz:'وقت گرفتن', tr:'wakht giriftan', nl:'Een tijd boeken (dokter of kapper)'},
    {id:'bl12_w56', section:'Afspraken', hz:'صبح وقت', tr:'sobh-e wakht', nl:'Vroeg in de ochtend'},
    {id:'bl12_w57', section:'Afspraken', hz:'دکان دوا', tr:'dukan-e dawa', nl:'Apotheek'},
    {id:'bl12_w58', section:'Afspraken', hz:'فردا صبح وقت همراه داکتر قرار دارم', tr:'farda sobh-e wakht hamra-ye daktor gharar darum', nl:'Morgen vroeg heb ik een afspraak met de dokter'},
    {id:'bl12_w59', section:'Afspraken', hz:'آرایشگاه', tr:'aaraayeshgah', nl:'Kapsalon / schoonheidssalon'},
    {id:'bl12_w60', section:'Afspraken', hz:'جیم', tr:'gym', nl:'Sportschool'},
    {id:'bl12_w61', section:'Afspraken', hz:'ورزش می‌کنم', tr:'varzesh mukunum', nl:'Ik sport'},
    {id:'bl12_w62', section:'Afspraken', hz:'دوشنبه و چارشنبه می‌خایم به جیم بروم و ورزش کنم', tr:'do-shanba wa char-shanba mi-khayum ba gym be-rum wa varzesh kunum', nl:'Op maandag en woensdag wil ik naar de sportschool om te sporten'},
    {id:'bl12_w63', section:'Afspraken', hz:'میتینگ', tr:'meeting', nl:'Vergadering'},
    {id:'bl12_w64', section:'Afspraken', hz:'ای هفته برنامه من پر استه', tr:'in hafta barnama-ye ma pur asta', nl:'Deze week zit mijn planning vol'},
    {id:'bl12_w65', section:'Thuis & feest', hz:'مهمان‌ها', tr:'mehmaan-ho', nl:'Gasten'},
    {id:'bl12_w66', section:'Thuis & feest', hz:'مهمانی می‌کنم', tr:'mehmani mukunum', nl:'Ik ontvang gasten (etentje)'},
    {id:'bl12_w67', section:'Thuis & feest', hz:'تیار می‌کنم', tr:'tayar mukunum', nl:'Ik maak het klaar', note:'Vergelijk: tayar mi-shum = ik maak me klaar'},
    {id:'bl12_w68', section:'Thuis & feest', hz:'امروز شب مهمان‌ها میاین و من قابلی پلو تیار می‌کنم', tr:'emrooz shaw mehmaan-ho mi-yan wa ma qabili palaw tayar mukunum', nl:'Vanavond komen er gasten en ik maak qabili palaw klaar'},
    {id:'bl12_w69', section:'Thuis & feest', hz:'جشن تولد', tr:'jashn-e tawallud', nl:'Verjaardagsfeest'},
    {id:'bl12_w70', section:'Thuis & feest', hz:'دعوت می‌کنم', tr:'dawat mukunum', nl:'Ik nodig uit'},
    {id:'bl12_w71', section:'Thuis & feest', hz:'امروز شب جشن تولد استه و مهمان‌ها را دعوت می‌کنم', tr:'emrooz shaw jashn-e tawallud asta wa mehmaan-ho ra dawat mukunum', nl:'Vanavond is het verjaardagsfeest en ik nodig gasten uit'},
    {id:'bl12_w72', section:'Thuis & feest', hz:'خانه نو', tr:'khana-ye naw', nl:'Nieuw huis'},
    {id:'bl12_w73', section:'Thuis & feest', hz:'سامان خانه', tr:'saamaan-e khana', nl:'Huisraad / spullen'},
    {id:'bl12_w74', section:'Thuis & feest', hz:'کلید خانه', tr:'kalid-e khana', nl:'Huissleutel'},
    {id:'bl12_w75', section:'Thuis & feest', hz:'بازارگردی', tr:'bazar-gardi', nl:'Winkelen / rondslenteren'},
    {id:'bl12_w76', section:'Thuis & feest', hz:'خرید می‌کنم', tr:'kharid mukunum', nl:'Ik doe boodschappen / ik winkel'},
    {id:'bl12_w77', section:'Thuis & feest', hz:'لباس نو', tr:'lebas-e naw', nl:'Nieuwe kleren'},
    {id:'bl12_w78', section:'Thuis & feest', hz:'آخر هفته می‌خایم به دکان‌ها بروم و لباس نو خرید کنم', tr:'aakhir-e hafta mi-khayum ba dukan-ho be-rum wa lebas-e naw kharid kunum', nl:'In het weekend wil ik naar de winkels om nieuwe kleren te kopen'},
    {id:'bl12_w79', section:'Vrije tijd', hz:'روز تعطیلی', tr:'roz-e tateeli', nl:'Vrije dag'},
    {id:'bl12_w80', section:'Vrije tijd', hz:'خوشگوار', tr:'khosh-gawar', nl:'Aangenaam'},
    {id:'bl12_w81', section:'Vrije tijd', hz:'هوای خوش', tr:'hawa-ye khosh', nl:'Lekker weer'},
    {id:'bl12_w82', section:'Vrije tijd', hz:'موزیم', tr:'museum', nl:'Museum'},
    {id:'bl12_w83', section:'Vrije tijd', hz:'تکت', tr:'ticket', nl:'Toegangskaartje'},
    {id:'bl12_w84', section:'Vrije tijd', hz:'میز دو نفره', tr:'mez-e do-nafara', nl:'Tafel voor twee'},
    {id:'bl12_w85', section:'Vrije tijd', hz:'رستورانت', tr:'restaurant', nl:'Restaurant'},
    {id:'bl12_w86', section:'Vrije tijd', hz:'برای نان شب میز دو نفره را دَ رستورانت بوک می‌کنم', tr:'baraye naan-e shab mez-e do-nafara ra da restaurant book mukunum', nl:'Ik reserveer een tafel voor twee in het restaurant voor het avondeten'},
    {id:'bl12_w87', section:'Verzetten', hz:'دیگه وقت', tr:'diga wakht', nl:'Een andere keer'},
    {id:'bl12_w88', section:'Verzetten', hz:'ببخشید، امروز وقت ندارم، قصد دارم قرار را به دیگه وقت هماهنگ کنم', tr:'bebakhshed, emrooz wakht nadarum, ghasd darum gharar ra ba diga wakht ham-aahang kunum', nl:'Sorry, vandaag heb ik geen tijd, ik wil de afspraak naar een andere keer verzetten', note:'In de PDF: time nadarum'},
    {id:'bl12_w89', section:'Verzetten', hz:'هماهنگ می‌شیم', tr:'ham-aahang mi-shem', nl:'We nemen contact op'},
    {id:'bl12_w90', section:'Plannen & tijd', hz:'صفا رفتن', tr:'safa raftan', nl:'Uit wandelen / flaneren'}
  ]
},
{
  id:'bl13',
  title:'Les 13: gewoontes en hoe vaak',
  date:'2026-11-23',
  notes:`Vertellen hoe vaak je iets doet, en zinnen aan elkaar plakken.

Hoe vaak: hamesha (altijd) · mamullan (meestal) · gahi oghat (soms) · kam-tar (zelden) · hargiz / hich wakht (nooit)
Bij nooit hoort een ontkenning: oo hargiz chai-ye talkh nami-khura (hij drinkt nooit bittere thee)
Volgorde: ik + hoe vaak + werkwoord: ma mamullan saat-e haft bedar mi-shum

Verbindingswoorden: wa (en) · amma (maar) · chun-ki (omdat) · pas (dus)

Let op: ook deze PDF was in Kabul-Dari (me-konam, me-khoram, hameshe). In de app staat het in de vorm van je andere lessen (mukunum, mi-khurum, hamesha). Woorden die al in les 5 (dagelijkse routine) staan, zoals bedar mi-shum en khwab mi-shum, staan hier niet nog een keer.

Huiswerk: beantwoord de vijf huiswerkvragen hardop.`,
  items:[
    {id:'bl13_w0', section:'Hoe vaak?', hz:'همیشه', tr:'hamesha', nl:'Altijd'},
    {id:'bl13_w1', section:'Hoe vaak?', hz:'گاهی اوقات', tr:'gahi oghat', nl:'Soms'},
    {id:'bl13_w2', section:'Hoe vaak?', hz:'کمتر', tr:'kam-tar', nl:'Zelden'},
    {id:'bl13_w3', section:'Hoe vaak?', hz:'هرگز', tr:'hargiz', nl:'Nooit (met ontkenning: nami-…)'},
    {id:'bl13_w4', section:'Hoe vaak?', hz:'هیچ وقت', tr:'hich wakht', nl:'Nooit (hich wakht)'},
    {id:'bl13_w5', section:'Hoe vaak?', hz:'هر شب', tr:'har shaw', nl:'Elke avond'},
    {id:'bl13_w6', section:'Hoe vaak?', hz:'هر صبح', tr:'har subh', nl:'Elke ochtend'},
    {id:'bl13_w7', section:'Hoe vaak?', hz:'هر هفته', tr:'har hafta', nl:'Elke week'},
    {id:'bl13_w8', section:'Hoe vaak?', hz:'روزانه', tr:'rozana', nl:'Dagelijks'},
    {id:'bl13_w9', section:'Hoe vaak?', hz:'روزهای کاری', tr:'rooz-ho-ye kaari', nl:'Werkdagen'},
    {id:'bl13_w10', section:'Verbindingswoorden', hz:'و', tr:'wa', nl:'En'},
    {id:'bl13_w11', section:'Verbindingswoorden', hz:'اما', tr:'amma', nl:'Maar'},
    {id:'bl13_w12', section:'Verbindingswoorden', hz:'پس', tr:'pas', nl:'Dus'},
    {id:'bl13_w13', section:'Verbindingswoorden', hz:'صحت', tr:'sehat', nl:'Gezondheid'},
    {id:'bl13_w14', section:'Verbindingswoorden', hz:'پیاده‌روی', tr:'piyada-rawi', nl:'Wandeling'},
    {id:'bl13_w15', section:'Gewoontes', hz:'من معمولاً ساعت هفت صبح بیدار می‌شم', tr:'ma mamullan saat-e haft-e subh bedar mi-shum', nl:'Ik word meestal om zeven uur s ochtends wakker'},
    {id:'bl13_w16', section:'Gewoontes', hz:'او همیشه دَ خانه رست می‌کنه و تی‌وی تماشا می‌کنه', tr:'oo hamesha da khana rest mukuna wa TV tamasha mukuna', nl:'Hij of zij rust altijd thuis uit en kijkt tv'},
    {id:'bl13_w17', section:'Gewoontes', hz:'معمولاً آخر هفته همراه فامیل به صفا می‌ریم', tr:'mamullan aakhir-e hafta hamra-ye faamil ba safa murem', nl:'In het weekend gaan we meestal met de familie uit wandelen'},
    {id:'bl13_w18', section:'Gewoontes', hz:'من گاهی اوقات دَ پارک پیاده‌روی می‌کنم', tr:'ma gahi oghat da park piyada-rawi mukunum', nl:'Ik wandel soms in het park'},
    {id:'bl13_w19', section:'Gewoontes', hz:'او هرگز چای تلخ نمی‌خوره', tr:'oo hargiz chai-ye talkh nami-khura', nl:'Hij of zij drinkt nooit thee zonder suiker'},
    {id:'bl13_w20', section:'Gewoontes', hz:'او هرگز دوا نمی‌خوره', tr:'oo hargiz dawa nami-khura', nl:'Hij of zij neemt nooit medicijnen'},
    {id:'bl13_w21', section:'Gewoontes', hz:'هر صبح پیش از کار یک فنجان قهوه می‌خورم', tr:'har subh pesh az kaar yak fenjan qahwa mi-khurum', nl:'Elke ochtend voor het werk drink ik een kop koffie'},
    {id:'bl13_w22', section:'Gewoontes', hz:'هر هفته همراه فامیل خانه آته و آیه می‌ریم', tr:'har hafta hamra-ye faamil khana-ye ata wa aya murem', nl:'Elke week gaan we met de familie naar het huis van (schoon)ouders'},
    {id:'bl13_w23', section:'Gewoontes', hz:'روزانه ساعت پنج پیشین از کار خلاص می‌شم', tr:'rozana saat-e panj-e peshin az kaar khalas mi-shum', nl:'Elke dag ben ik om vijf uur klaar met werk'},
    {id:'bl13_w24', section:'Gewoontes', hz:'هر وقت مساعد بود، زنگ بزن', tr:'har wakht mosaid bud, zang bezan', nl:'Bel maar wanneer het je uitkomt', note:'In de PDF: call be-zan'},
    {id:'bl13_w25', section:'Zinnen verbinden', hz:'من صبح بیدار می‌شم و یک فنجان قهوه می‌خورم', tr:'ma subh bedar mi-shum wa yak fenjan qahwa mi-khurum', nl:'Ik word wakker en drink een kop koffie'},
    {id:'bl13_w26', section:'Zinnen verbinden', hz:'روزهای کاری ساعت هفت بیدار می‌شم اما آخر هفته رست می‌کنم', tr:'rooz-ho-ye kaari saat-e haft bedar mi-shum amma aakhir-e hafta rest mukunum', nl:'Op werkdagen word ik om zeven uur wakker, maar in het weekend rust ik uit'},
    {id:'bl13_w27', section:'Zinnen verbinden', hz:'من روزانه پیاده‌روی می‌کنم چونکه برای صحت خوب استه', tr:'ma rozana piyada-rawi mukunum chun-ki baraye sehat khub asta', nl:'Ik wandel elke dag omdat het goed is voor de gezondheid'},
    {id:'bl13_w28', section:'Zinnen verbinden', hz:'امروز هوا خوشگوار استه، پس به پارک می‌رم', tr:'emrooz hawa khosh-gawar asta, pas ba park mi-rum', nl:'Vandaag is het lekker weer, dus ik ga naar het park'},
    {id:'bl13_w29', section:'Gesprek', hz:'بعد از نان صبح چه کار می‌کنی؟', tr:'bad az naan-e subh che kaar mukuni?', nl:'Wat doe je na het ontbijt?'},
    {id:'bl13_w30', section:'Gesprek', hz:'صبح ساعت هشت و نیم به کار می‌رم، چونکه ساعت نه کار من شروع می‌شه', tr:'subh saat-e hasht-o-nim ba kaar mi-rum, chun-ki saat-e noh kaar-e ma shuru mi-sha', nl:'Ik ga om half negen naar mijn werk, want om negen uur begint het'},
    {id:'bl13_w31', section:'Gesprek', hz:'شروع می‌شه', tr:'shuru mi-sha', nl:'Het begint'},
    {id:'bl13_w32', section:'Gesprek', hz:'چه وقت از کار خلاص می‌شی؟', tr:'che wakht az kaar khalas mi-shi?', nl:'Wanneer ben je klaar met werken?'},
    {id:'bl13_w33', section:'Gesprek', hz:'آخر هفته خیلی خوش گذشت', tr:'aakhir-e hafta kheili khosh guzasht', nl:'Het weekend was heel gezellig'},
    {id:'bl13_w34', section:'Gesprek', hz:'گشادی می‌کنم', tr:'gashadi mukunum', nl:'Ik doe het rustig aan', note:'In de PDF: gashad-i me-konam — vraag na of dat klopt'}
  ]
},
{
  id:'bl14',
  title:'Les 14: iets dringend nodig hebben',
  date:'2026-11-27',
  notes:`Zeggen dat je iets nodig hebt, om hulp vragen en bedanken.

Nodig hebben: ma ba … zaroorat darum · ook: lazim darum
Nodig of willen? zaroorat darum / lazim darum = echt nodig (dokter, medicijn) · mi-khayum = graag willen (koffie, thee)
Vervoegen: zaroorat darum (ik) · dari (jij) · daara (hij/zij) · darem (wij) · dared (u/jullie) · daran (zij)
Beleefd vragen: lotfan ba ma kumak kuned! · zood sho! (schiet op)
Dringend = fawri · snel = zood (nooit jaldi) · ziek = bimar · koorts = tab

Let op: ook deze PDF was in Kabul-Dari (konen, daren, khane-tan aabad). In de app staat het in de vorm van je andere lessen (kuned, dared, khana aabaad). Pool (geld) staat er niet in: je hebt al pisa.

Huiswerk: beantwoord de vijf huiswerkvragen hardop.`,
  items:[
    {id:'bl14_w0', section:'Nodig hebben', hz:'ضرورت', tr:'zaroorat', nl:'Behoefte / noodzaak'},
    {id:'bl14_w1', section:'Nodig hebben', hz:'ضرورت دارم', tr:'zaroorat darum', nl:'Ik heb nodig'},
    {id:'bl14_w2', section:'Nodig hebben', hz:'لازم دارم', tr:'lazim darum', nl:'Ik heb het echt nodig', note:'In de PDF: lazam darum'},
    {id:'bl14_w3', section:'Nodig hebben', hz:'کمک', tr:'kumak', nl:'Hulp'},
    {id:'bl14_w4', section:'Nodig hebben', hz:'فوری', tr:'fawri', nl:'Dringend / meteen'},
    {id:'bl14_w5', section:'Nodig hebben', hz:'زود', tr:'zood', nl:'Snel', note:'Je docent: zood, nooit jaldi'},
    {id:'bl14_w6', section:'Nodig hebben', hz:'آب آشامیدنی', tr:'aab-e aashamidani', nl:'Drinkwater'},
    {id:'bl14_w7', section:'Nodig hebben', hz:'دوا', tr:'dawa', nl:'Medicijn'},
    {id:'bl14_w8', section:'Nodig hebben', hz:'داکتر', tr:'daktor', nl:'Dokter'},
    {id:'bl14_w9', section:'Nodig hebben', hz:'شفاخانه', tr:'shafa-khana', nl:'Ziekenhuis'},
    {id:'bl14_w10', section:'Nodig hebben', hz:'چارجر موبایل', tr:'charger-e mobile', nl:'Telefoonoplader'},
    {id:'bl14_w11', section:'Nodig hebben', hz:'انترنت', tr:'internet', nl:'Internet / wifi'},
    {id:'bl14_w12', section:'Nodig hebben', hz:'قضیه', tr:'qaziya', nl:'Zaak / situatie'},
    {id:'bl14_w13', section:'Nodig hebben', hz:'بیمار', tr:'bimar', nl:'Ziek'},
    {id:'bl14_w14', section:'Nodig hebben', hz:'تب دارم', tr:'tab darum', nl:'Ik heb koorts'},
    {id:'bl14_w15', section:'Nodig hebben', hz:'تشکر زیاد', tr:'tashakkur-e ziad', nl:'Veel dank'},
    {id:'bl14_w16', section:'Om hulp vragen', hz:'من فوری به … ضرورت دارم', tr:'ma fawri ba … zaroorat darum', nl:'Ik heb dringend … nodig', note:'Vul in: aab (water), dawa (medicijn), daktor (dokter), kumak (hulp), ghaza (eten)'},
    {id:'bl14_w17', section:'Om hulp vragen', hz:'لطفاً به من کمک کنید، این قضیه فوری استه!', tr:'lotfan ba ma kumak kuned, in qaziya fawri asta!', nl:'Help me alstublieft, het is dringend!'},
    {id:'bl14_w18', section:'Om hulp vragen', hz:'من به داکتر و دوا فوری ضرورت دارم', tr:'ma ba daktor wa dawa fawri zaroorat darum', nl:'Ik heb dringend een dokter en medicijnen nodig'},
    {id:'bl14_w19', section:'Om hulp vragen', hz:'ببخشید، چارجر موبایل دارید؟', tr:'bebakhshed, charger-e mobile dared?', nl:'Pardon, heeft u een telefoonoplader?'},
    {id:'bl14_w20', section:'Om hulp vragen', hz:'موبایل من چارج نداره', tr:'mobile-e ma charge nadara', nl:'Mijn telefoon is leeg'},
    {id:'bl14_w21', section:'Om hulp vragen', hz:'لطفاً زود شو!', tr:'lotfan zood sho!', nl:'Schiet alstublieft op!'},
    {id:'bl14_w22', section:'Om hulp vragen', hz:'ببخشید، پسورد وایفای شما چی استه؟', tr:'bebakhshed, password-e WiFi-e shuma che asta?', nl:'Pardon, wat is uw wifi-wachtwoord?'},
    {id:'bl14_w23', section:'Om hulp vragen', hz:'من خیلی بیمار استم، لطفاً مرا به شفاخانه ببرید', tr:'ma kheili bimar astum, lotfan ma ra ba shafa-khana bebured', nl:'Ik ben erg ziek, breng me alstublieft naar het ziekenhuis', note:'In de PDF: be-baren — vraag na'},
    {id:'bl14_w24', section:'Om hulp vragen', hz:'خیلی به من کمک کدید', tr:'kheili ba ma kumak kadid', nl:'U heeft me heel erg geholpen', note:'In de PDF: komak kaddeshen'},
    {id:'bl14_w25', section:'Om hulp vragen', hz:'لطف دارید، تشکر زیاد!', tr:'lutf dared, tashakkur-e ziad!', nl:'U bent heel vriendelijk, veel dank!'},
    {id:'bl14_w26', section:'Zinnen verbinden', hz:'من به آب و غذا فوری ضرورت دارم', tr:'ma ba aab wa ghaza fawri zaroorat darum', nl:'Ik heb dringend water en eten nodig'},
    {id:'bl14_w27', section:'Zinnen verbinden', hz:'من به کمک ضرورت دارم، اما وقت خیلی کم استه', tr:'ma ba kumak zaroorat darum, amma wakht kheili kam asta', nl:'Ik heb hulp nodig, maar er is weinig tijd'},
    {id:'bl14_w28', section:'Zinnen verbinden', hz:'من به دوا ضرورت دارم چونکه خیلی بیمار استم', tr:'ma ba dawa zaroorat darum chun-ki kheili bimar astum', nl:'Ik heb medicijnen nodig omdat ik erg ziek ben'},
    {id:'bl14_w29', section:'Zinnen verbinden', hz:'این قضیه فوری استه، پس لطفاً زود شو', tr:'in qaziya fawri asta, pas lotfan zood sho', nl:'Dit is dringend, dus schiet alstublieft op'},
    {id:'bl14_w30', section:'Gesprek', hz:'خیریت استه؟ چی شده؟', tr:'khairiyat asta? che shuda?', nl:'Is alles goed? Wat is er gebeurd?'},
    {id:'bl14_w31', section:'Gesprek', hz:'مو فوری تکسی می‌گیریم', tr:'mo fawri taxi mi-girem', nl:'We nemen meteen een taxi'},
    {id:'bl14_w32', section:'Gesprek', hz:'آری، به چشم! اینجا چارجر استه', tr:'aree, ba chashm! inja charger asta', nl:'Ja, natuurlijk! Hier is een oplader'},
    {id:'bl14_w33', section:'Gesprek', hz:'می‌خایم به فامیل زنگ بزنم', tr:'mi-khayum ba faamil zang bezanum', nl:'Ik wil mijn familie bellen', note:'In de PDF: call be-zanam en zang be-zanen'},
    {id:'bl14_w34', section:'Nodig of willen', hz:'دوا لازم دارم', tr:'dawa lazim darum', nl:'Ik heb medicijnen nodig'},
    {id:'bl14_w35', section:'Nodig of willen', hz:'یک چای می‌خایم', tr:'yak chai mi-khayum', nl:'Ik wil graag een thee'}
  ]
},
{
  id:'bl15',
  title:'Les 15: karakter beschrijven',
  date:'2026-11-28',
  notes:`Mensen beschrijven: hoe iemand is (karakter) en wat iemand heeft.

Iets hebben: oo reesh wa burut daara (hij heeft een baard en snor) · zij hebben = daran
Iets zijn: khaala-ye ma kheili mehrabaan asta (mijn tante is heel lief) · zij zijn = astan (niet hainan)
Verbinden: wa (en) · amma (maar) · chun-ki (omdat) · pas (dus)

Van je docent: zerak (pienter) · bad-rang (lelijk) · moo-safed (grijs haar, voor een oudere) · albata ki (natuurlijk) · tashakkur kheili ziad (heel hartelijk bedankt)

Uiterlijk (lengte, haar, ogen, huid) staat al in les 3 en is hier niet herhaald. Ook deze PDF was in Kabul-Dari; in de app staat het in de vorm van je andere lessen.

Huiswerk: beantwoord de vijf huiswerkvragen hardop.`,
  items:[
    {id:'bl15_w0', section:'Karakter', hz:'اخلاق', tr:'akhlaq', nl:'Karakter / manieren'},
    {id:'bl15_w1', section:'Karakter', hz:'خوش‌رو', tr:'khosh-rooy', nl:'Opgewekt / vriendelijk'},
    {id:'bl15_w2', section:'Karakter', hz:'خوش‌اخلاق', tr:'khosh-akhlaq', nl:'Goedaardig'},
    {id:'bl15_w3', section:'Karakter', hz:'هوشیار', tr:'hoshiyar', nl:'Slim'},
    {id:'bl15_w4', section:'Karakter', hz:'زیرک', tr:'zerak', nl:'Pienter / scherp', note:'Je docent: zerak'},
    {id:'bl15_w5', section:'Karakter', hz:'آرام', tr:'aram', nl:'Rustig'},
    {id:'bl15_w6', section:'Karakter', hz:'با ادب', tr:'ba-adab', nl:'Beleefd'},
    {id:'bl15_w7', section:'Karakter', hz:'سخاوتمند', tr:'sakhawat-mand', nl:'Vrijgevig'},
    {id:'bl15_w8', section:'Karakter', hz:'مهمان‌دوست', tr:'mehmaan-dost', nl:'Gastvrij'},
    {id:'bl15_w9', section:'Karakter', hz:'زحمتکش', tr:'zahmat-kash', nl:'Hardwerkend'},
    {id:'bl15_w10', section:'Karakter', hz:'قوی', tr:'qawi', nl:'Sterk'},
    {id:'bl15_w11', section:'Karakter', hz:'بدرنگ', tr:'bad-rang', nl:'Lelijk', note:'Je docent: ugly = bad-rang'},
    {id:'bl15_w12', section:'Mensen', hz:'موسفید', tr:'moo-safed', nl:'Grijs haar (oudere)', note:'Je docent: moie safid, in plaats van spein-geesh'},
    {id:'bl15_w13', section:'Mensen', hz:'ریش و بروت', tr:'reesh wa burut', nl:'Baard en snor'},
    {id:'bl15_w14', section:'Mensen', hz:'پدرکلان', tr:'padar-kalaan', nl:'Opa'},
    {id:'bl15_w15', section:'Mensen', hz:'خاله', tr:'khaala', nl:'Tante (zus van moeder)'},
    {id:'bl15_w16', section:'Mensen', hz:'همکار نو', tr:'hamkaar-e naw', nl:'Nieuwe collega'},
    {id:'bl15_w17', section:'Mensen', hz:'البته که', tr:'albata ki', nl:'Natuurlijk / uiteraard', note:'Je docent: of course = albata ki'},
    {id:'bl15_w18', section:'Mensen', hz:'تشکر خیلی زیاد', tr:'tashakkur kheili ziad', nl:'Heel hartelijk bedankt', note:'Je docent: kheili ziad in plaats van fawq-ul-ada'},
    {id:'bl15_w19', section:'Zinnen', hz:'خاله من خیلی مهربان و خوش‌اخلاق استه', tr:'khaala-ye ma kheili mehrabaan wa khosh-akhlaq asta', nl:'Mijn tante is heel lief en goedaardig'},
    {id:'bl15_w20', section:'Zinnen', hz:'پدرکلان من موسفید و خیلی با ادب استه', tr:'padar-kalaan-e ma moo-safed wa kheili ba-adab asta', nl:'Mijn opa heeft grijs haar en is heel beleefd'},
    {id:'bl15_w21', section:'Zinnen', hz:'این دختر هوشیار خیلی زحمتکش استه', tr:'in dokhtar-e hoshiyar kheili zahmat-kash asta', nl:'Dit slimme meisje werkt heel hard'},
    {id:'bl15_w22', section:'Zinnen', hz:'او ریش و بروت داره و قد متوسط استه', tr:'oo reesh wa burut daara wa ghad-motevaset asta', nl:'Hij heeft een baard en snor en is gemiddeld lang'},
    {id:'bl15_w23', section:'Zinnen', hz:'معمولاً افغان‌ها خیلی مهربان استن', tr:'mamullan afghan-ho kheili mehrabaan astan', nl:'Afghanen zijn meestal heel vriendelijk', note:'Je docent: astan in plaats van hainan'},
    {id:'bl15_w24', section:'Zinnen', hz:'او همیشه خوش‌رو استه و با ادب گپ می‌زنه', tr:'oo hamesha khosh-rooy asta wa ba-adab gap mi-zana', nl:'Hij of zij is altijd opgewekt en praat beleefd'},
    {id:'bl15_w25', section:'Zinnen', hz:'تشکر خیلی زیاد! شما خیلی مهربان استید', tr:'tashakkur kheili ziad! shuma kheili mehrabaan asted', nl:'Heel erg bedankt! U bent heel lief'},
    {id:'bl15_w26', section:'Zinnen verbinden', hz:'او لاغر استه اما خیلی قوی و زحمتکش استه', tr:'oo laaghar asta amma kheili qawi wa zahmat-kash asta', nl:'Hij of zij is dun maar heel sterk en hardwerkend'},
    {id:'bl15_w27', section:'Zinnen verbinden', hz:'من خاله خود را خوش دارم چونکه خیلی مهربان استه', tr:'ma khaala-ye khud ra khosh darum chun-ki kheili mehrabaan asta', nl:'Ik hou van mijn tante omdat ze heel lief is'},
    {id:'bl15_w28', section:'Zinnen verbinden', hz:'او خیلی با ادب و هوشیار استه، پس همه او را خوش دارن', tr:'oo kheili ba-adab wa hoshiyar asta, pas hama oo ra khosh daran', nl:'Hij of zij is beleefd en slim, dus iedereen mag hem of haar'},
    {id:'bl15_w29', section:'Gesprek', hz:'اخلاقش چطور استه؟', tr:'akhlaq-esh chetor asta?', nl:'Hoe is zijn of haar karakter?'},
    {id:'bl15_w30', section:'Gesprek', hz:'اونا خیلی سخاوتمند و مهمان‌دوست استن', tr:'ona kheili sakhawat-mand wa mehmaan-dost astan', nl:'Zij zijn heel vrijgevig en gastvrij'},
    {id:'bl15_w31', section:'Gesprek', hz:'او خیلی آرام و با ادب استه، اما دَ کار خود خیلی زحمتکش و زیرک استه', tr:'oo kheili aram wa ba-adab asta, amma da kaar-e khud kheili zahmat-kash wa zerak asta', nl:'Ze is rustig en beleefd, maar in haar werk heel hardwerkend en pienter'}
  ]
},
{
  id:'bl16',
  title:'Les 16: vergelijken (-tar en -tarin)',
  date:'2026-12-03',
  notes:`Dingen en mensen vergelijken: groter, goedkoper, het beste.

-tar = meer (vergrotende trap): garm → garm-tar (warmer) · kalaan → kalaan-tar (groter)
-tarin = meest (overtreffende trap): kalaan-tarin (grootst) · khosh-maza-tarin (lekkerst)
Let op, onregelmatig: khub → behtar (beter) → behtarin (best)
Losse -tar-woorden staan niet in de lijst: je oefent ze met de oefening Plak -tar of -tarin erachter, met bijvoeglijke naamwoorden die je al kent.

Vergelijken: A az B …-tar asta = A is …-er dan B
emrooz hawa az dirooz garm-tar asta = vandaag is het warmer dan gisteren
Ook: nisbat ba (vergeleken met) · az hama (van allemaal)

Van je docent: nazdik (niet kardik) · jay-e behtar (een betere plek) · del-khushi (geluk)

In de PDF stond bozorg-tar en yakh-tar; in de app staat kalaan-tar en sard-tar, net als in je eerdere lessen.

Huiswerk: beantwoord de vijf huiswerkvragen hardop.`,
  items:[
    {id:'bl16_w0', section:'Groter en grootst', hz:'کلان‌تر', tr:'kalaan-tar', nl:'Groter', note:'In de PDF: bozorg-tar'},
    {id:'bl16_w1', section:'Groter en grootst', hz:'کلان‌ترین', tr:'kalaan-tarin', nl:'Grootst'},
    {id:'bl16_w2', section:'Groter en grootst', hz:'خوردتر', tr:'khurd-tar', nl:'Kleiner'},
    {id:'bl16_w3', section:'Groter en grootst', hz:'خوردترین', tr:'khurd-tarin', nl:'Kleinst'},
    {id:'bl16_w4', section:'Groter en grootst', hz:'مقبول‌تر', tr:'maqbool-tar', nl:'Mooier'},
    {id:'bl16_w5', section:'Groter en grootst', hz:'مقبول‌ترین', tr:'maqbool-tarin', nl:'Mooist'},
    {id:'bl16_w6', section:'Groter en grootst', hz:'قیمتی‌تر', tr:'qimati-tar', nl:'Duurder'},
    {id:'bl16_w7', section:'Groter en grootst', hz:'ارزان‌تر', tr:'arzan-tar', nl:'Goedkoper'},
    {id:'bl16_w8', section:'Groter en grootst', hz:'خوشمزه‌تر', tr:'khosh-maza-tar', nl:'Lekkerder'},
    {id:'bl16_w9', section:'Groter en grootst', hz:'خوشمزه‌ترین', tr:'khosh-maza-tarin', nl:'Lekkerst'},
    {id:'bl16_w10', section:'Groter en grootst', hz:'گرم‌تر', tr:'garm-tar', nl:'Warmer'},
    {id:'bl16_w11', section:'Groter en grootst', hz:'سردتر', tr:'sard-tar', nl:'Kouder', note:'In de PDF: yakh-tar'},
    {id:'bl16_w12', section:'Groter en grootst', hz:'نزدیک‌تر', tr:'nazdik-tar', nl:'Dichterbij', note:'Je docent: nazdik in plaats van kardik'},
    {id:'bl16_w13', section:'Groter en grootst', hz:'دورتر', tr:'door-tar', nl:'Verder weg'},
    {id:'bl16_w14', section:'Groter en grootst', hz:'بهتر', tr:'behtar', nl:'Beter'},
    {id:'bl16_w15', section:'Groter en grootst', hz:'بهترین', tr:'behtarin', nl:'Best'},
    {id:'bl16_w16', section:'Groter en grootst', hz:'بدتر', tr:'bad-tar', nl:'Erger / slechter'},
    {id:'bl16_w17', section:'Groter en grootst', hz:'آرام‌تر', tr:'aram-tar', nl:'Rustiger'},
    {id:'bl16_w18', section:'Vergelijken', hz:'از', tr:'az', nl:'Dan (bij vergelijken)'},
    {id:'bl16_w19', section:'Vergelijken', hz:'نسبت به', tr:'nisbat ba', nl:'Vergeleken met'},
    {id:'bl16_w20', section:'Vergelijken', hz:'از همه', tr:'az hama', nl:'Van allemaal (het meest)'},
    {id:'bl16_w21', section:'Vergelijken', hz:'مقایسه می‌کنم', tr:'muqayesa mukunum', nl:'Ik vergelijk'},
    {id:'bl16_w22', section:'Vergelijken', hz:'خراب', tr:'kharaab', nl:'Slecht / kapot'},
    {id:'bl16_w23', section:'Vergelijken', hz:'شلوغ', tr:'shuloogh', nl:'Druk (vol mensen)'},
    {id:'bl16_w24', section:'Vergelijken', hz:'نرم', tr:'narm', nl:'Zacht'},
    {id:'bl16_w25', section:'Vergelijken', hz:'قالین', tr:'qaleen', nl:'Tapijt'},
    {id:'bl16_w26', section:'Vergelijken', hz:'کشمش', tr:'keshmesh', nl:'Rozijnen'},
    {id:'bl16_w27', section:'Vergelijken', hz:'انسان', tr:'insan', nl:'Mens / persoon'},
    {id:'bl16_w28', section:'Vergelijken', hz:'دلخوشی', tr:'del-khushi', nl:'Geluk / blijdschap', note:'Je docent: happiness = del-khushi'},
    {id:'bl16_w29', section:'Vergelijken', hz:'جای بهتر', tr:'jay-e behtar', nl:'Een betere plek', note:'Je docent: jay-e'},
    {id:'bl16_w30', section:'Zinnen', hz:'این لباس نسبت به آن لباس خیلی مقبول‌تر استه', tr:'in lebas nisbat ba aan lebas kheili maqbool-tar asta', nl:'Deze jurk is veel mooier dan die jurk'},
    {id:'bl16_w31', section:'Zinnen', hz:'مرکز خرید از سوپرمارکیت دورتر استه', tr:'markaz-e kharid az supermarket door-tar asta', nl:'Het winkelcentrum is verder dan de supermarkt'},
    {id:'bl16_w32', section:'Zinnen', hz:'قهوه این کافی از همه خوشمزه‌ترین استه', tr:'qahwa-ye in cafe az hama khosh-maza-tarin asta', nl:'De koffie in dit café is het lekkerst van allemaal'},
    {id:'bl16_w33', section:'Zinnen', hz:'کدام یک از این دو موتر بهتر استه؟', tr:'kudam yak az in do motar behtar asta?', nl:'Welke auto van de twee is beter?'},
    {id:'bl16_w34', section:'Zinnen', hz:'این خانه از خانه مو کلان‌تر و قیمتی‌تر استه', tr:'in khana az khana-ye mo kalaan-tar wa qimati-tar asta', nl:'Dit huis is groter en duurder dan het onze'},
    {id:'bl16_w35', section:'Zinnen', hz:'امروز هوا از دیروز گرم‌تر استه', tr:'emrooz hawa az dirooz garm-tar asta', nl:'Vandaag is het warmer dan gisteren'},
    {id:'bl16_w36', section:'Zinnen', hz:'شما بهترین و مهربان‌ترین انسان استید', tr:'shuma behtarin wa mehrabaan-tarin insan asted', nl:'U bent de beste en liefste persoon'},
    {id:'bl16_w37', section:'Zinnen verbinden', hz:'این لباس مقبول‌تر استه و ارزان‌تر هم استه', tr:'in lebas maqbool-tar asta wa arzan-tar ham asta', nl:'Deze jurk is mooier en ook goedkoper'},
    {id:'bl16_w38', section:'Zinnen verbinden', hz:'این موتر کلان‌تر استه، اما قیمتی‌تر استه', tr:'in motar kalaan-tar asta, amma qimati-tar asta', nl:'Deze auto is groter, maar duurder'},
    {id:'bl16_w39', section:'Zinnen verbinden', hz:'من این خانه را خوش دارم چونکه نزدیک‌تر استه', tr:'ma in khana ra khosh darum chun-ki nazdik-tar asta', nl:'Ik vind dit huis fijn omdat het dichterbij is'},
    {id:'bl16_w40', section:'Zinnen verbinden', hz:'این دکان بهترین کشمش را داره، پس از اینجا خرید می‌کنیم', tr:'in dukan behtarin keshmesh ra daara, pas az inja kharid mukunem', nl:'Deze winkel heeft de beste rozijnen, dus we kopen hier'},
    {id:'bl16_w41', section:'Zinnen verbinden', hz:'امستردام از اوترخت کلان‌تر و شلوغ‌تر استه', tr:'Amsterdam az Utrecht kalaan-tar wa shuloogh-tar asta', nl:'Amsterdam is groter en drukker dan Utrecht'},
    {id:'bl16_w42', section:'Gesprek', hz:'این قالین سرخ خیلی مقبول‌تر و نرم‌تر استه، اما قیمتی‌تر هم استه', tr:'in qaleen-e soorkh kheili maqbool-tar wa narm-tar asta, amma qimati-tar ham asta', nl:'Dit rode tapijt is mooier en zachter, maar ook duurder'},
    {id:'bl16_w43', section:'Gesprek', hz:'راست می‌گی', tr:'rast mugi', nl:'Je hebt gelijk'},
    {id:'bl16_w44', section:'Gesprek', hz:'آن کافی نزدیک‌تر استه و قهوه‌اش خوشمزه‌تر استه', tr:'aan cafe nazdik-tar asta wa qahwa-ash khosh-maza-tar asta', nl:'Dat café is dichterbij en de koffie is er lekkerder'},
    {id:'bl16_w45', section:'Gesprek', hz:'اما این کافی میزهای کلان‌تر و جای بهتر داره', tr:'amma in cafe mez-ho-ye kalaan-tar wa jay-e behtar daara', nl:'Maar dit café heeft grotere tafels en een betere plek', note:'Je docent: jay-e behtar'},
    {id:'bl16_w46', section:'Gesprek', hz:'ایستگاه بس خیلی نزدیک استه، پس پیاده می‌ریم', tr:'istgah-e bus kheili nazdik asta, pas piyada murem', nl:'De bushalte is heel dichtbij, dus we gaan lopen'}
  ]
},
{
  id:'bl17',
  title:'Les 17: gevoelens en motivatie',
  date:'2026-12-10',
  notes:`Zeggen hoe je je voelt, vragen hoe het met iemand gaat, en iemand bemoedigen.

Hoe je bent: ma … astum (ik ben …): ma emrooz kheili ba-angeza astum
Wat je voelt: ehsaas mukunum (ik voel) · tu chetor ehsaas mukuni? (hoe voel jij je?)
Iets worden: manda mi-shum (ik word moe) · diltang mi-shum (ik krijg heimwee) · dil-garam mi-shum (ik word bemoedigd)

Van je docent: ba-angeza (gemotiveerd) · angeza darum (ik heb zin) · omidvar (hoopvol) · ehsaas mukunum
Werkwoorden met kardan op een rij: ehsaas, fekr, tamrin, nega, suhbat + mukunum

Bemoedigen: dil-et jam basha! · khoda mehrabaan asta! · zahmat-et be-fayda nami-ra!

Huiswerk: beantwoord de vijf huiswerkvragen hardop.`,
  items:[
    {id:'bl17_w0', section:'Gevoelens', hz:'خوشحال', tr:'khoshhal', nl:'Blij / gelukkig'},
    {id:'bl17_w1', section:'Gevoelens', hz:'شاد', tr:'shad', nl:'Vrolijk'},
    {id:'bl17_w2', section:'Gevoelens', hz:'با انگیزه', tr:'ba-angeza', nl:'Gemotiveerd', note:'Je docent: ba-angeza in plaats van pur-angeza'},
    {id:'bl17_w3', section:'Gevoelens', hz:'بی انگیزه', tr:'be-angeza', nl:'Ongemotiveerd / futloos'},
    {id:'bl17_w4', section:'Gevoelens', hz:'مانده', tr:'manda', nl:'Moe'},
    {id:'bl17_w5', section:'Gevoelens', hz:'دلتنگ', tr:'diltang', nl:'Heimwee / iemand missen'},
    {id:'bl17_w6', section:'Gevoelens', hz:'بی‌قرار', tr:'be-qarar', nl:'Onrustig / bezorgd'},
    {id:'bl17_w7', section:'Gevoelens', hz:'امیدوار', tr:'omidvar', nl:'Hoopvol', note:'Je docent: omidvar'},
    {id:'bl17_w8', section:'Gevoelens', hz:'شاکر', tr:'shakir', nl:'Dankbaar', note:'Je docent zette hier een streepje bij — vraag na'},
    {id:'bl17_w9', section:'Gevoelens', hz:'احساس', tr:'ehsaas', nl:'Gevoel'},
    {id:'bl17_w10', section:'Gevoelens', hz:'احوال', tr:'ahwal', nl:'Hoe het met je gaat (gemoed)'},
    {id:'bl17_w11', section:'Gevoelens', hz:'جالب', tr:'jaleeb', nl:'Interessant'},
    {id:'bl17_w12', section:'Gevoelens', hz:'احساس می‌کنم', tr:'ehsaas mukunum', nl:'Ik voel (me)', note:'Je docent: … munoom (mukunum)'},
    {id:'bl17_w13', section:'Gevoelens', hz:'انگیزه دارم', tr:'angeza darum', nl:'Ik heb motivatie / zin', note:'Je docent: have motivation = angeza daram'},
    {id:'bl17_w14', section:'Gevoelens', hz:'دلگرم می‌شم', tr:'dil-garam mi-shum', nl:'Ik word bemoedigd'},
    {id:'bl17_w15', section:'Werkwoorden met kardan', hz:'من احساس خوشحالی می‌کنم', tr:'ma ehsaas-e khoshhali mukunum', nl:'Ik voel me blij', note:'Je docent zette ehsas, fekr, tamrin, nega en suhbat + kardan bij elkaar'},
    {id:'bl17_w16', section:'Werkwoorden met kardan', hz:'تمرین می‌کنم', tr:'tamrin mukunum', nl:'Ik oefen'},
    {id:'bl17_w17', section:'Werkwoorden met kardan', hz:'نگاه می‌کنم', tr:'nega mukunum', nl:'Ik kijk'},
    {id:'bl17_w18', section:'Werkwoorden met kardan', hz:'صحبت می‌کنم', tr:'suhbat mukunum', nl:'Ik praat (een gesprek)'},
    {id:'bl17_w19', section:'Bemoedigen', hz:'دلت جم باشه!', tr:'dil-et jam basha!', nl:'Maak je geen zorgen!', note:'Je docent zette hier een streepje bij — vraag na'},
    {id:'bl17_w20', section:'Bemoedigen', hz:'خدا مهربان استه!', tr:'khoda mehrabaan asta!', nl:'God is genadig (het komt goed)'},
    {id:'bl17_w21', section:'Bemoedigen', hz:'زحمتت بی‌فایده نمی‌ره!', tr:'zahmat-et be-fayda nami-ra!', nl:'Je moeite is niet voor niets!'},
    {id:'bl17_w22', section:'Zinnen', hz:'من امروز خیلی با انگیزه و خوشحال استم', tr:'ma emrooz kheili ba-angeza wa khoshhal astum', nl:'Ik ben vandaag heel gemotiveerd en blij'},
    {id:'bl17_w23', section:'Zinnen', hz:'بعد از کار یک‌کم مانده می‌شم، اما چای می‌خورم', tr:'bad az kaar yak-kam manda mi-shum, amma chai mi-khurum', nl:'Na het werk word ik een beetje moe, maar ik drink thee'},
    {id:'bl17_w24', section:'Zinnen', hz:'تو چطور احساس می‌کنی؟ امروز احوالت خوب استه؟', tr:'tu chetor ehsaas mukuni? emrooz ahwal-et khub asta?', nl:'Hoe voel je je? Gaat het goed vandaag?'},
    {id:'bl17_w25', section:'Zinnen', hz:'من گاهی اوقات دلتنگ می‌شم، اما فامیلم به من کمک می‌کنه', tr:'ma gahi oghat diltang mi-shum, amma faamil-am ba ma kumak mukuna', nl:'Soms heb ik heimwee, maar mijn familie helpt me'},
    {id:'bl17_w26', section:'Zinnen', hz:'دلت جم باشه! من همیشه همراه تو استم', tr:'dil-et jam basha! ma hamesha hamra-ye tu astum', nl:'Maak je geen zorgen, ik ben altijd bij je'},
    {id:'bl17_w27', section:'Zinnen', hz:'درس دری خیلی جالب استه، پس من خیلی امیدوار استم', tr:'dars-e Dari kheili jaleeb asta, pas ma kheili omidvar astum', nl:'De Dari-les is heel interessant, dus ik heb veel hoop'},
    {id:'bl17_w28', section:'Zinnen', hz:'خاله جان خیلی مهربان استه، مرا خیلی دلگرم می‌کنه', tr:'khaala-jan kheili mehrabaan asta, ma ra kheili dil-garam mukuna', nl:'Tante is heel lief, ze moedigt me erg aan'},
    {id:'bl17_w29', section:'Zinnen', hz:'تشکر خیلی زیاد! شما به من خیلی انگیزه دادید', tr:'tashakkur kheili ziad! shuma ba ma kheili angeza dadid', nl:'Heel erg bedankt, u heeft me veel motivatie gegeven'},
    {id:'bl17_w30', section:'Zinnen verbinden', hz:'من خیلی خوشحال استم چونکه درس دری خیلی جالب استه', tr:'ma kheili khoshhal astum chun-ki dars-e Dari kheili jaleeb asta', nl:'Ik ben heel blij omdat de Dari-les heel interessant is'},
    {id:'bl17_w31', section:'Zinnen verbinden', hz:'دیروز یک‌کم بی انگیزه بودم، اما امروز خیلی با انگیزه استم', tr:'dirooz yak-kam be-angeza budum, amma emrooz kheili ba-angeza astum', nl:'Gisteren had ik weinig zin, maar vandaag ben ik heel gemotiveerd'},
    {id:'bl17_w32', section:'Gesprek', hz:'خدا را شکر خوب استم، اما امروز یک‌کم مانده استم', tr:'khoda ra shukr khub astum, amma emrooz yak-kam manda astum', nl:'Godzijdank goed, maar vandaag ben ik een beetje moe'},
    {id:'bl17_w33', section:'Gesprek', hz:'آب و چای گرم بخور، رست کو!', tr:'aab wa chai-ye garm bukhur, rest ku!', nl:'Drink water en warme thee en rust uit!'},
    {id:'bl17_w34', section:'Gesprek', hz:'شما را که می‌بینم خیلی دلگرم می‌شم', tr:'shuma ra ki mi-binum kheili dil-garam mi-shum', nl:'Als ik u zie, voel ik me meteen beter'}
  ]
},
{
  id:'bl18',
  title:'Les 18: mening en voorstellen',
  date:'2026-12-12',
  notes:`Je mening geven, zeggen wat je liever hebt, het (on)eens zijn en iets voorstellen.

Mening: ba nazar-e ma … (volgens mij) · fekr mukunum ki … (ik denk dat)
Liever: ma tarjih me-dum (ik heb liever) — net als pisa me-dum: tarjih + me-dum
Eens of oneens: ma muwafiq astum / ma muwafiq nestum · daqiqan! (precies!)
Voorstellen: chetor asta ki … ? (zullen we …?) · behtar asta ki … (laten we …) · pishnihad mukunum (ik stel voor)
Na een voorstel komt de be-vorm: chetor asta ki farda ba bazar berem?

Van je docent: in roza (tegenwoordig) · entikhab (kiezen) · zood sho (schiet op — nooit jaldi) · be-noshem (laten we drinken) · nazdik (niet kardik) · mi-khayum bazar be-rum

Huiswerk: beantwoord de vijf huiswerkvragen.`,
  items:[
    {id:'bl18_w0', section:'Mening', hz:'به نظر من', tr:'ba nazar-e ma', nl:'Volgens mij / naar mijn mening'},
    {id:'bl18_w1', section:'Mening', hz:'نظر', tr:'nazar', nl:'Mening'},
    {id:'bl18_w2', section:'Mening', hz:'فکر می‌کنم که …', tr:'fekr mukunum ki …', nl:'Ik denk dat …'},
    {id:'bl18_w3', section:'Mening', hz:'بهتر استه که …', tr:'behtar asta ki …', nl:'Het is beter om … / laten we …'},
    {id:'bl18_w4', section:'Mening', hz:'چطور استه که …؟', tr:'chetor asta ki …?', nl:'Zullen we …? / wat als we …?'},
    {id:'bl18_w5', section:'Mening', hz:'من ترجیح می‌دم', tr:'ma tarjih me-dum', nl:'Ik heb liever / ik kies liever'},
    {id:'bl18_w6', section:'Mening', hz:'من موافق استم', tr:'ma muwafiq astum', nl:'Ik ben het ermee eens'},
    {id:'bl18_w7', section:'Mening', hz:'من موافق نیستم', tr:'ma muwafiq nestum', nl:'Ik ben het er niet mee eens', note:'In de PDF: zaroor muwafiq nestum'},
    {id:'bl18_w8', section:'Mening', hz:'دقیقاً!', tr:'daqiqan!', nl:'Precies zo!'},
    {id:'bl18_w9', section:'Mening', hz:'شاید', tr:'shayad', nl:'Misschien'},
    {id:'bl18_w10', section:'Mening', hz:'احتمالاً', tr:'ehtimalan', nl:'Waarschijnlijk'},
    {id:'bl18_w11', section:'Mening', hz:'پیشنهاد', tr:'pishnihad', nl:'Voorstel'},
    {id:'bl18_w12', section:'Mening', hz:'پیشنهاد می‌کنم', tr:'pishnihad mukunum', nl:'Ik stel voor'},
    {id:'bl18_w13', section:'Mening', hz:'انتخاب', tr:'entikhab', nl:'Keuze / kiezen', note:'Je docent: entikhab = choose'},
    {id:'bl18_w14', section:'Mening', hz:'انتخاب خوب', tr:'entikhab-e khub', nl:'Een goede keuze'},
    {id:'bl18_w15', section:'Mening', hz:'فکر عالی!', tr:'fekr-e aali!', nl:'Goed idee!'},
    {id:'bl18_w16', section:'Mening', hz:'نظر دیگه', tr:'nazar-e diga', nl:'Een andere mening'},
    {id:'bl18_w17', section:'Mening', hz:'این روزا', tr:'in roza', nl:'Tegenwoordig / deze dagen', note:'Je docent: these days = en ruza'},
    {id:'bl18_w18', section:'Mening', hz:'زود شو!', tr:'zood sho!', nl:'Schiet op!', note:'Je docent: hurry up = zood sho (nooit jaldi)'},
    {id:'bl18_w19', section:'Zinnen', hz:'به نظر من، این لباس خیلی مقبول‌تر استه', tr:'ba nazar-e ma, in lebas kheili maqbool-tar asta', nl:'Volgens mij is deze jurk veel mooier'},
    {id:'bl18_w20', section:'Zinnen', hz:'من فکر می‌کنم که امروز هوا خیلی خوشگوار استه', tr:'ma fekr mukunum ki emrooz hawa kheili khosh-gawar asta', nl:'Ik denk dat het weer vandaag heel mooi is', note:'Je docent: I think that the weather is very nice'},
    {id:'bl18_w21', section:'Zinnen', hz:'چطور استه که آخر هفته به پارک بریم؟', tr:'chetor asta ki aakhir-e hafta ba park berem?', nl:'Zullen we dit weekend naar het park gaan?'},
    {id:'bl18_w22', section:'Zinnen', hz:'من ترجیح می‌دم که چای سبز بنوشیم', tr:'ma tarjih me-dum ki chai-ye sabz be-noshem', nl:'Laten we liever groene thee drinken', note:'Je docent: be-noshem (niet be-khoshim)'},
    {id:'bl18_w23', section:'Zinnen', hz:'من موافق استم، اما لازم نیست که امروز بریم', tr:'ma muwafiq astum, amma lazim nest ki emrooz berem', nl:'Ik ben het ermee eens, maar we hoeven niet vandaag te gaan', note:'In de PDF: zaroor nesta — je docent markeerde zaroor rood'},
    {id:'bl18_w24', section:'Zinnen', hz:'بهتر استه که پیشین همراه فامیل هماهنگ شیم', tr:'behtar asta ki peshin hamra-ye faamil ham-aahang shem', nl:'Laten we in de middag met de familie afstemmen'},
    {id:'bl18_w25', section:'Zinnen', hz:'این فکر عالی استه! همه او را خوش دارن', tr:'in fekr-e aali asta! hama oo ra khosh daran', nl:'Wat een goed idee! Iedereen zal het leuk vinden'},
    {id:'bl18_w26', section:'Zinnen', hz:'ببخشید، اما من نظر دیگه دارم', tr:'bebakhshed, amma ma nazar-e diga darum', nl:'Sorry, maar ik denk er anders over'},
    {id:'bl18_w27', section:'Zinnen', hz:'پیشنهاد شما خیلی خوب بود', tr:'pishnihad-e shuma kheili khub bud', nl:'Uw voorstel was heel goed'},
    {id:'bl18_w28', section:'Zinnen', hz:'می‌خایم بازار بروم', tr:'mi-khayum bazar be-rum', nl:'Ik wil naar de markt', note:'Je docent: mi khayoom bazar burum'},
    {id:'bl18_w29', section:'Zinnen', hz:'چطور استه که فردا به بازار بریم؟', tr:'chetor asta ki farda ba bazar berem?', nl:'Zullen we morgen naar de markt gaan?'},
    {id:'bl18_w30', section:'Zinnen verbinden', hz:'به نظر من این کافی نزدیک استه و قهوه‌اش خیلی خوشمزه استه', tr:'ba nazar-e ma in cafe nazdik asta wa qahwa-ash kheili khosh-maza asta', nl:'Volgens mij is dit café dichtbij en is de koffie er heel lekker'},
    {id:'bl18_w31', section:'Zinnen verbinden', hz:'من این انتخاب را ترجیح می‌دم چونکه خیلی ارزان‌تر استه', tr:'ma in entikhab ra tarjih me-dum chun-ki kheili arzan-tar asta', nl:'Ik kies hier liever voor, want het is veel goedkoper'},
    {id:'bl18_w32', section:'Gesprek', hz:'به نظر تو، چای بپزیم یا قهوه؟', tr:'ba nazar-e tu, chai bepazem ya qahwa?', nl:'Wat denk jij, zullen we thee of koffie zetten?'},
    {id:'bl18_w33', section:'Gesprek', hz:'چای سبز بهترین انتخاب استه چونکه همه او را خوش دارن', tr:'chai-ye sabz behtarin entikhab asta chun-ki hama oo ra khosh daran', nl:'Groene thee is de beste keuze, want iedereen vindt het lekker'},
    {id:'bl18_w34', section:'Gesprek', hz:'چطور استه که شیرینی هم بخریم؟', tr:'chetor asta ki shirini ham bekharem?', nl:'Zullen we ook iets zoets kopen?'},
    {id:'bl18_w35', section:'Gesprek', hz:'من ترجیح می‌دم که از دکان نزدیک بقلوا بخریم', tr:'ma tarjih me-dum ki az dukan-e nazdik baqlawa bekharem', nl:'Ik koop liever baklava bij de winkel dichtbij'}
  ]
},
{
  id:'bl19',
  title:'Les 19: apotheek en moeten',
  date:'2026-12-20',
  notes:`Medicijnen kopen bij de apotheek, uitleg over innemen, en moeten of niet mogen.

Moeten: bayad + be-vorm · ma bayad dawa bukhurum (ik moet medicijnen nemen)
Niet mogen: nabayad + be-vorm · nabayad aab-e yakh be-noshem (we moeten geen ijswater drinken)
Net als na mi-khayum komt na bayad de be-vorm: bukhurum, begirum, be-noshem

Nieuwe verbindingswoorden: bad az in-ki (nadat) · pesh az in-ki (voordat) · wagarna (anders, zo niet)
Hoe vaak: do bar da rooz (twee keer per dag) · bad az ghaza (na het eten) · pesh az ghaza (voor het eten)

Deze PDF had geen aantekeningen van je docent. Kabul-vormen staan in de vorm van je andere lessen (bayad, bukhurum, dared); vaste correcties toegepast (dar → da, jaldi → zood).

Huiswerk: beantwoord de zes huiswerkvragen.`,
  items:[
    {id:'bl19_w0', section:'Apotheek', hz:'دواخانه', tr:'dawa-khana', nl:'Apotheek (dawa-khana)', note:'Ook: dukan-e dawa'},
    {id:'bl19_w1', section:'Apotheek', hz:'قرص', tr:'ghors', nl:'Tablet / pil'},
    {id:'bl19_w2', section:'Apotheek', hz:'کپسول', tr:'capsule', nl:'Capsule'},
    {id:'bl19_w3', section:'Apotheek', hz:'شربت', tr:'sharbat', nl:'Siroop / drankje'},
    {id:'bl19_w4', section:'Apotheek', hz:'قطره', tr:'qatra', nl:'Druppels'},
    {id:'bl19_w5', section:'Apotheek', hz:'کریم', tr:'krim', nl:'Zalf / crème'},
    {id:'bl19_w6', section:'Apotheek', hz:'نسخه', tr:'nuskha', nl:'Recept (van de dokter)'},
    {id:'bl19_w7', section:'Apotheek', hz:'قاشق', tr:'qashuq', nl:'Lepel'},
    {id:'bl19_w8', section:'Klachten', hz:'سردرد', tr:'sar-dard', nl:'Hoofdpijn'},
    {id:'bl19_w9', section:'Klachten', hz:'دل‌درد', tr:'del-dard', nl:'Buikpijn'},
    {id:'bl19_w10', section:'Klachten', hz:'گلودرد', tr:'galoo-dard', nl:'Keelpijn'},
    {id:'bl19_w11', section:'Klachten', hz:'زکام', tr:'zukaam', nl:'Verkoudheid'},
    {id:'bl19_w12', section:'Klachten', hz:'بیمارتر', tr:'bimar-tar', nl:'Zieker'},
    {id:'bl19_w13', section:'Hoe vaak innemen', hz:'دو بار دَ روز', tr:'do bar da rooz', nl:'Twee keer per dag'},
    {id:'bl19_w14', section:'Hoe vaak innemen', hz:'بعد از غذا', tr:'bad az ghaza', nl:'Na het eten'},
    {id:'bl19_w15', section:'Hoe vaak innemen', hz:'پیش از غذا', tr:'pesh az ghaza', nl:'Voor het eten'},
    {id:'bl19_w16', section:'Hoe vaak innemen', hz:'هر هشت ساعت', tr:'har hasht saat', nl:'Elke acht uur'},
    {id:'bl19_w17', section:'Moeten', hz:'باید', tr:'bayad', nl:'Moeten'},
    {id:'bl19_w18', section:'Moeten', hz:'نباید', tr:'nabayad', nl:'Niet mogen'},
    {id:'bl19_w19', section:'Moeten', hz:'باید دوا بخورم', tr:'bayad dawa bukhurum', nl:'Ik moet medicijnen nemen'},
    {id:'bl19_w20', section:'Moeten', hz:'نباید دوا بخورم', tr:'nabayad dawa bukhurum', nl:'Ik mag geen medicijnen nemen', note:'In de PDF: nabayed dawa na-khoram — vraag na'},
    {id:'bl19_w21', section:'Moeten', hz:'باید نسخه بگیرم', tr:'bayad nuskha begirum', nl:'Ik moet een recept halen'},
    {id:'bl19_w22', section:'Moeten', hz:'من نسخه می‌گیرم', tr:'ma nuskha mi-girum', nl:'Ik haal een recept'},
    {id:'bl19_w23', section:'Verbinden', hz:'بعد از اینکه', tr:'bad az in-ki', nl:'Nadat'},
    {id:'bl19_w24', section:'Verbinden', hz:'پیش از اینکه', tr:'pesh az in-ki', nl:'Voordat'},
    {id:'bl19_w25', section:'Verbinden', hz:'وگرنه', tr:'wagarna', nl:'Anders (zo niet)'},
    {id:'bl19_w26', section:'Verbinden', hz:'رهنمایی', tr:'rahnamayi', nl:'Advies / uitleg'},
    {id:'bl19_w27', section:'Zinnen', hz:'ببخشید، برای سردرد چه دوا دارید؟', tr:'bebakhshed, baraye sar-dard che dawa dared?', nl:'Pardon, wat heeft u tegen hoofdpijn?'},
    {id:'bl19_w28', section:'Zinnen', hz:'این قرص را چطور باید بخورم؟', tr:'in ghors ra chetor bayad bukhurum?', nl:'Hoe moet ik deze pil innemen?'},
    {id:'bl19_w29', section:'Zinnen', hz:'شما باید این قرص را دو بار دَ روز بعد از غذا بخورید', tr:'shuma bayad in ghors ra do bar da rooz bad az ghaza bukhured', nl:'U moet deze pil twee keer per dag na het eten nemen'},
    {id:'bl19_w30', section:'Zinnen', hz:'نباید آب یخ بنوشیم چونکه گلودرد داریم', tr:'nabayad aab-e yakh be-noshem chun-ki galoo-dard darem', nl:'We moeten geen ijswater drinken, want we hebben keelpijn', note:'In de PDF: galoo-dard astem'},
    {id:'bl19_w31', section:'Zinnen', hz:'این شربت را هر هشت ساعت یک قاشق بخورید', tr:'in sharbat ra har hasht saat yak qashuq bukhured', nl:'Neem elke acht uur een lepel van deze siroop'},
    {id:'bl19_w32', section:'Zinnen', hz:'لطفاً دوای این نسخه را بدید', tr:'lotfan dawa-ye in nuskha ra bedid', nl:'Geef me alstublieft het medicijn van dit recept', note:'In de PDF: be-teen — vraag na'},
    {id:'bl19_w33', section:'Zinnen', hz:'تشکر خیلی زیاد از رهنمایی شما', tr:'tashakkur kheili ziad az rahnamayi-ye shuma', nl:'Heel erg bedankt voor uw advies'},
    {id:'bl19_w34', section:'Zinnen verbinden', hz:'بعد از اینکه قرص را خوردی، زود شو رست کو', tr:'bad az in-ki ghors ra khurdi, zood sho rest ku', nl:'Nadat je de pil hebt genomen, ga snel rusten'},
    {id:'bl19_w35', section:'Zinnen verbinden', hz:'پیش از اینکه غذا بخوری، این دوا را بخور', tr:'pesh az in-ki ghaza bukhuri, in dawa ra bukhur', nl:'Neem dit medicijn voordat je gaat eten'},
    {id:'bl19_w36', section:'Zinnen verbinden', hz:'پیش از اینکه خواب شی، این شربت را بنوش', tr:'pesh az in-ki khwab shi, in sharbat ra benosh', nl:'Drink deze siroop voordat je gaat slapen'},
    {id:'bl19_w37', section:'Zinnen verbinden', hz:'باید این دوا را بخوری، وگرنه بیمارتر می‌شی', tr:'bayad in dawa ra bukhuri, wagarna bimar-tar mi-shi', nl:'Je moet dit medicijn nemen, anders word je zieker'}
  ]
}
];

// ══════════════════════════════════════════════════════
// OEFENVRAGEN VAN DE DOCENT — per bijles (ids nooit hergebruiken)
// expect: Hazaragi-werkwoordsvormen die in het antwoord horen (achteraan)
// ══════════════════════════════════════════════════════
const BIJLES_QUESTIONS={
  bl1:[
    {id:'bl1_q0', q:'چطور استی؟', qtr:'chetor asti?', nl:'Hoe gaat het met je?', expect:['استم'], ex:'khub astum, khoda ra shukr', exhz:'خوب استم، خدا را شکر'},
    {id:'bl1_q1', q:'نام تو چی استه؟', qtr:'naam-e tu che asta?', nl:'Hoe heet je?', expect:['استه'], ex:'naam-e ma Nina asta', exhz:'نام من نینا استه'},
    {id:'bl1_q2', q:'تو از کجا استی؟', qtr:'tu az kuja asti?', nl:'Waar kom je vandaan?', expect:['استم'], ex:'ma az Holland astum', exhz:'من از هالند استم'},
    {id:'bl1_q3', q:'کجا زندگی می‌کنی؟', qtr:'kuja zendagi mukuni?', nl:'Waar woon je?', expect:['می‌کنم'], ex:'ma da Holland zendagi mukunum', exhz:'من دَ هالند زندگی می‌کنم'},
    {id:'bl1_q4', q:'تو برار یا خوار داری؟', qtr:'tu braar ya khuaar dari?', nl:'Heb je broers of zussen?', expect:['دارم','ندارم'], ex:'ma yak braar darum', exhz:'من یک برار دارم'},
    {id:'bl1_q5', q:'امروز هوا چطور استه؟', qtr:'emrooz hawa chetor asta?', nl:'Hoe is het weer vandaag?', expect:['استه'], ex:'emrooz hawa sard wa abri asta', exhz:'امروز هوا سرد و ابری استه'}
  ],
  bl2:[
    {id:'bl2_q0', q:'چای می‌خوری یا آب؟', qtr:'chai mukhuri ya aab?', nl:'Wil je thee of water?', expect:['می‌خایم','می‌خوام'], ex:'tashakkur, yak-kam chai mi-khayum', exhz:'تشکر، یک‌کم چای می‌خایم'},
    {id:'bl2_q1', q:'نان خوردید یا گشنه استی؟', qtr:'naan khurdid ya gushna asti?', nl:'Heb je gegeten of heb je honger?', expect:['خوردم','استم'], ex:'aree, khurdam, seer astum', exhz:'آری، خوردم، سیر استم'},
    {id:'bl2_q2', q:'ساعت چند استه؟', qtr:'saat chand asta?', nl:'Hoe laat is het?', expect:['استه'], ex:'saat char asta', exhz:'ساعت چار استه'},
    {id:'bl2_q3', q:'فردا وقت داری؟', qtr:'farda wakht dari?', nl:'Heb je morgen tijd?', expect:['دارم','ندارم'], ex:'bale, farda saat do wakht darum', exhz:'بله، فردا ساعت دو وقت دارم'},
    {id:'bl2_q4', q:'کمک می‌کنی؟', qtr:'kumak mukuni?', nl:'Help je mee?', expect:['می‌کنم'], ex:'bale, kumak mukunum', exhz:'بله، کمک می‌کنم'}
  ],
  bl3:[
    {id:'bl3_q0', q:'تو قد بلند استی یا قد کوتاه؟', qtr:'tu ghad-boland asti ya ghad-kootah?', nl:'Ben je lang of klein?', expect:['استم'], ex:'ma ghad-motevaset astum', exhz:'من قد متوسط استم'},
    {id:'bl3_q1', q:'تو چه رنگ مو داری؟', qtr:'tu che rang moo daari?', nl:'Welke kleur haar heb je?', expect:['دارم'], ex:'ma moo-ye ghahve-i darum', exhz:'من موی قهوه‌ای دارم'},
    {id:'bl3_q2', q:'تو چه رنگ چشم داری؟', qtr:'tu che rang cheshm daari?', nl:'Welke kleur ogen heb je?', expect:['دارم'], ex:'ma cheshm-e aabi darum', exhz:'من چشم آبی دارم'},
    {id:'bl3_q3', q:'آیه تو چه رنگ مو داره؟', qtr:'aya-e tu che rang moo daara?', nl:'Welke kleur haar heeft je moeder?', expect:['داره'], ex:'aya-e ma moo-ye boor daara', exhz:'آیه من موی بور داره'},
    {id:'bl3_q4', q:'صورت تو چطور استه؟', qtr:'soorat-e tu chetor asta?', nl:'Hoe ziet je gezicht eruit?', expect:['استه'], ex:'soorat-e ma gerd asta', exhz:'صورت من گرد استه'}
  ],
  bl4:[
    {id:'bl4_q0', q:'ساعت چند بجه استه؟', qtr:'saat chand baja asta?', nl:'Hoe laat is het nu?', expect:['استه'], ex:'saat do wa nim asta', exhz:'ساعت دو و نیم استه'},
    {id:'bl4_q1', q:'امروز چه روز استه؟', qtr:'emrooz che roz asta?', nl:'Welke dag is het vandaag?', expect:['استه'], ex:'emrooz do-shanba asta', exhz:'امروز دوشنبه استه'},
    {id:'bl4_q2', q:'از ساعت چند تا ساعت چند کار می‌کنی؟', qtr:'az saat-e chand ta saat-e chand kaar mukuni?', nl:'Van hoe laat tot hoe laat werk je?', expect:['می‌کنم'], ex:'az saat-e hasht ta char kaar mukunum', exhz:'از ساعت هشت تا چار کار می‌کنم'},
    {id:'bl4_q3', q:'جمعه وقت داری؟', qtr:'juma wakht dari?', nl:'Heb je vrijdag tijd?', expect:['دارم','ندارم'], ex:'bale, juma wakht darum', exhz:'بله، جمعه وقت دارم'},
    {id:'bl4_q4', q:'چند ساعت کار می‌کنی؟', qtr:'chand saat kaar mukuni?', nl:'Hoeveel uur werk je?', expect:['می‌کنم'], ex:'ma hasht saat kaar mukunum', exhz:'من هشت ساعت کار می‌کنم'}
  ],
  bl5:[
    {id:'bl5_q0', q:'ساعت چند از خواب بیدار می‌شی؟', qtr:'saat-e chand az khwab bedar mi-shi?', nl:'Hoe laat word je wakker?', expect:['می‌شم'], ex:'ma saat-e haft-e subh bedar mi-shum', exhz:'من ساعت هفت صبح بیدار می‌شم'},
    {id:'bl5_q1', q:'دَ نان صبح چه می‌خوری؟', qtr:'da naan-e subh che mukhuri?', nl:'Wat eet je bij het ontbijt?', expect:['می‌خورم'], ex:'ma chai wa naan mi-khurum', exhz:'من چای و نان می‌خورم'},
    {id:'bl5_q2', q:'ساعت چند خانه می‌آیی؟', qtr:'saat-e chand khana mi-yayi?', nl:'Hoe laat kom je thuis?', expect:['می‌آیم'], ex:'saat-e panj khana mi-yum', exhz:'ساعت پنج خانه می‌آیم'},
    {id:'bl5_q3', q:'پیش از خواب چه می‌کنی؟', qtr:'pesh az khwab che mukuni?', nl:'Wat doe je voor het slapen?', expect:['می‌خوانم','می‌زنیم','می‌بینم','می‌کنم'], ex:'kitab mi-khanum', exhz:'کتاب می‌خوانم'},
    {id:'bl5_q4', q:'دیروز کجا بودی؟', qtr:'dirooz kuja budi?', nl:'Waar was je gisteren?', expect:['بودم'], ex:'dirooz ma da kaar budum', exhz:'دیروز من دَ کار بودم'},
    {id:'bl5_q5', q:'ساعت چند خواب می‌شی؟', qtr:'saat-e chand khwab mi-shi?', nl:'Hoe laat ga je slapen?', expect:['می‌شم'], ex:'ma saat-e da khwab mi-shum', exhz:'من ساعت ده خواب می‌شم'}
  ],
  bl6:[
    {id:'bl6_q0', q:'خانه تو کجا استه و چطور خانه استه؟', qtr:'khana-ye tu kuja asta wa chetor khana asta?', nl:'Waar is je huis en hoe is het?', expect:['استه'], ex:'khana-ye ma da Holland asta, kalaan wa maqbool asta', exhz:'خانه من دَ هالند استه، کلان و مقبول استه'},
    {id:'bl6_q1', q:'خانه تو چند اتاق خواب داره؟', qtr:'khana-ye tu chand otagh-e khwab daara?', nl:'Hoeveel slaapkamers heeft je huis?', expect:['داره'], ex:'khana-ye ma se otagh-e khwab daara', exhz:'خانه من سه اتاق خواب داره'},
    {id:'bl6_q2', q:'دَ اتاق خواب تو تخت کجا استه؟', qtr:'da otagh-e khwab-e tu takht kuja asta?', nl:'Waar staat het bed in je slaapkamer?', expect:['استه'], ex:'takht paloo-ye kalkin asta', exhz:'تخت پهلوی کلکین استه'},
    {id:'bl6_q3', q:'باغچه یا حیاط هم داری؟', qtr:'baghcha ya hayat ham dari?', nl:'Heb je ook een tuin of binnenplaats?', expect:['دارم','ندارم'], ex:'bale, yak baghcha-ye khurd darum', exhz:'بله، یک باغچه خورد دارم'}
  ],
  bl7:[
    {id:'bl7_q0', q:'کلید تو کجاست؟', qtr:'kelid-e tu kojast?', nl:'Waar is jouw sleutel?', expect:['استه'], ex:'rooye mez asta', exhz:'روی میز استه'},
    {id:'bl7_q1', q:'این عینک از تو استه؟', qtr:'in aynak az tu asta?', nl:'Is deze bril van jou?', expect:['استه','نیست'], ex:'bale, in aynak az ma asta', exhz:'بله، این عینک از من استه'},
    {id:'bl7_q2', q:'موبایل تو کجا استه؟', qtr:'mobile-e tu kuja asta?', nl:'Waar is jouw telefoon?', expect:['استه'], ex:'daakhil-e keef-e ma asta', exhz:'داخل کیف من استه'},
    {id:'bl7_q3', q:'تو عینک می‌زنی؟', qtr:'tu aynak mi-zani?', nl:'Draag jij een bril?', expect:['می‌زنم'], ex:'bale, ma aynak mi-zanum', exhz:'بله، من عینک می‌زنم'}
  ],
  bl8:[
    {id:'bl8_q0', q:'تو چه غذا را خوش داری؟', qtr:'tu che ghaza ra khosh dari?', nl:'Wat voor eten vind je lekker?', expect:['دارم'], ex:'ma qorooti ra khosh darum, chun kheili mazadar asta', exhz:'من قروتی را خوش دارم، چون خیلی مزه‌دار استه'},
    {id:'bl8_q1', q:'چه غذا را خوش نداری؟', qtr:'che ghaza ra khosh nadari?', nl:'Welk eten vind je niet lekker?', expect:['ندارم'], ex:'ma ghaza-ye kheili tund ra khosh nadarum', exhz:'من غذای خیلی تند را خوش ندارم'},
    {id:'bl8_q2', q:'تو دَ خانه پخته می‌کنی یا از بیرون می‌خری؟', qtr:'tu da khana pukhta mukuni ya az berun mi-khari?', nl:'Kook je thuis of koop je eten buiten de deur?', expect:['می‌کنم','می‌خرم'], ex:'ma da khana pukhta mukunum', exhz:'من دَ خانه پخته می‌کنم'},
    {id:'bl8_q3', q:'تو گوشت مرغ را خوش داری یا گوشت گوسفند را؟', qtr:'tu goosht-e murgh ra khosh dari ya goosht-e gospand ra?', nl:'Hou je meer van kip of van lamsvlees?', expect:['دارم'], ex:'ma goosht-e murgh ra khosh darum', exhz:'من گوشت مرغ را خوش دارم'},
    {id:'bl8_q4', q:'وقتی فامیل میایه، چه غذا پخته می‌کنی؟', qtr:'waqti faamil me-ya, che ghaza pukhta mukuni?', nl:'Wat kook je als de familie komt?', expect:['می‌کنم'], ex:'ma manto wa qabili palaw pukhta mukunum', exhz:'من منتو و قابلی پلو پخته می‌کنم'}
  ],
  bl9:[
    {id:'bl9_q0', q:'دَ چایخانه چای سبز می‌خوری یا قهوه؟', qtr:'da chai-khana chai-ye sabz mukhuri ya qahwa?', nl:'Drink je in het theehuis groene thee of koffie?', expect:['می‌خایم','می‌خوام'], ex:'ma chai-ye sabz mi-khayum, tashakkur', exhz:'من چای سبز می‌خایم، تشکر'},
    {id:'bl9_q1', q:'قهوه گرم را خوش داری یا آب یخ؟', qtr:'qahwa-ye garm ra khosh dari ya aab-e yakh?', nl:'Hou je van warme koffie of van koud water?', expect:['دارم'], ex:'ma qahwa-ye garm ra khosh darum', exhz:'من قهوه گرم را خوش دارم'},
    {id:'bl9_q2', q:'وقتی حساب میایه، تو چه می‌گی؟', qtr:'waqti hisab me-ya, tu che mugi?', nl:'Wat zeg je als de rekening komt?', expect:['می‌دم'], ex:'zahmat nakashid, ma pisa me-dum', exhz:'زحمت نکشید، من پیسه می‌دم'},
    {id:'bl9_q3', q:'چای تو قند داره یا تلخ می‌خوری؟', qtr:'chai-ye tu ghand daara ya talkh mukhuri?', nl:'Doe je suiker in je thee of drink je hem zonder?', expect:['می‌خورم','داره'], ex:'ma chai-ye talkh mi-khurum', exhz:'من چای تلخ می‌خورم'},
    {id:'bl9_q4', q:'کدام شیرینی را خوش داری؟', qtr:'kudam shirini ra khosh dari?', nl:'Welke zoetigheid vind je lekker?', expect:['دارم'], ex:'ma jalabi ra khosh darum', exhz:'من جلیبی را خوش دارم'}
  ],
  bl10:[
    {id:'bl10_q0', q:'امروز چه لباس پوشیدی و رنگ لباس تو چی استه؟', qtr:'emrooz che lebas pushidi wa rang-e lebas-e tu che asta?', nl:'Wat heb je vandaag aan en welke kleur heeft het?', expect:['پوشیدم'], ex:'ma emrooz peraahan-e safed wa sholwaar-e jeans-e aabi pushidum', exhz:'من امروز پیراهن سفید و شلوار جین آبی پوشیدم'},
    {id:'bl10_q1', q:'دَ زمستان و هوای سرد، چه لباس گرم می‌پوشی؟', qtr:'da zamestan wa hawa-ye sard, che lebas-e garm mi-pushi?', nl:'Welke warme kleren draag je in de winter als het koud is?', expect:['می\u200cپوشم'], ex:'ma kot-e garm, kolah-e pashmi wa dast-kash mi-pushum', exhz:'من کوت گرم، کلاه پشمی و دستکش می‌پوشم'},
    {id:'bl10_q2', q:'سایز لباس و کفش تو چی استه؟', qtr:'saiz-e lebas wa kafsh-e tu che asta?', nl:'Wat is je kledingmaat en wat voor schoenen wil je?', expect:['استه','دارم'], ex:'saiz-e lebas-e ma motevaset asta wa kafsh-e garm khosh darum', exhz:'سایز لباس من متوسط استه و کفش گرم خوش دارم'},
    {id:'bl10_q3', q:'لباس سنتی هزارگی را خوش داری؟', qtr:'lebas-e sunnati-ye Hazaragi ra khosh dari?', nl:'Hou je van traditionele Hazaragi kleding?', expect:['دارم'], ex:'aree, ma wasokat-e gilaam-dozi wa lebas-e Hazaragi ra kheili khosh darum', exhz:'آری، من واسکت گلدوزی و لباس هزارگی را خیلی خوش دارم'},
    {id:'bl10_q4', q:'چطور لباس خوار یا آیه شوی خود را تعریف می‌کنی؟', qtr:'chetor lebas-e khuaar ya aya-ye shoy-e khud ra tarif mukuni?', nl:'Hoe geef je een compliment over de kleren van de zus of moeder van je man?', expect:['استه'], ex:'lebas-e tu kheili maqbool asta! ba tu khub miga', exhz:'لباس تو خیلی مقبول استه! به تو خوب میگه'},
    {id:'bl10_q5', q:'وقتی از دکان لباس می‌خری، چطور قیمت جاکت را می‌پرسی؟', qtr:'waqti az dukan lebas mi-khari, chetor qimat-e jaakat ra mi-pursi?', nl:'Hoe vraag je in de winkel naar de prijs van een jas?', expect:['استه'], ex:'bebakhshid dukan-dar, in jaakat-e garm chand dollar asta?', exhz:'ببخشید دکاندار، این جاکت گرم چند دالر استه؟'},
    {id:'bl10_q6', q:'دَ مهمانی چه لباس می‌پوشی؟', qtr:'da mehmani che lebas mi-pushi?', nl:'Wat draag je op een feest?', expect:['می\u200cپوشم'], ex:'da mehmani ma lebas-e Hazaragi wa chador-e zari mi-pushum', exhz:'دَ مهمانی من لباس هزارگی و چادر زری می‌پوشم'}
  ],
  bl11:[
    {id:'bl11_q0', q:'امروز دَ شهر تو هوا چطور استه؟', qtr:'emrooz da shahr-e tu hawa chetor asta?', nl:'Hoe is het weer vandaag in jouw stad (en hoeveel graden)?', expect:['استه'], ex:'emrooz da shahr-e mo hawa aftaabi asta wa bist daraja asta', exhz:'امروز دَ شهر مو هوا آفتابی استه و بیست درجه استه'},
    {id:'bl11_q1', q:'کدام فصل را بیشتر خوش داری و چرا؟', qtr:'kudam fasl ra beshtar khosh dari wa chera?', nl:'Welk seizoen vind je het fijnst en waarom?', expect:['دارم'], ex:'ma fasl-e bahaar ra kheili khosh darum, chun hawa na garm asta na sard', exhz:'من فصل بهار را خیلی خوش دارم، چون هوا نه گرم استه نه سرد'},
    {id:'bl11_q2', q:'معمولاً چطور دَ کار یا دَ دکان می‌ری؟', qtr:'mamoolan chetor da kaar ya da dukan mi-ri?', nl:'Hoe ga je meestal naar je werk of naar de winkel?', expect:['می\u200cرم'], ex:'ma mamoolan ba motar-e khud mi-rum', exhz:'من معمولاً با موتر خود می‌رم'},
    {id:'bl11_q3', q:'راه خانه خود را چطور نشان می‌دی؟', qtr:'raah-e khana-ye khud ra chetor neshan me-di?', nl:'Hoe leg je de weg naar je huis uit?', expect:['استه'], ex:'rast boro, ba dast-e chap bepich, khana-ye mo paloo-ye park asta', exhz:'راست برو، به دست چپ بپیچ، خانه مو پالوی پارک استه'},
    {id:'bl11_q4', q:'دَ زمستان وقتی هوا خیلی سرد می‌شه، چه می‌پوشی و چه می‌خوری؟', qtr:'da zamestan waqti hawa kheili sard mi-sha, che mi-pushi wa che mukhuri?', nl:'Wat draag en drink je in de winter als het heel koud wordt?', expect:['می\u200cپوشم','می\u200cخورم'], ex:'da zamestan ma lebas-e garm mi-pushum wa chai-ye garm mi-khurum', exhz:'دَ زمستان من لباس گرم می‌پوشم و چای گرم می‌خورم'},
    {id:'bl11_q5', q:'از راننده تکسی چطور کرایه را می‌پرسی؟', qtr:'az raananda-ye taxi chetor keraya ra mi-pursi?', nl:'Hoe vraag je de taxichauffeur wat de rit kost?', expect:['می\u200cشه'], ex:'bebakhshid, keraya chand mi-sha? in pisa-ye tu, khana aabaad!', exhz:'ببخشید، کرایه چند می‌شه؟ این پیسه تو، خانه آباد!'},
    {id:'bl11_q6', q:'دَ شهر با چه می‌ری، با ترام یا با بایسکل؟', qtr:'da shahr ba che mi-ri, ba tram ya ba bicycle?', nl:'Hoe ga je in de stad, met de tram of de fiets?', expect:['می\u200cرم'], ex:'ma da shahr ba bicycle mi-rum', exhz:'من دَ شهر با بایسکل می‌رم'},
    {id:'bl11_q7', q:'فامیل دَ آخر هفته چه می‌کنه؟', qtr:'faamil da aakhir-e hafta che mukuna?', nl:'Wat doet je familie in het weekend?', expect:['می\u200cزنیم','می\u200cریم'], ex:'da aakhir-e hafta mo da park qadam mi-zanem', exhz:'دَ آخر هفته مو دَ پارک قدم می‌زنیم'}
  ],
  bl12:[
    {id:'bl12_q0', q:'فردا پیشین چه برنامه داری؟', qtr:'farda peshin che barnama dari?', nl:'Wat ga je morgenmiddag doen? (gebruik mi-khayum + be-)', expect:['می\u200cخایم'], ex:'farda peshin mi-khayum hamra-ye faamil da bazaar be-rum', exhz:'فردا پیشین می‌خایم همراه فامیل دَ بازار بروم'},
    {id:'bl12_q1', q:'آخر هفته وقت داری؟', qtr:'aakhir-e hafta wakht dari?', nl:'Heb je dit weekend tijd? (zeg beleefd dat het vol zit)', expect:['استه','می\u200cکنیم'], ex:'bebakhshed, barnama-ye aakhir-e hafta-ye ma pur asta, badan ham-aahang mukunem', exhz:'ببخشید، برنامه آخر هفته من پر استه، بعداً هماهنگ می‌کنیم'},
    {id:'bl12_q2', q:'کی با هم یک قهوه بخوریم؟', qtr:'kay ba ham yak qahwa bukhurem?', nl:'Wanneer drinken we samen koffie? (spreek een tijd af)', expect:['می\u200cکنیم'], ex:'saat-e se damma-ye cafe fix mukunem', exhz:'ساعت سه دمه کافی فیکس می‌کنیم'},
    {id:'bl12_q3', q:'وقتی کسی تو را کمک می‌کنه، چه می‌گی؟', qtr:'waqti kasi tu ra kumak mukuna, che mugi?', nl:'Wat zeg je als iemand je helpt?', expect:['دارید'], ex:'tashakkur fawq-ul-ada, khair bebined! lutf dared', exhz:'تشکر فوق‌العاده، خیر ببینید! لطف دارید'},
    {id:'bl12_q4', q:'یکشنبه چه می‌کنی؟', qtr:'yak-shanba che mukuni?', nl:'Wat doe je op zondag?', expect:['استم','می\u200cکنم'], ex:'yak-shanba da khana astum wa rest mukunum', exhz:'یکشنبه دَ خانه استم و رست می‌کنم'}
  ],
  bl13:[
    {id:'bl13_q0', q:'هر صبح همیشه چه می‌کنی، و چه کار را هرگز نمی‌کنی؟', qtr:'har subh hamesha che mukuni, wa che kaar ra hargiz nami-kuni?', nl:'Wat doe je elke ochtend altijd, en wat doe je nooit? (hamesha en hargiz)', expect:['می\u200cخورم'], ex:'ma hamesha subh qahwa mi-khurum, amma hargiz chai-ye talkh nami-khurum', exhz:'من همیشه صبح قهوه می‌خورم، اما هرگز چای تلخ نمی‌خورم'},
    {id:'bl13_q1', q:'چرا وقت خواب می‌شی؟', qtr:'chera wakht khwab mi-shi?', nl:'Waarom ga je vroeg slapen? (gebruik chun-ki)', expect:['می\u200cشم'], ex:'ma wakht khwab mi-shum chun-ki subh wakht kaar darum', exhz:'من وقت خواب می‌شم چونکه صبح وقت کار دارم'},
    {id:'bl13_q2', q:'روزهای کاری و آخر هفته ساعت چند بیدار می‌شی؟', qtr:'rooz-ho-ye kaari wa aakhir-e hafta saat-e chand bedar mi-shi?', nl:'Hoe laat word je wakker op werkdagen en in het weekend? (gebruik amma)', expect:['می\u200cشم'], ex:'rooz-ho-ye kaari saat-e haft bedar mi-shum amma aakhir-e hafta saat-e noh bedar mi-shum', exhz:'روزهای کاری ساعت هفت بیدار می‌شم اما آخر هفته ساعت نه بیدار می‌شم'},
    {id:'bl13_q3', q:'کار کردن را برای مو و اونا بگو', qtr:'kaar kardan ra baraye mo wa ona bugo', nl:'Vervoeg werken voor wij en zij', expect:['می\u200cکنیم','می\u200cکنن'], ex:'mo kaar mukunem, ona kaar mukunan', exhz:'مو کار می‌کنیم، اونا کار می‌کنن'},
    {id:'bl13_q4', q:'آخر هفته تو چطور گذشت؟', qtr:'aakhir-e hafta-ye tu chetor guzasht?', nl:'Hoe was je weekend?', expect:['گذشت'], ex:'tashakkur fawq-ul-ada! aakhir-e hafta kheili khosh guzasht. khana aabaad!', exhz:'تشکر فوق‌العاده! آخر هفته خیلی خوش گذشت. خانه آباد!'}
  ],
  bl14:[
    {id:'bl14_q0', q:'وقتی تشنه استی، چه می‌گی؟', qtr:'waqti teshna asti, che mugi?', nl:'Wat zeg je als je dorst hebt? (gebruik chun-ki)', expect:['دارم'], ex:'ma fawri ba aab-e aashamidani zaroorat darum chun-ki teshna astum', exhz:'من فوری به آب آشامیدنی ضرورت دارم چونکه تشنه استم'},
    {id:'bl14_q1', q:'اگر بیمار استی، چه می‌گی؟', qtr:'agar bimar asti, che mugi?', nl:'Wat zeg je als je ziek bent? (dokter en medicijn, met wa of chun-ki)', expect:['دارم'], ex:'ma ba daktor wa dawa fawri zaroorat darum chun-ki tab darum', exhz:'من به داکتر و دوا فوری ضرورت دارم چونکه تب دارم'},
    {id:'bl14_q2', q:'موبایل تو چارج نداره، از کسی چه می‌پرسی؟', qtr:'mobile-e tu charge nadara, az kasi che mi-pursi?', nl:'Je telefoon is leeg. Wat vraag je aan iemand?', expect:['دارید'], ex:'bebakhshed, charger-e mobile dared? mobile-e ma charge nadara', exhz:'ببخشید، چارجر موبایل دارید؟ موبایل من چارج نداره'},
    {id:'bl14_q3', q:'وقتی کسی به تو کمک کد، چطور تشکر می‌کنی؟', qtr:'waqti kasi ba tu kumak kad, chetor tashakkur mukuni?', nl:'Hoe bedank je iemand die je geholpen heeft?', expect:['دارید'], ex:'tashakkur fawq-ul-ada! khana aabaad, lutf dared!', exhz:'تشکر فوق‌العاده! خانه آباد، لطف دارید!'},
    {id:'bl14_q4', q:'یک چیز که لازم داری و یک چیز که می‌خایی را بگو', qtr:'yak chiz ki lazim dari wa yak chiz ki mi-khayi ra bugo', nl:'Noem iets wat je nodig hebt en iets wat je graag wilt', expect:['دارم','می\u200cخایم'], ex:'ma dawa lazim darum. ma yak chai mi-khayum', exhz:'من دوا لازم دارم. من یک چای می‌خایم'}
  ],
  bl15:[
    {id:'bl15_q0', q:'مادر یا خاله خود را توصیف کو', qtr:'madar ya khaala-ye khud ra tawsif ku', nl:'Beschrijf je moeder of tante: uiterlijk en twee karaktereigenschappen', expect:['استه','داره'], ex:'khaala-ye ma ghad-motevaset asta wa moo-ye boland daara. oo kheili mehrabaan wa khosh-rooy asta', exhz:'خاله من قد متوسط استه و موی بلند داره. او خیلی مهربان و خوش‌رو استه'},
    {id:'bl15_q1', q:'شوهر یا برار خود را توصیف کو', qtr:'shohar ya braar-e khud ra tawsif ku', nl:'Beschrijf je man of broer: lengte, haar, baard en karakter', expect:['استه','داره'], ex:'oo ghad-boland asta wa moo-ye siaah daara. oo reesh wa burut daara wa kheili zahmat-kash asta', exhz:'او قد بلند استه و موی سیاه داره. او ریش و بروت داره و خیلی زحمتکش استه'},
    {id:'bl15_q2', q:'کی را خیلی خوش داری و چرا؟', qtr:'ki ra kheili khosh dari wa chera?', nl:'Van wie hou je heel erg, en waarom? (gebruik chun-ki)', expect:['دارم'], ex:'ma khaala-ye khud ra kheili khosh darum chun-ki oo kheili mehrabaan asta', exhz:'من خاله خود را خیلی خوش دارم چونکه او خیلی مهربان استه'},
    {id:'bl15_q3', q:'دو چیز مخالف را با اما بگو', qtr:'do chiz-e mukhalif ra ba amma bugo', nl:'Noem twee tegenstellingen met amma (bijv. dun maar sterk)', expect:['استه'], ex:'oo laaghar asta amma kheili qawi wa zahmat-kash asta', exhz:'او لاغر استه اما خیلی قوی و زحمتکش استه'},
    {id:'bl15_q4', q:'به کسی یک تعریف خوب بگو', qtr:'ba kasi yak tarif-e khub bugo', nl:'Geef iemand een beleefd compliment over zijn of haar karakter', expect:['استید'], ex:'tashakkur kheili ziad! shuma kheili mehrabaan asted', exhz:'تشکر خیلی زیاد! شما خیلی مهربان استید'}
  ],
  bl16:[
    {id:'bl16_q0', q:'امستردام و اوترخت را مقایسه کو', qtr:'Amsterdam wa Utrecht ra muqayesa ku', nl:'Vergelijk Amsterdam en Utrecht (gebruik -tar en az)', expect:['استه'], ex:'Amsterdam az Utrecht kalaan-tar wa shuloogh-tar asta', exhz:'امستردام از اوترخت کلان‌تر و شلوغ‌تر استه'},
    {id:'bl16_q1', q:'دو لباس را مقایسه کو، با اما', qtr:'do lebas ra muqayesa ku, ba amma', nl:'Vergelijk twee kledingstukken (duurder, goedkoper, amma)', expect:['استه'], ex:'in lebas nisbat ba aan lebas maqbool-tar asta, amma qimati-tar asta', exhz:'این لباس نسبت به آن لباس مقبول‌تر استه، اما قیمتی‌تر استه'},
    {id:'bl16_q2', q:'کدام رستورانت بهترین غذا را داره و چرا؟', qtr:'kudam restaurant behtarin ghaza ra daara wa chera?', nl:'Welk restaurant heeft het beste eten, en waarom? (chun-ki)', expect:['داره'], ex:'in restaurant behtarin ghaza ra daara chun-ki ghaza-ash kheili khosh-maza asta', exhz:'این رستورانت بهترین غذا را داره چونکه غذایش خیلی خوشمزه استه'},
    {id:'bl16_q3', q:'امروز هوا از دیروز چطور استه؟', qtr:'emrooz hawa az dirooz chetor asta?', nl:'Hoe is het weer vandaag vergeleken met gisteren? (pas)', expect:['استه','می\u200cکنیم'], ex:'emrooz hawa az dirooz garm-tar asta, pas piyada-rawi mukunem', exhz:'امروز هوا از دیروز گرم‌تر استه، پس پیاده‌روی می‌کنیم'},
    {id:'bl16_q4', q:'به خوشو یک تعریف خوب بگو', qtr:'ba khoshoo yak tarif-e khub bugo', nl:'Geef je schoonmoeder een compliment (mehrabaan-tarin)', expect:['استید'], ex:'shuma mehrabaan-tarin insan asted! tashakkur kheili ziad, khana aabaad!', exhz:'شما مهربان‌ترین انسان استید! تشکر خیلی زیاد، خانه آباد!'}
  ],
  bl17:[
    {id:'bl17_q0', q:'امروز چطور احساس می‌کنی و چرا؟', qtr:'emrooz chetor ehsaas mukuni wa chera?', nl:'Hoe voel je je vandaag, en waarom? (chun-ki)', expect:['استم'], ex:'ma emrooz kheili khoshhal astum chun-ki dars-e Dari kheili jaleeb asta', exhz:'من امروز خیلی خوشحال استم چونکه درس دری خیلی جالب استه'},
    {id:'bl17_q1', q:'وقتی مانده استی، چه می‌کنی؟', qtr:'waqti manda asti, che mukuni?', nl:'Wat doe je als je moe bent? (amma of pas)', expect:['می\u200cخورم','می\u200cکنم'], ex:'waqti manda astum, chai-ye garm mi-khurum, pas rest mukunum', exhz:'وقتی مانده استم، چای گرم می‌خورم، پس رست می‌کنم'},
    {id:'bl17_q2', q:'به فامیل یا دوست یک گپ دلگرمی بگو', qtr:'ba faamil ya dost yak gap-e dil-garami bugo', nl:'Zeg iets bemoedigends tegen familie of een vriend', expect:['باشه'], ex:'dil-et jam basha! zahmat-et be-fayda nami-ra, khoda mehrabaan asta!', exhz:'دلت جم باشه! زحمتت بی‌فایده نمی‌ره، خدا مهربان استه!'},
    {id:'bl17_q3', q:'احساس کردن را برای من، تو و او بگو', qtr:'ehsaas kardan ra baraye ma, tu wa oo bugo', nl:'Vervoeg ehsaas mukunum voor ik, jij en hij of zij', expect:['می\u200cکنم','می\u200cکنی','می\u200cکنه'], ex:'ma ehsaas mukunum, tu ehsaas mukuni, oo ehsaas mukuna', exhz:'من احساس می‌کنم، تو احساس می‌کنی، او احساس می‌کنه'},
    {id:'bl17_q4', q:'در باره درس دری خود یک گپ با انگیزه بگو', qtr:'da bara-ye dars-e Dari-ye khud yak gap-e ba-angeza bugo', nl:'Zeg iets motiverends over jouw doel met Dari', expect:['استم','می\u200cخایم'], ex:'ma kheili ba-angeza astum, mi-khayum ba faamil gap bezanum. khoda mehrabaan asta!', exhz:'من خیلی با انگیزه استم، می‌خایم به فامیل گپ بزنم. خدا مهربان استه!'}
  ],
  bl18:[
    {id:'bl18_q0', q:'به نظر تو این چای چطور استه؟', qtr:'ba nazar-e tu in chai chetor asta?', nl:'Wat vind jij van deze thee? (begin met ba nazar-e ma)', expect:['استه'], ex:'ba nazar-e ma, in chai kheili behtar asta', exhz:'به نظر من، این چای خیلی بهتر استه'},
    {id:'bl18_q1', q:'فردا چه کنیم؟', qtr:'farda che kunem?', nl:'Doe een voorstel om morgen naar de markt te gaan (chetor asta ki)', expect:['بریم'], ex:'chetor asta ki farda ba bazar berem?', exhz:'چطور استه که فردا به بازار بریم؟'},
    {id:'bl18_q2', q:'من ترجیح می‌دم که امروز دَ خانه رست کنیم چونکه خیلی مانده استم', qtr:'ma tarjih me-dum ki emrooz da khana rest kunem chun-ki kheili manda astum', nl:'Wat betekent deze zin? Vertaal hem naar het Nederlands', expect:['می\u200cدم'], ex:'Ik blijf vandaag liever thuis uitrusten, want ik ben heel moe', exhz:'Ik blijf vandaag liever thuis uitrusten, want ik ben heel moe'},
    {id:'bl18_q3', q:'این کافی خیلی قیمتی استه + به کافی دیگه می‌ریم', qtr:'in cafe kheili qimati asta + ba cafe-ye diga murem', nl:'Maak er één zin van met pas', expect:['می\u200cریم'], ex:'in cafe kheili qimati asta, pas ba cafe-ye diga murem', exhz:'این کافی خیلی قیمتی استه، پس به کافی دیگه می‌ریم'},
    {id:'bl18_q4', q:'خوشو یک چیز را انتخاب کد. تو چه می‌گی؟', qtr:'khoshoo yak chiz ra entikhab kad. tu che mugi?', nl:'Je schoonmoeder heeft iets gekozen. Zeg beleefd dat je het met haar eens bent', expect:['استه'], ex:'bale, daqiqan! in fekr-e kheili aali asta!', exhz:'بلی، دقیقاً! این فکر خیلی عالی استه!'}
  ],
  bl19:[
    {id:'bl19_q0', q:'وقتی سردرد داری، دَ دواخانه چه می‌پرسی؟', qtr:'waqti sar-dard dari, da dawa-khana che mi-pursi?', nl:'Wat vraag je bij de apotheek als je hoofdpijn hebt?', expect:['دارید'], ex:'bebakhshed, baraye sar-dard che dawa dared?', exhz:'ببخشید، برای سردرد چه دوا دارید؟'},
    {id:'bl19_q1', q:'این قرص را چطور باید بخورم؟', qtr:'in ghors ra chetor bayad bukhurum?', nl:'Leg uit hoe je deze pil neemt (twee keer per dag, na het eten)', expect:['بخورید'], ex:'shuma bayad in ghors ra do bar da rooz bad az ghaza bukhured', exhz:'شما باید این قرص را دو بار دَ روز بعد از غذا بخورید'},
    {id:'bl19_q2', q:'… اینکه قرص را خوردی، آب گرم بنوش', qtr:'… in-ki ghors ra khurdi, aab-e garm benosh', nl:'Vul in: bad az of pesh az?', expect:['خوردی'], ex:'bad az in-ki ghors ra khurdi, aab-e garm benosh', exhz:'بعد از اینکه قرص را خوردی، آب گرم بنوش'},
    {id:'bl19_q3', q:'… اینکه غذا بخوری، این شربت را بنوش', qtr:'… in-ki ghaza bukhuri, in sharbat ra benosh', nl:'Vul in: bad az of pesh az?', expect:['بخوری'], ex:'pesh az in-ki ghaza bukhuri, in sharbat ra benosh', exhz:'پیش از اینکه غذا بخوری، این شربت را بنوش'},
    {id:'bl19_q4', q:'یک نصیحت با وگرنه بده', qtr:'yak nasihat ba wagarna bedi', nl:'Geef een advies met wagarna (anders)', expect:['می\u200cشی'], ex:'bayad dawa bukhuri, wagarna bimar-tar mi-shi', exhz:'باید دوا بخوری، وگرنه بیمارتر می‌شی'},
    {id:'bl19_q5', q:'برای رهنمایی تشکر کو', qtr:'baraye rahnamayi tashakkur ku', nl:'Bedank iemand beleefd voor het advies', expect:['تشکر'], ex:'tashakkur kheili ziad az rahnamayi-ye shuma!', exhz:'تشکر خیلی زیاد از رهنمایی شما!'}
  ]
};

// ══════════════════════════════════════════════════════
// VRAGEN VOOR DE DOCENT — twijfelgevallen om na te vragen (ids nooit hergebruiken)
// Woorden met een notitie 'vraag na' / 'controleer' komen er automatisch bij.
// ══════════════════════════════════════════════════════
const BJ_DOCENT_Q=[
  {id:'dq1',les:'bl6',q:'Is khana-ye mo ra rooshan kadid (jullie brengen licht in ons huis) goed, of moet dat ook khana aabaad zijn?'},
  {id:'dq2',les:'bl10',q:'Ik heb aan = ma pushidum? Je schreef ma posidim. En ik trek aan = mi-pushum (je schreef man mi pusham)?'},
  {id:'dq3',les:'bl10',q:'Hoe schrijf je ba tu khub miga (het staat je goed) in Dari-schrift?'},
  {id:'dq4',les:'bl10',q:'Bazi-ha: betekent dat iemand of sommigen?'},
  {id:'dq5',les:'bl10',q:'Maten: zeg je koochak / bozorg of khurd / kalaan?'},
  {id:'dq6',les:'bl11',q:'Wij zitten: neshinem of mi-shinem?'},
  {id:'dq7',les:'bl11',q:'Daryo: is dat rivier of zee / strand? En derya voor een gracht?'},
  {id:'dq8',les:'bl11',q:'Hoek van de straat: kunj-e sarak of kizh-e khiaban?'},
  {id:'dq9',les:'bl11',q:'Dost dashtan (houden van): gebruik je dat, of altijd khosh darum?'},
  {id:'dq10',les:'bl11',q:'Hoe zeg je regenjas (baaraan-daag?), ov-kaart (khaad-e transport?) en paskamer (otaq?)'},
  {id:'dq11',les:'bl12',q:'Ik wil: mi-khayum, mi-khaam of mi-khaham? Je schreef ze alle drie.'},
  {id:'dq12',les:'bl12',q:'Beleefde vormen: khair bebined, lutf dared, biyaid (met -ed) of met -en zoals in de PDF?'},
  {id:'dq13',les:'bl12',q:'Uitrusten: rest mukunum of istirahat mukunum?'},
  {id:'dq14',les:'bl13',q:'Bel maar: zang bezan of call bezan?'},
  {id:'dq15',les:'bl14',q:'Ik heb nodig: lazim darum of lazam darum?'},
  {id:'dq16',les:'bl15',q:'Is tashakkur fawq-ul-ada fout, of liever tashakkur kheili ziad?'},
  {id:'dq17',les:'bl18',q:'Hoe zeg je beleefd schiet alstublieft op tegen je schoonmoeder (zood sho is informeel)?'},
  {id:'dq18',les:'bl18',q:'Zaroor nesta / zaroor muwafiq nestum: wat bedoelde je met de rode markering?'},
  {id:'dq19',les:'bl19',q:'Wij hebben keelpijn: galoo-dard darem of galoo-dard astem?'},
  {id:'dq20',les:'',q:'Verleden tijd: zijn amadum (ik kwam), khastum (ik wilde), danistum (ik wist) en shudum (ik werd) goed in het Hazaragi?'},
  {id:'dq21',les:'',q:'Werkwoorden met mi-zanum: zeg je ook dar mi-zanum (kloppen), dast mi-zanum (aanraken), shana mi-zanum (haar kammen) en sar mi-zanum (langsgaan)?'},
  {id:'dq22',les:'',q:'Naar buiten gaan: alleen berun mi-shum, of ook berun murum?'}
];
