const scripts=[
[tr('Domani riapro il rifugio. Vorrei una maglietta per chi ha spalato la neve con me.'),tr('Quella squadra si merita il sole. Quello che spunta dietro le cime?'),tr('Proprio lui. Alle sei del mattino lo vediamo solo noi.'),tr('Ne tengo una per me. La metto domani per aprire la porta.')],
[tr('Domenica facciamo il giro del lago. Ci sono anche tre ragazzi alla prima uscita.'),tr('Maglia del club solo per chi arriva in fondo?'),tr('Macché! La diamo alla partenza. Si fa squadra subito.'),tr('Me le porto alla partenza. E stavolta si aspetta anche chi va piano.')],
[tr('Ho due magliette dello staff talmente scolorite che ieri mi hanno chiesto dove fosse il gestore.'),tr('E tu che hai risposto?'),tr('Che se lo trovavano, lo mandassero a tagliare l’erba. Mi servono le cime belle visibili!'),tr('Ora mi riconoscono da fondo campeggio. Addio pause tranquille.')],
[tr('Stasera apriamo la terrazza dello chalet. Ho pensato a una maglietta per chi serve ai tavoli.'),tr('Riprendiamo la luna che si vede dalla terrazza?'),tr('Sì. Così resta con noi anche se si copre il cielo.'),tr('È la stessa luna delle nostre sere in terrazza.')],
[tr('Quando tramonta il sole, la mia vetrina diventa tutta arancione. Dura dieci minuti.'),tr('E se quei dieci minuti finissero su una maglietta?'),tr('Esatto. Così posso venderli pure a novembre.'),tr('Questa la espongo alle cinque, quando la luce fa il resto.')],
[tr('Sabato accompagno sei principianti sulla loro prima cima. Voglio una maglia per ricordarsela.'),tr('Ci scriviamo anche la quota?'),tr('Lascia solo la vetta. Per qualcuno l’impresa è stata partire.'),tr('Le nascondo nello zaino. Le tiro fuori sulla cima.')],
[tr('Al giro estivo avremo venti volontari. L’anno scorso nessuno capiva a chi chiedere acqua.'),tr('Un’unica maglietta, riconoscibile anche in corsa?'),tr('Sì, deve vedersi prima della sete!'),tr('La squadra dei ristori è pronta.')],
[tr('Al campeggio partono i corsi di surf. Il mio istruttore ha paura di perdere il gruppo.'),tr('Gli stampiamo un’onda sulla maglietta?'),tr('Bella grande. Ha già perso due pagaie.'),tr('Con questa lo vedo persino dalla reception.')],
[tr('Sto preparando una vetrina per chi passa agosto in città.'),tr('Mandiamo in vacanza almeno le magliette?'),tr('Una palma e un tramonto. Al ventilatore penso io.'),tr('Ora manca solo un po’ di sabbia.')],
[tr('Domenica chiudo il rifugio per la stagione. La squadra vorrebbe un ultimo ricordo.'),tr('Una maglietta per prolungare l’estate?'),tr('Sì. Almeno finché non arriva la prima neve.'),tr('La indosseremo tutti alla cena di fine stagione.')],
[tr('Il gatto dello chalet dorme sulle valigie di chi sta per partire.'),tr('Lo facciamo viaggiare su una shopper?'),tr('Finalmente potrà andare ovunque senza lasciare peli.'),tr('Il gatto ha già scelto la prima borsa.')],
[tr('Alla bottega abbiamo finito i sacchetti. Vorrei qualcosa che la gente tenga.'),tr('Portiamo le palme del tuo campione su tela?'),tr('Sì. Voglio rivederle in giro anche dopo i saldi.'),tr('Ne appendo una alla porta della bottega.')],
[tr('I bambini hanno eletto il gatto del campeggio presidente.'),tr('Al presidente servirà un adesivo ufficiale.'),tr('E un bel contorno. Lo attaccano sulle borracce.'),tr('Il presidente approva. O almeno non ha soffiato.')],
[tr('Abbiamo una nuova uscita fra lago e sentiero. Vorremmo un adesivo per i caschi.'),tr('Tagliamo intorno all’onda?'),tr('Sì, così sembra che si muova mentre pedaliamo.'),tr('Il mio casco si riconosce già da lontano.')],
[tr('Da noi c’è un rito. A ogni passo raggiunto, una targhetta sul bastone.'),tr('Quale passo festeggiamo oggi?'),tr('Passo Alto. La curva deve aderire bene al legno.'),tr('Questa va sul bastone del più giovane del gruppo.')],
[tr('Mio padre accompagnava i clienti fino a Cima Est. Ho ancora il suo bastone.'),tr('Una targhetta per quella salita?'),tr('Sì. Vorrei montarla proprio sotto la sua impugnatura.'),tr('Stasera lo metto accanto alla porta del rifugio.')],
[tr('Al campo base gli zaini sembrano tutti uguali. Ieri mi sono portata a casa due scarponi sinistri.'),tr('Una patch ricamata per riconoscere il vostro gruppo?'),tr('Sì. E un bordo resistente, che di strada ne farà parecchia.'),tr('La prima la cucio sul mio zaino.')],
[tr('Le giacche dello chalet sono arrivate senza stemma. Tra due giorni aprono gli impianti.'),tr('Ci mettiamo una patch con sole e neve?'),tr('Sì. Cura il bordo, sulle giacche scure si vede ogni punto.'),tr('Ecco il dettaglio che mancava alle giacche.')],
[tr('Per la gara sul lago mi hanno proposto le solite medaglie.'),tr('Che ne dici di una spilla da portare ogni giorno?'),tr('Affare fatto. Per lo smalto uso i colori del club.'),tr('Domani ne punto una sulla mia giacca.')],
[tr('C’è una guida che fa questo passo da quarant’anni. A fine mese va in pensione.'),tr('Una spilla da mettere sul cappello?'),tr('Sì. Dice di non volere feste, ma al cappello ci tiene.'),tr('Gli farò trovare la spilla sulla tesa.')],
[tr('Una coppia è tornata allo chalet per rivedere la luna piena. Tre sere di pioggia.'),tr('Regaliamogliela da portare a casa.'),tr('Un magnete! Così domattina la trovano a colazione.'),tr('Lo metto sul vassoio, fra il pane e la marmellata.')],
[tr('Dal rifugio si vede il lago solo nelle giornate limpide. Me lo chiedono sempre.'),tr('Un magnete con la vista verso sud?'),tr('Sì, così ho una risposta pronta anche con la nebbia.'),tr('Ne tengo uno sul frigo della cucina.')],
[tr('Ho rifatto le chiavi dei bungalow. I vecchi portachiavi di plastica erano tutti crepati.'),tr('Proviamo la pelle con il marchio impresso a caldo?'),tr('Ecco, una cosa che migliora con gli anni. Come me.'),tr('Ora mi tocca lucidare anche il bancone.')],
[tr('La libreria accanto alla bottega organizza letture serali. Voglio regalarle qualcosa.'),tr('Un segnalibro di pelle con il disegno impresso?'),tr('Perfetto. A chi legge fino a tardi serve un posto dove fermarsi.'),tr('Lo infilo nel libro della prima serata.')],
[tr('Quest’anno niente bicchieri usa e getta ai ristori. Ognuno avrà la sua borraccia.'),tr('Allineo il disegno al centro, ben visibile sul telaio?'),tr('Sì. Così il club si vede anche nelle foto in corsa.'),tr('Riempiamole. Si parte!')],
[tr('Al bar del campeggio il gatto ha più ammiratori del cuoco.'),tr('Gli dedichiamo la tazza della colazione?'),tr('Al gatto, sì. Al cuoco per ora non diciamo niente.'),tr('Il cuoco ne ha prenotate due.')],
[tr('Abbiamo un angolo libero al rifugio. Vorrei esporre tre prodotti che raccontino la stessa alba.'),tr('Usiamo lo stesso disegno su tutti e tre?'),tr('Esatto. Chi entra deve riconoscerli come una famiglia.'),tr('Adesso quel piccolo angolo racconta tutto il rifugio.')],
[tr('Sto preparando un angolo dello chalet dedicato al lago. Ho spazio per tre pezzi.'),tr('Li leghiamo con la stessa onda?'),tr('Sì. Anche separati devono ricordare lo stesso posto.'),tr('Li espongo insieme davanti alla finestra sul lago.')]
];
const firstChat=[
[tr('Mi è rimasta una parete vuota tra i barattoli.'),tr('Ho due vecchi poster al rifugio. Le cime delle guide o le onde del club sul lago?'),tr('Chiamo le guide. Il loro poster ha trovato casa.'),tr('Lo racconto ai ragazzi del lago. Non ci crederanno!')],
[tr('E per la prossima gara?'),tr('Ho il budget per vestire tutta la squadra o per un pezzo speciale da podio. Tu che faresti?'),tr('Raccolgo le taglie e ti richiamo.'),tr('Allora chiedo al capitano di scegliere il pezzo forte.')],
[tr('Il pacco è arrivato intero?'),tr('Il contenuto sì, la scatola un po’ meno. La buttiamo o hai un’idea migliore?'),tr('Ci ricavo uno stencil e te lo riporto.'),tr('Ottimo. E la prossima consegna te la pago io.')],
[tr('Cosa hai in mente per le suite?'),tr('Un regalo da lasciare sul letto. Possiamo fare una prova insieme o numerare ogni pezzo.'),tr('Ti porto il tessuto della stanza. Vediamo i colori insieme.'),tr('Tengo il numero uno per la prima ospite.')],
[tr('C’è già qualcuno interessato?'),tr('Il mio vicino cerca un fornitore. Una gallerista cerca un pezzo unico. A chi mando una foto?'),tr('Vado a bussare qui accanto.'),tr('Le mando la foto. Ha un occhio tremendo per i dettagli.')],
[tr('Come prepariamo il prossimo ordine?'),tr('Posso aiutarti col campione oppure lasciarti fare da solo. Se viene perfetto c’è un premio.'),tr('Ti porto il campione. In due si sbaglia meno.'),tr('D’accordo. Questa volta ti aspetto in cima!')]
];
const chapter=[
tr('È il primo giorno. Hai una pressa usata e un garage. Qualcuno bussa alla serranda.'),
tr('Nel capannone del porto c’è ancora odore di vernice. Il primo ordine arriva prima degli scaffali.'),
tr('Dalla scrivania nuova si vede il lago. Oggi il primo campione passa dall’ufficio al banco.'),
tr('In piazza alzano le serrande. Davanti alla vetrina dello showroom si è già fermato qualcuno.'),
tr('È sera in città. Al tavolo del nuovo studio si lavora ancora, con le finestre illuminate.')
];
state.readJobs??=[];state.readPlaces??=[];
function exchange(i,a,b,c,scene=''){return '<div class="chat">'+(scene?'<p class="sceneText">'+scene+'</p>':'')+person(i,a)+tr('<div class="mine"><small>Tu</small>')+b+'</div><div class="theirs">'+c+'</div></div>'}
// Risposte e reazioni per ciascuna creazione
const answers=[
[tr('Che cosa ricordate di quelle mattine?'),tr('Il sole dietro le cime. Per cinque minuti smettiamo tutti di spalare.'),tr('Ti preparo un campione prima che apra il rifugio.'),tr('Mi hai tolto un pensiero. Domattina alle sei saremo già lassù.')],
[tr('Chi pedala con i tre nuovi?'),tr('Io, in fondo al gruppo. La prima salita non si fa da soli.'),tr('Usiamo un disegno che si riconosca anche da lontano.'),tr('Bene. Alla prima curva sapranno già chi seguire.')],
[tr('E tu che hai risposto?'),tr('Che se lo trovavano, lo mandassero a tagliare l’erba!'),tr('Facciamo risaltare le cime anche da lontano.'),tr('Ottimo. Stavolta mi troveranno perfino dietro la siepe.')],
[tr('Qual è il tuo momento preferito, lassù?'),tr('Quando spunta la luna e per un attimo nessuno parla.'),tr('Riprendo la luna del campione. La controlliamo alla luce dei tavoli.'),tr('Finalmente qualcuno che pensa anche alle luci della sera.')],
[tr('Se potessi fermare quei dieci minuti, con chi li passeresti?'),tr('Con mio padre. Era lui a tirare giù la serranda, sempre un po’ tardi.'),tr('Portami una foto al tramonto. Parto da quei colori.'),tr('Te la mando stasera. Ho già messo la sveglia.')],
[tr('Ti ricordi la tua prima cima?'),tr('Eccome. Avevo paura e il sorriso più grande del mondo.'),tr('Teniamo la vetta al centro, ben visibile nelle foto.'),tr('Perfetto. A quella foto terranno parecchio.')],
[tr('Quante borracce hai riempito tu, l’anno scorso?'),tr('Troppe. A sera avevo i bicipiti di un canottiere.'),tr('Un’unica grafica per tutti i ristori.'),tr('Così chi arriva stanco sa subito dove fermarsi.')],
[tr('E le pagaie, le tiene d’occhio?'),tr('Solo una. L’altra si sarà iscritta a un corso migliore.'),tr('Gli stampo un’onda che si vede dalla riva.'),tr('Così non devo più seguirlo col binocolo.')],
[tr('Mandiamo in vacanza almeno le magliette?'),tr('Sì! Al ventilatore penso io.'),tr('Riprendo i toni caldi della tua vetrina.'),tr('Perfetto. Ho già scelto dove appenderla.')],
[tr('Cosa ti mancherà di più?'),tr('Le colazioni tutti insieme, quando il rifugio ancora dorme.'),tr('Le preparo prima della cena di chiusura.'),tr('Ottimo. Le nascondo sotto le sedie per la sorpresa.')],
[tr('Lo facciamo viaggiare su una shopper?'),tr('Finalmente farà un viaggio senza lasciare peli.'),tr('Centriamo il gatto fra i due manici.'),tr('Così spunta anche quando la borsa è piena.')],
[tr('A chi regali la prima borsa?'),tr('Alla signora del forno. È la mia pubblicità preferita.'),tr('Tengo la palma ben visibile anche con la tela piegata.'),tr('Ottimo. Ne piego metà per il banco.')],
[tr('Il presidente ha già un programma?'),tr('Tre pisolini al giorno e crocchette per tutti!'),tr('Taglio il contorno seguendo le orecchie.'),tr('Perfetto. È da quelle che i bambini lo riconoscono.')],
[tr('Prima nuotata o prima pedalata?'),tr('Pedalata. Se tocco l’acqua, poi chi mi tira fuori?'),tr('Seguo il profilo dell’onda con il taglio.'),tr('Sì, deve sembrare in movimento.')],
[tr('Qual è stata la tua prima targhetta?'),tr('Passo Alto. La guardavo ogni volta che volevo mollare.'),tr('Controllo che la curva segua il bastone.'),tr('Grazie. Deve resistere a parecchi chilometri.')],
[tr('Mi racconti una delle sue salite?'),tr('A ogni tornante inventava una storia. Così non sentivo la fatica.'),tr('Prendo la misura sotto la vecchia impugnatura.'),tr('Grazie. Vorrei lasciare intatti i segni delle sue mani.')],
[tr('E il proprietario dei due destri?'),tr('È mio fratello. Se ne è accorto solo a casa!'),tr('Rinforziamo il bordo della patch.'),tr('Bene. I nostri zaini ne vedono di tutti i colori.')],
[tr('Chi mette la giacca per primo?'),tr('Il portiere di notte. Aspetta la prima neve più dei bambini.'),tr('Controllo il bordo su fondo scuro.'),tr('È il dettaglio che mi preoccupava.')],
[tr('Tu dove metteresti la spilla?'),tr('Sulla giacca di jeans. Voglio portarmi il lago in città.'),tr('Scelgo gli smalti dai colori del club.'),tr('Bene. I ragazzi ci tengono tantissimo.')],
[tr('Quante volte ti ha portato lassù?'),tr('Ho perso il conto. La prima volta mi ha anche prestato gli scarponi.'),tr('La preparo per la tesa del suo cappello.'),tr('Perfetto. Niente festa, solo un piccolo grazie.')],
[tr('E se domani trovassero la luna a colazione?'),tr('Sul vassoio! Mi piace, ci metto anche un biglietto.'),tr('Controllo lo smalto prima di fissare il magnete.'),tr('Bene. Vorrei che lo portassero a casa senza un graffio.')],
[tr('Quante volte ti chiedono dov’è il lago?'),tr('Anche dieci al giorno. Uno ha chiesto se l’avevamo spostato.'),tr('Usiamo la vista dal versante sud.'),tr('Esatto. È la foto che tengo dietro al bancone.')],
[tr('Vuoi qualcosa che migliori con gli anni, come te?'),tr('Finalmente qualcuno che se ne accorge!'),tr('Imprimo il marchio a caldo sulla pelle.'),tr('Bene. Queste chiavi fanno cento cambi di mano.')],
[tr('Hai già scelto il libro per la prima sera?'),tr('Un giallo. Spero che nessuno arrivi all’ultima pagina prima di me.'),tr('Una pressione uniforme per lasciare il segno sulla pelle.'),tr('Proprio quello che volevo. Discreto e pulito.')],
[tr('Chi avrà la prima borraccia?'),tr('Quello che ha raccolto tutti i bicchieri l’anno scorso. Se la merita.'),tr('Allineo la stampa per farla vedere sul telaio.'),tr('Ottimo. Ci fanno le foto alla partenza.')],
[tr('Al cuoco l’hai già detto?'),tr('Aspetto che finisca il ragù. Per sicurezza.'),tr('Tengo il gatto dalla parte opposta al manico.'),tr('Così si vede anche da dietro il bancone.')],
[tr('Chi vorresti far tornare con la mente lassù?'),tr('Chi è partito prima dell’alba e si è perso lo spettacolo.'),tr('Scelgo tre prodotti con lo stesso sole.'),tr('Bene. Voglio che sembrino nati insieme.')],
[tr('Cosa vorresti che ricordassero i tuoi ospiti?'),tr('Il rumore dell’acqua prima che si svegli il paese.'),tr('Cerco la stessa onda in tutti e tre i pezzi.'),tr('Perfetto. Devono stare bene anche in stanze diverse.')]
];
const callbacks=[
[tr('Mi hai fatto ripensare a quelle mattine. Oggi ti aiuto io.'),tr('Di te mi fido anche quando ho il rifugio pieno.')],
[tr('Con te mi sento in squadra. Faccio da gregaria!'),tr('Sai far filare tutto liscio. Ti affido anche questo.')],
[tr('Con te si ride. E se serve una mano, ci sono.'),tr('Quando ci sei tu posso lasciare il telefono in reception.')],
[tr('Con te riesco a raccontare quello che ho in mente. Vediamolo insieme.'),tr('Con te so che anche i piccoli dettagli sono a posto.')],
[tr('Mi piace come ragioni. Stavolta porto anch’io qualche idea.'),tr('Mi fido del tuo occhio. Al preventivo aggiungo qualcosa.')],
[tr('Ormai siamo in cordata. Ti do una mano io.'),tr('Mi fido di te come del mio compagno di salita.')]
];
state.replies??={};state.bonds??={};
function bond(i){return state.bonds[i]?.kind}
function labelBond(q){return q===0?tr('Complicità'):q===1?tr('Fiducia'):''}
function effect(q){return q===0?tr('Un Aiuto gratuito in più'):q===1?'+20 G':''}
function bondNote(i){let q=bond(i);return q==null?'':'<div class="bond">'+labelBond(q)+' · '+effect(q)+tr(' sui riordini</div>')}
function callback(i){let q=bond(i);if(q==null)return '';let k=state.bonds[i].job,recall=[[tr('La squadra ha tenuto da parte un caffè per te. Stavolta ti do una mano io.'),tr('Il campione era pronto prima di aprire. È per questo che torno da te.')],[tr('Ti ricordi i tre nuovi? Oggi fanno loro da gregari. Io faccio da gregaria a te!'),tr('Alla prima curva nessuno ha perso il gruppo. Bella idea quella grafica!')],[tr('Ho trovato qualcuno per il prato. Adesso posso darti una mano!'),tr('Ora mi trovano anche dietro la siepe. Mi hai convinto.')],[tr('Ieri è uscita la luna e ho pensato a te. Scegliamo i colori insieme?'),tr('Con la luce dei tavoli era perfetta. Hai avuto occhio.')],[tr('Mio padre ha visto la maglia. Ora vuole darci una mano anche lui.'),tr('Il tramonto della foto è finito in vetrina. Mi fido del tuo occhio.')],[tr('Ho ritrovato la foto della mia prima cima. Oggi faccio io da guida a te!'),tr('La vetta si vede in ogni foto. Ti affido anche il prossimo lavoro.')]];return '<div class="callback">«'+(recall[k]?.[q]??callbacks[i][q])+'»'+bondNote(i)+'</div>'}
function answer(q){if(studio||repeat||paid||state.stars[lv]||state.replies[lv]!=null||![0,1].includes(q))return;state.replies[lv]=q;save();present(true)}
function brief(force=false){
if(project||studio||repeat||paid||state.story!==null||(!force&&(state.stars[lv]||(state.replies[lv]!=null&&state.readJobs.includes(lv)))))return;
let intro=!state.readPlaces.includes(stage())?chapter[stage()]:'',i=owner(lv),q=state.replies[lv],a=answers[lv],line=scripts[lv][0];
let slip='<div class="slip">'+pic('briefArt')+'<div><small>'+types[type]+'</small><b>'+j[0]+'</b></div></div>';
if(q==null&&!state.stars[lv]){
show('<small>'+places[stage()]+'</small><div class="chat">'+(intro?'<p class="sceneText">'+intro+'</p>':'')+person(i,line)+'</div>'+slip+tr('<small class="question">Cosa rispondi?</small>')+[0,1].map(n=>'<button class="reply" onclick="answer('+n+')">'+a[2*n]+'<small>'+labelBond(n)+' · '+effect(n)+tr(' al riordino</small></button>')).join(''));return}
let words=q==null?scripts[lv].slice(1,3):a.slice(q*2,q*2+2);
show('<small>'+places[stage()]+'</small>'+exchange(i,line,words[0],words[1])+ (q==null?'':'<div class="bond">'+labelBond(q)+' · '+effect(q)+tr(' sui riordini di ')+cast[i][0]+'</div>')+slip+tr('<button class="primary" onclick="acceptBrief()">Inizia il lavoro</button>'))}
function present(force=false){brief(force);if(pop.open&&pop.innerHTML.includes('briefArt'))sample('briefArt')}
function needsReply(){return !project&&!studio&&!paid&&!repeat&&!state.stars[lv]&&state.replies[lv]==null}
function acceptBrief(){if(needsReply())return present(true);if(!state.readJobs.includes(lv))state.readJobs.push(lv);if(!state.readPlaces.includes(stage()))state.readPlaces.push(stage());save();pop.close();lesson()}

