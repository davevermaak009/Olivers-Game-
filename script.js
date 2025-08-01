const spellingLists = {
  "1A": ["wheat","whose","knew","they","where","which","this","were","whole","why"],
  "1B": ["those","with","wheel","who","these","though","what","know","their","through"],

  "2A": ["pears","breakfast","starch","roast","wrap","honey","ate","hungry","cheese","liquid"],
  "2B": ["sugar","serve","pudding","bitter","potatoes","choose","peaches","cabbage","pumpkin","squash"],

  "3A": ["summer","swimming","whether","forest","weather","ditch","daisies","hole","valley","bloom"],
  "3B": ["waste","drought","pebble","fence","splash","stream","autumn","branches","SOW","terrible"],

  "4A": ["scream","visit","coaches","straw","dreadful","roam","field","calf","geese","hopping"],
  "4B": ["cottage","lamb","puppies","lemon","wool","horse","knot","wolf","snail","stable"],

  "5A": ["beginning","knock","noise","lose","heard","trophy","crowd","enjoyed","wear","hour"],
  "5B": ["scout","shoes","stopped","clothing","children","limb","cheerful","muscle","cyclist","won"],

  "6A": ["hear","applaud","afraid","quit","learnt","trouble","bravely","listen","wrong","act"],
  "6B": ["sorry","allowed","earn","scared","quiet","peace","dwell","patience","polite","treat"],

  "7A": ["friend","army","everybody","hugged","princess","people","employ","writing","miner","birthday"],
  "7B": ["illness.","knee","wonder","nurse","heart","SpY","doctor","paid","money","thieves"],

  "8A": ["burnt","stuff","postage","thirst","burst","puzzle","holiday","smiling","dirty","boxes"],
  "8B": ["glasses","tide","forty","bushes","towel","tired","caught","coming","break","merrily"],

  "9A": ["copper","tied","wreck","transport","port","price","import","broken","boarder","reel"],
  "9B": ["canal","enough","engine","steel","trade","thousand","narrow","steady","repair","border"],

  "10A": ["clothes","voice","sore","kettle","cloak","here","loose","pillow","tonight","Soap"],
  "10B": ["niece","sew","newspaper","soak","needle","always","colour","stories","yellow","already"],

  "11A": ["just","cheek","month","threw","centre","deaf","happened","thumb","hammer","sudden"],
  "11B": ["patient","different","happen","rubbed","strange","until","yesterday","front","hospital","minutes"]
};

