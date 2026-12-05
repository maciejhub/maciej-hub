let played1 = JSON.parse(localStorage.gamesPlayed);
let last_height_digit = 0;
let last_width_digit = 0;

if (played1[played_number] == 1) {
  document.getElementById("playcounter").innerHTML = `Grałeś w ${game_name} 1 raz!`
} else {
  document.getElementById("playcounter").innerHTML = `Grałeś w ${game_name} ${played1[played_number]} razy!`;
}

function redirect() {
  let played = JSON.parse(localStorage.gamesPlayed);
  played[played_number] = parseInt(played[played_number]) + 1;
  localStorage.setItem("gamesPlayed", JSON.stringify(played))
  console.log(`${link}&size=48${last_width_digit}x36${last_height_digit}`);
  window.location.href = `${link}&size=48${last_width_digit}x36${last_height_digit}`;
}

if (JSON.parse(localStorage.boughtItems).includes(item_id)) {
  last_height_digit = 2;
}

if (localStorage.quest == `n${quest_id}`) {
  if (quest_id == "ZNS") {
    last_width_digit = 2;
  } else {
    last_width_digit = 2;
    last_height_digit = 2;
  }
}

let weekly_quest = { "id": "XXX", "status": "XXX", "progress": "XXX", "date_started": "XXX" }
if (localStorage.weeklyQuest) {
  weekly_quest = JSON.parse(localStorage.weeklyQuest);
}

if (weekly_quest["id"] == quest_id) {
  last_width_digit = 4;
}