const cast=[
['Ada','Rifugio Sole',tr('La prima neve non aspetta. E neanche i miei ospiti!'),tr('Che poster appendiamo in garage?'),
[tr('Cime alpine'),tr('Le guide hanno visto la foto del tuo garage. Insieme al poster vogliono anche la tua grafica!'),'bulk'],
[tr('Onde al sole'),tr('I surfisti hanno riconosciuto il poster. Vogliono un pezzo speciale per la finale!'),'bet']],
['Lia','Bike Club',tr('Pronti? Tre, due, uno… stampa!'),tr('Per la gara, squadra o podio?'),
[tr('Vestiamo la squadra'),tr('Siamo in dodici. Stessa grafica per tutti!'),'bulk'],
[tr('Puntiamo sul podio'),tr('Ci siamo. Mi serve un pezzo da primo posto.'),'bet']],
['Bruno',tr('Camping'),tr('Io tengo pure gli scarti. Possono sempre servire.'),tr('Mi è arrivata una scatola rotta. Che facciamo?'),
[tr('Recuperiamo il cartone'),tr('Col tuo cartone ho fatto uno stencil. Proviamolo!'),'guide'],
[tr('Porto io la prossima'),tr('Hai mantenuto la parola. Ti pago anche il viaggio.'),'bulk']],
['Marta','Chalet Verde',tr('I dettagli si notano. Soprattutto quelli piccoli.'),tr('Per le suite vorrei qualcosa di speciale.'),
[tr('Facciamo una prova insieme'),tr('Ho tenuto la prova colore. Ti do una mano.'),'guide'],
[tr('Creiamo una serie numerata'),tr('La suite nuova merita un pezzo impeccabile.'),'bet']],
['Leo','Bottega 8',tr('Questa la metto in vetrina. Anzi, in due.'),tr('Ti presento qualcuno?'),
[tr('Il negozio vicino'),tr('Il vicino ci sta. Facciamo un ordine insieme.'),'bulk'],
[tr('La gallerista'),tr('Ha scelto te. Vuole un pezzo da esposizione.'),'bet']],
['Nina',tr('Club alpino'),tr('Un passo alla volta. Anche quando si stampa.'),tr('Come affrontiamo la prossima via?'),
[tr('In cordata'),tr('Ti faccio sicura io. Se sbagli, recuperiamo.'),'guide'],
[tr('In solitaria'),tr('Se arrivi in cima con tre stelle, offro io!'),'bet']]];
const perks={bulk:tr('100 G garantiti'),bet:tr('75 G · 140 G con tre stelle'),guide:tr('90 G e un Aiuto gratuito')};
state.friends??={};
let returning=-1;
const owner=k=>[0,1,2,3,4,5,1,2,4,0,3,4,2,1,5,0,5,3,1,5,3,0,2,4,1,2,0,3][k];
function portrait(i){return '<i aria-hidden="true" class="portrait" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></i>'}
function person(i,line){return '<div class="person">'+portrait(i)+'<div><small>'+cast[i][1]+'</small><b>'+cast[i][0]+'</b><div>«'+line+'»</div></div></div>'}
function deal(i){let f=state.friends[i];return f&&f.visits===0?cast[i][4+f.choice]:null}
function pending(){return Object.keys(state.friends).map(Number).filter(i=>deal(i))}
function customerList(){
if(busy)return;let cards=cast.map((p,i)=>{let f=state.friends[i],d=deal(i),job=state.stars.findIndex((v,k)=>v&&owner(k)===i);
if(Officina.met.includes(i))return '<div class="client">'+portrait(i)+'<div><small>'+p[1]+'</small><b>'+p[0]+'</b>'+bi('Ordini in laboratorio','Workshop orders')+'</div></div>';
if(job<0){
 const b=[i+12,i+6,i].find(b=>state.valley?.picks[b]!=null||Route.total()>5*b);
 if(b===undefined){
  const spoke=Object.keys(state.replies||{}).some(k=>owner(+k)===i&&state.replies[k]!=null);
  if(!spoke&&!f)return '';
  return '<div class="client">'+portrait(i)+'<div><small>'+p[1]+'</small><b>'+p[0]+tr('</b>Primo incontro al banco</div></div>')
 }
 return '<button class="client" onclick="Route.map('+Math.floor(b/6)+')">'+portrait(i)+'<div><small>'+p[1]+'</small><b>'+p[0]+'</b><div>'+[tr('Dolomiti'),'Garda',tr('Inverno')][Math.floor(b/6)]+' · '+cl(Route.total()-5*b,0,5)+tr('/5 livelli</div></div></button>')}
return '<button class="client" onclick="invitation('+i+')">'+portrait(i)+'<div><small>'+p[1]+'</small><b>'+p[0]+'</b><div>'+(d?d[0]+' · '+perks[d[2]]:tr('Riordina · 75 G')+(f?' · '+f.visits+' '+(f.visits===1?tr('ritorno'):tr('ritorni')):''))+'</div>'+bondNote(i)+'</div></button>'}).join('');
const offers=pending().length;
show(tr('<small>Rubrica')+(offers?' · '+offers+(offers===1?tr(' proposta speciale'):tr(' proposte speciali')):'')+tr('</small><h2>I tuoi clienti</h2>')+(cards||tr('<p>Qui ritroverai i clienti dopo il primo incontro.</p>'))+tr('<button onclick="pop.close()">Chiudi</button>'))}
function repeatIndex(i){if(i!==undefined&&deal(i)&&state.friends[i].original!=null)return state.friends[i].original;let ids=jobs.map((a,k)=>k).filter(k=>state.stars[k]&&(i===undefined||owner(k)===i));return ids[state.runs%ids.length]}
function invitation(i){let k=repeatIndex(i),d=deal(i);if(k===undefined)return;show((d?tr('<small>Qualche giorno dopo · ')+d[0]+'</small>'+exchange(i,d[1],tr('Ripartiamo da ')+jobs[k][0]+'?', [tr('Sì, è quello che hanno scelto.'),tr('Sì, è il preferito della squadra.'),tr('Sì, stavolta alla scatola ci penso io.'),tr('Esatto. È quello che si abbina meglio alla suite.'),tr('Sì. È quello che ha fatto colpo.'),tr('Quello. Lo riconoscerei anche nella nebbia.')][i]):person(i,cast[i][2]))+callback(i)+'<h2>'+jobs[k][0]+'</h2><p>'+types[jobs[k][3]]+' · '+(d?perks[d[2]]:tr('Riordino · 75 G'))+'</p><button class="primary" onclick="repeatOrder('+i+tr(')">Accetta l’ordine</button><button onclick="customerList()">Altri clienti</button> <button onclick="home()">Torna al laboratorio</button>'))}
function repeatOffer(){if(!doneCount())return '';let i=pending()[0]??owner(repeatIndex()),d=deal(i);return '<button class="client hot" onclick="invitation('+i+')">'+portrait(i)+'<div><small>'+cast[i][1]+'</small><b>'+cast[i][0]+tr(' torna →</b><div>')+(d?perks[d[2]]:tr('Riordino · 75 G'))+'</div>'+bondNote(i)+'</div></button>'}
function repeatOrder(i){if(!doneCount())return;let k=repeatIndex(i??pending()[0]);if(k===undefined)return;studio=false;start(k,true)}
function hello(i){let d=deal(i);show(tr('<small>Consegna · ')+jobs[lv][0]+'</small>'+person(i,d?d[1]:cast[i][2])+callback(i)+'<p>'+(d?perks[d[2]]:tr('Riordino · 75 G'))+tr('</p><button class="primary" onclick="pop.close()">Al lavoro</button>'))}
const giftIcon='<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 8H22V12H2ZM4 12V21H20V12M12 8V21M12 8C1 8 5-3 10 4ZM12 8C23 8 19-3 14 4Z"/></svg>';
function artwork(n){return '<i aria-hidden="true" class="tile tile'+n+'" style="--col:'+n%3+';--row:'+Math.floor(n/3)+'"></i>'}
function posters(choice){let labels=[tr('Cime alpine'),tr('Onde al sole'),tr('Tramonto viola')];return '<div class="posters">'+labels.slice(0,!choice&&state.keeps.includes('violet')?3:2).map((a,i)=>'<button onclick="'+(choice?'decide('+i+')':'decorate('+(i+1)+')')+'" class="'+(!choice&&state.poster===i+1?'hung':'')+'">'+artwork(i)+'<b>'+a+'</b><span>'+(choice?perks[cast[0][i+4][2]]:state.poster===i+1?tr('✓ Appeso'):tr('Appendi'))+'</span></button>').join('')+'</div>'}
function meeting(i){let a=cast[i];show((doneCount()===1?tr('<div class="milestone">Prima consegna!</div>'):'')+'<small>'+state.delivery+'</small>'+exchange(i,scripts[lv][3],firstChat[i][0],firstChat[i][1])+(i===0?posters(true):a.slice(4).map(([answer,_,perk],q)=>'<button class="store" onclick="decide('+q+')">'+answer+tr('<div>Al ritorno · ')+perks[perk]+'</div></button>').join('')))}
function repeatPay(i){let extra=bond(i)===1?20:0,p=deal(i)?.[2];return p==='bet'?(75+extra)+tr(' G oppure ')+(140+extra)+tr(' G con 3 stelle'):((p==='bulk'?100:p==='guide'?90:75)+extra)+tr(' G garantiti')}
function remember(i,q){
 if(state.friends[i])return;
 state.friends[i]={choice:q,visits:0,original:lv};if(i===0)state.poster=q+1;
 state.story=null;save();home();
 show('<small>'+cast[i][4+q][0]+'</small>'+person(i,firstChat[i][q+2])+
 tr('<div class="benchNote">Riordino salvato in <b>Clienti</b> · ')+repeatPay(i)+(deal(i)?.[2]==='guide'?tr(' e un aiuto'):'')+'</div>'+benchProgress()+onward())
}
let repeat=false,paid=false;
state.runs??=0;


function enter(i){if(!has(i))return shop();let all=jobs.map((x,k)=>x[3]===i?k:-1).filter(k=>k>=0);let q=all.find(k=>!state.stars[k])??all[0];if(type!==i||state.stars[lv]){if(state.stars[q]&&!(repeat&&!paid&&type===i)){show('<small>'+types[i]+tr('</small><h2>Ordini completati</h2>')+repeatOffer()+tr('<button onclick="menu()">Creazioni</button> <button onclick="pop.close()">Chiudi</button>'));return}if(!(repeat&&!paid&&type===i))start(q)}toggle()}
