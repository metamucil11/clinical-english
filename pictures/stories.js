/* The pictures of the conversations: one line of text here for every line of the lesson's conversations, in the same order. How to write them: see the top of panels.js. */
(function (root) {
  "use strict";
  const story = (id, text) => root.Panels.story(id, text.trim().split("\n").map(t => t.trim()));
  story("lesson01", `
    @hall~desk+computer:130 g m k; g happy self; m pain; k worry
    m self
    g ask write:form
    m think; *week
    g happy tell; k calm
    k happy self; m gentle left
    g ask tell; k worry
    m pain spot:arm; *house
    g sorry; m pain; *hand
    m pain spot:arm; *hand
    @hall~desk+computer:130+form:560 g m k; m worry back; k worry; *stairs
    g doubt cheeks; *question
    m calm tell; *stairs; g listen
    g happy hold:band; m calm
    m gentle reach; g hold:band
    g gentle point; m calm; *chair
    k ask; *clock
    g gentle self; m calm
    m warm thanks; g happy; k happy
    @vet~counter+computer:300 j w; ^^daisy.sit.sad:440; j happy wave; w worry
    w calm tell; *week
    j happy write:form
    w calm self
    j ask; *phone
    w gentle tell; *phone
    j happy; *daisy
    w warm; *daisy
    j laugh cheeks
    w happy
    j ask >w
    w worry both; *-food
    @vetexam j w; ^^scale:400; ^^daisy.sit.scared:400; j gentle tell; w worry
    w gentle; *-scale
    j happy point; w calm
    j happy joy; ^^daisy.sit.happy:400; w calm
    w ask; *w-restroom
    j happy point; *water
    w warm thanks
    j happy give:water; w happy
    w warm thanks
    @hallway d l; d happy wave; l shy
    l happy self
    d warm open; l happy
    @supply d l; d happy point; l listen; *gloves+w-gauze+needle
    l ask; *thermo
    d calm point; l listen; *monitor
    l doubt shrug
    d happy point; l listen; *w-button; ^monitor:400
    @supply d l; ^monitor:400; l doubt; d calm; *question
    d happy hold:cuff; l listen; *arm
    l happy; d calm; *thermo
    d calm point; l listen
    l ask; *coffee
    d think shrug; l listen; *clock
    l worry chin
    d calm self; *list
    l warm thanks; d happy
    d laugh; l happy`.replace("*chair", "*clock"));
  story("lesson02", `
    @exam g c; g gentle self; c pain belly
    c pain belly; *moon
    g sorry tell; c pain
    c pain spot:ribs
    g ask; c pain
    c pain back spot:ribs
    g listen; c pain
    c pain; *food
    g ask; *scaleface
    c pain spot:ribs; *scaleface
    @exam g c; g sorry; c ill
    c ill mouth; *sickbag
    g ask; *thermo
    c tired shrug
    g doubt; *question
    c tired eyes; *moon
    g listen; c tired
    c sad; *-pill
    g gentle give:sickbag; c ill
    c scared
    g gentle touch; c worry
    c gentle thanks; g happy
    @vetexam~exam+rocky.lie.sad j o; j ask; o worry
    o worry; *week
    j sorry; o worry
    o sad shrug; *-food
    j ask; *blood
    o worry; *foam
    j ask; *poo
    o shy
    j ask; *water
    o sad; *water
    j ask reach; o worry
    o worry back; *rocky.sad
    @vetexam~exam+rocky.lie.sad j o; j think chin; *trash+ball+plant; o worry
    o sad head; *moon+work
    j gentle touch; o sad
    o tired eyes
    j gentle tell; *coffee; o tired
    o gentle thanks
    j firm stop; *-bowl+-water; o calm
    o gentle reach; +rocky.lie.ok
    @hallway l d; l worry; d calm
    d ask
    l worry back; *face-c
    d serious
    l worry up; *scaleface
    d ask; *sickbag
    l scared both; *drop
    d serious; *monitor
    l serious hold:chart; *thermo+heartbeat
    @hallway l d; d doubt; l calm; *heartbeat
    l firm up; *heartbeat
    d happy; *phone; l worry
    l ask; *water
    d firm stop; l serious; *-water
    l think; *question
    d gentle tell; l listen; *face-p
    l calm back
    d warm; l proud`.replace("*drop", "*face-c"));
  story("lesson03", `
    @wardnight~bed:n g n=gown h; g gentle hold:chart; n tired; h worry
    n gentle; h calm
    g ask
    n tired; *heart
    g doubt; *question
    h serious; *blood
    g ask; *brokenheart
    n sad self; *heart
    g ask; *needle
    n calm belly
    g ask; *pills
    h calm; *pill+clock; n calm
    g ask; *blood
    n doubt shrug; *pill
    g calm write:chart; *pills
    n shy head; *-pills
    @wardnight~bed:n g n=gown h; g ask; *pills; n calm; h serious
    h worry cheeks; *-needle
    g ask; h worry; *clock
    h scared both; *lungs
    g gentle hold:redband; h calm
    n ask; *tea
    g happy; *tea+w-vitamins; n calm
    h happy; *tea; n calm
    g calm write:chart; *smoke+beer
    n laugh; *-smoke; h calm
    @vetexam r y; ^^max.lie.sad:400; r serious; y worry
    y sorry hold:pills; r listen
    r gentle; y worry; *clock
    y worry; *clock
    r ask; *pills; y worry
    y worry give:pills
    r calm hold:pills; y worry
    y calm; *heart
    r ask; *blood; y worry
    y worry; *poo
    @vetexam r y; ^^max.lie.sad:400; r ask write:chart; y worry
    y calm
    r ask; *needle
    y calm; *needle
    r serious tell; y worry; *w-kidney+tube
    y scared both; *max.sad
    r gentle tell; y worry; *phone
    y sorry head
    r gentle; y sad; *phone
    y gentle thanks; r calm
    @meds~table+vial+needle d l; d ask tell; l calm; *vial
    l happy; d calm
    d read hold:chart; l listen; *needle
    l ask reach; d calm
    d calm give:vial; l listen
    l read hold:vial; d listen
    d calm hold:needle; l listen
    l think chin; d calm
    @meds~table+vial+needle d l; d happy hold:vial; l calm; *trash
    l happy; *sign
    d happy point; l calm
    l worry head; *question
    d gentle; l listen
    l ask; *w-allergy
    d happy up; *redband; l calm
    l firm; *band; d happy
    d laugh tell; l laugh`);
  story("lesson04", `
    @exam p b q; p gentle; b worry; q worry
    b worry belly
    @exam~stretcher p q _b; p gentle; b calm; q worry
    p gentle reach; b worry
    b pain; q scared both
    p sorry reach; b pain
    b pain; p listen
    @exam p b q; p gentle; b calm; q calm; *tube+scan
    p calm; b worry; q calm; *face-g
    @exam~stretcher g q _b; b scared; g listen; q worry; *needle
    g gentle; b worry
    b calm; *arm
    g gentle hold:strap; b worry; *hand
    q gentle reach; b scared; g calm
    g calm hold:needle; b pain; q worry
    b scared; q worry
    g happy; b calm; q happy
    b happy; g happy; q happy
    @exam~stretcher g q _b; ^iv:400; g calm up; b calm; q calm; *w-button
    q ask; *food
    g sorry; b tired; q calm; *-food
    b tired; *clock
    g gentle hold:blanket; b tired; q calm
    b tired; *cold; g happy
    @vetexam~exam+max.lie.ok r y j; r happy; y calm; j calm
    y warm; r calm
    j happy tell; y listen
    y proud; j calm; *-shock
    j gentle hold:muzzle; y worry
    r calm; +max.stand.ok.muzzle; j calm
    j gentle; +max.stand.scared.muzzle
    r serious reach; j calm; y worry
    y worry; *question
    r serious; y worry; *xray
    @vetexam~exam+max.lie.sad r y j; y scared; r calm; j calm; *needle
    r gentle tell; y worry; *moon
    y sad self; j calm
    j gentle; y sad; *clock
    y scared both; r calm
    j gentle tell; y worry; *hand
    y gentle; +max.lie.ok; j gentle
    j warm; y calm; +max.lie.sleep; r happy
    @ward d l; ^pump:400; d ask point; l doubt
    l shy shrug; d calm
    d happy tell; *w-plug+ivbag; l listen
    l ask reach; d calm
    d gentle up; l doubt
    l happy; d calm
    d calm tell; l listen; *chart+w-button
    l worry; *alarm
    d firm stop; l listen; *w-tubeline
    l doubt; *question
    d calm both; l listen; *w-kinked
    l happy tell; d happy
    @ward~stretcher d l _c=gown; d happy tell; c tired; l calm
    l ask; d calm
    d calm point; l listen
    l firm; d calm; c calm
    d happy; l happy; c calm
    c happy; d happy; l happy`.replace("*-shock", "*max"));
  story("lesson05", `
    @ward~bed:b p b=gown q; p serious hold:results; b worry; q worry
    b scared
    p serious tell; b worry spot:low; q worry
    q scared both; p serious
    p serious; b worry; q scared; *clock
    b worry
    p gentle tell; b worry; q worry; *moon
    b worry; p listen
    p serious; b worry; q worry; *monitor
    q worry; *w-bed
    p gentle; q calm; b calm; *house
    @ward~bed:b p b=gown g q; p gentle hold:form; b worry; q worry; g calm; *sign
    b worry
    p gentle; b worry; *clock
    b scared; q sad
    g gentle reach; b worry; q calm
    b tired; *water
    g sorry; b tired; *-water
    q worry; *money
    g gentle; q calm; *insurance
    q warm pray; g happy
    g calm back; q listen; *stairs
    q warm thanks; g happy; b calm
    @vetexam r y j; r happy hold:xray; y worry; j calm
    y worry
    @xray r y; r calm point; y listen
    y worry point; r calm
    r serious tell; y worry
    y ask; *max
    r serious; y sad; *scale
    @vetexam r y j; y worry; r calm; j calm; *money
    r serious; y wow; *money
    y wow head; r calm
    r gentle tell; y worry; *week
    y think chin; r listen
    r calm; y worry; *w-rest+pills
    y firm; r happy; *ball
    r firm stop; y calm; *-stairs
    y worry; *crate
    j gentle; y calm; *leash
    y firm stop; *-pills; r happy; j happy
    j happy tell; y calm; *list
    @lab/station a l; a serious phone; l calm
    l calm phone; a calm
    a serious phone; *tube
    l wow phone; *question
    a serious phone; l listen; *band
    l serious phone; a listen
    a calm phone; *clock
    l firm phone; a calm; *face-p
    @station l d; l worry; d calm; *phone
    d serious; l worry; *heart+monitor
    l think; *tube
    d calm tell; l listen; *tube
    l ask hold:tube; *w-label
    d firm stop; l listen; *bed+band
    l think up; *tube+question
    d happy back; l calm; *phone
    l firm hold:phone; d calm`.replace("*w-bed", "*hospital"));
  story("lesson06", `
    @ward g b q; g happy joy; b happy; q happy
    b tired; *w-bed; g happy
    g happy hold:form; b calm; q calm
    b laugh; q proud
    g calm tell; b listen; q listen; *shower+-bath
    q ask; *w-bandage
    g calm; *gloves; q listen
    g firm; b listen; *-lift
    b wow open; *face-K
    g laugh; b laugh; *couch
    b worry; *truck; g calm
    g serious stop; b sad; *-truck
    q ask; *pills
    g calm hold:pills; q listen; b calm; *water
    @ward g b q; b worry; g listen; q calm
    g serious up; b listen; q listen; *thermo+w-redwarm
    q worry; *moon
    g calm hold:form; q listen; *phone
    g ask; b calm; q calm
    b think up; g listen; *-lift+-truck
    q happy self; *w-bandage
    g warm; b happy; *week
    b warm thanks; g happy; q happy
    g gentle wave; b happy; q happy
    @vet j y; ^^max.lie.sleep.cone:400; j happy tell; y happy
    y wow reach; *cone; ^^max.lie.ok.cone:400
    j calm; y listen; *w-lick
    y sad
    j laugh shrug; *w-waterbowl
    y ask; *leash
    j calm up; *leash; y listen
    y ask; *bowl
    j calm; *bowl; y listen
    y doubt; *pills
    j calm hold:pills; y calm
    y proud up; *-pills
    j happy; y listen; *w-stitches
    @vet j y; ^^max.lie.sad.cone:400; y worry; *stairs; j listen
    j ask; y sad; *people
    y shy shrug; j gentle
    j gentle tell; y sad; *people
    y gentle hold:phone; j happy
    j ask; y calm; *pills
    y think up; *sun+moon; j listen
    j happy wave; y happy; ^^max.lie.happy.cone:400
    @stationnight d l; d tired hold:chart; l calm
    l happy hold:form
    d calm; l read write:form; *face-B
    l ask; *monitor
    d calm; l listen; *w-bedalarm
    l ask; *clock
    d serious; l listen; *clock
    l read write:form; *pills
    d calm; *w-antibiotic
    @stationnight d l; l calm write:form; d calm
    d calm; *face-c; l listen
    l ask; *pills
    d calm; *clock; l listen
    l ask; d think
    d serious up; l listen; *clock+phone
    l read write:form; *face-n
    d calm; l listen; *face-h+pills
    l gentle; d tired; *w-bed`.replace(/\*w-bed\b(?!a)/g, "*bed"));
  story("lesson07", `
    @er g v; g serious; v scared
    v scared back; *ladder
    g serious; v scared; *clock
    v worry; *mower
    g serious; *ladder; v worry
    v worry; *t
    g serious; v worry; *question
    v scared cheeks; g listen
    @er~stretcher v p g _t; p firm stop; t ill; v scared; g serious
    t pain; p listen
    p gentle; t pain; *foot
    t pain; *lungs; p listen
    p firm >g; g listen; *xray+scan
    g firm back; p serious
    @er~stretcher v p g _t; g ask >v; v worry; t ill; *blood
    v wow head; *heart
    g serious >v; v worry; *pills
    v worry hold:phone; *photo
    g happy >v; v worry; p calm
    v cry pray; g sorry
    g gentle >v; v sad; p calm
    v sad; g calm
    g gentle tell >v; v gentle; t calm
    @vet~counter j w; w scared carry:daisyill; j wow; *box
    j firm; w scared carry:daisyill; *clock
    w scared carry:daisyill; *box
    j ask; w worry carry:daisyill; *clock
    w think carry:daisyill; *daisy
    j ask; w worry carry:daisyill; *box
    @vetexam~exam+daisy.lie.ok j w r; w worry hold:box; j serious; r serious
    j firm hold:box; w scared; r serious
    r serious; w scared; *blood
    w cry both; r serious
    r firm tell; w worry; j gentle; *sickbag
    @vetexam~exam+daisy.lie.happy j w r; w doubt; r calm; j calm; *car
    r serious; w worry; *week+pills
    j worry; w scared both; r calm; *hand
    w worry; *box; j listen
    j firm point; w worry; *w-washing
    w scared cheeks; *face-N; j wow
    j firm hold:phone; w scared; *phone
    w cry thanks; j gentle
    @er~stretcher l d _n=gown; n sleep; l scared back; d wow
    d firm hold:phone; l scared
    l serious reach; d serious
    d firm hold:phone; l serious; *cart
    @er~stretcher l s d _n=gown; ^cart:530; n sleep; s firm self; l serious; d serious
    l worry; *face-n; s listen
    s firm >d; d serious; l serious
    d firm hold:paddles; s serious; *monitor
    s firm stop; l serious; d serious
    d firm stop; l scared stop; s firm; *shock
    @er~stretcher l s d _n=gown; ^cart:530; n sleep; s firm; l serious; d serious; *shock
    l tired reach; d serious; s serious
    d firm reach >l; l tired; s serious
    s firm stop; l serious; d serious; *heartbeat
    d warm joy; l wow; s happy; *heartbeat
    s happy >l; l tired; *clock
    l calm write:form; s calm; d calm
    s serious; l calm; *face-h
    l worry; *coffee; s serious
    s gentle >l; l shy; d happy
    d gentle; l tired; s calm; *chair`.replace("*t\n", "*ladder\n").replace("*w-washing", "*gloves").replace("*chair", "*coffee"));
  story("lesson08", `
    @hallway p h; p sorry; h scared
    @quiet p h g; h scared; p sorry; g sad; *n
    p sorry tell; h scared; g sad; *people
    h scared both; p sad; g sad
    p sorry; h scared; g sad; *brokenheart
    h cry stop; p sad; g sad
    p sad; h cry eyes; g sad
    h cry; p sad
    p sorry; h cry; *bed
    h cry cheeks; *house
    p sad; h sad; *heart
    h cry open; p sad; g sad
    @quiet g h; g sorry reach; h cry
    h sad hold:tissue; g sad
    g sorry tell; h sad
    @hallway g h; g serious tell; h sad; *n+ivbag
    h sad; g sad; *hand
    g sorry; h sad; *church+phone
    h worry; *people; g sad
    g sorry self; h sad; *door
    h gentle; *n; g sad
    g gentle thanks; h gentle; *n
    @quiet r o j; ^^rocky.lie.sad:400; r sorry hold:results; o worry; j sad
    o scared; r sad
    r sorry; o scared; j sad; *brokenheart
    o sad pray; r sad
    r sad; o sad; *clock
    o sad; *-bowl; j sad
    r sorry; o sad; *rocky.sad
    o worry; r sad
    r serious; o sad; *sun
    o cry; r sad; j sad
    r sorry; o cry; *heart
    @quiet r o j; ^^rocky.lie.sad:400; o scared; *needle; r sad; j sad
    r sorry tell; o sad; *needle+heart
    o sad; r sad; *hand
    r sorry; o sad; *heart
    o cry head; *heart; j sad
    j sorry; o cry; *heart
    o sad back; *sun; j sad
    j gentle; o sad; *blanket
    o sad; j sad; *question
    j sorry; o sad; *urn+print
    @breakroom~table+cup d l; d worry; l sad
    l sad; *n; d sad
    d gentle; l sad
    l worry head; *question
    d serious; l sad; *face-p
    l sad cheeks; d sad
    d gentle; l sad; *heart
    l shy eyes; d sad; *h
    @breakroom~table+cup d l; d ask; l sad
    l sad; *water+h; d calm
    d warm; l calm; *heart
    l tired; *people
    d gentle point; l wow; *tree+sun
    l doubt; d calm
    d warm self; l calm
    l gentle thanks; d warm
    d gentle self; l calm; *phone
    l calm; d happy`.replace(/\*n(?=[\n;+])/g, "*face-n").replace(/\*h(?=[\n;+])/g, "*face-h").replace("water+h;", "water+face-h;"));
})(typeof window === "undefined" ? globalThis : window);
