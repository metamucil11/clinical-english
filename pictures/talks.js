/* The person you talk to in the conversations you practise: how they react, answer by answer. How to write them: see the top of panels.js. */
(function (root) {
  "use strict";
  const { talk, interview } = root.Panels;
  // ---------- Lesson 1 ----------
  interview("l01-to-interview-human-1", "@hall~desk A", "worry", [
    ["", "0 calm self|2 happy self"], ["*week", "0 calm|1 think chin|2 calm"], ["*house", "0 pain|1 ill|2 pain|3 worry"], ["*people", "0 calm back|1 happy point|2 calm shrug|3 happy back"], ["*pills", "0 calm|1 worry|2 calm"]]);
  interview("l01-to-interview-vet-1", "@vet~counter y; ^^max.sit:560", "calm", [
    ["", "0 happy self|2 calm self|1 calm self"], ["*phone", "0 calm tell|1 think|2 calm"], ["*max", "0 proud tell|1 laugh|2 happy|3 laugh open"], ["", "0 laugh|1 proud|2 warm self|3 calm shrug"], ["*week", "0 happy|1 think shrug|2 calm|3 gentle"], ["", "0 worry|1 worry|2 worry|3 happy"], ["*muzzle", "0 happy|1 doubt shrug|2 serious"]]);
  talk("l01-to-roleplay-1-t", "@hallnight~desk n", { start: "pain", name: "calm self", spell: "think up", dob: "think; *week", why: "pain spot:chest", where: "scared spot:arm", urgent: "worry pray; *face-h", end: "gentle thanks" });
  talk("l01-to-roleplay-2-t", "@vet~counter E", { start: "worry carry:mistyill", owner: "worry carry:mistyill", name: "sad carry:mistyill", age: "sad carry:mistyill; *week", what: "worry carry:mistyill; *-food", calm: "gentle carry:mistyill", weigh: "ask carry:mistyill; *carrier", seat: "calm thanks", end: "warm thanks" });
  talk("l01-to-team-talk-1-t", "@supply d", { start: "happy wave", hello: "happy self", supplies: "happy point; *needle", monitor: "calm point; *monitor", again: "gentle up; *monitor", temp: "happy point; *thermo", help: "happy self", end: "laugh back" });
  // ---------- Lesson 2 ----------
  interview("l02-to-interview-human-1", "@exam B", "pain", [
    ["", "0 pain|2 pain|3 pain"], ["*clock", "0 pain|1 tired shrug|2 tired|3 sad"], ["", "0 pain|1 tired|2 pain|3 pain"], ["*scaleface", "0 calm shrug|1 worry|2 pain"], ["", "0 calm|1 sad|2 think"], ["", "0 ill|1 calm|2 ill|3 worry"]]);
  interview("l02-to-interview-vet-1", "@vetexam~exam+carrier:470 G", "worry", [
    ["*misty", "0 worry|1 sad|2 doubt|3 worry both"], ["*clock", "0 worry|1 think|2 worry|3 sad"], ["*clock", "0 calm|1 worry|2 sad|3 tired"], ["*water", "0 calm shrug|1 wow|2 sad"], ["*door", "0 calm|1 happy|2 shy"], ["*plant+ball", "0 think shrug|1 worry|2 shy"]]);
  talk("l02-to-roleplay-1-t", "@waiting A", { start: "ill", what: "ill head; *hand", long: "ill; *bus", chest: "worry; *heartbeat", faint: "scared cheeks", eat: "tired; *-food", stay: "scared reach", end: "gentle thanks" });
  talk("l02-to-roleplay-2-t", "@vetexam y; ^^max.stand.limp.sad:570", { start: "worry", which: "worry", long: "worry; *clock", happened: "doubt shrug; *ball", eat: "laugh; *bowl", med: "shy; *pills", worry: "scared cheeks", end: "worry pray" });
  talk("l02-to-team-talk-1-t", "@station d", { start: "happy", why: "ask", vitals: "serious; *lungs", check: "serious; *monitor", confirm: "doubt; *question", plan: "firm point; *phone", end: "happy" });
  // ---------- Lesson 3 ----------
  interview("l03-to-interview-human-1", "@exam S", "calm", [
    ["", "0 calm|1 calm|2 calm|3 happy"], ["*needle", "0 calm|1 calm|2 calm|3 happy"], ["*pills", "0 calm|1 calm|2 tired|3 happy"], ["*clock", "0 calm|1 calm|2 think|3 calm shrug"], ["*band", "0 serious|1 serious|2 worry|3 calm"], ["*question", "0 worry|1 scared|2 ill"]]);
  interview("l03-to-interview-vet-1", "@vetexam T; ^^coco.sit:570", "happy", [
    ["*needle", "0 proud|1 calm|2 shy|3 doubt shrug"], ["", "0 happy|1 shy|2 calm"], ["*pills", "0 calm|1 worry|2 shy|3 worry"], ["*bowl", "0 happy|1 laugh|2 laugh shrug"], ["*clock", "0 happy|1 worry|2 doubt"], ["*w-fleas", "0 happy|1 calm|2 doubt"]]);
  talk("l03-to-roleplay-1-t", "@exam B", { start: "shy give:bag; *pills", white: "doubt hold:pills; *heart", often: "sad; *money", help: "wow", today: "shy head; *clock", allergy: "ill; *-pill", reaction: "ill mouth; *sickbag", end: "warm thanks" });
  talk("l03-to-roleplay-2-t", "@home E; ^^kitten.sit.happy:600", { start: "scared phone; *pill", what: "scared phone; *pills", when: "worry phone; *clock", strong: "worry phone; *pills", now: "doubt phone; *kitten", home: "scared phone; *sickbag", end: "worry phone; *car" });
  talk("l03-to-team-talk-1-t", "@meds~table+vial:480 d", { start: "happy", order: "ask; *chart", syringe: "read hold:needle; *blood", check: "happy", fourteen: "doubt; *question", ok: "calm; *food", end: "happy write:form; *band" });
  // ---------- Lesson 4 ----------
  interview("l04-to-interview-human-1", "@hallway A=gown", "calm", [
    ["*food", "0 calm|1 shy|2 worry"], ["", "0 laugh|1 worry shrug|2 warm"], ["", "0 calm|1 calm|2 calm"], ["*ivbag", "0 calm|1 worry|2 doubt shrug"], ["*scan", "0 calm|1 doubt|2 scared"]]);
  interview("l04-to-interview-vet-1", "@vet B; ^^coco.sit:570", "calm", [
    ["*bowl", "0 calm|1 shy|2 sorry head"], ["*moon", "0 calm|1 happy|2 worry"], ["*pills", "0 calm|1 calm|2 worry"], ["*coco", "0 warm|1 worry|2 serious stop"], ["*phone", "0 calm tell|1 calm|2 think"]]);
  talk("l04-to-roleplay-1-t", "@exam S", { start: "scared; *tube", passed: "shy cheeks", lie: "worry; *arm", arm: "calm; *arm", fist: "doubt hold", pinch: "pain eyes", done: "tired", end: "warm thanks" });
  talk("l04-to-roleplay-2-t", "@vetexam G", { start: "worry carry:oliver", towel: "worry carry:oliver; *towel", job: "ask carry:oliver", stay: "firm carry:oliver", going: "gentle carry:oliver", last: "wow carry:oliver", end: "warm carry:oliver" });
  talk("l04-to-team-talk-1-t", "@ward d", { start: "ask", one: "happy up; *wheelchair", sling: "calm both; *bed", two: "gentle tell", three: "calm up; *w-button", stop: "firm stop; *phone", watch: "happy self", end: "laugh clap" });
  // ---------- Lesson 5 ----------
  interview("l05-to-interview-human-1", "@wardnight~bed:A A=gown", "calm", [
    ["", "0 serious|1 calm|2 shy shrug"], ["*brokenheart", "0 worry|1 scared|2 worry|3 worry"], ["*food", "0 calm|1 shy|2 calm"], ["*glasses", "0 calm|1 shy|2 happy"], ["*car", "0 happy|1 think|2 happy"]]);
  interview("l05-to-interview-vet-1", "@vetexam G", "worry carry:nala", [
    ["*question", "0 worry carry:nala|1 sad carry:nala|2 calm carry:nala"], ["*brokenheart", "0 worry carry:nala|1 shy carry:nala|2 sad carry:nala"], ["*money", "0 warm carry:nala|1 firm carry:nala|2 think carry:nala"], ["*bowl", "0 calm carry:nala|1 sad carry:nala|2 worry carry:nala"], ["*week", "0 happy carry:nala|1 ask carry:nala|2 tired carry:nala"]]);
  talk("l05-to-roleplay-1-t", "@waiting v", { start: "scared; *face-t", awake: "warm eyes; *bone", broken: "worry", leg: "worry; *bone", surgery: "wow; *face-t", visit: "doubt mouth", end: "gentle thanks" });
  talk("l05-to-roleplay-2-t", "@vet o; ^^rocky.lie.sad:580", { start: "worry; *money", price: "doubt; *tube", why: "ask; *question", serious: "scared", pay: "shy; *money", end: "gentle self; *rocky" });
  talk("l05-to-team-talk-1-t", "@lab a", { start: "serious phone", number: "firm phone; *blood", again: "calm phone; *blood", name: "calm phone; *band", time: "calm phone; *clock", end: "happy phone" });
  // ---------- Lesson 6 ----------
  interview("l06-to-interview-human-1", "@ward t", "calm", [
    ["*house", "0 warm|1 sad|2 calm"], ["*stairs", "0 happy|1 calm|2 worry"], ["*car", "0 happy|1 calm|2 think"], ["*pills+money", "0 calm|1 shy|2 worry"], ["*question", "0 proud up|1 doubt|2 shy"]]);
  interview("l06-to-interview-vet-1", "@home G; ^^nala.lie:600", "calm phone", [
    ["*nala", "0 happy phone|1 calm phone|2 sad phone"], ["*bowl", "0 laugh phone|1 calm phone|2 worry phone"], ["*pills", "0 proud phone|1 worry phone|2 shy phone"], ["*blood", "0 calm phone|1 worry phone|2 scared phone"], ["*question", "0 ask phone|1 ask phone|2 happy phone"]]);
  talk("l06-to-roleplay-1-t", "@ward h", { start: "worry hold:pills", one: "ask hold:pill", once: "doubt; *pills", signs: "worry", forget: "ask; *clock", teach: "listen", back: "think up; *pill+phone", end: "warm thanks" });
  talk("l06-to-roleplay-2-t", "@vet E", { start: "happy wave; *kitten", cone: "doubt carry:kittencone; *cone", kids: "wow carry:kittencone; *face-K+face-N", cat: "worry carry:kittencone; *oliver", call: "ask carry:kittencone; *phone", teach: "happy carry:kittencone", back: "proud carry:kittencone; *cone", end: "warm carry:kittencone" });
  talk("l06-to-team-talk-1-t", "@stationnight d", { start: "happy hold:form", pain: "ask; *scaleface", last: "ask write:form; *pills", watch: "ask", new: "worry; *question", plan: "think up; *pills+clock", end: "warm back; *bed" });
  // ---------- Lesson 7 ----------
  interview("l07-to-interview-human-1", "@er q", "scared", [
    ["*question", "0 scared|1 cry|2 scared|3 worry"], ["*clock", "0 scared|1 worry|2 angry"], ["*question", "0 calm|1 worry|2 cry"], ["*pills", "0 calm|1 worry head|2 calm"], ["*beer", "0 calm|1 calm|2 shy"]]);
  interview("l07-to-interview-vet-1", "@home T; ^^coco.lie.sad:600", "scared phone", [
    ["*question", "0 scared phone|1 worry phone|2 scared phone|3 shy phone"], ["*bowl", "0 worry phone|1 worry phone|2 scared phone"], ["*clock", "0 scared phone|1 worry phone|2 sorry phone"], ["*scale", "0 worry phone|1 worry phone|2 calm phone"], ["*coco", "0 calm phone|1 scared phone|2 worry phone|3 cry phone"]]);
  talk("l07-to-roleplay-1-t", "@waiting S", { start: "scared back; *face-B", hear: "scared cheeks", go: "wow point", what: "worry; *water", saw: "worry tell", head: "worry head", end: "sad both" });
  talk("l07-to-roleplay-2-t", "@vet o", { start: "scared carry:strayill; *car", when: "worry carry:strayill; *clock", saw: "angry carry:strayill; *car", bite: "shy carry:strayill; *hand", doctor: "doubt hold; *hand", dog: "worry pray; *stray.sad", end: "gentle self; *stray+rocky" });
  talk("l07-to-team-talk-1-t", "@er~stretcher s _n=gown; n sleep", { start: "firm self", comp: "firm reach", allergy: "serious; *band", tired: "serious", switch: "firm reach; *clock", hold: "firm stop; *heartbeat", end: "warm" });
  // ---------- Lesson 8 ----------
  interview("l08-to-interview-human-1", "@quiet S", "sad", [
    ["*question", "0 sad|1 scared|2 doubt"], ["*heart", "0 gentle|1 sad|2 cry"], ["*sign", "0 calm|1 sad|2 think"], ["*phone", "0 calm|1 sad|2 cry"], ["*face-S", "0 tired|1 sad|2 gentle"]]);
  interview("l08-to-interview-vet-1", "@quiet G", "sad carry:oliverill", [
    ["*bowl", "0 gentle carry:oliverill|1 sad carry:oliverill|2 cry carry:oliverill"], ["*sun", "0 gentle carry:oliverill|1 doubt carry:oliverill|2 cry carry:oliverill"], ["*heart", "0 warm carry:oliverill|1 sad carry:oliverill|2 gentle carry:oliverill"], ["*brokenheart", "0 worry carry:oliverill|1 scared carry:oliverill|2 sad carry:oliverill"], ["*people", "0 sad carry:oliverill|1 think carry:oliverill|2 sad carry:oliverill"]]);
  talk("l08-to-roleplay-1-t", "@waiting v", { start: "angry open", tell: "angry up; *clock", sorry: "scared; *face-t", wait: "worry; *clock", calm: "sorry head; *face-t", end: "gentle thanks" });
  talk("l08-to-roleplay-2-t", "@home o", { start: "sad phone", how: "sad phone; *house", miss: "shy phone; *door", tell: "gentle phone; *rocky+sock", story: "laugh phone; *couch+sock", print: "gentle phone; *print", end: "warm phone; *heart" });
  talk("l08-to-team-talk-1-t", "@breakroom~table+cup:520 d", { start: "sad", sit: "tired", heard: "cry eyes; *brokenheart", blame: "sad cheeks; *clock", tired: "tired head", cover: "wow", end: "gentle thanks" });
})(typeof window === "undefined" ? globalThis : window);
