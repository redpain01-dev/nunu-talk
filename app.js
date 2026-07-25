const MODES = {
  advanced: {
    title: 'YEONU Mode', label: 'UPPER LEVEL', icon: '♛',
    description: 'Think deeper, explain your ideas, and lead NUBI through today\'s mystery.',
    heroLine: 'I found a strange clue. What do you think it means?'
  },
  beginner: {
    title: 'JUNU Mode', label: 'STARTER LEVEL', icon: '✦',
    description: 'Build confident sentences with friendly choices and helpful speaking models.',
    heroLine: 'I have a fun question! Can you answer in a whole sentence?'
  },
  coop: {
    title: 'Brothers Mode', label: 'PASS & PLAY', icon: '⚭',
    description: 'Pass the device, speak to your teammate, and win special two-player English games.',
    heroLine: 'Team mission! Describe, listen, guess, and build stories together.'
  }
};

const STORIES = [
  {
    id:'whale', world:'Cloudy Cove', title:'Sky Whale Rescue', category:'mystery', theme:'sky', icon:'🐋', color:'linear-gradient(145deg,#a9e5ff,#72c7ef)', time:'8–10 min',
    summary:'Ask for clues and guide a lost sky whale home.', skills:['Questions','Giving ideas'], game:{title:'Clue Catch',icon:'🔎',gameType:'collect',instruction:'Catch the three clues the whale gave you.',items:['🔴 Red','🔔 Noisy','🗼 Tall','✨ Bright','🌱 Tiny'],correct:[0,2,3],reply:'Clue combo complete! Red, tall, and bright point to the lighthouse.'},
    steps:[
      {type:'speak', deep:true, goal:'Ask for more information', guide:'A sky whale has lost its map. It looks worried. Let’s ask what happened.', task:'Ask the whale what happened.', models:{beginner:'What happened to your map?',advanced:'Could you tell me what happened to your map?',coop:'What happened to your map?'}, easy:'What happened?', followPrompt:'Great question! Now ask where the whale saw the map last.', followModel:'Where did you see it last?', partnerTask:'Ask where the whale saw its map last.', partnerModel:'Where did you see your map last?', reply:'Excellent questions! The whale saw the map near something tall and bright.'},
      {type:'choice', goal:'Use clues to make a choice', guide:'The whale remembers something tall, bright, and red. Where should we look?', task:'Choose the place that matches every clue.', choices:['The red lighthouse','A tiny blue flower','The picnic blanket'], correct:0, model:'I think we should look near the red lighthouse.', reply:'Smart thinking! The lighthouse matches every clue.'},
      {type:'speak', deep:true, goal:'Explain a plan', guide:'We found the map behind the lighthouse! Tell the whale how to get home safely.', task:'Give the whale a helpful plan.', models:{beginner:'Follow the stars and fly home.',advanced:'You should follow the bright stars so you can find your way home safely.',coop:'Follow the stars to get home.'}, easy:'Follow the stars.',followPrompt:'Nice plan! Why are the stars helpful?',followModel:'The stars are helpful because they are bright.',partnerTask:'Add one reason why the plan will work.',partnerModel:'It will work because the stars are bright.',reply:'That plan will work! The whale can follow the stars all the way home.'}
    ]
  },
  {
    id:'dragon', world:'Sizzle Street', title:'Dragon’s Busy Café', category:'funny', theme:'fire', icon:'🐉', color:'linear-gradient(145deg,#ffd894,#f6a26e)', time:'7–9 min',
    summary:'Order a silly lunch and solve a spicy mix-up.', skills:['Polite requests','Food'], game:{title:'Polite Order Stack',icon:'🍕',gameType:'sequence',instruction:'Build the best café conversation in order.',items:['Say hello','Order with “please”','Say thank you'],correct:[0,1,2],reply:'Perfect manners combo! The chef gives your team a golden menu.'},
    steps:[
      {type:'speak', deep:true, goal:'Make a polite request', guide:'Chef Blaze is ready to take your order, but the café is very noisy.',task:'Order one meal politely.',models:{beginner:'Can I have a moon pizza, please?',advanced:'Could I please have a moon pizza with extra cheese?',coop:'Can we have a moon pizza, please?'},easy:'Pizza, please.',followPrompt:'Delicious choice! Ask what comes with your meal.',followModel:'What comes with the pizza?',partnerTask:'Order a drink for the team.',partnerModel:'Can we have two berry shakes, please?',reply:'Order received! But Chef Blaze has brought a very strange plate.'},
      {type:'choice',goal:'Describe and compare food',guide:'This plate is cold, purple, and wiggly. Is it your moon pizza?',task:'Choose the best response.',choices:['No, I ordered a hot, cheesy pizza.','Yes, all pizzas wiggle.','I do not remember.'],correct:0,model:'No, I ordered a hot, cheesy pizza.',reply:'Exactly! You compared the food clearly, so Chef Blaze found the mix-up.'},
      {type:'speak',deep:true,goal:'Solve a problem politely',guide:'The right pizza is ready. Chef Blaze wants to know how to make things better.',task:'Thank the chef and give one kind idea.',models:{beginner:'Thank you! Please check the order next time.',advanced:'Thank you for fixing it. Next time, you could check the order before serving it.',coop:'Thank you for helping us.'},easy:'Thank you for helping.',followPrompt:'Kind and helpful! What did you like about the café?',followModel:'I liked the café because the chef was friendly.',partnerTask:'Say one thing you liked about the café.',partnerModel:'I liked the funny menu.',reply:'Chef Blaze loves your kind idea. You saved lunchtime!'}
    ]
  },
  {
    id:'market', world:'Moon Market', title:'The Vanishing Lantern', category:'mystery', theme:'moon', icon:'🏮', color:'linear-gradient(145deg,#756bd3,#393c80)', time:'9–11 min',
    summary:'Interview shopkeepers and compare mysterious clues.', skills:['Comparisons','Interviews'], game:{title:'Shadow Scanner',icon:'🌙',gameType:'collect',instruction:'Scan only the clues that describe the mystery shadow.',items:['🐘 Huge','🥈 Silver','🐌 Slow','🐭 Small','⚡ Fast'],correct:[1,3,4],reply:'Scanner solved! Small, silver, and fast match the tiny fox.'},
    steps:[
      {type:'speak',deep:true,goal:'Interview someone',guide:'The market’s golden lantern has vanished. The owl shopkeeper saw something move.',task:'Ask the owl what it saw.',models:{beginner:'What did you see?',advanced:'Could you describe what you saw near the lantern?',coop:'What did you see near the lantern?'},easy:'What did you see?',followPrompt:'The owl saw a shadow. Ask how big it was.',followModel:'How big was the shadow?',partnerTask:'Ask what color the shadow was.',partnerModel:'What color was the shadow?',reply:'The shadow was small, silver, and faster than a rabbit.'},
      {type:'choice',goal:'Compare clues',guide:'Three visitors were nearby. Which one matches a small, silver, fast shadow?',task:'Choose the best match.',choices:['A slow brown bear','A tiny silver fox','A tall golden robot'],correct:1,model:'The tiny silver fox matches the clues.',reply:'The tiny silver fox matches all three clues—but it did not steal the lantern.'},
      {type:'speak',deep:true,goal:'Explain a discovery',guide:'The fox found the lantern rolling downhill and kept it safe. Tell the market what really happened.',task:'Explain the mystery in your own words.',models:{beginner:'The lantern rolled away. The fox kept it safe.',advanced:'The fox did not steal the lantern; it found it rolling downhill and kept it safe.',coop:'The lantern rolled away, and the fox found it.'},easy:'The fox found the lantern.',followPrompt:'Good explanation! How should the market thank the fox?',followModel:'They should give the fox a special badge.',partnerTask:'Suggest a way to thank the fox.',partnerModel:'They could give the fox a moon cookie.',reply:'Mystery solved! The fox is now the official Lantern Keeper.'}
    ]
  },
  {
    id:'robot', world:'Gear City', title:'Robot Repair Rush', category:'team', theme:'robot', icon:'🤖', color:'linear-gradient(145deg,#b8ece5,#69bfd0)', time:'8–10 min',
    summary:'Give clear steps to repair a dancing robot.', skills:['Instructions','Sequencing'], game:{title:'Repair Sequence',icon:'⚙️',gameType:'sequence',instruction:'Tap the repair steps in the safest order.',items:['Switch off power','Open the panel','Press reset'],correct:[0,1,2],reply:'Repair sequence locked in! Beep-Boop is ready for the final test.'},
    steps:[
      {type:'speak',deep:true,goal:'Describe a problem',guide:'Beep-Boop can only dance in circles. The mechanic needs a clear description.',task:'Explain what the robot is doing.',models:{beginner:'The robot is spinning in circles.',advanced:'The robot keeps spinning in circles whenever it tries to walk forward.',coop:'It is spinning and cannot walk.'},easy:'It is spinning.',followPrompt:'Helpful! Tell the mechanic when the problem started.',followModel:'It started after the robot fell down.',partnerTask:'Add one more detail about the problem.',partnerModel:'Its left light is blinking red.',reply:'The mechanic understands. We need to check the control panel.'},
      {type:'choice',goal:'Put actions in order',guide:'The repair card says: first switch off the power, next open the panel, then press reset.',task:'What should we do first?',choices:['Press reset','Switch off the power','Open the panel'],correct:1,model:'First, we should switch off the power.',reply:'Correct! Safe repair steps always start by switching off the power.'},
      {type:'speak',deep:true,goal:'Give sequenced instructions',guide:'The power is off and the panel is open. Tell the mechanic the final steps.',task:'Use “next” and “then” to finish the repair.',models:{beginner:'Next, press reset. Then, turn it on.',advanced:'Next, press the blue reset button. Then, close the panel and turn the power on.',coop:'Next, press reset. Then, close the panel.'},easy:'Press reset, then turn it on.',followPrompt:'Clear steps! What do you predict will happen?',followModel:'I think the robot will walk normally again.',partnerTask:'Predict what the robot will do next.',partnerModel:'I think it will dance forward.',reply:'Beep-Boop is fixed—and now it can moonwalk!'}
    ]
  },
  {
    id:'jungle', world:'Beat Jungle', title:'Jungle Talent Show', category:'funny', theme:'jungle', icon:'🦁', color:'linear-gradient(145deg,#9fe1a5,#47b783)', time:'7–9 min',
    summary:'Choose acts, share opinions, and cheer for friends.', skills:['Preferences','Encouragement'], game:{title:'Kind Word Pop',icon:'🎤',gameType:'collect',instruction:'Pop the three phrases that help a nervous performer.',items:['You can do it!','Be perfect!','Try your best!','Give up.','Mistakes are okay!'],correct:[0,2,4],reply:'Kindness power full! Milo feels brave enough to perform.'},
    steps:[
      {type:'speak',deep:true,goal:'Express a preference',guide:'The jungle talent show needs an opening act. We can choose drumming frogs or dancing lions.',task:'Choose an act and explain why.',models:{beginner:'I choose the dancing lions because they are funny.',advanced:'I would choose the dancing lions because their act is energetic and surprising.',coop:'We choose the dancing lions.'},easy:'I choose the lions.',followPrompt:'Fun choice! What music should they use?',followModel:'They should use fast, exciting music.',partnerTask:'Choose music for the act.',partnerModel:'They should dance to fast music.',reply:'The opening act is ready. One little monkey is too nervous to perform.'},
      {type:'choice',goal:'Offer encouragement',guide:'Milo the monkey whispers, “I might make a mistake.” What is the kindest answer?',task:'Choose something encouraging.',choices:['Everyone makes mistakes. Just try your best!','Do not go on stage.','You must be perfect.'],correct:0,model:'Everyone makes mistakes. Just try your best!',reply:'Milo smiles. Your kind words helped him feel brave.'},
      {type:'speak',deep:true,goal:'Give positive feedback',guide:'Milo finishes his banana-juggling act! Tell him what you liked.',task:'Give Milo specific, positive feedback.',models:{beginner:'I liked your funny banana trick!',advanced:'I liked how you kept trying even when one banana fell.',coop:'Your banana trick was funny and brave.'},easy:'Great job, Milo!',followPrompt:'Lovely feedback! What could Milo try next time?',followModel:'Next time, he could add music to his act.',partnerTask:'Give Milo one idea for his next show.',partnerModel:'Next time, you could juggle to music.',reply:'Milo wins the Brave Performer badge—and thanks your team!'}
    ]
  },
  {
    id:'pirate', world:'Rainbow Seas', title:'Pirate Weather Mission', category:'team', theme:'ocean', icon:'🏴‍☠️', color:'linear-gradient(145deg,#8edcf4,#478fc8)', time:'9–11 min',
    summary:'Read the weather and negotiate a safe sailing plan.', skills:['Planning','Negotiating'], game:{title:'Safety Pack Dash',icon:'⛵',gameType:'collect',instruction:'Pack the three things a safe crew needs.',items:['🦺 Life jacket','🍭 Candy mountain','🗺️ Map','🎈 Party balloon','🧭 Compass'],correct:[0,2,4],reply:'Safety pack complete! The crew is ready when the sky clears.'},
    steps:[
      {type:'speak',deep:true,goal:'Talk about weather',guide:'Captain Poppy wants to sail, but dark clouds are gathering over Rainbow Seas.',task:'Describe the weather and give a warning.',models:{beginner:'It is cloudy and windy. We should wait.',advanced:'The clouds are getting darker and the wind is strong, so we should not sail yet.',coop:'It is windy. We should wait.'},easy:'It is windy. Wait!',followPrompt:'Good warning! Ask the captain what the forecast says.',followModel:'What does the weather forecast say?',partnerTask:'Ask when the storm will end.',partnerModel:'When will the storm end?',reply:'The forecast says the storm will end before sunset.'},
      {type:'choice',goal:'Choose a safe plan',guide:'We can sail now, wait in the harbor, or take a tiny rowboat. What is safest?',task:'Choose the safest plan.',choices:['Sail into the storm','Wait in the harbor','Use the tiny rowboat'],correct:1,model:'We should wait in the harbor until the storm passes.',reply:'Safe choice! The crew can use the waiting time to prepare.'},
      {type:'speak',deep:true,goal:'Make and support a plan',guide:'The sky is clearing. Tell the crew what to do before leaving.',task:'Give a two-step sailing plan.',models:{beginner:'First, check the map. Then, pack the food.',advanced:'First, we should check the map and the sails. Then, we can pack supplies and leave before sunset.',coop:'First, check the map. Then, pack supplies.'},easy:'Check the map, then pack.',followPrompt:'Strong plan! Why should the crew check the sails?',followModel:'They should check the sails because the wind was strong.',partnerTask:'Add one safety check.',partnerModel:'We should also check the life jackets.',reply:'The crew is ready. Your careful plan leads them to Treasure Rainbow!'}
    ]
  },
  {
    id:'dino', world:'Time Museum', title:'The Dinosaur Mix-Up', category:'mystery', theme:'dino', icon:'🦖', color:'linear-gradient(145deg,#e8d697,#9fc17b)', time:'8–10 min',
    summary:'Rebuild yesterday’s events to return a baby dinosaur.', skills:['Past tense','Story order'], game:{title:'Time Trail',icon:'⏳',gameType:'sequence',instruction:'Rebuild last night’s events from first to last.',items:['The machine flashed','There was a crash','Footprints appeared'],correct:[0,1,2],reply:'Timeline restored! Now we know how the dinosaur arrived.'},
    steps:[
      {type:'speak',deep:true,goal:'Describe a past event',guide:'A baby dinosaur is hiding in the museum. The guard heard a crash last night.',task:'Ask what happened last night.',models:{beginner:'What happened last night?',advanced:'Can you tell us exactly what happened after the museum closed?',coop:'What did you hear last night?'},easy:'What happened?',followPrompt:'The guard heard a crash. Ask what happened next.',followModel:'What happened after the crash?',partnerTask:'Ask where the sound came from.',partnerModel:'Where did the sound come from?',reply:'After the crash, tiny footprints appeared near the time machine.'},
      {type:'choice',goal:'Order past events',guide:'First the machine flashed, then there was a crash, and finally footprints appeared. What happened second?',task:'Choose the second event.',choices:['Footprints appeared','The machine flashed','There was a crash'],correct:2,model:'The crash happened second.',reply:'That is the correct order. The time machine brought the baby dinosaur here.'},
      {type:'speak',deep:true,goal:'Retell a short story',guide:'The machine is ready. Explain what happened so the dinosaur keeper can help.',task:'Retell the events in order.',models:{beginner:'First, it flashed. Then, it crashed. Finally, the dinosaur came.',advanced:'First, the time machine flashed. Then, there was a crash, and finally the baby dinosaur appeared.',coop:'First it flashed, then it crashed.'},easy:'It flashed, crashed, and opened.',followPrompt:'Clear story! How do you think the dinosaur felt?',followModel:'I think it felt scared because the museum was strange.',partnerTask:'Add the final part of the story.',partnerModel:'Finally, the baby dinosaur hid in the museum.',reply:'The keeper understands the whole story and sends the baby dinosaur safely home.'}
    ]
  },
  {
    id:'space', world:'Star Garden', title:'Seeds on Planet Zing', category:'team', theme:'space', icon:'🪐', color:'linear-gradient(145deg,#514997,#1e255b)', time:'9–12 min',
    summary:'Make predictions and help alien plants grow.', skills:['Predictions','Problem solving'], game:{title:'Plant Power Mixer',icon:'🌱',gameType:'collect',instruction:'Collect the three things the alien seeds need.',items:['💧 Water','🎵 Loud music','☀️ Light','🧊 Cold wind','🌍 Good soil'],correct:[0,2,4],reply:'Plant power at maximum! The seeds are ready to sprout.'},
    steps:[
      {type:'speak',deep:true,goal:'Make a prediction',guide:'Three glowing seeds landed on Planet Zing. No one knows what they will become.',task:'Predict what might grow.',models:{beginner:'I think a giant flower will grow.',advanced:'I predict that a giant glowing flower will grow because the seeds are shining.',coop:'We think a glowing tree will grow.'},easy:'A flower might grow.',followPrompt:'Creative prediction! What will the plant need?',followModel:'It will need water, light, and good soil.',partnerTask:'Say what the plant will need.',partnerModel:'It will need water and light.',reply:'The seeds wiggle when they hear your ideas, but the planet has no rain.'},
      {type:'choice',goal:'Solve a problem',guide:'We have ice crystals, moon dust, and a warm lamp. How can we make water?',task:'Choose the best solution.',choices:['Warm the ice crystals','Pour moon dust on them','Hide them from the lamp'],correct:0,model:'We can warm the ice crystals to make water.',reply:'The warm lamp melts the ice into sparkling water.'},
      {type:'speak',deep:true,goal:'Explain cause and effect',guide:'The seeds have water and light. Tell NUBI what you think will happen next and why.',task:'Make a final prediction with a reason.',models:{beginner:'The plants will grow because they have water.',advanced:'I think the plants will grow quickly because they now have water, light, and warm soil.',coop:'The plants will grow because they have what they need.'},easy:'The plants will grow.',followPrompt:'Good reasoning! What should we name the new plant?',followModel:'We should call it the Star Blossom.',partnerTask:'Choose a name for the plant.',partnerModel:'Let’s call it the Rainbow Star Tree.',reply:'The seeds burst into singing star flowers. Your science saved the garden!'}
    ]
  }
];

