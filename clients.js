const scripts=[
['Domani riapro il rifugio. Vorrei una maglietta per chi ha spalato la neve con me.','Quella squadra si merita il sole. Quello che spunta dietro le cime?','Proprio lui. Alle sei del mattino lo vediamo solo noi.','Ne tengo una per me. La metto domani per aprire la porta.'],
['Domenica facciamo il giro del lago. Ci sono anche tre ragazzi alla prima uscita.','Maglia del club solo per chi arriva in fondo?','Macché! La diamo alla partenza. Si fa squadra subito.','Me le porto alla partenza. E stavolta si aspetta anche chi va piano.'],
['Ho due magliette dello staff talmente scolorite che ieri mi hanno chiesto dove fosse il gestore.','E tu che hai risposto?','Che se lo trovavano, lo mandassero a tagliare l’erba. Mi servono le cime belle visibili!','Ora mi riconoscono da fondo campeggio. Addio pause tranquille.'],
['Stasera apriamo la terrazza dello chalet. Ho pensato a una maglietta per chi serve ai tavoli.','Riprendiamo la luna che si vede dalla terrazza?','Sì. Così resta con noi anche se si copre il cielo.','È la stessa luna delle nostre sere in terrazza.'],
['Quando tramonta il sole, la mia vetrina diventa tutta arancione. Dura dieci minuti.','E se quei dieci minuti finissero su una maglietta?','Esatto. Così posso venderli pure a novembre.','Questa la espongo alle cinque, quando la luce fa il resto.'],
['Sabato accompagno sei principianti sulla loro prima cima. Voglio una maglia per ricordarsela.','Ci scriviamo anche la quota?','Lascia solo la vetta. Per qualcuno l’impresa è stata partire.','Le nascondo nello zaino. Le tiro fuori sulla cima.'],
['Al giro estivo avremo venti volontari. L’anno scorso nessuno capiva a chi chiedere acqua.','Un’unica maglietta, riconoscibile anche in corsa?','Sì, deve vedersi prima della sete!','La squadra dei ristori è pronta.'],
['Al campeggio partono i corsi di surf. Il mio istruttore ha paura di perdere il gruppo.','Gli stampiamo un’onda sulla maglietta?','Bella grande. Ha già perso due pagaie.','Con questa lo vedo persino dalla reception.'],
['Sto preparando una vetrina per chi passa agosto in città.','Mandiamo in vacanza almeno le magliette?','Una palma e un tramonto. Al ventilatore penso io.','Ora manca solo un po’ di sabbia.'],
['Domenica chiudo il rifugio per la stagione. La squadra vorrebbe un ultimo ricordo.','Una maglietta per prolungare l’estate?','Sì. Almeno finché non arriva la prima neve.','La indosseremo tutti alla cena di fine stagione.'],
['Il gatto dello chalet dorme sulle valigie di chi sta per partire.','Lo facciamo viaggiare su una shopper?','Finalmente potrà andare ovunque senza lasciare peli.','Il gatto ha già scelto la prima borsa.'],
['Alla bottega abbiamo finito i sacchetti. Vorrei qualcosa che la gente tenga.','Portiamo le palme del tuo campione su tela?','Sì. Voglio rivederle in giro anche dopo i saldi.','Ne appendo una alla porta della bottega.'],
['I bambini hanno eletto il gatto del campeggio presidente.','Al presidente servirà un adesivo ufficiale.','E un bel contorno. Lo attaccano sulle borracce.','Il presidente approva. O almeno non ha soffiato.'],
['Abbiamo una nuova uscita fra lago e sentiero. Vorremmo un adesivo per i caschi.','Tagliamo intorno all’onda?','Sì, così sembra che si muova mentre pedaliamo.','Il mio casco si riconosce già da lontano.'],
['Da noi c’è un rito. A ogni passo raggiunto, una targhetta sul bastone.','Quale passo festeggiamo oggi?','Passo Alto. La curva deve aderire bene al legno.','Questa va sul bastone del più giovane del gruppo.'],
['Mio padre accompagnava i clienti fino a Cima Est. Ho ancora il suo bastone.','Una targhetta per quella salita?','Sì. Vorrei montarla proprio sotto la sua impugnatura.','Stasera lo metto accanto alla porta del rifugio.'],
['Al campo base gli zaini sembrano tutti uguali. Ieri mi sono portata a casa due scarponi sinistri.','Una patch ricamata per riconoscere il vostro gruppo?','Sì. E un bordo resistente, che di strada ne farà parecchia.','La prima la cucio sul mio zaino.'],
['Le giacche dello chalet sono arrivate senza stemma. Tra due giorni aprono gli impianti.','Ci mettiamo una patch con sole e neve?','Sì. Cura il bordo, sulle giacche scure si vede ogni punto.','Ecco il dettaglio che mancava alle giacche.'],
['Per la gara sul lago mi hanno proposto le solite medaglie.','Che ne dici di una spilla da portare ogni giorno?','Affare fatto. Per lo smalto uso i colori del club.','Domani ne punto una sulla mia giacca.'],
['C’è una guida che fa questo passo da quarant’anni. A fine mese va in pensione.','Una spilla da mettere sul cappello?','Sì. Dice di non volere feste, ma al cappello ci tiene.','Gli farò trovare la spilla sulla tesa.'],
['Una coppia è tornata allo chalet per rivedere la luna piena. Tre sere di pioggia.','Regaliamogliela da portare a casa.','Un magnete! Così domattina la trovano a colazione.','Lo metto sul vassoio, fra il pane e la marmellata.'],
['Dal rifugio si vede il lago solo nelle giornate limpide. Me lo chiedono sempre.','Un magnete con la vista verso sud?','Sì, così ho una risposta pronta anche con la nebbia.','Ne tengo uno sul frigo della cucina.'],
['Ho rifatto le chiavi dei bungalow. I vecchi portachiavi di plastica erano tutti crepati.','Proviamo la pelle con il marchio impresso a caldo?','Ecco, una cosa che migliora con gli anni. Come me.','Ora mi tocca lucidare anche il bancone.'],
['La libreria accanto alla bottega organizza letture serali. Voglio regalarle qualcosa.','Un segnalibro di pelle con il disegno impresso?','Perfetto. A chi legge fino a tardi serve un posto dove fermarsi.','Lo infilo nel libro della prima serata.'],
['Quest’anno niente bicchieri usa e getta ai ristori. Ognuno avrà la sua borraccia.','Allineo il disegno al centro, ben visibile sul telaio?','Sì. Così il club si vede anche nelle foto in corsa.','Riempiamole. Si parte!'],
['Al bar del campeggio il gatto ha più ammiratori del cuoco.','Gli dedichiamo la tazza della colazione?','Al gatto, sì. Al cuoco per ora non diciamo niente.','Il cuoco ne ha prenotate due.'],
['Abbiamo un angolo libero al rifugio. Vorrei esporre tre prodotti che raccontino la stessa alba.','Usiamo lo stesso disegno su tutti e tre?','Esatto. Chi entra deve riconoscerli come una famiglia.','Adesso quel piccolo angolo racconta tutto il rifugio.'],
['Sto preparando un angolo dello chalet dedicato al lago. Ho spazio per tre pezzi.','Li leghiamo con la stessa onda?','Sì. Anche separati devono ricordare lo stesso posto.','Li espongo insieme davanti alla finestra sul lago.']
];
const firstChat=[
['Mi è rimasta una parete vuota tra i barattoli.','Ho due vecchi poster al rifugio. Le cime delle guide o le onde del club sul lago?','Chiamo le guide. Il loro poster ha trovato casa.','Lo racconto ai ragazzi del lago. Non ci crederanno!'],
['E per la prossima gara?','Ho il budget per vestire tutta la squadra o per un pezzo speciale da podio. Tu che faresti?','Raccolgo le taglie e ti richiamo.','Allora chiedo al capitano di scegliere il pezzo forte.'],
['Il pacco è arrivato intero?','Il contenuto sì, la scatola un po’ meno. La buttiamo o hai un’idea migliore?','Ci ricavo uno stencil e te lo riporto.','Ottimo. E la prossima consegna te la pago io.'],
['Cosa hai in mente per le suite?','Un regalo da lasciare sul letto. Possiamo fare una prova insieme o numerare ogni pezzo.','Ti porto il tessuto della stanza. Vediamo i colori insieme.','Tengo il numero uno per la prima ospite.'],
['C’è già qualcuno interessato?','Il mio vicino cerca un fornitore. Una gallerista cerca un pezzo unico. A chi mando una foto?','Vado a bussare qui accanto.','Le mando la foto. Ha un occhio tremendo per i dettagli.'],
['Come prepariamo il prossimo ordine?','Posso aiutarti col campione oppure lasciarti fare da solo. Se viene perfetto c’è un premio.','Ti porto il campione. In due si sbaglia meno.','D’accordo. Questa volta ti aspetto in cima!']
];
const chapter=[
'È il primo giorno. Hai una pressa usata e un garage. Qualcuno bussa alla serranda.',
'Nel capannone del porto c’è ancora odore di vernice. Il primo ordine arriva prima degli scaffali.',
'Dalla scrivania nuova si vede il lago. Oggi il primo campione passa dall’ufficio al banco.',
'In piazza alzano le serrande. Davanti alla vetrina dello showroom si è già fermato qualcuno.',
'È sera in città. Al tavolo del nuovo studio si lavora ancora, con le finestre illuminate.'
];
state.readJobs??=[];state.readPlaces??=[];
function exchange(i,a,b,c,scene=''){return '<div class="chat">'+(scene?'<p class="sceneText">'+scene+'</p>':'')+person(i,a)+'<div class="mine"><small>Tu</small>'+b+'</div><div class="theirs">'+c+'</div></div>'}
// Risposte e reazioni per ciascuna creazione
const answers=[
['Che cosa ricordate di quelle mattine?','Il sole dietro le cime. Per cinque minuti smettiamo tutti di spalare.','Ti preparo un campione prima che apra il rifugio.','Mi hai tolto un pensiero. Domattina alle sei saremo già lassù.'],
['Chi pedala con i tre nuovi?','Io, in fondo al gruppo. La prima salita non si fa da soli.','Usiamo un disegno che si riconosca anche da lontano.','Bene. Alla prima curva sapranno già chi seguire.'],
['E tu che hai risposto?','Che se lo trovavano, lo mandassero a tagliare l’erba!','Facciamo risaltare le cime anche da lontano.','Ottimo. Stavolta mi troveranno perfino dietro la siepe.'],
['Qual è il tuo momento preferito, lassù?','Quando spunta la luna e per un attimo nessuno parla.','Riprendo la luna del campione. La controlliamo alla luce dei tavoli.','Finalmente qualcuno che pensa anche alle luci della sera.'],
['Se potessi fermare quei dieci minuti, con chi li passeresti?','Con mio padre. Era lui a tirare giù la serranda, sempre un po’ tardi.','Portami una foto al tramonto. Parto da quei colori.','Te la mando stasera. Ho già messo la sveglia.'],
['Ti ricordi la tua prima cima?','Eccome. Avevo paura e il sorriso più grande del mondo.','Teniamo la vetta al centro, ben visibile nelle foto.','Perfetto. A quella foto terranno parecchio.'],
['Quante borracce hai riempito tu, l’anno scorso?','Troppe. A sera avevo i bicipiti di un canottiere.','Un’unica grafica per tutti i ristori.','Così chi arriva stanco sa subito dove fermarsi.'],
['E le pagaie, le tiene d’occhio?','Solo una. L’altra si sarà iscritta a un corso migliore.','Gli stampo un’onda che si vede dalla riva.','Così non devo più seguirlo col binocolo.'],
['Mandiamo in vacanza almeno le magliette?','Sì! Al ventilatore penso io.','Riprendo i toni caldi della tua vetrina.','Perfetto. Ho già scelto dove appenderla.'],
['Cosa ti mancherà di più?','Le colazioni tutti insieme, quando il rifugio ancora dorme.','Le preparo prima della cena di chiusura.','Ottimo. Le nascondo sotto le sedie per la sorpresa.'],
['Lo facciamo viaggiare su una shopper?','Finalmente farà un viaggio senza lasciare peli.','Centriamo il gatto fra i due manici.','Così spunta anche quando la borsa è piena.'],
['A chi regali la prima borsa?','Alla signora del forno. È la mia pubblicità preferita.','Tengo la palma ben visibile anche con la tela piegata.','Ottimo. Ne piego metà per il banco.'],
['Il presidente ha già un programma?','Tre pisolini al giorno e crocchette per tutti!','Taglio il contorno seguendo le orecchie.','Perfetto. È da quelle che i bambini lo riconoscono.'],
['Prima nuotata o prima pedalata?','Pedalata. Se tocco l’acqua, poi chi mi tira fuori?','Seguo il profilo dell’onda con il taglio.','Sì, deve sembrare in movimento.'],
['Qual è stata la tua prima targhetta?','Passo Alto. La guardavo ogni volta che volevo mollare.','Controllo che la curva segua il bastone.','Grazie. Deve resistere a parecchi chilometri.'],
['Mi racconti una delle sue salite?','A ogni tornante inventava una storia. Così non sentivo la fatica.','Prendo la misura sotto la vecchia impugnatura.','Grazie. Vorrei lasciare intatti i segni delle sue mani.'],
['E il proprietario dei due destri?','È mio fratello. Se ne è accorto solo a casa!','Rinforziamo il bordo della patch.','Bene. I nostri zaini ne vedono di tutti i colori.'],
['Chi mette la giacca per primo?','Il portiere di notte. Aspetta la prima neve più dei bambini.','Controllo il bordo su fondo scuro.','È il dettaglio che mi preoccupava.'],
['Tu dove metteresti la spilla?','Sulla giacca di jeans. Voglio portarmi il lago in città.','Scelgo gli smalti dai colori del club.','Bene. I ragazzi ci tengono tantissimo.'],
['Quante volte ti ha portato lassù?','Ho perso il conto. La prima volta mi ha anche prestato gli scarponi.','La preparo per la tesa del suo cappello.','Perfetto. Niente festa, solo un piccolo grazie.'],
['E se domani trovassero la luna a colazione?','Sul vassoio! Mi piace, ci metto anche un biglietto.','Controllo lo smalto prima di fissare il magnete.','Bene. Vorrei che lo portassero a casa senza un graffio.'],
['Quante volte ti chiedono dov’è il lago?','Anche dieci al giorno. Uno ha chiesto se l’avevamo spostato.','Usiamo la vista dal versante sud.','Esatto. È la foto che tengo dietro al bancone.'],
['Vuoi qualcosa che migliori con gli anni, come te?','Finalmente qualcuno che se ne accorge!','Imprimo il marchio a caldo sulla pelle.','Bene. Queste chiavi fanno cento cambi di mano.'],
['Hai già scelto il libro per la prima sera?','Un giallo. Spero che nessuno arrivi all’ultima pagina prima di me.','Una pressione uniforme per lasciare il segno sulla pelle.','Proprio quello che volevo. Discreto e pulito.'],
['Chi avrà la prima borraccia?','Quello che ha raccolto tutti i bicchieri l’anno scorso. Se la merita.','Allineo la stampa per farla vedere sul telaio.','Ottimo. Ci fanno le foto alla partenza.'],
['Al cuoco l’hai già detto?','Aspetto che finisca il ragù. Per sicurezza.','Tengo il gatto dalla parte opposta al manico.','Così si vede anche da dietro il bancone.'],
['Chi vorresti far tornare con la mente lassù?','Chi è partito prima dell’alba e si è perso lo spettacolo.','Scelgo tre prodotti con lo stesso sole.','Bene. Voglio che sembrino nati insieme.'],
['Cosa vorresti che ricordassero i tuoi ospiti?','Il rumore dell’acqua prima che si svegli il paese.','Cerco la stessa onda in tutti e tre i pezzi.','Perfetto. Devono stare bene anche in stanze diverse.']
];
const callbacks=[
['Mi hai fatto ripensare a quelle mattine. Oggi ti aiuto io.','Di te mi fido anche quando ho il rifugio pieno.'],
['Con te mi sento in squadra. Faccio da gregaria!','Sai far filare tutto liscio. Ti affido anche questo.'],
['Con te si ride. E se serve una mano, ci sono.','Quando ci sei tu posso lasciare il telefono in reception.'],
['Con te riesco a raccontare quello che ho in mente. Vediamolo insieme.','Con te so che anche i piccoli dettagli sono a posto.'],
['Mi piace come ragioni. Stavolta porto anch’io qualche idea.','Mi fido del tuo occhio. Al preventivo aggiungo qualcosa.'],
['Ormai siamo in cordata. Ti do una mano io.','Mi fido di te come del mio compagno di salita.']
];
state.replies??={};state.bonds??={};
function bond(i){return state.bonds[i]?.kind}
function labelBond(q){return q===0?'Complicità':q===1?'Fiducia':''}
function effect(q){return q===0?'Un Aiuto gratuito in più':q===1?'+20 G':''}
function bondNote(i){let q=bond(i);return q==null?'':'<div class="bond">'+labelBond(q)+' · '+effect(q)+' sui riordini</div>'}
function callback(i){let q=bond(i);if(q==null)return '';let k=state.bonds[i].job,recall=[['La squadra ha tenuto da parte un caffè per te. Stavolta ti do una mano io.','Il campione era pronto prima di aprire. È per questo che torno da te.'],['Ti ricordi i tre nuovi? Oggi fanno loro da gregari. Io faccio da gregaria a te!','Alla prima curva nessuno ha perso il gruppo. Bella idea quella grafica!'],['Ho trovato qualcuno per il prato. Adesso posso darti una mano!','Ora mi trovano anche dietro la siepe. Mi hai convinto.'],['Ieri è uscita la luna e ho pensato a te. Scegliamo i colori insieme?','Con la luce dei tavoli era perfetta. Hai avuto occhio.'],['Mio padre ha visto la maglia. Ora vuole darci una mano anche lui.','Il tramonto della foto è finito in vetrina. Mi fido del tuo occhio.'],['Ho ritrovato la foto della mia prima cima. Oggi faccio io da guida a te!','La vetta si vede in ogni foto. Ti affido anche il prossimo lavoro.']];return '<div class="callback">«'+(recall[k]?.[q]??callbacks[i][q])+'»'+bondNote(i)+'</div>'}
function answer(q){if(studio||repeat||paid||state.stars[lv]||state.replies[lv]!=null||![0,1].includes(q))return;state.replies[lv]=q;save();present(true)}
function brief(force=false){
if(project||studio||repeat||paid||state.story!==null||(!force&&(state.stars[lv]||(state.replies[lv]!=null&&state.readJobs.includes(lv)))))return;
let intro=!state.readPlaces.includes(stage())?chapter[stage()]:'',i=owner(lv),q=state.replies[lv],a=answers[lv],line=scripts[lv][0];
let slip='<div class="slip">'+pic('briefArt')+'<div><small>'+types[type]+'</small><b>'+j[0]+'</b></div></div>';
if(q==null&&!state.stars[lv]){
show('<small>'+places[stage()]+'</small><div class="chat">'+(intro?'<p class="sceneText">'+intro+'</p>':'')+person(i,line)+'</div>'+slip+'<small class="question">Cosa rispondi?</small>'+[0,1].map(n=>'<button class="reply" onclick="answer('+n+')">'+a[2*n]+'<small>'+labelBond(n)+' · '+effect(n)+' al riordino</small></button>').join(''));return}
let words=q==null?scripts[lv].slice(1,3):a.slice(q*2,q*2+2);
show('<small>'+places[stage()]+'</small>'+exchange(i,line,words[0],words[1])+ (q==null?'':'<div class="bond">'+labelBond(q)+' · '+effect(q)+' sui riordini di '+cast[i][0]+'</div>')+slip+'<button class="primary" onclick="acceptBrief()">Inizia il lavoro</button>')}
function present(force=false){brief(force);if(pop.open&&pop.innerHTML.includes('briefArt'))sample('briefArt')}
function needsReply(){return !project&&!studio&&!paid&&!repeat&&!state.stars[lv]&&state.replies[lv]==null}
function acceptBrief(){if(needsReply())return present(true);if(!state.readJobs.includes(lv))state.readJobs.push(lv);if(!state.readPlaces.includes(stage()))state.readPlaces.push(stage());save();pop.close();lesson()}

