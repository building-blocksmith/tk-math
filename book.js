/* TK Math book data, built from TK Math - Adult Scripts.md by tools/build_book.py.
   Do not edit by hand: change the scripts file, then run the tool.
   Chapters 1 and 2 carry full scripts. Each line is split into parts:
   do (the adult), say (a line to the child) and answer (the answer to expect). */
const TK_BOOK = {
 "chapters": [
  {"number": 1, "title": "Counting to Five", "ready": {"label": "Ready for Chapter 2 when she can:", "text": "count up to five things and say how many; count out a number up to five; count up to five sounds or motions. She doesn't need to understand zero fully yet. If she isn't ready, repeat this chapter's activities with different toys and rooms."}, "activities": [
   {"id": "1.1", "title": "Count Five Toys in a Line", "optional": false, "format": "screen", "pages": "pp. 21–22", "purpose": "Counting one by one to five, and knowing the last number counted is how many.", "lines": [
    {"kind": "step", "parts": [{"do": "Point to each toy slowly as you count."}, {"say": "One, two, three, four, five. There are five toys."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Can you count them? Touch each toy as you count."}], "n": 2},
    {"kind": "step", "parts": [{"say": "How many toys are there?"}, {"answer": "Five."}], "n": 3},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "one number for each toy. If she skips one or counts one twice, count again together, slowly."}]}
   ]},
   {"id": "1.2", "title": "Count Toys in Different Arrangements", "optional": false, "format": "screen", "pages": "pp. 22–23", "purpose": "Moving things around doesn't change how many there are.", "lines": [
    {"kind": "step", "parts": [{"say": "Let's count the toys."}, {"do": "She counts."}, {"say": "How many?"}, {"answer": "Five."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Tap **Spread out**."}, {"say": "How many toys are there now?"}], "n": 2},
    {"kind": "step", "parts": [{"do": "Tap **Bunch up**."}, {"say": "And now?"}], "n": 3},
    {"kind": "watch", "parts": [{"do": "if she says \"five\" without counting again, she sees that moving them doesn't change how many. Counting every time is fine too."}]}
   ]},
   {"id": "1.3", "title": "Count with Fingers to Five", "optional": false, "format": "card", "pages": "pp. 23–24", "purpose": "Using fingers to count to five.", "lines": [
    {"kind": "step", "parts": [{"do": "Hold up one finger."}, {"say": "How many fingers am I holding up?"}, {"answer": "One."}, {"say": "Can you show me one finger?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Hold up two, and touch each with your other hand."}, {"say": "One, two. Two fingers. Now you show me two."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Do the same with three, four and five."}], "n": 3},
    {"kind": "watch", "parts": [{"do": "this works anywhere, such as a waiting room or a checkout line."}]}
   ]},
   {"id": "1.4", "title": "Introduce Zero with Fingers", "optional": false, "format": "card", "pages": "p. 24", "purpose": "A first look at zero.", "lines": [
    {"kind": "step", "parts": [{"do": "Do 1.3 once more, from one to five."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Show a closed fist."}, {"say": "No fingers are showing. We call that zero fingers."}], "n": 2},
    {"kind": "step", "parts": [{"say": "Can you show me zero fingers?"}], "n": 3}
   ]},
   {"id": "1.5", "title": "Count Around the House", "optional": false, "format": "screen", "pages": "p. 25", "purpose": "Counting groups of five or fewer things.", "lines": [
    {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "How many chairs are at the table?"}, {"do": "She can touch each one as she counts."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Ask about other groups of five or fewer. Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Mix in silly questions."}, {"say": "How many giraffes are in the kitchen?"}, {"answer": "Zero."}], "n": 3},
    {"kind": "check", "parts": [{"do": "tap a group, then **Count with me**."}], "n": 4}
   ]},
   {"id": "1.6", "title": "Match My Mat", "optional": false, "format": "screen", "pages": "pp. 25–26", "purpose": "Matching one to one, and counting to five.", "lines": [
    {"kind": "step", "parts": [{"say": "Look at my mat. Can you make your mat look just like mine?"}], "n": 1},
    {"kind": "step", "parts": [{"say": "How many blocks are on your mat?"}, {"answer": "Four."}], "n": 2},
    {"kind": "check", "parts": [{"do": "tap **Check**, and the matching blocks glow."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for other arrangements, from zero to five."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "one of her blocks for each of yours."}]}
   ]},
   {"id": "1.7", "title": "Set the Table for a Tea Party", "optional": true, "format": "screen", "pages": "p. 27", "purpose": "Matching one to one, and counting to four.", "lines": [
    {"kind": "step", "parts": [{"say": "The animals are having a tea party! How many guests are there?"}, {"answer": "Four."}], "n": 1},
    {"kind": "step", "parts": [{"say": "How many plates do we need?"}, {"answer": "Four."}, {"do": "She gives each guest a plate."}], "n": 2},
    {"kind": "step", "parts": [{"say": "Now the cups."}, {"do": "Then the spoons, then the food."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Tap **Next round** to try a different number of guests."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "if she isn't sure how many plates she needs, have her give each guest one, then count the plates."}]}
   ]},
   {"id": "1.8", "title": "Feed the Stuffed Animal", "optional": false, "format": "screen", "pages": "p. 28", "purpose": "Counting out a given number, up to five.", "lines": [
    {"kind": "step", "parts": [{"say": "The bear is hungry. He wants two cookies. Can you put two cookies on his plate?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Tap the bear, and he eats them."}, {"say": "How many cookies did he eat?"}, {"answer": "Two."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat with other numbers up to five. For zero:"}, {"say": "The bear has a tummy ache. He wants zero cookies."}], "n": 3},
    {"kind": "turn", "parts": [{"say": "You tell me how many cookies to give him."}, {"do": "You put them on the plate, and she checks your count."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "counting out a number is harder than counting what's there, because she has to keep the number in mind and stop."}]}
   ]},
   {"id": "1.9", "title": "Count Hops", "optional": false, "format": "card", "pages": "pp. 28–29", "purpose": "Motions can be counted.", "lines": [
    {"kind": "step", "parts": [{"do": "Hop once."}, {"say": "How many times did I hop?"}, {"answer": "One."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Hop up to five times. For zero, stand still and look at her."}], "n": 2},
    {"kind": "turn", "parts": [{"say": "Can you hop three times?"}, {"do": "Jumping jacks or somersaults work too, and zero somersaults usually gets a laugh."}], "n": 3},
    {"kind": "watch", "parts": [{"do": "count each hop out loud as it happens, so she doesn't lose track."}]}
   ]},
   {"id": "1.10", "title": "Match Claps to Counters", "optional": false, "format": "screen", "pages": "p. 29", "purpose": "Matching sounds to objects one to one.", "lines": [
    {"kind": "step", "parts": [{"say": "Listen. Put one block on the mat for each knock you hear."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Tap **Knock** three times, slowly, or clap three times yourself. Don't count out loud."}], "n": 2},
    {"kind": "step", "parts": [{"say": "How many blocks did you put out?"}, {"say": "How many knocks did you hear?"}, {"answer": "Three."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Repeat with up to five knocks. For zero:"}, {"say": "Listen…"}, {"do": "and make no sound."}], "n": 4}
   ]},
   {"id": "1.11", "title": "Count Claps", "optional": false, "format": "card", "pages": "p. 30", "purpose": "Sounds can be counted.", "lines": [
    {"kind": "step", "parts": [{"do": "Clap twice, slowly."}, {"say": "How many claps?"}, {"answer": "Two."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Repeat with up to five claps, and with zero."}], "n": 2},
    {"kind": "turn", "parts": [{"say": "Can you clap three times?"}, {"do": "She can count out loud or not."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Stomps, table taps or a drum work too."}], "n": 4}
   ]}
  ]},
  {"number": 2, "title": "Counting to Ten", "ready": {"label": "Ready for Chapter 3 when she can:", "text": "count up to ten things confidently and in order; count out ten from a larger pile. If she isn't ready, count more things, such as stairs and pictures in books."}, "activities": [
   {"id": "2.1", "title": "Hide and Seek to Ten", "optional": false, "format": "card", "pages": "pp. 31–32", "purpose": "The counting words to ten.", "lines": [
    {"kind": "step", "parts": [{"do": "Agree on where she can hide. Close your eyes and count slowly to ten while she hides. Then go find her."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Play a few times."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Count to ten together a few times."}, {"say": "Now you're the seeker!"}, {"do": "She counts to ten while you hide."}], "n": 3},
    {"kind": "watch", "parts": [{"do": "listen to her counting while you hide. If she misses a number, practice counting to ten together before the next round."}]}
   ]},
   {"id": "2.2", "title": "Count Ten Toys in a Line", "optional": false, "format": "screen", "pages": "pp. 32–33", "purpose": "Counting one by one to ten.", "lines": [
    {"kind": "step", "parts": [{"do": "Point and count, pausing after five."}, {"say": "One, two, three, four, five… six, seven, eight, nine, ten. There are ten toys."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Can you count them?"}, {"say": "How many toys are there?"}, {"answer": "Ten."}], "n": 2},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for six, seven, eight and nine toys. The gap after five stays."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "the pause after five previews \"five and some more\" in Chapter 4."}]}
   ]},
   {"id": "2.3", "title": "Count with Fingers to Ten", "optional": false, "format": "card", "pages": "pp. 33–34", "purpose": "Using fingers to count to ten.", "lines": [
    {"kind": "step", "parts": [{"do": "Count slowly to ten, raising a finger for each number. Fill one hand before starting the other."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Do it again, with her raising her fingers along with you."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Show eight fingers, five and three."}, {"say": "How many fingers am I holding up?"}, {"answer": "Eight."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Repeat with six to ten fingers."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "suggest she start at one side and touch each finger as she counts."}]}
   ]},
   {"id": "2.4", "title": "Count Scattered Objects", "optional": false, "format": "screen", "pages": "p. 34", "purpose": "Counting a scattered group without losing track.", "lines": [
    {"kind": "step", "parts": [{"say": "How many blocks are on the mat?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "If she loses track:"}, {"say": "Try moving each block to a pile as you count it."}], "n": 2},
    {"kind": "step", "parts": [{"say": "How many blocks are there?"}, {"answer": "Nine."}], "n": 3},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 4},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for six to ten blocks."}], "n": 5},
    {"kind": "watch", "parts": [{"do": "she should count reliably this way before moving on to 2.5."}]}
   ]},
   {"id": "2.5", "title": "Don't Move the Counters!", "optional": false, "format": "screen", "pages": "p. 35", "purpose": "Counting without moving anything.", "lines": [
    {"kind": "step", "parts": [{"say": "Uh oh, these blocks are glued down!"}, {"do": "Try to drag one. It won't move."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Can you count them without moving them?"}, {"do": "If she needs help:"}, {"say": "Start in a corner and go across."}], "n": 2},
    {"kind": "step", "parts": [{"say": "How many blocks are there?"}, {"answer": "Seven."}], "n": 3},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 4},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for six to ten blocks."}], "n": 5}
   ]},
   {"id": "2.6", "title": "Count Pictures", "optional": false, "format": "screen", "pages": "pp. 35–36", "purpose": "Counting pictures without losing track.", "lines": [
    {"kind": "step", "parts": [{"say": "How many dots are there?"}, {"do": "Suggest she start in a corner and touch each dot."}], "n": 1},
    {"kind": "step", "parts": [{"say": "How many dots?"}, {"answer": "Ten."}], "n": 2},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for the other four pictures."}], "n": 4}
   ]},
   {"id": "2.7", "title": "Play Store with Pennies", "optional": false, "format": "screen", "pages": "pp. 36–37", "purpose": "Counting out a given number, up to ten.", "lines": [
    {"kind": "step", "parts": [{"say": "Welcome to my store! You have ten pennies."}], "n": 1},
    {"kind": "step", "parts": [{"do": "She taps the toy she wants."}, {"say": "That train costs eight pennies."}, {"do": "Choose the same price under **Price**. She puts eight pennies on the counter."}], "n": 2},
    {"kind": "check", "parts": [{"do": "tap **Count with me** on the counter. If the pennies match the price, the toy comes down to her."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Tap **Give back** to return the pennies and the toy, and keep shopping with prices up to ten."}], "n": 4}
   ]},
   {"id": "2.8", "title": "Tens Treasure Hunt", "optional": true, "format": "screen", "pages": "pp. 37–38", "purpose": "Counting out ten.", "lines": [
    {"kind": "step", "parts": [{"say": "We're going on a tens treasure hunt! Can you find ten of something?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Crayons spill from their cup. She counts out ten onto the kitchen counter."}], "n": 2},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
    {"kind": "step", "parts": [{"say": "Can you find a different ten?"}, {"do": "Tap **Next round** for raisins, cotton balls and buttons, or pick one under **Treasure**. Keep going while she's interested."}], "n": 4},
    {"kind": "step", "parts": [{"do": "Look at the piles together."}, {"say": "Every pile has ten, even though they're different sizes."}], "n": 5},
    {"kind": "watch", "parts": [{"do": "she may doubt the piles are equal, because bigger looks like more. Keep the focus on counting out ten."}]}
   ]}
  ]},
  {"number": 3, "title": "Numbers from Zero to Five", "ready": {"label": "Ready for Chapter 4 when she can:", "text": "look at a line of up to five and say how many without counting; name the pairs that make five, using fingers or the frame. If she isn't ready, keep practicing, especially telling four from five by looking for the middle one."}, "activities": [
   {"id": "3.1", "title": "I Spy Numbers", "optional": false, "format": "screen", "pages": "pp. 39–40", "purpose": "Thinking of a number as a group.", "lines": [
    {"kind": "step", "parts": [{"do": "Pick a group of two large things in the room without saying which."}, {"say": "I spy with my little eye two of something."}], "n": 1},
    {"kind": "step", "parts": [{"do": "She taps her guess. If she needs help, give a clue about color or size, or look right at them."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Play with groups of one to five."}], "n": 3},
    {"kind": "turn", "parts": [{"do": "she picks a group, and you guess."}], "n": 4}
   ]},
   {"id": "3.2", "title": "Hide the Toys", "optional": false, "format": "screen", "pages": "pp. 40–41", "purpose": "Seeing up to five without counting, and the pairs that make five.", "lines": [
    {"kind": "step", "parts": [{"say": "How many toys are there?"}, {"answer": "Five."}, {"say": "Close your eyes!"}, {"do": "Move one toy under the blanket."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Open your eyes. How many toys can you see?"}, {"answer": "Four."}, {"say": "How many are under the blanket?"}, {"answer": "One."}, {"do": "She can look at the lumps."}], "n": 2},
    {"kind": "check", "parts": [{"do": "she lifts the blanket."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Play with different numbers hidden, including all five and none."}], "n": 4},
    {"kind": "turn", "parts": [{"do": "she hides toys, and you answer."}], "n": 5},
    {"kind": "step", "parts": [{"do": "For more of a challenge, tap **Scatter** before hiding."}], "n": 6},
    {"kind": "watch", "parts": [{"do": "four and five are easy to mix up. A line of five has a toy in the middle, and a line of four has a gap."}]}
   ]},
   {"id": "3.3", "title": "Peek-a-Boo Fingers", "optional": false, "format": "card", "pages": "p. 42", "purpose": "Seeing up to five without counting.", "lines": [
    {"kind": "step", "parts": [{"do": "Do 1.3 quickly as a review."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Put your hand behind your back and hold up three fingers."}, {"say": "I'm going to show you my fingers really fast. Tell me how many!"}, {"do": "Flash your hand and hide it again."}], "n": 2},
    {"kind": "step", "parts": [{"say": "How many fingers?"}, {"do": "Then show your hand again so she can check."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Repeat from zero to five, with a fist for zero."}], "n": 4},
    {"kind": "turn", "parts": [{"do": "she flashes her fingers, and you answer."}], "n": 5},
    {"kind": "watch", "parts": [{"do": "flash fast so she sees instead of counts, but never push her to guess. She can always count."}]}
   ]},
   {"id": "3.4", "title": "Fingers Up, Fingers Down", "optional": false, "format": "card", "pages": "p. 43", "purpose": "The pairs that make five.", "lines": [
    {"kind": "step", "parts": [{"do": "Show four fingers with your palm toward you."}, {"say": "How many fingers are up?"}, {"answer": "Four."}, {"say": "How many are down?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Give her time to think, then turn your hand so she can check."}, {"answer": "One."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat with other numbers."}], "n": 3},
    {"kind": "turn", "parts": [{"do": "she quizzes you."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "let her work it out her own way, whether that's copying your hand or peeking at its edge."}]}
   ]},
   {"id": "3.5", "title": "Counters on the Five-Frame", "optional": false, "format": "screen", "pages": "pp. 44–45", "purpose": "Meeting the five-frame.", "lines": [
    {"kind": "step", "parts": [{"do": "Put three blocks on the five-frame. They fill from the left."}, {"say": "How many blocks?"}, {"answer": "Three."}], "n": 1},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat from zero to five."}], "n": 3},
    {"kind": "step", "parts": [{"say": "Can you put four blocks on the frame?"}, {"do": "She fills it to four, then to other numbers you name."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "encourage her to see the number, but let her count if she isn't sure."}]}
   ]},
   {"id": "3.6", "title": "Peek-a-Boo Counters on the Five-Frame", "optional": false, "format": "screen", "pages": "p. 45", "purpose": "Seeing up to five without counting.", "lines": [
    {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Put one block on the frame, and the cover closes."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Open your eyes. Watch closely!"}, {"do": "Tap **Peek**, and the cover lifts for a second."}], "n": 2},
    {"kind": "step", "parts": [{"say": "How many blocks?"}, {"answer": "One."}], "n": 3},
    {"kind": "check", "parts": [{"do": "she taps the cover and looks for as long as she likes."}], "n": 4},
    {"kind": "step", "parts": [{"do": "Repeat from zero to five."}], "n": 5},
    {"kind": "watch", "parts": [{"do": "go as fast as she can manage without frustration. **Peek length** changes how long the cover stays up."}]}
   ]},
   {"id": "3.7", "title": "Missing Counters on the Five-Frame", "optional": false, "format": "screen", "pages": "pp. 45–46", "purpose": "Picturing the pairs that make five.", "lines": [
    {"kind": "step", "parts": [{"do": "Put four blocks on the frame."}, {"say": "How many blocks?"}, {"answer": "Four."}, {"say": "How many more would fill the frame?"}, {"answer": "One."}], "n": 1},
    {"kind": "check", "parts": [{"do": "she fills the frame."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat from zero to five."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Then play it as peek-a-boo: tap **Peek** for a quick look before you ask."}], "n": 4}
   ]},
   {"id": "3.8", "title": "Hidden Handfuls", "optional": false, "format": "screen", "pages": "pp. 46–47", "purpose": "The pairs that make five.", "lines": [
    {"kind": "step", "parts": [{"say": "Here are five blocks."}, {"do": "Choose the split with **Left hand**, then tap **Hide**. The blocks go onto two mats, and a hand comes down over each."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Tap one hand to lift it. It holds three."}, {"say": "I started with five. How many are in my other hand?"}, {"answer": "Two."}], "n": 2},
    {"kind": "step", "parts": [{"do": "If she isn't sure, put the three on the five-frame."}, {"say": "How many boxes are empty?"}], "n": 3},
    {"kind": "check", "parts": [{"do": "she taps the other hand to lift it."}], "n": 4},
    {"kind": "step", "parts": [{"do": "Repeat with other splits of five."}], "n": 5},
    {"kind": "turn", "parts": [{"do": "she splits them, and you answer."}], "n": 6}
   ]}
  ]},
  {"number": 4, "title": "Numbers from Six to Ten", "ready": {"label": "Ready for Chapter 5 when she can:", "text": "say how many blocks are on the ten-frame without counting each one (counting on from five is fine); name the pairs that make ten, using fingers or the ten-frame. She doesn't need to memorize them."}, "activities": [
   {"id": "4.1", "title": "Five Fingers and Some More", "optional": false, "format": "card", "pages": "pp. 49–50", "purpose": "Six to ten as five and some more.", "lines": [
    {"kind": "step", "parts": [{"do": "Count to ten on your fingers together."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Show six fingers, five on one hand and one on the other."}, {"say": "How many on this hand?"}, {"answer": "Five."}, {"say": "On this hand?"}, {"answer": "One."}, {"say": "How many altogether?"}, {"answer": "Six."}], "n": 2},
    {"kind": "step", "parts": [{"do": "If she knew right away:"}, {"say": "How did you know?"}, {"do": "If she counted every finger:"}, {"say": "This hand has five, so I can count on. Five… six."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Repeat with seven to ten. Point out how many more than five each one is."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "show her how to count on from five, but never push it."}]}
   ]},
   {"id": "4.2", "title": "Peek-a-Boo Fingers with Two Hands", "optional": false, "format": "card", "pages": "p. 51", "purpose": "Seeing six to ten as five and some more.", "lines": [
    {"kind": "step", "parts": [{"do": "Behind your back, hold up seven fingers, five and two. Flash your hands."}, {"say": "How many fingers?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Show your hands again so she can check."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat with six to ten."}], "n": 3},
    {"kind": "turn", "parts": [{"do": "she flashes, and you answer."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "children move from counting every finger, to counting on from five, to just knowing. If she still counts every finger after a few tries, move on, since the next activities help too."}]}
   ]},
   {"id": "4.3", "title": "Race to Ten Game", "optional": false, "format": "screen", "pages": "p. 52", "purpose": "Meeting the ten-frame.", "lines": [
    {"kind": "step", "parts": [{"say": "How many boxes does this frame have?"}, {"answer": "Ten."}, {"say": "It's two fives put together. See the thick line?"}], "n": 1},
    {"kind": "step", "parts": [{"say": "Let's race to fill our frames! Heads, you add one block. Tails, you add two."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Take turns flipping the coin, then tapping your frame once for each block. After each turn:"}, {"say": "How many blocks do you have now?"}], "n": 3},
    {"kind": "step", "parts": [{"do": "The first full frame wins."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "as her frame fills, encourage her to count on from five."}]}
   ]},
   {"id": "4.4", "title": "Hidden Counters on the Ten-Frame", "optional": false, "format": "screen", "pages": "pp. 53–54", "purpose": "Counting on from five.", "lines": [
    {"kind": "step", "parts": [{"do": "Put seven blocks on the ten-frame without counting them out loud. Tap **Cover five**."}], "n": 1},
    {"kind": "step", "parts": [{"say": "How many blocks are on the frame?"}, {"do": "Encourage:"}, {"say": "There are five under the cover. Five… six, seven."}, {"answer": "Seven."}], "n": 2},
    {"kind": "check", "parts": [{"do": "she lifts the cover."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Repeat with six to ten. If counting on is hard, have her picture the five under the cover, or lift it."}], "n": 4},
    {"kind": "step", "parts": [{"do": "For more of a challenge, tap **Peek** to show the whole frame for two seconds instead. **Peek length** changes how long."}], "n": 5}
   ]},
   {"id": "4.5", "title": "Nickels and Pennies", "optional": true, "format": "screen", "pages": "pp. 54–55", "purpose": "Counting on from five with coins.", "lines": [
    {"kind": "step", "parts": [{"say": "A penny is worth one cent. A nickel is worth five cents, the same as five pennies."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Show a nickel and a penny."}, {"say": "How much are they worth together?"}, {"do": "Encourage:"}, {"say": "The nickel is five… six."}, {"answer": "Six cents."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat with seven to ten cents."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Play store with prices from six to ten cents, set with **Price**. She taps a toy and pays with the nickel and pennies."}], "n": 4},
    {"kind": "check", "parts": [{"do": "tap **Count with me**. The nickel lights first, for five. If the coins match the price, the toy comes down to her. **Give back** returns the coins and the toy."}], "n": 5},
    {"kind": "watch", "parts": [{"do": "one coin standing for five is a big idea. Skip this if it goes over her head."}]}
   ]},
   {"id": "4.6", "title": "Fingers Up, Fingers Down to Ten", "optional": false, "format": "card", "pages": "pp. 55–56", "purpose": "The pairs that make ten.", "lines": [
    {"kind": "step", "parts": [{"do": "Show eight fingers, five and three, with your palms toward you."}, {"say": "How many fingers are up?"}, {"answer": "Eight."}, {"say": "How many are down?"}, {"answer": "Two."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Turn your hands so she can check."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat with six to ten, including ten, so the answer is zero down."}], "n": 3},
    {"kind": "turn", "parts": [{"do": "she quizzes you."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "starting from the bigger number is easier. For a challenge, try smaller numbers."}]}
   ]},
   {"id": "4.7", "title": "Missing Counters on the Ten-Frame", "optional": false, "format": "screen", "pages": "pp. 56–57", "purpose": "The pairs that make ten.", "lines": [
    {"kind": "step", "parts": [{"do": "Put nine blocks on the ten-frame."}, {"say": "How many blocks?"}, {"answer": "Nine."}, {"say": "How many more would fill it?"}, {"answer": "One."}], "n": 1},
    {"kind": "check", "parts": [{"do": "she fills the frame."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Repeat with six to ten."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Then play it as peek-a-boo: tap **Peek** for a quick look before you ask."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "for a challenge, try smaller numbers."}]}
   ]}
  ]},
  {"number": 5, "title": "Written Numerals from 0 to 10", "ready": {"label": "Ready for Chapter 6 when she can:", "text": "readily name the numerals from 0 to 10. If she isn't ready, play her favorite games from this chapter again."}, "activities": [
   {"id": "5.1", "title": "Number Snack", "optional": false, "format": "screen", "pages": "pp. 59–60", "purpose": "Numerals stand for amounts.", "lines": [
    {"kind": "step", "parts": [{"do": "Tap **Write**. The numerals 0 to 10 appear one at a time on eleven cards. Say each one as it appears."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Can you put the right number of raisins on each card?"}, {"do": "No raisins on the 0, one on the 1, and so on up to ten."}], "n": 2},
    {"kind": "step", "parts": [{"say": "Let's count from zero to ten. Point to each card as we go."}], "n": 3},
    {"kind": "check", "parts": [{"do": "tap **Count with me** to count the snacks on the card she just filled. A tap on a snack takes it off."}], "n": 4},
    {"kind": "step", "parts": [{"do": "Tap **Snack time**, and the snacks are eaten. The cards carry over to 5.2."}], "n": 5}
   ]},
   {"id": "5.2", "title": "Making Number Pictures", "optional": false, "format": "screen", "pages": "pp. 60–61", "purpose": "Getting to know the numerals 0 to 10.", "lines": [
    {"kind": "step", "parts": [{"say": "Let's count from zero to ten. Point to each card as we go."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Let's put pictures on the cards. How many suns go on the 2?"}, {"do": "She picks a picture and taps a card once for each stamp."}], "n": 2},
    {"kind": "check", "parts": [{"do": "tap **Count with me** to count the pictures on the card she just stamped."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Take turns stamping if she likes."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "if she tires, finish the cards another day."}]}
   ]},
   {"id": "5.3", "title": "Number Race Game", "optional": false, "format": "screen", "pages": "pp. 61–62", "purpose": "Naming the numerals 0 to 10.", "lines": [
    {"kind": "step", "parts": [{"do": "Both tokens start on 0."}, {"say": "Heads, you move one space. Tails, you move two."}], "n": 1},
    {"kind": "step", "parts": [{"do": "On each move, tap your token once for each space, and say where you start and every number you land on."}, {"say": "Three, four, five."}], "n": 2},
    {"kind": "step", "parts": [{"do": "The first to land exactly on ten wins. Play several quick games."}], "n": 3}
   ]},
   {"id": "5.4", "title": "Number Jump", "optional": false, "format": "screen", "pages": "pp. 62–63", "purpose": "Naming the numerals 0 to 10.", "lines": [
    {"kind": "step", "parts": [{"say": "Let's hop the frog from zero to ten! Say each number as he lands."}], "n": 1},
    {"kind": "step", "parts": [{"do": "She taps the next stone, and the frog hops."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Play again: tap **Animal** for a different animal, or try a different way of hopping."}], "n": 3},
    {"kind": "watch", "parts": [{"do": "if she isn't sure of a numeral, she can work it out from the one before it."}]}
   ]},
   {"id": "5.5", "title": "Mixed-Up Number Jump", "optional": false, "format": "screen", "pages": "pp. 63–64", "purpose": "Matching spoken numbers to numerals.", "lines": [
    {"kind": "step", "parts": [{"do": "The stones scatter."}, {"say": "Can you hop to zero, then one, then two, all the way to ten?"}, {"do": "**Scatter** mixes them up again."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Now as fast as you can!"}], "n": 2},
    {"kind": "step", "parts": [{"say": "Hop to seven!"}, {"do": "Call out the numbers in mixed-up order."}], "n": 3}
   ]},
   {"id": "5.6", "title": "Number Card Matching", "optional": false, "format": "screen", "pages": "p. 64", "purpose": "Matching numerals.", "lines": [
    {"kind": "step", "parts": [{"do": "One set of cards lies in a row from 0 to 10, with the other set in a face-down pile."}], "n": 1},
    {"kind": "step", "parts": [{"do": "She taps the pile to turn over the top card."}, {"say": "What number is that?"}, {"do": "She drags it under its match."}], "n": 2},
    {"kind": "step", "parts": [{"do": "When all the cards are down, she points to each one and names it, from zero to ten."}], "n": 3}
   ]},
   {"id": "5.7", "title": "Number Card Line-Up", "optional": false, "format": "screen", "pages": "pp. 64–65", "purpose": "Putting the numerals in order.", "lines": [
    {"kind": "step", "parts": [{"say": "Can you put these cards in order from zero to ten?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Tap **Shuffle**."}, {"say": "Now as fast as you can!"}], "n": 2},
    {"kind": "watch", "parts": [{"do": "this is much harder, because there's no row to match. If it's a struggle, go back to earlier activities before 5.8."}]}
   ]},
   {"id": "5.8", "title": "Number Memory Game", "optional": false, "format": "screen", "pages": "pp. 65–66", "purpose": "Matching and naming numerals.", "lines": [
    {"kind": "step", "parts": [{"say": "On your turn, turn over two cards. If they match, you keep them."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Take turns, and say each number out loud as it's turned over. A glow shows whose turn it is."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Whoever has the most pairs at the end wins."}], "n": 3}
   ]},
   {"id": "5.9", "title": "Go Fish Game", "optional": false, "format": "screen", "pages": "p. 66", "purpose": "Matching and naming numerals.", "lines": [
    {"kind": "step", "parts": [{"do": "You each have five cards, and the app holds the other hand face down. The rest of the cards are the pond."}], "n": 1},
    {"kind": "step", "parts": [{"do": "On her turn, she taps a card to ask for that number."}, {"say": "Do you have a four?"}, {"do": "If the app doesn't have it:"}, {"say": "Go fish!"}, {"do": "She takes a card from the pond."}], "n": 2},
    {"kind": "step", "parts": [{"do": "On the app's turn, one of its cards stands up to ask. Read it with her. She taps her match to give it, or taps **Go fish**."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Pairs go down in front of each player. Play until all the cards are matched."}], "n": 4}
   ]},
   {"id": "5.10", "title": "Number Scavenger Hunt", "optional": true, "format": "screen", "pages": "pp. 66–67", "purpose": "Matching numerals to real amounts.", "lines": [
    {"kind": "step", "parts": [{"say": "There are groups of things all over these cubbies. Can you find a group for each card?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "She puts each card next to a group that matches it."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Go back to each card and count its group together: a tap on a cubby counts it. Any group that matches counts."}], "n": 3}
   ]}
  ]},
  {"number": 6, "title": "Comparing Quantities and Numbers", "ready": {"label": "Ready for Chapter 7 when she can:", "text": "compare any two numbers from zero to ten, with blocks or by the numerals."}, "activities": [
   {"id": "6.1", "title": "Compare Cookies, Part One", "optional": false, "format": "screen", "pages": "pp. 69–70", "purpose": "More and fewer.", "lines": [
    {"kind": "step", "parts": [{"do": "Tap **Serve**. The bunny gets a big pile of cookies, and the bear gets two."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Which animal has more cookies?"}, {"say": "Which has fewer?"}, {"do": "A tap on a plate counts its cookies."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Encourage a full sentence."}, {"say": "The bear has fewer cookies than the bunny."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for other very different amounts. Sometimes one plate is empty."}], "n": 4}
   ]},
   {"id": "6.2", "title": "Compare Cookies, Part Two", "optional": false, "format": "screen", "pages": "pp. 70–71", "purpose": "Comparing small amounts by counting.", "lines": [
    {"kind": "step", "parts": [{"say": "How many cookies does the bunny have?"}, {"answer": "Four."}, {"say": "How many does the bear have?"}, {"answer": "Two."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Which animal has more?"}, {"say": "Which has fewer?"}], "n": 2},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts of five or fewer. Sometimes they're equal:"}, {"say": "They have the same."}, {"do": "Sometimes one has zero."}], "n": 3},
    {"kind": "check", "parts": [{"do": "tap **Line up**, and the cookies line up in two even rows, one across from the other."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "naming how many first, so she compares numbers and not how much space the cookies take up."}]}
   ]},
   {"id": "6.3", "title": "Equal Fish in the Pond", "optional": false, "format": "screen", "pages": "pp. 71–72", "purpose": "The word equal.", "lines": [
    {"kind": "step", "parts": [{"say": "These are fish ponds."}, {"do": "Your pond has four fish, set with **My fish**."}, {"say": "Can you put the same number of fish in your pond?"}, {"do": "She drags fish from the crate."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Our ponds have an equal number of fish."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Tap **Again** to clear her pond, and **Next round** for six, three, zero and eight fish. Say"}, {"say": "equal"}, {"do": "each time. A tap on a pond counts its fish."}], "n": 3}
   ]},
   {"id": "6.4", "title": "More and Fewer Fish in the Pond", "optional": false, "format": "screen", "pages": "pp. 72–73", "purpose": "Making a group with more or fewer.", "lines": [
    {"kind": "step", "parts": [{"do": "Put five fish in your pond."}, {"say": "How many fish are in my pond?"}, {"answer": "Five."}, {"say": "Can you make yours equal?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Add one fish to yours with **My fish**."}, {"say": "Whose pond has more fish now?"}, {"say": "Whose has fewer?"}], "n": 2},
    {"kind": "step", "parts": [{"do": "Clear the ponds. Put three fish in yours."}, {"say": "How many fish are in my pond? Can you put more fish in your pond than mine?"}, {"do": "Repeat with two, five and eight."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Put six fish in yours."}, {"say": "Can you put fewer fish in your pond than mine?"}, {"do": "Repeat with seven and three."}], "n": 4},
    {"kind": "step", "parts": [{"do": "Put one fish in yours."}, {"say": "Can you put fewer than mine?"}, {"answer": "Zero."}], "n": 5},
    {"kind": "watch", "parts": [{"do": "ask how many are in your pond before she starts, so she thinks about the number."}]}
   ]},
   {"id": "6.5", "title": "Who Has More?", "optional": false, "format": "screen", "pages": "pp. 74–75", "purpose": "Comparing amounts on the ten-frame.", "lines": [
    {"kind": "step", "parts": [{"do": "She taps her bag, and a handful lands on her ten-frame."}, {"say": "How many blocks did you get?"}], "n": 1},
    {"kind": "step", "parts": [{"do": "Tap your bag, the top one."}, {"say": "How many did I get?"}], "n": 2},
    {"kind": "step", "parts": [{"say": "Do you have more than me, fewer, or the same?"}], "n": 3},
    {"kind": "step", "parts": [{"do": "Repeat several times."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "a handful far from hers is easier, and a handful close to hers is harder."}]}
   ]},
   {"id": "6.6", "title": "Dice War", "optional": false, "format": "screen", "pages": "p. 75", "purpose": "Comparing dots without lining them up.", "lines": [
    {"kind": "step", "parts": [{"do": "You each tap your die to roll it."}, {"say": "How many dots?"}], "n": 1},
    {"kind": "step", "parts": [{"say": "Whose die has more dots?"}, {"do": "The higher roll gets a point. Keep the points yourself; the screen keeps no score."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Play to five points, or as long as she likes."}], "n": 3},
    {"kind": "step", "parts": [{"do": "If she isn't sure, tap **Blocks** to put matching blocks on the ten-frames to compare."}], "n": 4}
   ]},
   {"id": "6.7", "title": "Ten-Frame War", "optional": false, "format": "screen", "pages": "p. 76", "purpose": "Comparing numerals with blocks.", "lines": [
    {"kind": "step", "parts": [{"do": "You each tap your pile to turn over your top card, then tap your ten-frame once for each block. A tap on the last block takes it off."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Who has more?"}, {"do": "Tap the bigger number, and it wins both cards."}], "n": 2},
    {"kind": "step", "parts": [{"do": "When the cards run out, count who won more: a tap on a row of winnings counts it."}], "n": 3},
    {"kind": "watch", "parts": [{"do": "if she compares the numerals easily without blocks, go on to 6.8."}]}
   ]},
   {"id": "6.8", "title": "War Card Game", "optional": true, "format": "screen", "pages": "pp. 76–77", "purpose": "Comparing numerals.", "lines": [
    {"kind": "step", "parts": [{"do": "You each tap your pile to turn over your top card."}, {"say": "Which number is bigger?"}, {"do": "Tap the bigger number, and it wins both cards."}], "n": 1},
    {"kind": "step", "parts": [{"do": "When the cards run out, count who won more: a tap on a row of winnings counts it."}], "n": 2},
    {"kind": "watch", "parts": [{"do": "ask which number comes later when you count. If it's hard, go back to 6.7."}]}
   ]}
  ]},
  {"number": 7, "title": "Addition and Subtraction Stories", "ready": {"label": "When she finishes Chapter 7:", "text": "she understands adding as putting groups together and subtracting as taking some away. The book's next step is a kindergarten math program."}, "activities": [
   {"id": "7.1", "title": "Penny Addition Stories, Part One", "optional": false, "format": "screen", "pages": "pp. 79–80", "purpose": "Addition as putting two groups together.", "lines": [
    {"kind": "step", "parts": [{"do": "Move the pennies from the dish to the mat as you tell the story: the first group on the left half, the pennies that join on the right."}, {"say": "I had three pennies. Then I got two more. How many pennies do I have now?"}, {"answer": "Five."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Tell more short stories with small numbers."}, {"say": "I had two pennies, and then I found one more."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Include zero."}, {"say": "I had three pennies, and I didn't get any more. How many do I have?"}], "n": 3},
    {"kind": "check", "parts": [{"do": "tap **Count with me**. **Again** puts the pennies back in the dish."}], "n": 4},
    {"kind": "watch", "parts": [{"do": "gently encourage her to see the total instead of counting by ones, but let her count if she needs to."}]}
   ]},
   {"id": "7.2", "title": "Penny Addition Stories, Part Two", "optional": false, "format": "screen", "pages": "pp. 80–81", "purpose": "Acting out addition.", "lines": [
    {"kind": "step", "parts": [{"say": "I had four pennies, and then I got three more. Can you show that with pennies?"}, {"do": "She makes a group of four and a group of three."}], "n": 1},
    {"kind": "step", "parts": [{"say": "How many pennies are there altogether?"}, {"answer": "Seven."}, {"do": "Check: tap **Count with me**."}], "n": 2},
    {"kind": "turn", "parts": [{"say": "Now you tell a penny story!"}, {"do": "She tells it and moves the pennies."}], "n": 3},
    {"kind": "step", "parts": [{"do": "If she's stuck:"}, {"say": "How about starting with two pennies, and then you earn some more?"}], "n": 4},
    {"kind": "watch", "parts": [{"do": "keep the numbers small, so the idea of joining stays the focus."}]}
   ]},
   {"id": "7.3", "title": "Add Handfuls", "optional": false, "format": "screen", "pages": "pp. 81–82", "purpose": "Putting two groups together.", "lines": [
    {"kind": "step", "parts": [{"do": "Your hands held three blocks and four blocks, now on the two mats."}, {"say": "How many blocks do I have altogether?"}, {"answer": "Seven."}], "n": 1},
    {"kind": "step", "parts": [{"do": "Encourage her to count on from four."}, {"say": "Four… five, six, seven."}], "n": 2},
    {"kind": "check", "parts": [{"do": "tap **Count with me**. It counts the bigger handful first, so the lights count on."}], "n": 3},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for other totals under ten. Sometimes one hand is empty."}], "n": 4},
    {"kind": "turn", "parts": [{"do": "she drags blocks from the tray onto the two mats, and you answer."}], "n": 5}
   ]},
   {"id": "7.4", "title": "Fish Pond Addition Stories", "optional": false, "format": "screen", "pages": "p. 82", "purpose": "Using pictures to add.", "lines": [
    {"kind": "step", "parts": [{"do": "Put two light fish and three dark fish in the pond."}, {"say": "How many fish are in the pond?"}, {"answer": "Five."}], "n": 1},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Tap **Next round** for other small amounts. Sometimes there are none of one color."}], "n": 3}
   ]},
   {"id": "7.5", "title": "Penny Subtraction Stories", "optional": false, "format": "screen", "pages": "p. 83", "purpose": "Subtraction as taking some away.", "lines": [
    {"kind": "step", "parts": [{"do": "Three pennies are on the mat. Drag them back to the dish as you tell the story."}, {"say": "I had three pennies. Then I lost two. How many do I have now?"}, {"answer": "One."}], "n": 1},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Set how many start on the mat with **Pennies**, and tell more short stories."}, {"say": "I had four pennies, and I gave two away."}, {"say": "I had five, and I spent three."}], "n": 3}
   ]},
   {"id": "7.6", "title": "Subtraction Snack", "optional": false, "format": "screen", "pages": "pp. 83–85", "purpose": "Acting out subtraction.", "lines": [
    {"kind": "step", "parts": [{"do": "She drags one snack from the bowl into each box of the ten-frame."}, {"say": "How many snacks are there?"}, {"answer": "Ten."}], "n": 1},
    {"kind": "step", "parts": [{"say": "Let's pretend you're a big hungry giant!"}, {"do": "A dinosaur, a monkey or anything she likes works too."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Tell the story. She taps once for each snack the giant eats, and it eats from the right end, so the snacks left still fill from the left. Check with **Count with me** whenever she likes."}], "n": 3},
    {"kind": "step", "parts": [{"say": "The giant had ten snacks, and he gobbled up three. How many are left?"}, {"answer": "Seven."}], "n": 4},
    {"kind": "step", "parts": [{"say": "He was still hungry, so he ate two more. How many now?"}, {"answer": "Five."}], "n": 5},
    {"kind": "step", "parts": [{"say": "He was getting full, so he ate zero. How many now?"}, {"answer": "Five."}], "n": 6},
    {"kind": "step", "parts": [{"say": "After a nap he ate four. How many now?"}, {"answer": "One."}], "n": 7},
    {"kind": "step", "parts": [{"say": "Then he ate the last one. How many now?"}, {"answer": "Zero."}], "n": 8},
    {"kind": "step", "parts": [{"do": "Tap **Again** and play with a different starting number under ten."}], "n": 9}
   ]},
   {"id": "7.7", "title": "Balloon Subtraction Stories", "optional": false, "format": "screen", "pages": "p. 86", "purpose": "Using pictures to subtract.", "lines": [
    {"kind": "step", "parts": [{"do": "Five balloons float on the screen."}, {"say": "I had five balloons, but two popped."}, {"do": "Tap two to pop them."}, {"say": "How many are left?"}, {"answer": "Three."}], "n": 1},
    {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
    {"kind": "step", "parts": [{"do": "Set how many with **Balloons**, and tell more stories."}, {"say": "I had four balloons, and one popped."}, {"say": "I had five, and all five popped."}], "n": 3},
    {"kind": "turn", "parts": [{"do": "she picks how many balloons, pops some and tells her story."}], "n": 4}
   ]}
  ]}
 ]
};