const sentenceMap = {
  "wheat": "The farmer grows wheat in the field.",
  "whose": "Whose jacket is this on the chair?",
  "knew": "She knew the answer to the question.",
  "they": "They are going to the park later.",
  "where": "Where did you leave your book?",
  "which": "Which color do you prefer?",
  "this": "This is my favorite toy.",
  "were": "We were at the party last night.",
  "whole": "He ate the whole cake.",
  "why": "Why are you late today?",

  "those": "Those shoes are very expensive.",
  "with": "I went to school with my friends.",
  "wheel": "The car has four wheels.",
  "who": "Who is knocking at the door?",
  "these": "These flowers are beautiful.",
  "though": "Though it was raining, we played outside.",
  "what": "What time is the meeting?",
  "know": "Do you know the answer?",
  "their": "Their house is very big.",
  "through": "We walked through the forest.",

  "pears": "She bought fresh pears from the market.",
  "breakfast": "I like to eat eggs for breakfast.",
  "starch": "Potatoes contain starch.",
  "roast": "We will roast the chicken for dinner.",
  "wrap": "Please wrap the gift carefully.",
  "honey": "I like honey in my tea.",
  "ate": "He ate all the cookies.",
  "hungry": "I feel hungry after playing.",
  "cheese": "The sandwich has cheese and ham.",
  "liquid": "Water is a liquid.",

  "sugar": "Add some sugar to the tea.",
  "serve": "The waiter will serve our food soon.",
  "pudding": "Chocolate pudding is delicious.",
  "bitter": "The medicine tastes bitter.",
  "potatoes": "We had mashed potatoes with dinner.",
  "choose": "You can choose your favorite book.",
  "peaches": "Peaches are sweet and juicy.",
  "cabbage": "Cabbage is good for your health.",
  "pumpkin": "We carved a pumpkin for Halloween.",
  "squash": "Let's play squash after school.",

  "summer": "Summer is my favorite season.",
  "swimming": "Swimming is good exercise.",
  "whether": "I don’t know whether to go or stay.",
  "forest": "The forest is full of tall trees.",
  "weather": "The weather is sunny today.",
  "ditch": "He jumped over the ditch.",
  "daisies": "The field was covered with daisies.",
  "hole": "The rabbit hopped into the hole.",
  "valley": "The valley was lush and green.",
  "bloom": "The flowers bloom in spring.",

  "waste": "Don’t waste your food.",
  "drought": "The drought lasted for months.",
  "pebble": "She picked up a small pebble.",
  "fence": "The fence is painted white.",
  "splash": "The splash scared the bird away.",
  "stream": "The stream flows gently.",
  "autumn": "Leaves fall in autumn.",
  "branches": "Branches swayed in the wind.",
  "SOW": "Farmers sow seeds in spring.",
  "terrible": "That was a terrible storm.",

  "scream": "I heard a scream in the night.",
  "visit": "We will visit Grandma tomorrow.",
  "coaches": "The coaches helped the team.",
  "straw": "The straw was dry and yellow.",
  "dreadful": "The movie was dreadful.",
  "roam": "Wild animals roam freely.",
  "field": "The children played in the field.",
  "calf": "The calf is drinking milk.",
  "geese": "The geese are flying south.",
  "hopping": "The frog was hopping around.",

  "cottage": "They live in a small cottage.",
  "lamb": "The lamb is very fluffy.",
  "puppies": "The puppies are cute and playful.",
  "lemon": "She added lemon to the tea.",
  "wool": "The sweater is made of wool.",
  "horse": "The horse galloped across the field.",
  "knot": "Tie the knot tightly.",
  "wolf": "The wolf howled at night.",
  "snail": "The snail moved slowly.",
  "stable": "The horses are in the stable.",

  "beginning": "The beginning of the story was exciting.",
  "knock": "There was a knock on the door.",
  "noise": "I heard a strange noise.",
  "lose": "Don’t lose your keys.",
  "heard": "I heard the news yesterday.",
  "trophy": "She won a trophy.",
  "crowd": "The crowd cheered loudly.",
  "enjoyed": "We enjoyed the movie.",
  "wear": "I will wear my new shoes.",
  "hour": "It takes an hour to get there.",

  "scout": "He is a scout in the club.",
  "shoes": "My shoes are muddy.",
  "stopped": "The car stopped suddenly.",
  "clothing": "She sells clothing online.",
  "children": "The children are playing outside.",
  "limb": "He broke his limb.",
  "cheerful": "She is always cheerful.",
  "muscle": "Exercise builds muscle.",
  "cyclist": "The cyclist rode fast.",
  "won": "Our team won the game.",

  "hear": "Can you hear the music?",
  "applaud": "The audience will applaud the performance.",
  "afraid": "I am afraid of spiders.",
  "quit": "He decided to quit the game.",
  "learnt": "She learnt how to swim.",
  "trouble": "He got into trouble at school.",
  "bravely": "She bravely faced her fears.",
  "listen": "Listen carefully to the instructions.",
  "wrong": "You gave the wrong answer.",
  "act": "It is time to act.",

  "sorry": "He said sorry for being late.",
  "allowed": "We are allowed to play outside.",
  "earn": "She wants to earn some money.",
  "scared": "The loud noise scared me.",
  "quiet": "Please be quiet in the library.",
  "peace": "We all want peace in the world.",
  "dwell": "They dwell in a small house.",
  "patience": "Patience is a virtue.",
  "polite": "Be polite to your elders.",
  "treat": "I will treat you to ice cream.",

  "friend": "My best friend is very kind.",
  "army": "The army protects the country.",
  "everybody": "Everybody loves a party.",
  "hugged": "She hugged her mother tightly.",
  "princess": "The princess wore a beautiful dress.",
  "people": "People were waiting in line.",
  "employ": "The company will employ more staff.",
  "writing": "He is writing a letter.",
  "miner": "The miner works underground.",
  "birthday": "Today is my birthday.",

  "illness.": "She stayed home because of illness.",
  "knee": "He hurt his knee playing football.",
  "wonder": "I wonder what will happen next.",
  "nurse": "The nurse took care of the patient.",
  "heart": "His heart beats fast after running.",
  "SpY": "The spy gathered important information.",
  "doctor": "The doctor gave me medicine.",
  "paid": "He paid the bill.",
  "money": "Money is important for buying things.",
  "thieves": "Thieves stole the jewels.",

  "burnt": "The burnt toast tasted awful.",
  "stuff": "She packed her stuff quickly.",
  "postage": "The postage for the letter was expensive.",
  "thirst": "After the run, I felt thirst.",
  "burst": "The balloon burst loudly.",
  "puzzle": "We solved the puzzle together.",
  "holiday": "We went on a holiday last summer.",
  "smiling": "She was smiling happily.",
  "dirty": "The dog got dirty playing outside.",
  "boxes": "The boxes were heavy.",

  "glasses": "His glasses are on the table.",
  "tide": "The tide came in fast.",
  "forty": "He is forty years old.",
  "bushes": "Birds hid in the bushes.",
  "towel": "Grab a towel after the swim.",
  "tired": "I was tired after school.",
  "caught": "He caught the ball.",
  "coming": "Spring is coming soon.",
  "break": "Take a break and relax.",
  "merrily": "They sang merrily around the fire.",

  "copper": "Copper is a good conductor of electricity.",
  "tied": "He tied his shoelaces.",
  "wreck": "The shipwreck was found underwater.",
  "transport": "We use buses for transport.",
  "port": "The ship docked at the port.",
  "price": "The price of the toy is high.",
  "import": "They import goods from other countries.",
  "broken": "The window is broken.",
  "boarder": "The boarder stayed at the hotel.",
  "reel": "He used a fishing reel.",

  "canal": "The boat traveled down the canal.",
  "enough": "There is enough food for everyone.",
  "engine": "The engine needs repairing.",
  "steel": "Steel is very strong.",
  "trade": "Trade helps countries grow.",
  "thousand": "There are a thousand stars in the sky.",
  "narrow": "The path was narrow and winding.",
  "steady": "Keep a steady pace.",
  "repair": "They will repair the road.",
  "border": "The border separates two countries.",

  "clothes": "She packed her clothes for the trip.",
  "voice": "His voice is very loud.",
  "sore": "My throat feels sore.",
  "kettle": "The kettle boiled the water.",
  "cloak": "He wore a dark cloak.",
  "here": "Come here quickly.",
  "loose": "The button is loose.",
  "pillow": "I sleep with a soft pillow.",
  "tonight": "We will watch a movie tonight.",
  "Soap": "Use soap to wash your hands.",

  "niece": "My niece is very clever.",
  "sew": "She learned to sew a dress.",
  "newspaper": "I read the newspaper every morning.",
  "soak": "Let the clothes soak overnight.",
  "needle": "The needle is sharp.",
  "always": "I always brush my teeth.",
  "colour": "My favorite colour is blue.",
  "stories": "He told exciting stories.",
  "yellow": "The sun is bright yellow.",
  "already": "I have already finished.",

  "just": "He just finished his homework.",
  "cheek": "She kissed me on the cheek.",
  "month": "There are twelve months in a year.",
  "threw": "He threw the ball really far.",
  "centre": "We met at the shopping centre.",
  "deaf": "My uncle is deaf and uses sign language.",
  "happened": "What happened at school today?",
  "thumb": "I hurt my thumb playing soccer.",
  "hammer": "Use a hammer to fix the nail.",
  "sudden": "There was a sudden loud noise.",

  "patient": "The patient waited calmly.",
  "different": "Each flower is different in color.",
  "happen": "What will happen next?",
  "rubbed": "She rubbed her eyes sleepily.",
  "strange": "That was a strange sound.",
  "until": "Wait until I come back.",
  "yesterday": "Yesterday was my birthday.",
  "front": "The car is parked in front.",
  "hospital": "He was taken to the hospital.",
  "minutes": "The movie lasts ninety minutes."
};