const cast=[
['Ada','Rifugio Sole','La prima neve non aspetta. E neanche i miei ospiti!','Che poster appendiamo in garage?',
['Cime alpine','Le guide hanno visto la foto del tuo garage. Insieme al poster vogliono anche la tua grafica!','bulk'],
['Onde al sole','I surfisti hanno riconosciuto il poster. Vogliono un pezzo speciale per la finale!','bet']],
['Lia','Bike Club','Pronti? Tre, due, uno… stampa!','Per la gara, squadra o podio?',
['Vestiamo la squadra','Siamo in dodici. Stessa grafica per tutti!','bulk'],
['Puntiamo sul podio','Ci siamo. Mi serve un pezzo da primo posto.','bet']],
['Bruno','Camping','Io tengo pure gli scarti. Possono sempre servire.','Mi è arrivata una scatola rotta. Che facciamo?',
['Recuperiamo il cartone','Col tuo cartone ho fatto uno stencil. Proviamolo!','guide'],
['Porto io la prossima','Hai mantenuto la parola. Ti pago anche il viaggio.','bulk']],
['Marta','Chalet Verde','I dettagli si notano. Soprattutto quelli piccoli.','Per le suite vorrei qualcosa di speciale.',
['Facciamo una prova insieme','Ho tenuto la prova colore. Ti do una mano.','guide'],
['Creiamo una serie numerata','La suite nuova merita un pezzo impeccabile.','bet']],
['Leo','Bottega 8','Questa la metto in vetrina. Anzi, in due.','Ti presento qualcuno?',
['Il negozio vicino','Il vicino ci sta. Facciamo un ordine insieme.','bulk'],
['La gallerista','Ha scelto te. Vuole un pezzo da esposizione.','bet']],
['Nina','Club alpino','Un passo alla volta. Anche quando si stampa.','Come affrontiamo la prossima via?',
['In cordata','Ti faccio sicura io. Se sbagli, recuperiamo.','guide'],
['In solitaria','Se arrivi in cima con tre stelle, offro io!','bet']]];
const perks={bulk:'100 G garantiti',bet:'75 G · 140 G con tre stelle',guide:'90 G e un Aiuto gratuito'};
state.friends??={};
let returning=-1;
const owner=k=>[0,1,2,3,4,5,1,2,4,0,3,4,2,1,5,0,5,3,1,5,3,0,2,4,1,2,0,3][k];
function portrait(i){return '<i aria-hidden="true" class="portrait" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></i>'}
function person(i,line){return '<div class="person">'+portrait(i)+'<div><small>'+cast[i][1]+'</small><b>'+cast[i][0]+'</b><div>«'+line+'»</div></div></div>'}
function deal(i){let f=state.friends[i];return f&&f.visits===0?cast[i][4+f.choice]:null}
function pending(){return Object.keys(state.friends).map(Number).filter(i=>deal(i))}
function customerList(){
if(busy)return;let cards=cast.map((p,i)=>{let f=state.friends[i],d=deal(i),job=state.stars.findIndex((v,k)=>v&&owner(k)===i);
if(job<0&&state.valley?.picks[i]!=null)return '<button class="client" onclick="Route.map()">'+portrait(i)+'<div><small>'+p[1]+'</small><b>'+p[0]+'</b><div>Dolomiti · '+Math.min(5,Route.total()-5*i)+'/5 livelli</div></div></button>';
return '<button class="client" '+(job<0?'disabled':'onclick="invitation('+i+')"')+'>'+portrait(i)+'<div><small>'+p[1]+'</small><b>'+p[0]+'</b><div>'+(job<0?'Ancora da incontrare':d?d[0]+' · '+perks[d[2]]:'Riordina · 75 G'+(f?' · '+f.visits+' '+(f.visits===1?'ritorno':'ritorni'):''))+'</div>'+bondNote(i)+'</div></button>'}).join('');
show('<small>Rubrica · '+pending().length+' proposte speciali</small><h2>I tuoi clienti</h2>'+cards+'<button onclick="pop.close()">Chiudi</button>')}
function repeatIndex(i){if(i!==undefined&&deal(i)&&state.friends[i].original!=null)return state.friends[i].original;let ids=jobs.map((a,k)=>k).filter(k=>state.stars[k]&&(i===undefined||owner(k)===i));return ids[state.runs%ids.length]}
function invitation(i){let k=repeatIndex(i),d=deal(i);if(k===undefined)return;show((d?'<small>Qualche giorno dopo · '+d[0]+'</small>'+exchange(i,d[1],'Ripartiamo da '+jobs[k][0]+'?', ['Sì, è quello che hanno scelto.','Sì, è il preferito della squadra.','Sì, stavolta alla scatola ci penso io.','Esatto. È quello che si abbina meglio alla suite.','Sì. È quello che ha fatto colpo.','Quello. Lo riconoscerei anche nella nebbia.'][i]):person(i,cast[i][2]))+callback(i)+'<h2>'+jobs[k][0]+'</h2><p>'+types[jobs[k][3]]+' · '+(d?perks[d[2]]:'Riordino · 75 G')+'</p><button class="primary" onclick="repeatOrder('+i+')">Accetta l’ordine</button><button onclick="customerList()">Altri clienti</button> <button onclick="home()">Torna al laboratorio</button>')}
function repeatOffer(){if(!doneCount())return '';let i=pending()[0]??owner(repeatIndex()),d=deal(i);return '<button class="client hot" onclick="invitation('+i+')">'+portrait(i)+'<div><small>'+cast[i][1]+'</small><b>'+cast[i][0]+' torna →</b><div>'+(d?perks[d[2]]:'Riordino · 75 G')+'</div>'+bondNote(i)+'</div></button>'}
function repeatOrder(i){if(!doneCount())return;let k=repeatIndex(i??pending()[0]);if(k===undefined)return;studio=false;start(k,true)}
function hello(i){let d=deal(i);show('<small>Consegna · '+jobs[lv][0]+'</small>'+person(i,d?d[1]:cast[i][2])+callback(i)+'<p>'+(d?perks[d[2]]:'Riordino · 75 G')+'</p><button class="primary" onclick="pop.close()">Al lavoro</button>')}
const giftIcon='<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 8H22V12H2ZM4 12V21H20V12M12 8V21M12 8C1 8 5-3 10 4ZM12 8C23 8 19-3 14 4Z"/></svg>';
function artwork(n){return '<i aria-hidden="true" class="tile tile'+n+'" style="--col:'+n%3+';--row:'+Math.floor(n/3)+'"></i>'}
function posters(choice){let labels=['Cime alpine','Onde al sole','Tramonto viola'];return '<div class="posters">'+labels.slice(0,!choice&&state.keeps.includes('violet')?3:2).map((a,i)=>'<button onclick="'+(choice?'decide('+i+')':'decorate('+(i+1)+')')+'" class="'+(!choice&&state.poster===i+1?'hung':'')+'">'+artwork(i)+'<b>'+a+'</b><span>'+(choice?perks[cast[0][i+4][2]]:state.poster===i+1?'✓ Appeso':'Appendi')+'</span></button>').join('')+'</div>'}
function meeting(i){let a=cast[i];show((doneCount()===1?'<div class="milestone">Prima consegna!</div>':'')+'<small>'+state.delivery+'</small>'+exchange(i,scripts[lv][3],firstChat[i][0],firstChat[i][1])+(i===0?posters(true):a.slice(4).map(([answer,_,perk],q)=>'<button class="store" onclick="decide('+q+')">'+answer+'<div>Al ritorno · '+perks[perk]+'</div></button>').join('')))}
function repeatPay(i){let extra=bond(i)===1?20:0,p=deal(i)?.[2];return p==='bet'?(75+extra)+' G oppure '+(140+extra)+' G con 3 stelle':((p==='bulk'?100:p==='guide'?90:75)+extra)+' G garantiti'}
function remember(i,q){if(state.friends[i])return;state.friends[i]={choice:q,visits:0,original:lv};if(i===0)state.poster=q+1;state.story=null;save();home();let n=nextJob();show('<small>Hai scelto · '+cast[i][4+q][0]+'</small>'+person(i,firstChat[i][q+2])+(doneCount()===1?'<p>Hai '+state.cash+' G. La ricamatrice costa 220 G. Ora scegli i telai e guida la racla.</p>':'')+'<div class="summary"><small>Riordino di '+cast[i][0]+' · '+j[0]+'</small><b>'+repeatPay(i)+'</b><div>Puoi accettarlo anche più tardi da Clienti.</div></div>'+scoreNote()+rewardLink()+'<button class="'+(canBuy()?'wide':'primary')+'" onclick="repeatOrder('+i+')">Inizia il riordino di '+cast[i][0]+'</button>'+(n>=0?'<button class="wide" onclick="resumeJob()">Nuovo ordine · '+jobs[n][0]+'</button>':'')+(doneCount()===1?sprintButton():'')+'<button class="plain" onclick="home()">Torna al laboratorio</button>')}
let repeat=false,paid=false;
state.runs??=0;


function enter(i){if(!has(i))return shop();let all=jobs.map((x,k)=>x[3]===i?k:-1).filter(k=>k>=0);let q=all.find(k=>!state.stars[k])??all[0];if(type!==i||state.stars[lv]){if(state.stars[q]&&!(repeat&&!paid&&type===i)){show('<small>'+types[i]+'</small><h2>Ordini completati</h2>'+repeatOffer()+'<button onclick="menu()">Creazioni</button> <button onclick="pop.close()">Chiudi</button>');return}if(!(repeat&&!paid&&type===i))start(q)}toggle()}