const COOP_GAMES = [
  {
    id:'secret',title:'Secret Picture',icon:'🕵️',color:'linear-gradient(145deg,#7260e8,#4d3db8)',time:'6–8 min',summary:'Describe a secret picture. Your teammate listens and guesses.',skill:'Describing & listening',
    rounds:[
      {player:'primary',type:'speak',visual:'🐉🎩',secret:'SECRET: A dragon wearing a red hat',guide:'Only the clue giver can see the secret. Describe it without saying “dragon.”',task:'Give three clues. Do not say the answer!',model:'It is big, green, and it is wearing a red hat.'},
      {player:'partner',type:'choice',visual:'❓',guide:'Listen to your teammate’s clues. What was the secret picture?',task:'Choose the secret picture.',choices:['A bear with blue shoes','A dragon with a red hat','A robot with a green bag'],correct:1,reply:'Great listening! You found the secret picture.'},
      {player:'partner',type:'speak',visual:'🦕🌙',secret:'SECRET: A dinosaur sleeping under the moon',guide:'New secret! Describe it without saying “dinosaur.”',task:'Give three new clues to your teammate.',model:'It is old, green, and sleeping under the moon.'},
      {player:'primary',type:'choice',visual:'❓',guide:'Use the new clues to guess the secret picture.',task:'What did your teammate describe?',choices:['A dinosaur under the moon','A frog on a skateboard','A lion inside a car'],correct:0,reply:'Perfect teamwork! Both secret pictures were solved.'}
    ]
  },
  {
    id:'chain',title:'Story Chain',icon:'📚',color:'linear-gradient(145deg,#ffae75,#ef7c73)',time:'7–9 min',summary:'Build one silly English story by adding a sentence each turn.',skill:'Storytelling & turn-taking',
    rounds:[
      {player:'primary',type:'speak',visual:'🚀🐸',guide:'Start a silly story using the picture.',task:'Begin with “Once upon a time…”',model:'Once upon a time, a frog found a tiny rocket.'},
      {player:'partner',type:'speak',visual:'🌙🧀',guide:'Listen, then add what happened next.',task:'Continue with “Then…”',model:'Then, the frog flew to a moon made of cheese.'},
      {player:'primary',type:'speak',visual:'👾🍕',guide:'Add a funny problem to the story.',task:'Continue with “Suddenly…”',model:'Suddenly, a hungry alien took the frog’s pizza.'},
      {player:'partner',type:'speak',visual:'🎉🏠',guide:'Give the team story a happy ending.',task:'Finish with “In the end…”',model:'In the end, they shared the pizza and flew home together.'}
    ]
  },
  {
    id:'mission',title:'Mission Control',icon:'🛰️',color:'linear-gradient(145deg,#67cfc2,#318fa4)',time:'6–8 min',summary:'One player gives English directions. The other follows the route.',skill:'Directions & careful listening',
    rounds:[
      {player:'primary',type:'speak',visual:'🤖 ➡️ ⭐',secret:'MISSION: Send the robot right, then up to the star.',guide:'You are Mission Control. Give the route without pointing.',task:'Give two directions in English.',model:'Move right two spaces, then go up to the star.'},
      {player:'partner',type:'choice',visual:'🤖❓',guide:'Follow the directions you just heard.',task:'Choose the correct route.',choices:['Right, then up','Left, then down','Up, then left'],correct:0,reply:'Route complete! The robot reached the star.'},
      {player:'partner',type:'speak',visual:'🚀 ⬅️ 🌙',secret:'MISSION: Send the rocket left, then up to the moon.',guide:'Swap jobs. Give your teammate the new route.',task:'Give two clear directions.',model:'Move left one space, then fly up to the moon.'},
      {player:'primary',type:'choice',visual:'🚀❓',guide:'Follow your teammate’s directions.',task:'Which route reaches the moon?',choices:['Down, then right','Left, then up','Right, then down'],correct:1,reply:'Mission accomplished! Both pilots followed the English directions.'}
    ]
  },
  {
    id:'duel',title:'Reason Battle',icon:'⚡',color:'linear-gradient(145deg,#f5cd63,#ef8e58)',time:'7–9 min',summary:'Choose a side, give a reason, and answer your teammate.',skill:'Opinions & reasons',
    rounds:[
      {player:'primary',type:'speak',visual:'🐉 VS 🦕',guide:'Choose which animal would make the better pet.',task:'Choose a side and give one reason.',model:'A dragon would be better because it could fly.'},
      {player:'partner',type:'speak',visual:'💬',guide:'Listen to the first reason. Agree or disagree politely.',task:'Answer your teammate with a different reason.',model:'I disagree because a tiny dinosaur would be easier to feed.'},
      {player:'partner',type:'speak',visual:'🪽 VS 👻',guide:'New battle! Choose flying or becoming invisible.',task:'Pick one power and explain why.',model:'I would choose flying because I could see the whole city.'},
      {player:'primary',type:'speak',visual:'🤝',guide:'Give the final reply. You can agree or choose the other power.',task:'Respond with your own reason.',model:'That is a good idea, but I would be invisible so I could play funny tricks.'}
    ]
  }
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const setupOverlay = $('#setupOverlay');
const appShell = $('#appShell');
const questView = $('#questView');
const coopView = $('#coopView');
const chatDialog = $('#chatDialog');
const completeDialog = $('#completeDialog');
const tutorDrawer = $('#tutorDrawer');
let soundEnabled = true;
let profiles = loadJSON('nunuProfiles', ['YEONU','JUNU']);
let selectedPlayer = localStorage.getItem('nunuPlayer') || 'YEONU';
let selectedPartner = localStorage.getItem('nunuPartner') || 'JUNU';
let selectedMode = localStorage.getItem('nunuMode') || 'advanced';
let progress = normalizeProgress(loadJSON('nunuProgressV2', {xp:180,gems:24,streak:4,storyStars:{}}));
let currentStory = null;
let currentQuestSteps = [];
let stepIndex = 0;
let speechTurn = 0;
let questStars = 0;
let questGems = 0;
let combo = 1;
let recognitionTimer = null;
let storyGamePicks = [];
let currentCoopGame = null;
let coopRoundIndex = 0;
let teamScore = 0;
let completionContext = 'story';
const aiState = {available:false,model:'',history:[],pending:false,storyOnly:false};
let guardianConsent = localStorage.getItem('nunuGuardianConsent') === 'confirmed';
let queuedChatPrompt = '';
let reportLearner = selectedPlayer;
let installPromptEvent = null;
let resetReportTimer = null;
let aiClientId = localStorage.getItem('nunuAiClientId');
if(!aiClientId){
  aiClientId=window.crypto?.randomUUID?.()||`nunu-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  localStorage.setItem('nunuAiClientId',aiClientId);
}

function loadJSON(key, fallback){
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
}
function normalizeProgress(value){
  const source=value&&typeof value==='object'?value:{};
  return {xp:180,gems:24,streak:0,storyStars:{},learnerStats:{},...source,storyStars:source.storyStars||{},learnerStats:source.learnerStats||{}};
}
function emptyLearnerStats(){return {sessionDates:[],events:[],skillCounts:{}}}
function ensureLearnerStats(name){
  const current=progress.learnerStats[name]||{};
  const stats={...emptyLearnerStats(),...current,sessionDates:Array.isArray(current.sessionDates)?current.sessionDates:[],events:Array.isArray(current.events)?current.events:[],skillCounts:current.skillCounts||{}};
  progress.learnerStats[name]=stats;return stats;
}
function localDateKey(date=new Date()){
  const year=date.getFullYear();const month=String(date.getMonth()+1).padStart(2,'0');const day=String(date.getDate()).padStart(2,'0');
  return `${year}-${month}-${day}`;
}
function recordActivity(type,details={},learners=[selectedPlayer]){
  const now=Date.now();const today=localDateKey();
  [...new Set(learners.filter(Boolean))].forEach(name=>{
    const stats=ensureLearnerStats(name);
    if(!stats.sessionDates.includes(today))stats.sessionDates.push(today);
    stats.sessionDates=stats.sessionDates.slice(-90);
    stats.events.push({type,at:now,...details});stats.events=stats.events.slice(-180);
    for(const skill of details.skills||[])stats.skillCounts[skill]=(stats.skillCounts[skill]||0)+1;
  });
  saveState();
}
function markLearningSession(){
  const learners=selectedMode==='coop'?[selectedPlayer,selectedPartner]:[selectedPlayer];
  recordActivity('session',{},learners);
}
function saveState(){
  localStorage.setItem('nunuProfiles',JSON.stringify(profiles));
  localStorage.setItem('nunuPlayer',selectedPlayer);
  localStorage.setItem('nunuPartner',selectedPartner);
  localStorage.setItem('nunuMode',selectedMode);
  localStorage.setItem('nunuProgressV2',JSON.stringify(progress));
}
function safeName(value){ return value.trim().replace(/[<>"'&]/g,'').slice(0,16).toUpperCase(); }
function modelFor(step){ return step.models ? step.models[selectedMode] || step.models.beginner : step.model; }
function activeSpeaker(){ return selectedMode === 'coop' && speechTurn === 1 ? selectedPartner : selectedPlayer; }
function speak(text){
  if(!soundEnabled || !('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(text.replace(/[“”]/g,''));
  voice.lang='en-US'; voice.rate=.88; voice.pitch=1.08;
  voice.onstart=()=>{ if($('#aiStatus')) $('#aiStatus').textContent='SPEAKING'; };
  voice.onend=()=>{ if($('#aiStatus')) $('#aiStatus').textContent='YOUR TURN'; };
  speechSynthesis.speak(voice);
}
function showToast(text){
  const toast=$('#toast'); toast.textContent=text; toast.classList.add('show');
  clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>toast.classList.remove('show'),2300);
}
function canUseLiveAi(){return aiState.available&&guardianConsent&&!aiState.storyOnly&&location.protocol!=='file:'}
function updateAiUi(state='idle'){
  const badge=$('#chatAiStatus');if(!badge)return;
  badge.classList.remove('live','thinking');
  if(state==='thinking'){badge.textContent='THINKING';badge.classList.add('thinking')}
  else if(canUseLiveAi()){badge.textContent='AI LIVE';badge.classList.add('live')}
  else badge.textContent='STORY MODE';
  $('#chatPrivacyNote').textContent=canUseLiveAi()?'AI conversation · Not saved by this app':'Practice conversation · No messages are saved';
}
async function loadAiStatus(){
  if(location.protocol==='file:'){updateAiUi();return}
  try{
    const response=await fetch('/api/ai/status',{headers:{Accept:'application/json'}});
    if(!response.ok)throw new Error('AI status unavailable');
    const status=await response.json();aiState.available=Boolean(status.available);aiState.model=status.model||'';
  }catch{aiState.available=false}
  updateAiUi();
}
async function requestNubiReply(message,{kind='chat',activity='daily English conversation',goal='',history=aiState.history}={}){
  if(!canUseLiveAi())return null;
  const response=await fetch('/api/ai/turn',{
    method:'POST',
    headers:{'Content-Type':'application/json','X-NUNU-Guardian-Consent':'confirmed'},
    body:JSON.stringify({message,kind,activity,goal,history,level:selectedMode,clientId:aiClientId})
  });
  const payload=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(payload.error||'NUBI is unavailable');
  return payload.reply||null;
}
function getLastSevenDays(){
  return Array.from({length:7},(_,index)=>{const date=new Date();date.setHours(12,0,0,0);date.setDate(date.getDate()-(6-index));return {key:localDateKey(date),label:['일','월','화','수','목','금','토'][date.getDay()]}})
}
function renderParentCenter(){
  if(!profiles.includes(reportLearner))reportLearner=selectedPlayer||profiles[0];
  const tabs=$('#parentLearnerTabs');tabs.innerHTML='';
  profiles.forEach(name=>{
    const button=document.createElement('button');button.type='button';button.textContent=name;button.classList.toggle('active',name===reportLearner);
    button.addEventListener('click',()=>{reportLearner=name;renderParentCenter()});tabs.appendChild(button);
  });
  const stats=ensureLearnerStats(reportLearner);const events=stats.events;
  $('#reportSpeaking').textContent=events.filter(event=>event.type==='speaking').length;
  $('#reportStories').textContent=events.filter(event=>event.type==='story').length;
  $('#reportGames').textContent=events.filter(event=>event.type==='miniGame').length;
  $('#reportCoop').textContent=events.filter(event=>event.type==='coop').length;
  const days=getLastSevenDays();const weekly=$('#weeklyChart');weekly.innerHTML='';
  const dayCounts=days.map(day=>events.filter(event=>localDateKey(new Date(event.at))===day.key&&event.type!=='session').length);const max=Math.max(1,...dayCounts);
  days.forEach((day,index)=>{const column=document.createElement('div');const bar=document.createElement('i');bar.style.height=`${Math.max(7,dayCounts[index]/max*100)}%`;bar.title=`${day.key}: ${dayCounts[index]} activities`;const label=document.createElement('small');label.textContent=day.label;column.append(bar,label);weekly.appendChild(column)});
  const weekSessions=days.filter(day=>stats.sessionDates.includes(day.key)).length;$('#reportWeekSessions').textContent=`${weekSessions}일 학습`;
  const strengths=Object.entries(stats.skillCounts).sort((a,b)=>b[1]-a[1]);$('#reportStrength').textContent=strengths.length?`${strengths[0][0]} 표현이 강점이에요`:'첫 모험을 시작해 보세요';
  const completed=new Set(events.filter(event=>event.type==='story').map(event=>event.storyId));const nextStory=STORIES.find(story=>!completed.has(story.id))||STORIES[events.length%STORIES.length];
  $('#reportRecommendation').textContent=events.length?`다음에는 “${nextStory.title}”에서 ${nextStory.skills[0].toLowerCase()} 표현을 연습해 보세요.`:'짧은 이야기 하나를 완료하면 맞춤 추천이 시작됩니다.';
  $('#parentAiStatus').textContent=canUseLiveAi()?'AI 대화 사용 중':guardianConsent?'동의됨 · 서버 연결 대기':'스토리 모드';
  $('#manageAiConsent').textContent=guardianConsent?'AI 동의 철회':'동의 검토';
  const installButton=$('#installAppButton');installButton.disabled=!installPromptEvent;installButton.textContent=installPromptEvent?'앱 설치':'브라우저 메뉴에서 설치';
}
function openParentCenter(){
  reportLearner=profiles.includes(selectedPlayer)?selectedPlayer:profiles[0];renderParentCenter();$('#parentCenterDialog').showModal();
}

function renderProfileChips(){
  const render=(container,partner=false)=>{
    container.innerHTML='';
    profiles.filter(name=>!partner || name!==selectedPlayer).forEach(name=>{
      const button=document.createElement('button'); button.type='button'; button.className='profile-chip';
      if((partner?selectedPartner:selectedPlayer)===name) button.classList.add('selected');
      const avatar=document.createElement('i'); avatar.textContent=name.charAt(0);
      const label=document.createElement('span'); label.textContent=name;
      button.append(avatar,label);
      button.addEventListener('click',()=>{
        if(partner) selectedPartner=name;
        else { selectedPlayer=name; if(selectedPartner===name) selectedPartner=profiles.find(item=>item!==name)||''; }
        renderProfileChips(); updateStartButton();
      });
      container.appendChild(button);
    });
  };
  render($('#profileChips')); render($('#partnerChips'),true);
}
function selectMode(mode){
  selectedMode=mode;
  $$('.mode-card').forEach(card=>card.classList.toggle('selected',card.dataset.mode===mode));
  $('#partnerBlock').hidden=mode!=='coop';
  renderProfileChips(); updateStartButton();
}
function updateStartButton(){ $('#enterApp').disabled=!selectedPlayer||!selectedMode||(selectedMode==='coop'&&(!selectedPartner||selectedPartner===selectedPlayer)); }
function openSetup(){
  setupOverlay.hidden=false; setupOverlay.classList.remove('closing'); appShell.setAttribute('aria-hidden','true');
  renderProfileChips(); selectMode(selectedMode); window.scrollTo(0,0);
}
function enterApp(){
  if($('#enterApp').disabled) return;
  saveState();markLearningSession();setupOverlay.classList.add('closing');
  setTimeout(()=>{setupOverlay.hidden=true;setupOverlay.classList.remove('closing');},430);
  appShell.setAttribute('aria-hidden','false'); updateHome();
}
function updateHome(){
  const mode=MODES[selectedMode];
  const playerLabel=selectedMode==='coop'?`${selectedPlayer} + ${selectedPartner}`:selectedPlayer;
  $('#headerAvatar').textContent=selectedPlayer.charAt(0); $('#headerPlayer').textContent=playerLabel;
  $('#headerMode').textContent=mode.title; $('#modeBadge').textContent=`${mode.icon} ${mode.title.toUpperCase()} · ${mode.label}`;
  $('#heroDescription').textContent=mode.description; $('#heroNubiLine').textContent=`“${mode.heroLine}”`;
  $('#streakStat').textContent=progress.streak; $('#gemStat').textContent=progress.gems; $('#xpStat').textContent=progress.xp;
  $('#xpProgress').style.width=`${Math.min(100,(progress.xp%300)/3)}%`; $('#nextLevelCopy').textContent=`${progress.xp%300} / 300 XP`;
  const totalStars=Object.values(progress.storyStars).reduce((sum,value)=>sum+value,0);
  $('#starRewardProgress').style.width=`${Math.min(100,totalStars/30*100)}%`;
  const isCoop=selectedMode==='coop';
  $('#soloCatalog').hidden=isCoop; $('#coopArcade').hidden=!isCoop; $('#dailySection').hidden=isCoop;
  $('.hero-copy h2').innerHTML=isCoop?'Talk together.<br><em>Win together.</em>':'Speak up.<br><em>Change the story.</em>';
  $('#playRecommended').innerHTML=isCoop?'<span>▶</span>Play Co-op Game':'<span>▶</span>Play Today’s Quest';
  $('.quest-label small').textContent=isCoop?'2-PLAYER PICK':'TODAY’S QUEST';$('.quest-label strong').textContent=isCoop?'Secret Picture':'Sky Whale Rescue';$('.quest-label span').textContent=isCoop?'Co-op Talk Arcade':'Conversation mystery';
  if(isCoop) renderCoopGames(); else renderStories('all');
}

function renderStories(filter='all'){
  const grid=$('#storyGrid'); grid.innerHTML='';
  STORIES.filter(story=>filter==='all'||story.category===filter).forEach((story,index)=>{
    const stars=progress.storyStars[story.id]||0;
    const article=document.createElement('article'); article.className='story-card';
    article.innerHTML=`<div class="story-art" style="--art-bg:${story.color}"><span class="story-status">${index===0?'NUBI\'S PICK':story.category.toUpperCase()}</span><span class="story-stars">${stars?'★'.repeat(stars):'☆☆☆'}</span><span class="story-icon">${story.icon}</span><span class="game-stamp">${story.game.icon} ${story.game.title}</span></div><div class="story-body"><div class="story-meta"><span>${story.world.toUpperCase()}</span><span>${story.time}</span></div><h3>${story.title}</h3><p>${story.summary}</p><div class="skill-row">${story.skills.map(skill=>`<span>${skill}</span>`).join('')}<span>Mini-game</span></div><button class="play-story" type="button"><span>${stars?'Play again':'Start story'}</span><i>▶</i></button></div>`;
    article.querySelector('.play-story').addEventListener('click',()=>startQuest(story.id)); grid.appendChild(article);
  });
}

function renderCoopGames(){
  const grid=$('#coopGameGrid'); grid.innerHTML='';
  COOP_GAMES.forEach((game,index)=>{
    const card=document.createElement('article'); card.className='coop-game-card'; card.style.setProperty('--coop-color',game.color);
    card.innerHTML=`<div class="coop-card-art"><span>${game.icon}</span><i>${index+1}</i></div><div><small>2 PLAYERS · ${game.time}</small><h3>${game.title}</h3><p>${game.summary}</p><strong>${game.skill}</strong><button type="button">Play together <span>→</span></button></div>`;
    card.querySelector('button').addEventListener('click',()=>startCoopGame(game.id)); grid.appendChild(card);
  });
}

function buildQuestSteps(story){
  const game={type:'game',goal:'Use English to complete a mini-game',guide:`Bonus game unlocked: ${story.game.title}! Say each choice aloud, then tap it.`,task:story.game.instruction,model:'Say each item before you tap it.',...story.game};
  return [story.steps[0],story.steps[1],game,story.steps[2]];
}

function startQuest(storyId){
  currentStory=STORIES.find(story=>story.id===storyId)||STORIES[0]; currentQuestSteps=buildQuestSteps(currentStory); stepIndex=0; speechTurn=0; questStars=0; questGems=0; combo=1; completionContext='story';
  appShell.hidden=true; questView.hidden=false; document.body.style.paddingBottom='0';
  $('#questTitle').textContent=currentStory.title; $('#questWorld').textContent=currentStory.world.toUpperCase();
  $('#questScene').className=`quest-scene theme-${currentStory.theme}`; $('#sceneEmoji').textContent=currentStory.icon;
  $('#questStars').textContent='0'; $('#questGems').textContent='0'; $('#comboBadge').textContent='x1';
  window.scrollTo(0,0); renderStep();
}
function renderStep(){
  const step=currentQuestSteps[stepIndex]; speechTurn=0;
  $('#questStepLabel').textContent=`SCENE ${stepIndex+1} OF ${currentQuestSteps.length}`;
  $('#questProgress').style.width=`${12+(stepIndex/currentQuestSteps.length)*78}%`;
  $('#aiLine').textContent=step.guide; $('#turnTask').textContent=step.task; $('#currentSpeaker').textContent=activeSpeaker();
  $('#tutorGoal').textContent=step.goal; $('#heardLine').hidden=true; $('#continueQuest').hidden=true;
  $('#choiceArea').hidden=step.type!=='choice'; $('#speechArea').hidden=step.type!=='speak'; $('#storyGameArea').hidden=step.type!=='game'; $('#quickReplies').innerHTML='';
  const model=step.type==='game'?'Say each item before you tap it.':modelFor(step); setModelLine(model); $('#tutorModel').textContent=`Say: “${model}”`;
  if(step.type==='choice') renderChoices(step); else if(step.type==='game') renderStoryGame(step); else renderQuickReplies(step);
  $('#aiBubble').classList.add('thinking'); setTimeout(()=>$('#aiBubble').classList.remove('thinking'),900);
  speak(step.guide);
}

function renderStoryGame(step){
  storyGamePicks=[]; const area=$('#storyGameArea'); area.innerHTML=`<div class="mini-game-head"><span>${step.icon}</span><div><small>BONUS MINI-GAME</small><strong>${step.title}</strong></div><b id="gameCounter">0 / ${step.correct.length}</b></div><p>${step.instruction}</p><div id="gameItems" class="game-items"></div><small id="gameFeedback">Say the words aloud as you play.</small>`;
  const items=$('#gameItems');
  step.items.forEach((item,index)=>{
    const button=document.createElement('button'); button.type='button'; button.textContent=item;
    button.addEventListener('click',()=>handleStoryGamePick(step,index,button)); items.appendChild(button);
  });
}
function handleStoryGamePick(step,index,button){
  if(button.disabled)return; speak(button.textContent);
  if(step.gameType==='collect'){
    if(!step.correct.includes(index)){button.classList.add('miss');setTimeout(()=>button.classList.remove('miss'),350);$('#gameFeedback').textContent='Not this one—say the clue and try again!';combo=1;$('#comboBadge').textContent='x1';return;}
    if(!storyGamePicks.includes(index)){storyGamePicks.push(index);button.classList.add('hit');button.disabled=true;}
  }else{
    const expected=step.correct[storyGamePicks.length];
    if(index!==expected){storyGamePicks=[];$$('#gameItems button').forEach(item=>{item.disabled=false;item.classList.remove('hit');item.removeAttribute('data-order')});button.classList.add('miss');$('#gameFeedback').textContent='Sequence reset! Say “first, next, then” and try again.';combo=1;$('#comboBadge').textContent='x1';return;}
    storyGamePicks.push(index);button.classList.add('hit');button.disabled=true;button.dataset.order=storyGamePicks.length;
  }
  $('#gameCounter').textContent=`${storyGamePicks.length} / ${step.correct.length}`;$('#gameFeedback').textContent='Great! Keep the English combo going.';
  if(storyGamePicks.length===step.correct.length){$$('#gameItems button').forEach(item=>item.disabled=true);recordActivity('miniGame',{storyId:currentStory.id,title:step.title});awardTurn();aiReply(step.reply);$('#gameFeedback').textContent='★ Mini-game complete!';$('#continueQuest').hidden=false;}
}
function setModelLine(text){ $('#modelLine strong').textContent=`“${text}”`; }
function renderQuickReplies(step){
  const replies=[modelFor(step)]; if(step.easy&&step.easy!==replies[0]) replies.push(step.easy);
  replies.forEach((reply,index)=>{
    const button=document.createElement('button');button.type='button';button.textContent=index?'Try an easier line':'Use this line';
    button.addEventListener('click',()=>acceptSpeech(reply,false));$('#quickReplies').appendChild(button);
  });
}
function renderChoices(step){
  const area=$('#choiceArea');area.innerHTML='';
  step.choices.forEach((choice,index)=>{
    const button=document.createElement('button');button.type='button';button.textContent=choice;
    button.addEventListener('click',()=>{
      if(index!==step.correct){
        $('#aiLine').textContent='Good try! Look at every clue and compare again.'; speak('Good try! Look at every clue and compare again.');
        button.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(0)'}],{duration:280}); return;
      }
      area.querySelectorAll('button').forEach(item=>item.disabled=true);button.classList.add('selected');
      setModelLine(step.model); $('#heardLine').hidden=false; $('#heardLine').innerHTML=`<span>SMART CHOICE</span> · “${step.model}”`;
      awardTurn(); aiReply(step.reply); $('#continueQuest').hidden=false;
    }); area.appendChild(button);
  });
}
function listenForSpeech(callback,preferredFallback=''){
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  const activeStep=currentQuestSteps[stepIndex];
  const fallback=preferredFallback||(activeStep && activeStep.type==='speak' ? modelFor(activeStep) : 'I had a fun day today.');
  if(!Recognition){ recognitionTimer=setTimeout(()=>callback(fallback),1400); return; }
  const recognition=new Recognition(); recognition.lang='en-US'; recognition.interimResults=false; recognition.maxAlternatives=1;
  let finished=false;
  const finish=text=>{if(finished)return;finished=true;clearTimeout(recognitionTimer);callback(text||fallback);};
  recognition.onresult=event=>finish(event.results[0][0].transcript); recognition.onerror=()=>finish(fallback); recognition.onend=()=>finish(fallback);
  try{recognition.start();recognitionTimer=setTimeout(()=>{try{recognition.stop()}catch{finish(fallback)}},5200)}catch{finish(fallback)}
}
function beginMic(){
  const button=$('#micButton');if(button.classList.contains('listening'))return;
  button.classList.add('listening');$('#micLabel').textContent='Listening...';$('#micHelp').textContent=`${activeSpeaker()}, take your time.`;
  listenForSpeech(text=>{button.classList.remove('listening');$('#micLabel').textContent='Great speaking!';$('#micHelp').textContent='NUBI heard your idea.';acceptSpeech(text,true);});
}
function acceptSpeech(words,spoken=true){
  const step=currentQuestSteps[stepIndex];
  $('#heardLine').hidden=false;$('#heardLine').innerHTML=`<span>${activeSpeaker()} SAID</span> · “${words}”`;
  if(spoken)recordActivity('speaking',{activity:currentStory?.id||'quest'});
  awardTurn();
  if(selectedMode==='advanced'&&step.deep&&speechTurn===0){
    speechTurn=1;$('#aiLine').textContent=`Interesting, ${selectedPlayer}! ${step.followPrompt}`;
    $('#turnTask').textContent=step.followPrompt;setModelLine(step.followModel);$('#tutorModel').textContent=`Say: “${step.followModel}”`;
    $('#heardLine').hidden=true;$('#micLabel').textContent='Add one more idea';$('#micHelp').textContent='NUBI wants to know more.';
    $('#quickReplies').innerHTML='';const quick=document.createElement('button');quick.type='button';quick.textContent='Try NUBI’s idea';quick.addEventListener('click',()=>acceptSpeech(step.followModel,false));$('#quickReplies').appendChild(quick);
    speak($('#aiLine').textContent);return;
  }
  $('#quickReplies').innerHTML='';completeSpeechTurn(words,step);
}
function aiReply(text){ $('#aiLine').textContent=text;$('#aiStatus').textContent='GREAT IDEA';speak(text); }
async function completeSpeechTurn(words,step){
  if(!canUseLiveAi()){aiReply(step.reply);$('#continueQuest').hidden=false;return}
  const activeIndex=stepIndex;
  $('#aiLine').textContent='I’m thinking about your English idea...';$('#aiStatus').textContent='THINKING';$('#aiBubble').classList.add('thinking');
  try{
    const reply=await requestNubiReply(words,{kind:'quest',activity:currentStory?.title||'story quest',goal:step.goal,history:[]});
    if(stepIndex!==activeIndex||questView.hidden)return;
    aiReply(reply||step.reply);
  }catch{
    if(stepIndex!==activeIndex||questView.hidden)return;
    aiReply(step.reply);showToast('NUBI switched to safe story mode.');
  }finally{
    $('#aiBubble').classList.remove('thinking');
    if(stepIndex===activeIndex&&!questView.hidden)$('#continueQuest').hidden=false;
  }
}
function awardTurn(){
  questGems+=1;combo=Math.min(5,combo+1);questStars=Math.min(3,Math.ceil((stepIndex+1)/currentQuestSteps.length*3));
  $('#questGems').textContent=questGems;$('#questStars').textContent=questStars;$('#comboBadge').textContent=`x${combo}`;
  $('#comboBadge').classList.add('pop');setTimeout(()=>$('#comboBadge').classList.remove('pop'),320);
  const burst=$('#rewardBurst');burst.classList.remove('burst');void burst.offsetWidth;burst.classList.add('burst');
}
function nextStep(){
  if(stepIndex<currentQuestSteps.length-1){stepIndex++;renderStep();}
  else completeQuest();
}
function completeQuest(){
  $('#questProgress').style.width='100%';progress.xp+=50;progress.gems+=2;progress.storyStars[currentStory.id]=Math.max(progress.storyStars[currentStory.id]||0,3);recordActivity('story',{storyId:currentStory.id,title:currentStory.title,skills:currentStory.skills});
  $('#completeTitle').textContent=`Amazing speaking, ${selectedPlayer}!`;
  $('#completeCopy').textContent=`You completed ${currentStory.title} and used ${currentStory.skills.join(' and ').toLowerCase()}.`;
  completeDialog.showModal();
}
function finishQuest(){
  completeDialog.close();questView.hidden=true;coopView.hidden=true;appShell.hidden=false;document.body.style.paddingBottom='';updateHome();window.scrollTo({top:$('#adventures').offsetTop-80,behavior:'smooth'});showToast(completionContext==='coop'?'★ Team game complete — co-op rewards added!':'★ Story complete — rewards added!');
}
function exitCurrentQuest(){questView.hidden=true;appShell.hidden=false;document.body.style.paddingBottom='';window.speechSynthesis?.cancel();window.scrollTo(0,0)}

function coopPlayer(round){return round.player==='partner'?selectedPartner:selectedPlayer}
function startCoopGame(gameId){
  currentCoopGame=COOP_GAMES.find(game=>game.id===gameId)||COOP_GAMES[0];coopRoundIndex=0;teamScore=0;completionContext='coop';
  appShell.hidden=true;coopView.hidden=false;document.body.style.paddingBottom='0';
  $('#coopGameTitle').textContent=currentCoopGame.title;$('#teamScore').textContent='0';
  $('#coopNameA').textContent=selectedPlayer;$('#coopAvatarA').textContent=selectedPlayer.charAt(0);$('#coopNameB').textContent=selectedPartner;$('#coopAvatarB').textContent=selectedPartner.charAt(0);
  prepareCoopRound();window.scrollTo(0,0);
}
function prepareCoopRound(){
  const round=currentCoopGame.rounds[coopRoundIndex];const player=coopPlayer(round);
  $('#passPlayer').textContent=player;$('#passMessage').textContent=round.secret?'Only this player should look at the secret picture.':'Pass the device, then listen to NUBI.';
  $('#passScreen').hidden=false;$('#coopVisual').textContent='🎁';
}
function renderCoopRound(){
  const round=currentCoopGame.rounds[coopRoundIndex];const player=coopPlayer(round);
  $('#coopRoundLabel').textContent=`ROUND ${coopRoundIndex+1} OF ${currentCoopGame.rounds.length}`;$('#coopRoundProgress').style.width=`${(coopRoundIndex+1)/currentCoopGame.rounds.length*100}%`;
  $('#coopAiLine').textContent=round.guide;$('#coopTask').textContent=`${player}: ${round.task}`;$('#coopVisual').textContent=round.visual;$('#coopModel').textContent=`Try: “${round.model||'Listen carefully and choose.'}”`;
  $('#coopSecret').hidden=!round.secret;$('#coopSecret').textContent=round.secret||'';$('#coopChoices').hidden=round.type!=='choice';$('#coopMic').hidden=round.type!=='speak';$('#coopContinue').hidden=true;
  $('#coopUseModel').hidden=round.type!=='speak';
  $('#coopChoices').innerHTML='';
  if(round.type==='choice'){
    round.choices.forEach((choice,index)=>{const button=document.createElement('button');button.type='button';button.textContent=choice;button.addEventListener('click',()=>handleCoopChoice(round,index,button));$('#coopChoices').appendChild(button)});
  }
  speak(round.guide);
}
function addTeamPower(points=10){
  teamScore+=points;$('#teamScore').textContent=teamScore;const filled=Math.min(5,Math.ceil(teamScore/16));$('#englishPower').textContent='●'.repeat(filled)+'○'.repeat(5-filled);
}
function handleCoopChoice(round,index,button){
  if(index!==round.correct){button.classList.add('wrong');setTimeout(()=>button.classList.remove('wrong'),350);$('#coopAiLine').textContent='Talk about the clues together and try one more time.';speak($('#coopAiLine').textContent);return;}
  $$('#coopChoices button').forEach(item=>item.disabled=true);button.classList.add('correct');addTeamPower(12);$('#coopAiLine').textContent=round.reply||'Great listening and teamwork!';$('#coopContinue').hidden=false;speak($('#coopAiLine').textContent);
}
function beginCoopMic(){
  const round=currentCoopGame.rounds[coopRoundIndex];const button=$('#coopMic');if(button.classList.contains('listening'))return;
  button.classList.add('listening');button.textContent='● Listening...';
  listenForSpeech(text=>{button.classList.remove('listening');button.textContent='✓ English turn complete';button.disabled=true;recordActivity('speaking',{activity:currentCoopGame.id},[coopPlayer(round)]);addTeamPower(10);$('#coopAiLine').textContent=`Nice speaking, ${coopPlayer(round)}! I heard: “${text}”`;$('#coopContinue').hidden=false;speak($('#coopAiLine').textContent)},round.model);
}
function acceptCoopModelLine(){
  const round=currentCoopGame.rounds[coopRoundIndex];const button=$('#coopMic');const text=round.model;
  button.classList.remove('listening');button.textContent='Model line used';button.disabled=true;$('#coopUseModel').hidden=true;addTeamPower(8);
  $('#coopAiLine').textContent=`Nice practice, ${coopPlayer(round)}! Now try saying it again without help.`;$('#coopContinue').hidden=false;speak($('#coopAiLine').textContent);
}
function nextCoopRound(){
  if(coopRoundIndex<currentCoopGame.rounds.length-1){coopRoundIndex++;$('#coopMic').disabled=false;$('#coopMic').textContent='● Speak now';prepareCoopRound();}
  else completeCoopGame();
}
function completeCoopGame(){
  progress.xp+=60;progress.gems+=3;recordActivity('coop',{gameId:currentCoopGame.id,title:currentCoopGame.title,skills:[currentCoopGame.skill]},[selectedPlayer,selectedPartner]);$('#completeTitle').textContent=`Team win: ${selectedPlayer} & ${selectedPartner}!`;$('#completeCopy').textContent=`You completed ${currentCoopGame.title} by speaking and listening to each other in English.`;completeDialog.showModal();
}
function exitCoopGame(){coopView.hidden=true;appShell.hidden=false;document.body.style.paddingBottom='';window.speechSynthesis?.cancel();updateHome();window.scrollTo(0,0)}

function openTutor(){tutorDrawer.classList.add('open');tutorDrawer.setAttribute('aria-hidden','false')}
function closeTutor(){tutorDrawer.classList.remove('open');tutorDrawer.setAttribute('aria-hidden','true')}
function simplifyCurrentLine(){
  const step=currentQuestSteps[stepIndex];const easier=step.easy||(modelFor(step)||'Say each item aloud.').split(' ').slice(0,5).join(' ');setModelLine(easier);$('#tutorModel').textContent=`Say: “${easier}”`;showToast('A shorter speaking model is ready.');
}

function addChatMessage(text,user=false){
  const message=document.createElement('p');message.className=user?'user-message':'nubi-message';message.textContent=text;$('#chatMessages').appendChild(message);$('#chatMessages').scrollTop=$('#chatMessages').scrollHeight;return message;
}
function fallbackChatReply(){
  return selectedMode==='advanced'?'That sounds interesting! Why was that part special to you?':selectedMode==='coop'?`What would your teammate add to that story?`:'That sounds fun! What happened next?';
}
function setChatBusy(busy){
  aiState.pending=busy;$('#chatMic').disabled=busy;$$('.chat-suggestion').forEach(button=>button.disabled=busy);
}
async function respondInChat(userText){
  if(aiState.pending)return;
  addChatMessage(userText,true);recordActivity('conversation',{activity:'nubi-chat'});speak(userText);
  const fallback=fallbackChatReply();
  if(!canUseLiveAi()){
    setChatBusy(true);setTimeout(()=>{addChatMessage(fallback);speak(fallback);setChatBusy(false)},420);return;
  }
  setChatBusy(true);updateAiUi('thinking');const typing=addChatMessage('•••');typing.classList.add('typing');
  try{
    const response=await requestNubiReply(userText);
    typing.remove();addChatMessage(response||fallback);speak(response||fallback);
    aiState.history.push({role:'user',text:userText},{role:'assistant',text:response||fallback});aiState.history=aiState.history.slice(-6);
  }catch{
    typing.remove();addChatMessage(fallback);speak(fallback);showToast('NUBI switched to safe story mode.');
  }finally{setChatBusy(false);updateAiUi()}
}
function openNubiChat(prompt=''){
  if(aiState.available&&!guardianConsent&&!aiState.storyOnly){
    queuedChatPrompt=prompt;$('#guardianConsentDialog').showModal();return;
  }
  chatDialog.showModal();if(prompt)respondInChat(prompt);
}

// Setup interactions
$('#addProfileForm').addEventListener('submit',event=>{event.preventDefault();const name=safeName($('#newProfileName').value);if(!name)return;if(!profiles.includes(name))profiles.push(name);selectedPlayer=name;if(selectedPartner===name)selectedPartner=profiles.find(item=>item!==name)||'';$('#newProfileName').value='';saveState();renderProfileChips();updateStartButton()});
$$('.mode-card').forEach(card=>card.addEventListener('click',()=>selectMode(card.dataset.mode)));
$('#enterApp').addEventListener('click',enterApp);$('#switchPlayer').addEventListener('click',openSetup);$('#mobileProfile').addEventListener('click',openSetup);
$('#openKoreanHelp').addEventListener('click',()=>$('#koreanHelpDialog').showModal());$('#closeKoreanHelp').addEventListener('click',()=>$('#koreanHelpDialog').close());$('#gotKoreanHelp').addEventListener('click',()=>$('#koreanHelpDialog').close());
$('#openParentCenter').addEventListener('click',openParentCenter);$('#closeParentCenter').addEventListener('click',()=>$('#parentCenterDialog').close());
$('#openParentFromHelp').addEventListener('click',()=>{$('#koreanHelpDialog').close();openParentCenter()});
$('#manageAiConsent').addEventListener('click',()=>{
  if(guardianConsent){
    guardianConsent=false;aiState.storyOnly=false;localStorage.removeItem('nunuGuardianConsent');updateAiUi();renderParentCenter();showToast('AI consent removed. Story mode is active.');
  }else{
    $('#parentCenterDialog').close();$('#guardianConsentCheck').checked=false;$('#enableAiConversation').disabled=true;$('#guardianConsentDialog').showModal();
  }
});
$('#resetLearnerReport').addEventListener('click',event=>{
  const button=event.currentTarget;
  if(button.dataset.confirming!=='true'){
    button.dataset.confirming='true';button.textContent='한 번 더 누르면 초기화됩니다';
    clearTimeout(resetReportTimer);resetReportTimer=setTimeout(()=>{button.dataset.confirming='false';button.textContent='선택한 아이의 리포트 초기화'},3500);return;
  }
  clearTimeout(resetReportTimer);delete progress.learnerStats[reportLearner];saveState();button.dataset.confirming='false';button.textContent='선택한 아이의 리포트 초기화';renderParentCenter();showToast(`${reportLearner} report was reset.`);
});
$('#installAppButton').addEventListener('click',async()=>{
  if(!installPromptEvent)return;installPromptEvent.prompt();await installPromptEvent.userChoice.catch(()=>null);installPromptEvent=null;renderParentCenter();
});
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPromptEvent=event;if($('#parentCenterDialog').open)renderParentCenter()});
window.addEventListener('appinstalled',()=>{installPromptEvent=null;if($('#parentCenterDialog').open)renderParentCenter();showToast('NUNU Talk installed!')});

// Home interactions
$$('[data-target]').forEach(button=>button.addEventListener('click',()=>{const target=$(`#${button.dataset.target}`);target?.scrollIntoView({behavior:'smooth'});$$('.nav-button').forEach(item=>item.classList.toggle('active',item===button))}));
$$('.filter-button').forEach(button=>button.addEventListener('click',()=>{$$('.filter-button').forEach(item=>item.classList.remove('active'));button.classList.add('active');renderStories(button.dataset.filter)}));
$('#playRecommended').addEventListener('click',()=>selectedMode==='coop'?startCoopGame('secret'):startQuest('whale'));
$('#soundToggle').addEventListener('click',()=>{soundEnabled=!soundEnabled;$('#soundToggle').classList.toggle('on',soundEnabled);$('#soundToggle').setAttribute('aria-pressed',String(soundEnabled));$('#soundToggle').setAttribute('aria-label',soundEnabled?'Turn sound off':'Turn sound on');if(soundEnabled)speak('Sound on!')});
$$('[data-speak-target]').forEach(button=>button.addEventListener('click',()=>speak($(`#${button.dataset.speakTarget}`).textContent)));
$$('[data-daily]').forEach(button=>button.addEventListener('click',()=>{$$('[data-daily]').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');openNubiChat(button.dataset.daily)}));

// Quest interactions
$('#exitQuest').addEventListener('click',exitCurrentQuest);$('#micButton').addEventListener('click',beginMic);$('#continueQuest').addEventListener('click',nextStep);$('#replayAi').addEventListener('click',()=>speak($('#aiLine').textContent));$('#hearModel').addEventListener('click',()=>speak($('#modelLine strong').textContent));
$('#tutorButton').addEventListener('click',openTutor);$('#closeTutor').addEventListener('click',closeTutor);$('#simplifyLine').addEventListener('click',simplifyCurrentLine);$('#playTutorModel').addEventListener('click',()=>speak($('#tutorModel').textContent.replace('Say: ','')));$('#finishQuest').addEventListener('click',finishQuest);

// Dedicated two-player co-op arcade
$('#exitCoop').addEventListener('click',exitCoopGame);$('#playerReady').addEventListener('click',()=>{$('#passScreen').hidden=true;renderCoopRound()});$('#coopMic').addEventListener('click',beginCoopMic);$('#coopContinue').addEventListener('click',nextCoopRound);$('#replayCoopAi').addEventListener('click',()=>speak($('#coopAiLine').textContent));
$('#coopUseModel').addEventListener('click',acceptCoopModelLine);

// Quick AI chat
$('#talkToNubi').addEventListener('click',()=>openNubiChat());$('#closeChat').addEventListener('click',()=>chatDialog.close());$$('.chat-suggestion').forEach(button=>button.addEventListener('click',()=>respondInChat(button.dataset.chat)));
$('#chatMic').addEventListener('click',()=>{const button=$('#chatMic');button.textContent='● Listening...';listenForSpeech(text=>{button.textContent='● Speak';respondInChat(text)})});
$('#guardianConsentCheck').addEventListener('change',event=>{$('#enableAiConversation').disabled=!event.target.checked});
$('#closeGuardianConsent').addEventListener('click',()=>{$('#guardianConsentDialog').close();queuedChatPrompt=''});
$('#enableAiConversation').addEventListener('click',()=>{
  guardianConsent=true;aiState.storyOnly=false;localStorage.setItem('nunuGuardianConsent','confirmed');$('#guardianConsentDialog').close();updateAiUi();
  const prompt=queuedChatPrompt;queuedChatPrompt='';chatDialog.showModal();if(prompt)respondInChat(prompt);
});
$('#keepStoryConversation').addEventListener('click',()=>{
  aiState.storyOnly=true;$('#guardianConsentDialog').close();updateAiUi();
  const prompt=queuedChatPrompt;queuedChatPrompt='';chatDialog.showModal();if(prompt)respondInChat(prompt);
});

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!questView.hidden)closeTutor()});
renderProfileChips();selectMode(selectedMode);updateStartButton();
loadAiStatus();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('/service-worker.js').catch(()=>{}));

// Useful preview routes for local review.
const previewParams=new URLSearchParams(location.search);
if(MODES[previewParams.get('mode')]) selectMode(previewParams.get('mode'));
const preview=previewParams.get('view');
if(preview==='home')enterApp();
if(preview==='coophome'){selectMode('coop');enterApp()}
if(preview==='quest'){selectMode('advanced');enterApp();setTimeout(()=>startQuest('whale'),470)}
if(preview==='tutor'){selectMode('advanced');enterApp();setTimeout(()=>{startQuest('whale');openTutor()},470)}
if(preview==='choice'){
  selectMode('advanced');enterApp();
  setTimeout(()=>startQuest('whale'),470);
  setTimeout(()=>$('#quickReplies button')?.click(),800);
  setTimeout(()=>$('#quickReplies button')?.click(),1050);
  setTimeout(()=>$('#continueQuest')?.click(),1300);
}
if(preview==='coop'){
  selectMode('coop'); enterApp();
  setTimeout(()=>startCoopGame('secret'),470);
  setTimeout(()=>$('#playerReady')?.click(),800);
}
if(preview==='coopguess'){
  selectMode('coop');enterApp();
  setTimeout(()=>startCoopGame('secret'),470);
  setTimeout(()=>$('#playerReady')?.click(),700);
  setTimeout(()=>$('#coopUseModel')?.click(),900);
  setTimeout(()=>$('#coopContinue')?.click(),1100);
  setTimeout(()=>$('#playerReady')?.click(),1300);
}
if(preview==='minigame'){
  selectMode('advanced');enterApp();setTimeout(()=>startQuest('whale'),470);
  setTimeout(()=>$('#quickReplies button')?.click(),750);setTimeout(()=>$('#quickReplies button')?.click(),950);setTimeout(()=>$('#continueQuest')?.click(),1150);
  setTimeout(()=>$('#choiceArea button')?.click(),1350);setTimeout(()=>$('#continueQuest')?.click(),1550);
}
if(preview==='help') $('#koreanHelpDialog').showModal();
if(preview==='consent') $('#guardianConsentDialog').showModal();
if(preview==='chat'){
  enterApp();setTimeout(()=>openNubiChat(),450);setTimeout(()=>$('.chat-suggestion')?.click(),700);
}
if(preview==='parent'){enterApp();setTimeout(()=>openParentCenter(),520)}