let selectedList = [];
let currentWord = "";
let score = 0;
let index = 0;
let attemptsLeft = 3;
let synth = window.speechSynthesis;
let selectedVoice = null;

// Wait for voices to load
window.speechSynthesis.onvoiceschanged = () => {
  const voices = speechSynthesis.getVoices();
  // Try to pick a clear male or female English voice
  selectedVoice = voices.find(v => v.lang.startsWith("en") && (v.name.toLowerCase().includes("google us") || v.name.toLowerCase().includes("microsoft")) ) 
                 || voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("female")) 
                 || voices.find(v => v.lang.startsWith("en")) 
                 || voices[0]; // fallback
};

function speak(text) {
  if (!selectedVoice || !text) return;
  if (synth.speaking) synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = selectedVoice;
  utterance.rate = 0.85;
  utterance.pitch = 1;
  synth.speak(utterance);
}

function speakWord(word) {
  speak(word);
}

function speakSentence(word) {
  const sentence = sentenceMap[word.toLowerCase()] || `This is the word ${word} used in a sentence.`;
  speak(sentence);
}

document.getElementById("startGame").addEventListener("click", () => {
  const listNumber = document.getElementById("listSelect").value;
  selectedList = [...spellingLists[listNumber]];
  index = 0;
  score = 0;
  attemptsLeft = 3;
  document.getElementById("gameScreen").style.display = "block";
  document.getElementById("listSelection").style.display = "none";
  document.getElementById("feedback").innerText = "";
  document.getElementById("replayButton").style.display = "none";
  updateCountdown();
  loadNextWord();
});

