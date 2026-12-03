
console.log('The Zodiac Signs as Halloween Monsters');



const zodiac_signs = [
    {
       name: "Aries: Frankenstein's Monster",
       start_month: 3,
       start_day: 21,
       end_month: 4,
       end_day: 19,
       sound: 'audio/frankenstein.mp3',
       image: 'images/frankenstein.jpg',
       description: 'You are multifaceted, with many sides of you to love. It may take you a bit longer to warm up to new people and things, but once you do, you excel.'
    },


    {
       name: "Taurus: The Mummy",
       start_month: 4,
       start_day: 20,
       end_month: 5,
       end_day: 20,
       sound: 'audio/mummy.mp3',
       image: 'images/mummy.jpg',
       description: 'You are mysterious and intriguing, yet you prefer to keep to yourself. You are patient and known to plot your moves wisely, waiting for the right moment to strike. Many look up to you for your ability to command a room.'
    },
      
    {
       name: "Gemini: The Werewolf",
       start_month: 5,
       start_day: 21,
       end_month: 6,
       end_day: 21,
       sound: 'audio/werewolf.mp3',
       image: 'images/werewolf.jpg',
       description: 'You are adaptable and a great secret keeper. There are two sides to you, one of which you tend to hide from strangers and aquaintences. You only wish to be seen at your best, but those close to you see and appreciate you for both sides of your personality.'   
    },
      
    {
       name: "Cancer: The Witch",
       start_month: 6,
       start_day: 22,
       end_month: 7,
       end_day: 22,
       sound: 'audio/witch.mp3',
       image: 'images/witch.jpg',
       description: 'You are resourceful and eclectic. When you desire something, you take matters into your own hands and create your own reality. '
    },


    {
       name: "Leo: The Vampire",
       start_month: 7,
       start_day: 23,
       end_month: 8,
       end_day: 22,
       sound: 'audio/vampire.mp3',
       image: 'images/vampire.jpg',
       description: 'You are a creature of the night, with wisdom far beyond your mortal years. Your desires are insatiable, so passion leads your path. Some people may be intimidated by you, but little do they know, secretly all you wish for is their invitation!'
    },


    {
       name: "Virgo: The Ghost",
       start_month: 8,
       start_day: 23,
       end_month: 9,
       end_day: 22,
       sound: 'audio/ghost.mp3',
       image: 'images/ghost.jpg',
       description: 'You are a determined spirit and leave no goals unfulfilled. People may find you elusive, but when you must stand up for yourself, you will make your presence known.'
    },


    {
       name: "Libra: The Ghoul",
       start_month: 9,
       start_day: 23,
       end_month: 10,
       end_day: 22,
       sound: 'audio/ghoul.mp3',
       image: 'images/ghoul.jpg',
       description: 'You are indulgent and driven by fascination and desire. Sometimes your indulgence comes at a cost, but at least you can say you always follow your dreams.'
    },


    {
       name: "Scorpio: The Grim Reaper",
       start_month: 10,
       start_day: 23,
       end_month: 11,
       end_day: 21,
       sound: 'audio/grimreaper.mp3',
       image: 'images/grimreaper.jpg',
       description: 'You are not a force to be reckoned with. With your strong sense of justice and mutual respect, you will rarely give second chances to those who wrong you or others.'
    },


    {
       name: "Sagittarius: The Demon",
       start_month: 11,
       start_day: 22,
       end_month: 12,
       end_day: 21,
       sound: 'audio/demon.mp3',
       image: 'images/demon.jpg',
       description: 'You are a troublemarker at heart, with a natural taste for the forbidden. Rule-following folks may find you offensive, but they will never know fun like you do.'
    },


    {
       name: "Capricorn: The Killer Clown",
       start_month: 12,
       start_day: 22,
       end_month: 1,
       end_day: 19,
       sound: 'audio/killerclown.mp3',
       image: 'images/killerclown.jpg',
       description: 'You are a natural jokester and thrilling to be around. Your greatest joys come from your abilities to not take life too seriously and make friends with strangers.'
    },


    {
       name: "Aquarius: The Skeleton",
       start_month: 1,
       start_day: 20,
       end_month: 2,
       end_day: 18,
       sound: 'audio/skeleton.mp3',
       image: 'images/skeleton.jpg',
       description: 'You are a playful and open-minded friend of many. People find you comforting and familiar, and will often say they see you in themselves. You dance through life with whimsy and laughter.'    
    },


    {
       name: "Pisces: The Zombie",
       start_month: 2,
       start_day: 19,
       end_month: 3,
       end_day: 20,
       sound: 'audio/zombie.mp3',
       image: 'images/zombie.jpg',
       description: 'You are insatiable and highly ambitious. Even when you seem to have had your fill, you always come back for more. It would take an army to stop you from chasing your dreams, and even still you persist.'
    },


];


