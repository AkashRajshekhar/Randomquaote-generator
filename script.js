const quotes = [
  "Believe in yourself and all that you are.",
  "Dream big, work hard, stay humble.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Success is not for the lazy.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Don’t stop until you’re proud.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Discipline is the bridge between goals and accomplishment.",
  "You are stronger than you think.",
  "Wake up with determination. Go to bed with satisfaction.",
  "It always seems impossible until it’s done.",
  "Focus on progress, not perfection.",
  "Don’t limit your challenges — challenge your limits.",
  "Small steps every day lead to big results.",
  "Your only limit is your mind.",
  "Do something today that your future self will thank you for.",
  "Work hard in silence, let success make the noise.",
  "Doubt kills more dreams than failure ever will.",
  "The secret of getting ahead is getting started."
];
 
 let btn = document.querySelector("button"); 
 let h1 = document.querySelector("h1"); 

 btn.addEventListener('click', ()=>{ 
 
  const index = Math.floor(Math.random()*20); 
    h1.textContent = quotes[index]; 
 }); 