function updateCountdown() {
  const wordsLeft = selectedList.length - index;
  document.getElementById("countdown").innerText = `Words left: ${wordsLeft}`;
}

function createBlocks(word) {
  const blocksContainer = document.getElementById("blocksContainer");
  const inputContainer = document.getElementById("inputContainer");
  blocksContainer.innerHTML = "";
  inputContainer.innerHTML = "";

  for (let i = 0; i < word.length; i++) {
    // Create blocks for showing feedback
    const block = document.createElement("div");
    block.classList.add("block");
    block.textContent = ""; // empty initially
    blocksContainer.appendChild(block);

    // Create input boxes
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 1;
    input.classList.add("letterInput");
    input.dataset.index = i;

    // On input, automatically focus next input
    input.addEventListener("input", (e) => {
      e.target.value = e.target.value.toLowerCase();
      const nextIndex = parseInt(e.target.dataset.index) + 1;
      if (e.target.value && nextIndex < word.length) {
        inputContainer.querySelector(`input[data-index="${nextIndex}"]`).focus();
      }
    });

    // Allow only letters
    input.addEventListener("keypress", (e) => {
      if (!/[a-zA-Z]/.test(e.key)) {
        e.preventDefault();
      }
    });

    inputContainer.appendChild(input);
  }
}

function loadNextWord() {
  attemptsLeft = 3;
  if (index < selectedList.length) {
    currentWord = selectedList[index];
    createBlocks(currentWord);
    speakWord(currentWord);
    document.getElementById("feedback").innerText = "";
    updateCountdown();
  } else {
    document.getElementById("feedback").innerText = `Game Over! Your score: ${score}/${selectedList.length}`;
    document.getElementById("replayButton").style.display = "inline-block";
    document.getElementById("blocksContainer").innerHTML = "";
    document.getElementById("inputContainer").innerHTML = "";
    document.getElementById("countdown").innerText = "";
  }
}

function playSuccessSound() {
  const audio = document.getElementById("successSound");
  audio.currentTime = 0;
  audio.play();
}

document.getElementById("submitBtn").addEventListener("click", () => {
  const inputs = [...document.querySelectorAll("#inputContainer input")];
  let userAnswer = inputs.map(input => input.value.trim().toLowerCase()).join("");
  if (!userAnswer) {
    document.getElementById("feedback").innerText = "Please type the word!";
    return;
  }

  const blocks = [...document.querySelectorAll("#blocksContainer .block")];

  if (userAnswer === currentWord.toLowerCase()) {
    score++;
    document.getElementById("feedback").innerText = "Correct!";
    playSuccessSound();
    // Mark all inputs green
    inputs.forEach((input, i) => {
      input.classList.remove("incorrect");
      input.classList.add("correct");
      blocks[i].textContent = currentWord[i];
      blocks[i].style.backgroundColor = "#c8e6c9"; // green
    });

    index++;
    updateCountdown();

    setTimeout(loadNextWord, 1500);
  } else {
    attemptsLeft--;
    // Show which letters are correct and incorrect
    inputs.forEach((input, i) => {
      if (input.value.toLowerCase() === currentWord[i].toLowerCase()) {
        input.classList.remove("incorrect");
        input.classList.add("correct");
        blocks[i].textContent = currentWord[i];
        blocks[i].style.backgroundColor = "#c8e6c9"; // green
      } else {
        input.classList.remove("correct");
        input.classList.add("incorrect");
        blocks[i].textContent = currentWord[i];
        blocks[i].style.backgroundColor = "#ffcdd2"; // red
      }
    });

    if (attemptsLeft > 0) {
      document.getElementById("feedback").innerText = `Wrong! Try again. Attempts left: ${attemptsLeft}`;
    } else {
      document.getElementById("feedback").innerText = `No attempts left! The correct word was "${currentWord}".`;
      index++;
      updateCountdown();

      setTimeout(loadNextWord, 2000);
    }
  }
});

document.getElementById("replayWord").addEventListener("click", () => {
  speakWord(currentWord);
});

document.getElementById("sentenceBtn").addEventListener("click", () => {
  speakSentence(currentWord);
});

document.getElementById("replayButton").addEventListener("click", () => {
  document.getElementById("listSelection").style.display = "block";
  document.getElementById("gameScreen").style.display = "none";
  document.getElementById("feedback").innerText = "";
  document.getElementById("replayButton").style.display = "none";
});