function play_sign_sound() {
   console.log("play_sign_sound: plays the selected sign's audio clip")
}
play_sign_sound() //plays the audio
;


function get_zodiac_sign(month, day) {
        for (const zodiac of zodiac_signs) {
           
         const in_start_month = month === zodiac.start_month && day >= zodiac.start_day;
         const in_end_month = month === zodiac.end_month && day <= zodiac.end_day;
      
         if (in_start_month || in_end_month) {
            return zodiac
         }
      }
      return null;
   }

//find the corresponding info for each zodiac
   const date_input = document.querySelector('#date');
   const outputArea = document.querySelector('#output_area');
   const form = document.querySelector('#zodiac_form');
   const zodiac_buttons = document.querySelectorAll('.zodiac-button')

//audio
   const all_sounds = [];

      for (const zodiac of zodiac_signs) {
         const sound = new Audio(zodiac.sound);
         all_sounds.push(sound);
      }

   function stop_all_sounds() {
      for (const sound of all_sounds) {
         sound.pause();
         sound.currentTime = 0;
      }
   }
      
//display the monster card
   function display_monster(zodiac) {
      outputArea.textContent = '';
        
      const monster_card = document.createElement('div');
      
      const monster_image = document.createElement('img');
      monster_image.src = zodiac.image;
      monster_image.alt = zodiac.name;
      
      const monster_name = document.createElement('h2');
      monster_name.textContent = zodiac.name;
      
      const monster_description = document.createElement('p');
      monster_description.textContent = zodiac.description;


   //find audio from library
         const zodiac_index = zodiac_signs.indexOf(zodiac);
         const audio = all_sounds[zodiac_index];


   //play button
      const play_button = document.createElement('button');
            play_button.textContent = 'Play Audio';
            play_button.type = 'button';

            play_button.addEventListener('click', () => {
               audio.play().catch((error) => console.error(error));
            });


   //pause button
      const pause_button = document.createElement('button');
            pause_button.textContent = 'Pause Audio';
            pause_button.type = 'button';

            pause_button.addEventListener('click', () => {
               audio.pause();
            });
      

//apply elements to monster card
   monster_card.appendChild(monster_image);
   monster_card.appendChild(monster_name);
   monster_card.appendChild(monster_description);
   monster_card.appendChild(play_button);
   monster_card.appendChild(pause_button);
      
   outputArea.appendChild(monster_card);
      
}
      
//when user selects their zodiac button, monster card displays and audio plays
function select_zodiac(zodiac, selected_button) {
   
   for (const button of zodiac_buttons) {
      button.classList.remove('selected');
      button.setAttribute('aria-pressed', 'false');
}

   selected_button.classList.add('selected');
   selected_button.setAttribute('aria-pressed', 'true');

   display_monster(zodiac);


   // stop previous audio
   stop_all_sounds();


   // play audio
   const zodiac_index = zodiac_signs.indexOf(zodiac);
   const audio = all_sounds[zodiac_index];

   audio.play().catch((error) => console.error(error));

}

//date function
form.addEventListener('submit', event => {
      
   event.preventDefault();
      
   if (date_input.value === '') {
      outputArea.textContent = 'Please select a valid birth date.';
      return;
      }
         
   const date_parts = date_input.value.split('-');
      
   const month = Number(date_parts[1]);
   const day = Number(date_parts[2]);
      
   console.log("Date entered:", date_input.value);
   console.log("Date parts:", date_parts);
   console.log("Month:", month);
   console.log("Day:", day);
      
   const zodiac = get_zodiac_sign(month, day);
      
   console.log(zodiac);
      
   if (zodiac === null) {
      outputArea.textContent = 'Please select a valid birth date.';
      console.log("No matching zodiac sign found.");
      return;
   }
      
   console.log("Zodiac sign:", zodiac.name);
      
   const zodiac_index = zodiac_signs.indexOf(zodiac);

   select_zodiac(zodiac, zodiac_buttons[zodiac_index]);

});


let button_index = 0;

for (const button of zodiac_buttons) {
   const current_index = button_index;
   button.addEventListener('click', () => {
      const zodiac = zodiac_signs[current_index];
      console.log("Zodiac sign selected:", zodiac.name);
      select_zodiac(zodiac, button);
   });

   button_index++;
}
      
// help screen modal
var modal = document.getElementById("myModal");

// button that opens the modal
var btn = document.getElementById("myBtn");

// get <span> element to close the modal
var span = document.getElementsByClassName("close")[0];

// when the user clicks on the button, open modal
btn.onclick = function() {
  modal.style.display = "block";
}

// when the user clicks on <span> (x), close modal
span.onclick = function() {
  modal.style.display = "none";
}

// when the user clicks outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
      
      
console.log(get_zodiac_sign(6, 3))
console.log(get_zodiac_sign(12, 29))
console.log(get_zodiac_sign(1, 2))
console.log(get_zodiac_sign(4, 12))
      