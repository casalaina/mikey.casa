// Content for the house guide. Order follows the walkthrough video.
// Strings may contain simple inline HTML (<b>, <i>); it's our own content.

export const ovenDial = [
  [1, "Off"],
  [2, "Fast preheat"],
  [3, "Top + bottom heat"],
  [4, "Grill"],
  [5, "Grill + fan"],
  [6, "Hot air + bottom heat"],
  [7, "Hot air"],
  [8, "ECO baking and roasting"],
  [9, "Aqua clean"],
  [10, "Defrosting"],
  [11, "Microwave + hot air"],
  [12, "Microwave"],
];

export const ovenPanel = [
  [13, "Display (cooking info and timer)"],
  [14, "Child lock"],
  [15, "Oven light on/off"],
  [16, "Temperature / power"],
  [17, "Timer"],
  [18, "Start / stop"],
  [19, "Multi-function selector"],
];

export const areas = [
  {
    id: "kitchen",
    name: "Kitchen",
    sections: [
      {
        id: "dishwasher",
        title: "Dishwasher",
        intro: "We usually just run it on Eco overnight.",
        steps: [
          "Load it up and pick the <b>Eco</b> program.",
          "The left button is a little sticky. The right one works fine.",
          "Press and hold <b>Start</b>. That’s it.",
        ],
      },
      {
        id: "oven",
        title: "Oven & microwave",
        intro: "One machine that does both. The left dial picks what it does, the right dial sets the numbers.",
        steps: [
          "Turn the left dial to a function (see the symbols below).",
          "Press <b>°C | W</b> and turn the right dial to set the temperature, or the power when microwaving.",
          "Press the <b>clock</b> button and turn the right dial to set a time.",
          "Press <b>✓ | ✕</b> to start, and again to stop.",
        ],
        tips: [
          "Switching between time and temperature can be a bit fiddly. If the right dial changes the wrong thing, press <b>°C | W</b> or the <b>clock</b> again to pick which one you’re setting.",
        ],
        oven: true,
      },
      {
        id: "espresso",
        title: "Espresso machine",
        intro: "It’s plumbed into the water line, so you never need to fill it.<span class='screen-only'> Watch the video once and you’re set.</span>",
        steps: [
          "Press <b>both buttons</b> to turn it on. Same to turn it off.",
          "Grind into the portafilter (button at the back of the grinder), flatten, tamp hard, lock it in tight.",
          "Pull the shot, about 20 to 30 seconds. Nothing scientific.",
          "Knock the used grounds into the sink and rinse. They’re fine for the plumbing.",
        ],
        tips: [
          "Don’t overfill or pack it too tight: too much pressure can push the portafilter loose.",
          "Empty the drip tray at the bottom once in a while.",
          "Spare beans are in the vacuum container next to the machine.",
          "For milk: let the water out of the steam wand first, use a cold jug, and wipe the wand right after.",
        ],
        video: {
          src: "/casa/coffee.mp4",
          poster: "/casa/coffee.jpg",
          captions: "/casa/coffee.vtt",
          chapters: [
            [0, "Turn it on"],
            [7, "Water line and drip tray"],
            [26, "Single, double and split baskets"],
            [38, "Grind a double shot"],
            [57, "Tamp it and lock it in"],
            [72, "Pull the shot (about 30 seconds)"],
            [96, "Refill the beans"],
            [111, "Single shot"],
            [135, "Don’t pack it too tight"],
            [150, "Clean out the grounds"],
            [171, "Clean the machine (blind filter)"],
            [193, "Cappuccino: let the water out first"],
            [221, "Cold jug, then steam the milk"],
            [276, "Pour"],
            [296, "Wipe the steam wand and turn it off"],
          ],
        },
      },
      {
        id: "filter-coffee",
        title: "Filter coffee",
        intro: "The Moccamaster is for regular filter coffee. We’ve left some coffee out for you.",
        steps: [
          "Filters are in the drawer right below it.",
          "That drawer also has a bunch of other utensils and the spare keys.",
        ],
      },
    ],
  },
  {
    id: "living-room",
    name: "Living room",
    sections: [
      {
        id: "record-player",
        title: "Record player",
        intro: "It plays through the Sonos automatically, so there’s nothing else to switch on.",
        steps: [
          "Put a record on. If it’s dusty, use the brush while it turns.",
          "Press start for almost every normal record. The arm moves into place by itself.",
          "Press stop to stop.",
          "For a 45 (a single), press <b>45</b> and it plays from the middle at 45 RPM.",
        ],
        tips: [
          "It should stop at the end of a record, but not always. Keep an eye on it so it doesn’t spin all night.",
          "Play any record you like. The left cabinet is mostly music from after 2000, the right one mostly from before.",
        ],
        video: {
          src: "/casa/record.mp4",
          poster: "/casa/record.jpg",
          captions: "/casa/record.vtt",
          chapters: [
            [0, "Put a record on and clean it"],
            [13, "Start it (plays through the Sonos)"],
            [36, "Stop it"],
            [46, "Play a 45"],
            [58, "Exception: an LP that plays at 45"],
          ],
        },
      },
      {
        id: "tv",
        title: "TV",
        intro: "Keep it simple and use the remote.",
        steps: [
          "Press and hold <b>1</b> for regular TV. It opens Odido, with Dutch and international channels.",
          "Press and hold <b>2</b> for Disney+.",
          "For Netflix, press the left of the two white buttons near the bottom. The label has worn off.",
        ],
      },
      {
        id: "sonos",
        title: "Sonos & music",
        intro: "Once you’re on the Wi-Fi, you can play music to the speakers.",
        steps: [
          "The speaker downstairs is called <b>Ringo</b>.",
          "Upstairs is <b>Cosmo</b>, but you probably won’t need that one.",
          "Ringo should show up under AirPlay or in the Sonos app.",
        ],
      },
      {
        id: "piano",
        title: "Piano",
        intro: "If you play, go for it.",
        steps: [
          "There’s a silent switch on the left. Put it on silent and plug in headphones if you want to play quietly.",
          "Headphones and plug adapters for different devices are in the drawer under the lamp.",
        ],
      },
    ],
  },
  {
    id: "around",
    name: "Around the house",
    sections: [
      {
        id: "cleaning",
        title: "Cleaning & vacuum",
        intro: "Extra cleaning supplies are in the closet under the stairs. The Dyson lives there too.",
        steps: [
          "The Dyson is a bit older now. Press the top button to switch it to the highest (red) mode.",
          "Red mode has the best suction but drains the battery faster, so plan for short bursts.",
          "The proper vacuum is either upstairs near the washer and dryer, or in the same closet under the stairs.",
        ],
      },
      {
        id: "heating",
        title: "Heating",
        intro: "Everything runs on a master schedule, so you shouldn’t need to touch much.",
        steps: [
          "The floor heating follows the thermostat on the wall.",
          "Each radiator has its own knob, and most of them are smart. Turn them to make a room warmer or cooler.",
        ],
        tips: [
          "If the schedule feels too cold or too warm and you keep adjusting things, the easiest thing is to drop me a line and I’ll adjust it.",
          "If a radiator knob falls off, it’s not a big deal: line it up with the screw part and screw it back on. Drop me a line if it happens and I can help.",
        ],
      },
      {
        id: "garage-bikes",
        title: "Garage & bikes",
        intro: "Feel free to borrow the bikes.",
        steps: [
          "The garage door opener is in the bowl under the coffee maker.",
          "To change the seat height, there’s a triangle-shaped tool by the tool wall.",
        ],
      },
    ],
  },
  {
    id: "bathroom",
    name: "Bathroom & laundry",
    sections: [
      {
        id: "shower",
        title: "Shower",
        steps: [
          "<b>Left knob</b>: toward the wall for hot, toward you for cold.",
          "<b>Right knob</b>: toward the wall for the rain shower, toward you for the hand sprayer.",
          "For the vent, use the square switch near the window. Press the <b>hourglass</b> button to run it for a while as you shower.",
          "Please squeegee the water off after you’re done.",
        ],
      },
      {
        id: "laundry",
        title: "Washer & dryer",
        laundry: [
          {
            name: "Washer (left)",
            steps: [
              "Put the clothes in and close the door.",
              "Pour a capful of liquid detergent into the drawer at the top left of the machine.",
              "Press the power button, turn the dial to a program (<b>Katoen</b> or <b>Eco 40-60</b> suits most loads), then press <b>Start/Pauze</b>.",
            ],
          },
          {
            name: "Dryer (right)",
            steps: [
              "Move the wet clothes over, press power, choose <b>Katoen</b> (works for most things) and press <b>Start/Pauze</b>.",
              "After every cycle, pull out the lint filter (<i>pluizenfilter</i>) inside the door, empty it into the green garbage can and slide it back in.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "upstairs",
    name: "Upstairs",
    sections: [
      {
        id: "desk",
        title: "Desk",
        intro: "Feel free to sit here whenever you need a desk or a bit of workspace. You can plug into the screen with USB-C.",
      },
      {
        id: "sheets",
        title: "Sheets & blankets",
        intro: "Extra sheets are in the wardrobe in the bedroom.",
      },
      {
        id: "printers",
        title: "Printers",
        steps: [
          "The regular printer is on the Wi-Fi. Print whatever you need.",
          "The 3D printers are best left alone, and best kept away from the kids.",
        ],
      },
    ],
  },
];
