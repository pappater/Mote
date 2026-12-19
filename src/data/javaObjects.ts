export interface JavaField {
  type: string;
  name: string;
  initialValue: string;
  meaning: string;
}

export interface JavaMethod {
  returnType: string;
  signature: string;
  effect: string;
  mutatesField?: string;
  nextValue?: string;
}

export interface JavaObjectBlueprint {
  className: string;
  displayName: string;
  category:
    | "Everyday"
    | "UI & Tech"
    | "Nature"
    | "Food & Drink"
    | "Music & Art"
    | "Space & Travel"
    | "Character"
    | string;
  summary: string;
  uiAnalogy: string;
  fields: JavaField[];
  methods: JavaMethod[];
  suggestedWord?: string;
}

const FLAGSHIP_OBJECTS: JavaObjectBlueprint[] = [
  {
    className: "EspressoCup",
    displayName: "Espresso",
    category: "Food & Drink",
    summary: "A ceramic shot cup whose heat and volume change every time you brew or sip.",
    uiAnalogy: "Like a progress-bar component: fillPercent is your state variable, and sip() is your click handler.",
    fields: [
      { type: "int", name: "temperatureC", initialValue: "68", meaning: "Current drink temperature in Celsius" },
      { type: "int", name: "fillPercent", initialValue: "100", meaning: "How full the cup is from 0 to 100" },
      { type: "String", name: "roast", initialValue: "\"Dark\"", meaning: "Flavor profile of the coffee beans" },
      { type: "boolean", name: "hasCrema", initialValue: "true", meaning: "Whether golden crema sits on top" },
    ],
    methods: [
      { returnType: "void", signature: "sip()", effect: "Lowers the fill level and cools slightly.", mutatesField: "fillPercent", nextValue: "65" },
      { returnType: "void", signature: "finish()", effect: "Drains the remaining espresso.", mutatesField: "fillPercent", nextValue: "0" },
      { returnType: "void", signature: "pullFreshShot()", effect: "Refills the cup piping hot with fresh crema.", mutatesField: "temperatureC", nextValue: "72" },
      { returnType: "boolean", signature: "isDrinkable()", effect: "Checks if temperature is warm and cup is not empty." },
    ],
  },
  {
    className: "UIButton",
    displayName: "Button",
    category: "UI & Tech",
    summary: "The classic interactive trigger you already build every day in CSS and React.",
    uiAnalogy: "Frontend disabled, loading, and label props are literally Java fields; onClick() is a Java method.",
    fields: [
      { type: "String", name: "label", initialValue: "\"Submit\"", meaning: "Visible text inside the button" },
      { type: "boolean", name: "isDisabled", initialValue: "false", meaning: "Prevents clicks when true" },
      { type: "boolean", name: "isLoading", initialValue: "false", meaning: "Shows spinner feedback while busy" },
      { type: "int", name: "clickCount", initialValue: "0", meaning: "Total number of times clicked" },
    ],
    methods: [
      { returnType: "void", signature: "click()", effect: "Fires action and increments click counter.", mutatesField: "clickCount", nextValue: "1" },
      { returnType: "void", signature: "setLoading(true)", effect: "Locks button into loading state.", mutatesField: "isLoading", nextValue: "true" },
      { returnType: "void", signature: "disable()", effect: "Makes the button non-interactive.", mutatesField: "isDisabled", nextValue: "true" },
      { returnType: "void", signature: "reset()", effect: "Restores default ready state.", mutatesField: "isLoading", nextValue: "false" },
    ],
  },
  {
    className: "Bicycle",
    displayName: "Bicycle",
    category: "Space & Travel",
    summary: "A two-wheeled machine that tracks gear, speed, and motion through simple methods.",
    uiAnalogy: "Think of gear and speedKmh as reactive values that only change when user actions like pedal() run.",
    fields: [
      { type: "int", name: "speedKmh", initialValue: "14", meaning: "Current riding speed" },
      { type: "int", name: "gear", initialValue: "3", meaning: "Active chainring gear (1–7)" },
      { type: "boolean", name: "kickstandDown", initialValue: "false", meaning: "Whether parked upright" },
      { type: "boolean", name: "bellRinging", initialValue: "false", meaning: "Audible alert status" },
    ],
    methods: [
      { returnType: "void", signature: "pedalHarder()", effect: "Accelerates forward momentum.", mutatesField: "speedKmh", nextValue: "24" },
      { returnType: "void", signature: "shiftGear(5)", effect: "Moves chain to a higher gear.", mutatesField: "gear", nextValue: "5" },
      { returnType: "void", signature: "brake()", effect: "Brings wheels to a complete stop.", mutatesField: "speedKmh", nextValue: "0" },
      { returnType: "void", signature: "ringBell()", effect: "Triggers a crisp chime for pedestrians.", mutatesField: "bellRinging", nextValue: "true" },
    ],
  },
  {
    className: "BrowserTab",
    displayName: "BrowserTab",
    category: "UI & Tech",
    summary: "Every tab in your browser holds its own URL state, title, and lifecycle actions.",
    uiAnalogy: "Multiple browser tabs are just multiple instances (new BrowserTab()) created from the exact same blueprint.",
    fields: [
      { type: "String", name: "title", initialValue: "\"Mote\"", meaning: "Text rendered in the tab strip" },
      { type: "String", name: "url", initialValue: "\"https://mote.dev\"", meaning: "Current page address" },
      { type: "boolean", name: "isPinned", initialValue: "false", meaning: "Locks tab to left side of bar" },
      { type: "boolean", name: "isMuted", initialValue: "false", meaning: "Silences tab audio output" },
    ],
    methods: [
      { returnType: "void", signature: "pin()", effect: "Pins tab permanently in place.", mutatesField: "isPinned", nextValue: "true" },
      { returnType: "void", signature: "muteAudio()", effect: "Mutes all sound from this tab.", mutatesField: "isMuted", nextValue: "true" },
      { returnType: "void", signature: "navigate(url)", effect: "Loads a new destination URL.", mutatesField: "url", nextValue: "\"https://docs.oracle.com\"" },
      { returnType: "void", signature: "reload()", effect: "Refreshes the active DOM tree." },
    ],
  },
  {
    className: "Elevator",
    displayName: "Elevator",
    category: "Everyday",
    summary: "A vertical cabin governed strictly by floor numbers, door state, and weight limits.",
    uiAnalogy: "Just like a modal drawer with isOpen and activeIndex state that smoothly transitions on events.",
    fields: [
      { type: "int", name: "currentFloor", initialValue: "1", meaning: "Floor where the cabin rests" },
      { type: "boolean", name: "doorsOpen", initialValue: "false", meaning: "Whether sliding doors are open" },
      { type: "String", name: "direction", initialValue: "\"IDLE\"", meaning: "UP, DOWN, or IDLE" },
      { type: "int", name: "passengerCount", initialValue: "2", meaning: "People currently inside" },
    ],
    methods: [
      { returnType: "void", signature: "goToFloor(8)", effect: "Moves cabin up to the 8th floor.", mutatesField: "currentFloor", nextValue: "8" },
      { returnType: "void", signature: "openDoors()", effect: "Slides doors open safely.", mutatesField: "doorsOpen", nextValue: "true" },
      { returnType: "void", signature: "closeDoors()", effect: "Closes doors before moving.", mutatesField: "doorsOpen", nextValue: "false" },
      { returnType: "boolean", signature: "isOverweight()", effect: "Returns true if load exceeds max kg." },
    ],
  },
  {
    className: "Thermostat",
    displayName: "Thermostat",
    category: "Everyday",
    summary: "Reads room temperature state and switches cooling or heating methods automatically.",
    uiAnalogy: "Identical to a dark/light theme switcher: read a stored setting, toggle mode, and update the environment.",
    fields: [
      { type: "double", name: "currentTemp", initialValue: "22.5", meaning: "Measured ambient room degrees" },
      { type: "double", name: "targetTemp", initialValue: "21.0", meaning: "Desired comfort setpoint" },
      { type: "String", name: "mode", initialValue: "\"AUTO\"", meaning: "HEAT, COOL, ECO, or AUTO" },
      { type: "boolean", name: "ecoActive", initialValue: "false", meaning: "Energy-saving threshold enabled" },
    ],
    methods: [
      { returnType: "void", signature: "setTarget(19.5)", effect: "Lowers desired temperature.", mutatesField: "targetTemp", nextValue: "19.5" },
      { returnType: "void", signature: "enableEco()", effect: "Activates low-power schedule.", mutatesField: "ecoActive", nextValue: "true" },
      { returnType: "void", signature: "switchMode(\"COOL\")", effect: "Forces cooling compressor on.", mutatesField: "mode", nextValue: "\"COOL\"" },
      { returnType: "double", signature: "getDelta()", effect: "Computes gap between current and target." },
    ],
  },
  {
    className: "Guitar",
    displayName: "Guitar",
    category: "Music & Art",
    summary: "Six tensioned strings whose tuning, capo fret, and resonance define its sound.",
    uiAnalogy: "Think of tuning and capo position as config props that reshape every chord output.",
    fields: [
      { type: "int", name: "stringCount", initialValue: "6", meaning: "Total strings mounted on neck" },
      { type: "int", name: "capoFret", initialValue: "0", meaning: "Fret clamped by capo (0 = open)" },
      { type: "boolean", name: "isTuned", initialValue: "true", meaning: "Whether pitch matches E-A-D-G-B-E" },
      { type: "String", name: "bodyWood", initialValue: "\"Spruce\"", meaning: "Acoustic tonewood material" },
    ],
    methods: [
      { returnType: "void", signature: "strum(\"Gmaj\")", effect: "Vibrates all strings to play a chord." },
      { returnType: "void", signature: "placeCapo(2)", effect: "Raises pitch by two semitones.", mutatesField: "capoFret", nextValue: "2" },
      { returnType: "void", signature: "tune()", effect: "Calibrates each string to exact Hz.", mutatesField: "isTuned", nextValue: "true" },
      { returnType: "void", signature: "removeCapo()", effect: "Returns guitar to open tuning.", mutatesField: "capoFret", nextValue: "0" },
    ],
  },
  {
    className: "Umbrella",
    displayName: "Umbrella",
    category: "Everyday",
    summary: "A compact shelter toggling between folded pocket state and open canopy.",
    uiAnalogy: "A classic boolean state machine (isOpen = !isOpen) just like a dropdown menu.",
    fields: [
      { type: "boolean", name: "isOpen", initialValue: "false", meaning: "Whether the canopy is expanded" },
      { type: "boolean", name: "isWet", initialValue: "false", meaning: "Whether fabric holds raindrops" },
      { type: "String", name: "color", initialValue: "\"Charcoal\"", meaning: "Canopy fabric color" },
      { type: "int", name: "ribCount", initialValue: "8", meaning: "Structural metal spokes" },
    ],
    methods: [
      { returnType: "void", signature: "popOpen()", effect: "Expands canopy overhead.", mutatesField: "isOpen", nextValue: "true" },
      { returnType: "void", signature: "collapse()", effect: "Folds canopy back into sleeve.", mutatesField: "isOpen", nextValue: "false" },
      { returnType: "void", signature: "shakeDry()", effect: "Clears water droplets from fabric.", mutatesField: "isWet", nextValue: "false" },
      { returnType: "void", signature: "shieldRain()", effect: "Blocks rain, dampening exterior.", mutatesField: "isWet", nextValue: "true" },
    ],
  },
  {
    className: "Playlist",
    displayName: "Playlist",
    category: "UI & Tech",
    summary: "An ordered collection of tracks with playback cursor, shuffle flag, and skip actions.",
    uiAnalogy: "Almost every media UI you design mirrors this exact Java class: array of items + active index + controls.",
    fields: [
      { type: "String", name: "name", initialValue: "\"Late Focus\"", meaning: "Title of the playlist" },
      { type: "int", name: "trackIndex", initialValue: "1", meaning: "Currently playing song position" },
      { type: "boolean", name: "isPlaying", initialValue: "false", meaning: "Active audio playback state" },
      { type: "boolean", name: "shuffleOn", initialValue: "false", meaning: "Randomizes next track order" },
    ],
    methods: [
      { returnType: "void", signature: "play()", effect: "Starts streaming current track.", mutatesField: "isPlaying", nextValue: "true" },
      { returnType: "void", signature: "pause()", effect: "Freezes playback at current timestamp.", mutatesField: "isPlaying", nextValue: "false" },
      { returnType: "void", signature: "nextTrack()", effect: "Advances cursor to the next song.", mutatesField: "trackIndex", nextValue: "2" },
      { returnType: "void", signature: "toggleShuffle()", effect: "Enables randomized track queue.", mutatesField: "shuffleOn", nextValue: "true" },
    ],
  },
  {
    className: "Camera",
    displayName: "Camera",
    category: "UI & Tech",
    summary: "Captures light using optical state like ISO, shutter speed, and remaining storage.",
    uiAnalogy: "Camera settings are form inputs; capturePhoto() is the submit handler that mutates storage.",
    fields: [
      { type: "int", name: "iso", initialValue: "400", meaning: "Sensor light sensitivity" },
      { type: "double", name: "aperture", initialValue: "2.8", meaning: "Lens f-stop opening" },
      { type: "int", name: "photosLeft", initialValue: "240", meaning: "Remaining SD card capacity" },
      { type: "boolean", name: "flashEnabled", initialValue: "false", meaning: "Whether strobe fires on shot" },
    ],
    methods: [
      { returnType: "void", signature: "capturePhoto()", effect: "Records frame and consumes 1 slot.", mutatesField: "photosLeft", nextValue: "239" },
      { returnType: "void", signature: "raiseIso()", effect: "Boosts sensitivity for low light.", mutatesField: "iso", nextValue: "1600" },
      { returnType: "void", signature: "enableFlash()", effect: "Turns on flash bulb.", mutatesField: "flashEnabled", nextValue: "true" },
      { returnType: "void", signature: "focus()", effect: "Adjusts glass elements onto subject." },
    ],
  },
  {
    className: "Cloud",
    displayName: "Cloud",
    category: "Nature",
    summary: "Even atmospheric phenomena obey object modeling: altitude, density, and precipitation.",
    uiAnalogy: "If you can animate a weather widget in CSS, you already know every field a Cloud object needs.",
    fields: [
      { type: "int", name: "altitudeMeters", initialValue: "2400", meaning: "Elevation above sea level" },
      { type: "int", name: "humidityPct", initialValue: "78", meaning: "Moisture saturation percentage" },
      { type: "String", name: "formation", initialValue: "\"Cumulus\"", meaning: "Cloud shape classification" },
      { type: "boolean", name: "isRaining", initialValue: "false", meaning: "Whether droplets are falling" },
    ],
    methods: [
      { returnType: "void", signature: "condense()", effect: "Gathers moisture until saturated.", mutatesField: "humidityPct", nextValue: "100" },
      { returnType: "void", signature: "precipitate()", effect: "Releases stored water as rain.", mutatesField: "isRaining", nextValue: "true" },
      { returnType: "void", signature: "drift(wind)", effect: "Translates position across sky." },
      { returnType: "void", signature: "dissipate()", effect: "Clears rain and thins vapor.", mutatesField: "isRaining", nextValue: "false" },
    ],
  },
  {
    className: "Toaster",
    displayName: "Toaster",
    category: "Food & Drink",
    summary: "A kitchen appliance with browning level state, heating coils, and a spring pop action.",
    uiAnalogy: "A timer hook in hardware form: lower lever, count down, pop toast when done.",
    fields: [
      { type: "int", name: "browningLevel", initialValue: "4", meaning: "Dial setting from 1 (light) to 7 (char)" },
      { type: "boolean", name: "leverDown", initialValue: "false", meaning: "Whether carriage is locked inside" },
      { type: "int", name: "slicesInside", initialValue: "2", meaning: "Bread slices loaded in slots" },
      { type: "boolean", name: "isHeating", initialValue: "false", meaning: "Whether nichrome coils glow" },
    ],
    methods: [
      { returnType: "void", signature: "pushLever()", effect: "Starts toasting cycle and heats coils.", mutatesField: "isHeating", nextValue: "true" },
      { returnType: "void", signature: "popUp()", effect: "Ejects toast and shuts off coils.", mutatesField: "isHeating", nextValue: "false" },
      { returnType: "void", signature: "setDial(6)", effect: "Turns dial up for crispier crust.", mutatesField: "browningLevel", nextValue: "6" },
      { returnType: "void", signature: "cancel()", effect: "Aborts cycle immediately.", mutatesField: "leverDown", nextValue: "false" },
    ],
  },
  {
    className: "Keyboard",
    displayName: "Keyboard",
    category: "UI & Tech",
    summary: "Tracks active modifier keys, backlight brightness, and keystroke dispatch methods.",
    uiAnalogy: "Every onKeyDown event you listen to in JavaScript originates from a keyboard state model like this.",
    fields: [
      { type: "String", name: "layout", initialValue: "\"QWERTY\"", meaning: "Physical key mapping standard" },
      { type: "boolean", name: "capsLockOn", initialValue: "false", meaning: "Uppercase lock indicator" },
      { type: "int", name: "backlightPct", initialValue: "60", meaning: "LED brightness level" },
      { type: "int", name: "keyCount", initialValue: "84", meaning: "Number of mechanical switches" },
    ],
    methods: [
      { returnType: "void", signature: "toggleCapsLock()", effect: "Flips uppercase modifier state.", mutatesField: "capsLockOn", nextValue: "true" },
      { returnType: "void", signature: "brightenLeds()", effect: "Increases keycap illumination.", mutatesField: "backlightPct", nextValue: "100" },
      { returnType: "char", signature: "pressKey('J')", effect: "Emits character signal to OS." },
      { returnType: "void", signature: "dimLeds()", effect: "Lowers backlight to save battery.", mutatesField: "backlightPct", nextValue: "20" },
    ],
  },
  {
    className: "Watch",
    displayName: "Watch",
    category: "Everyday",
    summary: "Measures elapsed seconds, timezone offset, and stopwatch toggles on your wrist.",
    uiAnalogy: "Like a Date utility wrapped with stateful UI toggles like stopwatchActive.",
    fields: [
      { type: "String", name: "timeDisplay", initialValue: "\"09:41\"", meaning: "Current formatted hours & minutes" },
      { type: "boolean", name: "stopwatchActive", initialValue: "false", meaning: "Whether timer is ticking" },
      { type: "int", name: "batteryPct", initialValue: "88", meaning: "Remaining cell power" },
      { type: "boolean", name: "waterResistant", initialValue: "true", meaning: "Safe up to 50m depth" },
    ],
    methods: [
      { returnType: "void", signature: "startStopwatch()", effect: "Begins counting elapsed milliseconds.", mutatesField: "stopwatchActive", nextValue: "true" },
      { returnType: "void", signature: "stopStopwatch()", effect: "Halts timer display.", mutatesField: "stopwatchActive", nextValue: "false" },
      { returnType: "void", signature: "syncTimezone()", effect: "Updates display to local city.", mutatesField: "timeDisplay", nextValue: "\"14:20\"" },
      { returnType: "int", signature: "checkBattery()", effect: "Returns remaining charge percentage." },
    ],
  },
  {
    className: "TrafficLight",
    displayName: "TrafficLight",
    category: "Everyday",
    summary: "A pure finite-state object cycling safely between Red, Yellow, and Green.",
    uiAnalogy: "State machines in frontend UIs work identically: strictly controlled transitions via methods.",
    fields: [
      { type: "String", name: "activeColor", initialValue: "\"RED\"", meaning: "Currently illuminated signal bulb" },
      { type: "int", name: "timerSeconds", initialValue: "30", meaning: "Countdown until next switch" },
      { type: "boolean", name: "pedestrianWalk", initialValue: "true", meaning: "Crosswalk sign permission" },
    ],
    methods: [
      { returnType: "void", signature: "turnGreen()", effect: "Allows traffic flow and stops walkers.", mutatesField: "activeColor", nextValue: "\"GREEN\"" },
      { returnType: "void", signature: "warnYellow()", effect: "Signals drivers to prepare to stop.", mutatesField: "activeColor", nextValue: "\"YELLOW\"" },
      { returnType: "void", signature: "stopRed()", effect: "Halts cars for cross-traffic.", mutatesField: "activeColor", nextValue: "\"RED\"" },
      { returnType: "void", signature: "grantWalk()", effect: "Turns crosswalk indicator white.", mutatesField: "pedestrianWalk", nextValue: "true" },
    ],
  },
  {
    className: "ModalDialog",
    displayName: "Modal",
    category: "UI & Tech",
    summary: "A familiar UI overlay controlled by visibility, backdrop blur, and close handlers.",
    uiAnalogy: "You already write isOpen and onClose() in React—in Java, it's the exact same object pattern.",
    fields: [
      { type: "boolean", name: "isOpen", initialValue: "false", meaning: "Controls DOM visibility" },
      { type: "String", name: "title", initialValue: "\"Confirm\"", meaning: "Header text inside dialog" },
      { type: "boolean", name: "closeOnEsc", initialValue: "true", meaning: "Allows Escape key dismissal" },
    ],
    methods: [
      { returnType: "void", signature: "open()", effect: "Mounts overlay and traps focus.", mutatesField: "isOpen", nextValue: "true" },
      { returnType: "void", signature: "close()", effect: "Unmounts dialog and restores scroll.", mutatesField: "isOpen", nextValue: "false" },
      { returnType: "void", signature: "setTitle(\"Saved\")", effect: "Updates modal heading text.", mutatesField: "title", nextValue: "\"Saved\"" },
    ],
  },
];

// Compact spec tuple: [displayName, category, field1(type:name:val:meaning), field2, field3, method1(ret:sig:eff:mutField:nextVal), method2, method3, uiAnalogy]
type CompactObjSpec = [
  string, // displayName
  JavaObjectBlueprint["category"],
  string, // summary
  string, // uiAnalogy
  [string, string, string, string][], // fields: [type, name, init, meaning]
  [string, string, string, string?, string?][] // methods: [ret, sig, eff, mutates?, nextVal?]
];

const EXTENDED_SPECS: CompactObjSpec[] = [
  ["Backpack", "Everyday", "Tracks packed items, weight, and zipper status.", "Just like a shopping cart drawer: itemCount, isZipped, and addItem().", [["int", "itemCount", "4", "Items packed inside"], ["double", "weightKg", "3.2", "Total carried weight"], ["boolean", "isZipped", "true", "Zipper closure state"]], [["void", "unzip()", "Opens main compartment.", "isZipped", "false"], ["void", "packLaptop()", "Adds laptop inside.", "itemCount", "5"], ["void", "zipShut()", "Secures pocket closed.", "isZipped", "true"]]],
  ["Compass", "Nature", "Aligns its needle north and exposes bearing degrees.", "Stores an orientation number and recalculates when rotated.", [["int", "headingDeg", "0", "Bearing from 0 to 359"], ["String", "cardinal", "\"N\"", "Nearest compass direction"], ["boolean", "lidOpen", "true", "Brass cover open state"]], [["void", "turnEast()", "Rotates bearing to 90 deg.", "headingDeg", "90"], ["void", "turnSouth()", "Rotates bearing to 180 deg.", "headingDeg", "180"], ["void", "calibrate()", "Resets needle to North.", "headingDeg", "0"]]],
  ["Candle", "Everyday", "Burns wax over time—state shrinks as a method runs.", "Like an opacity fade or timer: waxHeightMm drops while lit.", [["boolean", "isLit", "false", "Flame active on wick"], ["int", "waxHeightMm", "120", "Remaining wax column"], ["String", "scent", "\"Cedarwood\"", "Fragrance note"]], [["void", "light()", "Ignites the wick.", "isLit", "true"], ["void", "burnHour()", "Melts 15mm of wax.", "waxHeightMm", "105"], ["void", "blowOut()", "Extinguishes the flame.", "isLit", "false"]]],
  ["Headphones", "UI & Tech", "Wireless audio gear holding volume, ANC, and battery.", "Audio sliders and switches map directly to fields and methods.", [["int", "volumePct", "55", "Output volume 0–100"], ["boolean", "ancEnabled", "true", "Noise cancellation active"], ["boolean", "isPaired", "true", "Bluetooth link status"]], [["void", "raiseVolume()", "Boosts volume to 80%.", "volumePct", "80"], ["void", "mute()", "Sets volume to 0.", "volumePct", "0"], ["void", "toggleAnc()", "Disables ANC mode.", "ancEnabled", "false"]]],
  ["Passport", "Space & Travel", "Identity document holding origin code, stamps, and validity.", "Just like an auth session object with userId and isValid.", [["String", "country", "\"JPN\"", "Issuing country code"], ["int", "stamps", "7", "Entry stamps collected"], ["boolean", "isValid", "true", "Unexpired status"]], [["void", "addStamp()", "Inks a border entry stamp.", "stamps", "8"], ["boolean", "verify()", "Checks chip validity."], ["void", "renew()", "Extends validity window.", "isValid", "true"]]],
  ["Tree", "Nature", "Grows taller across seasons and shifts canopy foliage.", "Seasonal CSS themes driven by an internal season field.", [["double", "heightM", "6.4", "Trunk-to-crown height"], ["String", "leafColor", "\"Emerald\"", "Current canopy color"], ["int", "ageYears", "18", "Annual growth rings"]], [["void", "enterAutumn()", "Shifts leaves to amber.", "leafColor", "\"Amber\""], ["void", "growYear()", "Adds 1 annual ring.", "ageYears", "19"], ["void", "photosynthesize()", "Generates glucose energy."]]],
  ["Pizza", "Food & Drink", "Divided into slice counts with topping and oven heat state.", "Like a grid layout with slicesLeft state decremented on click.", [["int", "slicesLeft", "8", "Remaining triangular slices"], ["String", "topping", "\"Margherita\"", "Primary pizza style"], ["boolean", "isHot", "true", "Fresh oven temperature"]], [["void", "eatSlice()", "Removes one slice.", "slicesLeft", "7"], ["void", "shareHalf()", "Splits box in half.", "slicesLeft", "4"], ["void", "reheat()", "Warms slices back up.", "isHot", "true"]]],
  ["Airplane", "Space & Travel", "Manages cruising altitude, landing gear, and autopilot.", "Complex machines are still fields mutated by safe methods.", [["int", "altitudeFt", "35000", "Height above ground"], ["boolean", "gearDown", "false", "Landing wheels deployed"], ["boolean", "autopilot", "true", "Auto-navigation enabled"]], [["void", "descend()", "Drops to approach height.", "altitudeFt", "3000"], ["void", "deployGear()", "Lowers landing wheels.", "gearDown", "true"], ["void", "land()", "Touches runway at 0 ft.", "altitudeFt", "0"]]],
  ["Smartphone", "UI & Tech", "Pocket computer balancing battery, brightness, and lock state.", "Mirrors mobile viewport state: orientation, battery, and lock.", [["int", "batteryPct", "72", "Remaining charge"], ["boolean", "isLocked", "true", "Screen passcode lock"], ["int", "brightness", "65", "Display luminance 0–100"]], [["void", "unlock()", "Authenticates FaceID.", "isLocked", "false"], ["void", "dimScreen()", "Lowers display power.", "brightness", "25"], ["void", "chargeFull()", "Recharges cell to 100%.", "batteryPct", "100"]]],
  ["Laptop", "UI & Tech", "Portable workstation with lid angle, RAM usage, and sleep state.", "Think of lidOpen and cpuTemp as device telemetry props.", [["boolean", "lidOpen", "true", "Hinge opened state"], ["int", "ramUsedGb", "9", "Active memory usage"], ["boolean", "isSleeping", "false", "Low-power suspend mode"]], [["void", "closeLid()", "Puts system to sleep.", "isSleeping", "true"], ["void", "openApp()", "Allocates extra RAM.", "ramUsedGb", "14"], ["void", "wake()", "Resumes active desktop.", "isSleeping", "false"]]],
  ["Car", "Space & Travel", "Four-wheel vehicle tracking engine, speed, and fuel level.", "Dashboard gauges are visual bindings to a Car's fields.", [["boolean", "engineOn", "false", "Ignition running state"], ["int", "speedKmh", "0", "Current road velocity"], ["int", "fuelPct", "64", "Tank fuel remaining"]], [["void", "startEngine()", "Ignites starter motor.", "engineOn", "true"], ["void", "accelerate()", "Increases speed smoothly.", "speedKmh", "60"], ["void", "brake()", "Stops vehicle safely.", "speedKmh", "0"]]],
  ["Rocket", "Space & Travel", "Orbital launch vehicle burning fuel to reach escape velocity.", "Countdown timers and stage flags work just like async UI steps.", [["int", "fuelPct", "100", "Propellant tank level"], ["int", "stage", "1", "Active booster stage"], ["boolean", "inOrbit", "false", "Achieved stable orbit"]], [["void", "ignite()", "Burns stage 1 propellant.", "fuelPct", "45"], ["void", "separateStage()", "Detaches spent booster.", "stage", "2"], ["void", "enterOrbit()", "Stabilizes orbital path.", "inOrbit", "true"]]],
  ["Moon", "Space & Travel", "Orbits Earth while cycling continuously through lunar phases.", "Like a carousel component rotating through 8 named slides.", [["String", "phase", "\"Full\"", "Current illuminated phase"], ["int", "illuminationPct", "100", "Visible sunlit surface"], ["int", "distanceKm", "384400", "Distance from Earth"]], [["void", "wane()", "Reduces lit crescent.", "illuminationPct", "50"], ["void", "turnNew()", "Enters dark new moon.", "phase", "\"New\""], ["void", "turnFull()", "Reaches full brightness.", "phase", "\"Full\""]]],
  ["Sun", "Space & Travel", "A G-type star radiating solar flux, flares, and UV index.", "Global theme light source providing constant intensity state.", [["int", "surfaceTempK", "5778", "Photosphere Kelvin"], ["boolean", "solarFlare", "false", "Active coronal eruption"], ["int", "uvIndex", "8", "Surface radiation level"]], [["void", "emitFlare()", "Triggers magnetic burst.", "solarFlare", "true"], ["void", "calm()", "Settles corona activity.", "solarFlare", "false"], ["void", "setNoonPeak()", "Raises UV radiation.", "uvIndex", "11"]]],
  ["Dog", "Nature", "A loyal companion tracking energy, mood, and leash status.", "Interactive pet avatar: click feed() or walk() to update mood.", [["String", "mood", "\"Playful\"", "Current emotional state"], ["int", "energy", "85", "Stamina from 0 to 100"], ["boolean", "isSitting", "false", "Posture command state"]], [["void", "sit()", "Obeys posture command.", "isSitting", "true"], ["void", "fetchBall()", "Sprints and uses energy.", "energy", "50"], ["void", "nap()", "Restores full stamina.", "energy", "100"]]],
  ["Cat", "Nature", "Feline object toggling between purring, napping, and zooming.", "Unpredictable state transitions triggered by gentle methods.", [["boolean", "isPurring", "false", "Audible contentment"], ["boolean", "isAsleep", "true", "Curled in sunbeam"], ["int", "livesLeft", "9", "Proverbial feline lives"]], [["void", "pet()", "Starts steady purring.", "isPurring", "true"], ["void", "wakeForTreats()", "Rouses immediately.", "isAsleep", "false"], ["void", "curlUp()", "Drifts back to sleep.", "isAsleep", "true"]]],
  ["Book", "Everyday", "Bound pages tracking current page, bookmark, and read progress.", "Just like a paginated article reader with currentPage state.", [["int", "currentPage", "42", "Reader's active page"], ["int", "totalPages", "320", "Length of the book"], ["boolean", "isOpen", "true", "Cover opened state"]], [["void", "turnPage()", "Advances to next page.", "currentPage", "43"], ["void", "jumpToEnd()", "Skips to final page.", "currentPage", "320"], ["void", "close()", "Places bookmark & shuts.", "isOpen", "false"]]],
  ["Lamp", "Everyday", "Desk light with power switch, Kelvin warmth, and dimmer level.", "Identical to a CSS brightness + theme warmth slider control.", [["boolean", "isOn", "false", "Power switch state"], ["int", "brightness", "80", "Dimmer percentage"], ["int", "kelvin", "2700", "Warm vs cool color temp"]], [["void", "switchOn()", "Illuminates the desk.", "isOn", "true"], ["void", "dim()", "Lowers bulb intensity.", "brightness", "30"], ["void", "switchOff()", "Cuts power to bulb.", "isOn", "false"]]],
  ["Door", "Everyday", "Entryway barrier managing open, closed, and deadbolt lock states.", "Authorization guard in physical form: unlock() before open().", [["boolean", "isOpen", "false", "Swung open on hinges"], ["boolean", "isLocked", "true", "Deadbolt engaged"], ["String", "material", "\"Oak\"", "Door panel wood"]], [["void", "unlock()", "Disengages deadbolt.", "isLocked", "false"], ["void", "open()", "Swings door inward.", "isOpen", "true"], ["void", "lock()", "Secures entryway.", "isLocked", "true"]]],
  ["Window", "Everyday", "Glass pane controlling ventilation tilt, blinds, and condensation.", "Resembles a browser viewport panel with blur/tint toggles.", [["boolean", "isOpen", "false", "Latch slid open"], ["boolean", "blindsDown", "false", "Privacy slats lowered"], ["boolean", "isFogged", "false", "Morning condensation"]], [["void", "slideOpen()", "Lets fresh air inside.", "isOpen", "true"], ["void", "lowerBlinds()", "Blocks harsh glare.", "blindsDown", "true"], ["void", "wipeClear()", "Clears glass mist.", "isFogged", "false"]]],
  ["Chair", "Everyday", "Ergonomic seat storing height, recline angle, and occupancy.", "Configurable layout container with adjustable height props.", [["int", "heightCm", "48", "Pneumatic seat elevation"], ["int", "reclineDeg", "95", "Backrest tilt angle"], ["boolean", "isOccupied", "false", "Someone seated"]], [["void", "raiseSeat()", "Lifts cylinder higher.", "heightCm", "54"], ["void", "recline()", "Leans backrest comfortably.", "reclineDeg", "115"], ["void", "sitDown()", "Marks chair occupied.", "isOccupied", "true"]]],
  ["Table", "Everyday", "Flat workspace surface tracking clutter count and extension leaf.", "Grid container whose capacity expands with extend().", [["int", "seats", "4", "Available dining spots"], ["int", "itemsOnTop", "3", "Objects resting on surface"], ["boolean", "isExtended", "false", "Center leaf inserted"]], [["void", "extend()", "Expands table to 6 seats.", "seats", "6"], ["void", "clearSurface()", "Tidies all items away.", "itemsOnTop", "0"], ["void", "setPlate()", "Adds a place setting.", "itemsOnTop", "4"]]],
  ["Pen", "Everyday", "Ink instrument with cap state, ink percentage, and nib width.", "Canvas drawing tool state: strokeWidth, color, and inkLeft.", [["int", "inkPct", "90", "Remaining ink reservoir"], ["boolean", "capOn", "true", "Protective cap fitted"], ["String", "inkColor", "\"Black\"", "Pigment color"]], [["void", "uncap()", "Readies nib for writing.", "capOn", "false"], ["void", "writeNote()", "Draws ink on paper.", "inkPct", "82"], ["void", "cap()", "Prevents tip from drying.", "capOn", "true"]]],
  ["Clock", "Everyday", "Wall timepiece ticking seconds and optionally sounding an alarm.", "Interval timer component updating hours and alarm flags.", [["String", "time", "\"10:15\"", "Displayed clock face"], ["boolean", "alarmSet", "true", "Wake-up chime armed"], ["boolean", "is24Hour", "false", "Military format toggle"]], [["void", "toggleFormat()", "Switches to 24-hour mode.", "is24Hour", "true"], ["void", "snooze()", "Delays alarm 9 minutes.", "alarmSet", "false"], ["void", "sync()", "Sets exact atomic time.", "time", "\"12:00\""]]],
  ["Calendar", "UI & Tech", "Date scheduler tracking active month, selected day, and events.", "Every date-picker UI you build shares these exact fields.", [["String", "month", "\"December\"", "Currently visible month"], ["int", "selectedDay", "18", "Highlighted day number"], ["int", "eventCount", "3", "Scheduled meetings today"]], [["void", "nextMonth()", "Advances view forward.", "month", "\"January\""], ["void", "addEvent()", "Schedules a new block.", "eventCount", "4"], ["void", "selectDay(25)", "Highlights chosen date.", "selectedDay", "25"]]],
  ["Wallet", "Everyday", "Leather fold storing cash balance, card count, and zip state.", "Digital payment store with balance and charge() methods.", [["double", "cashUsd", "45.0", "Paper bills inside"], ["int", "cardCount", "5", "Bank & ID cards held"], ["boolean", "isOpen", "false", "Bi-fold opened state"]], [["void", "payCoffee()", "Spends $5 from cash.", "cashUsd", "40.0"], ["void", "deposit(20)", "Adds crisp $20 bill.", "cashUsd", "65.0"], ["void", "open()", "Unfolds wallet.", "isOpen", "true"]]],
  ["Refrigerator", "Food & Drink", "Chilled food vault keeping interior cool and ice tray stocked.", "Background daemon keeping temp steady and reacting to doorOpen.", [["int", "tempC", "3", "Interior cooling level"], ["boolean", "doorOpen", "false", "Seal opened state"], ["int", "iceCubes", "24", "Available ice pieces"]], [["void", "openDoor()", "Turns interior light on.", "doorOpen", "true"], ["void", "dispenseIce()", "Drops 4 cubes into glass.", "iceCubes", "20"], ["void", "deepChill()", "Lowers temperature to 1C.", "tempC", "1"]]],
  ["Oven", "Food & Drink", "Thermal chamber preheating to target degrees for baking.", "Async state flow: preheating -> ready -> timerDone.", [["int", "targetTempC", "180", "Thermostat baking goal"], ["boolean", "isPreheated", "false", "Reached target heat"], ["boolean", "lightOn", "false", "Viewing bulb active"]], [["void", "preheat()", "Brings cavity to heat.", "isPreheated", "true"], ["void", "broil()", "Cranks heat to 240C.", "targetTempC", "240"], ["void", "toggleLight()", "Illuminates baking rack.", "lightOn", "true"]]],
  ["Kettle", "Food & Drink", "Boils water from room temp to 100C and auto-clicks off.", "A pure threshold watcher: when waterTemp == 100, shutOff().", [["int", "waterTempC", "22", "Current liquid warmth"], ["int", "waterMl", "800", "Volume inside carafe"], ["boolean", "isBoiling", "false", "Heating element active"]], [["void", "boil()", "Heats water rapidly.", "isBoiling", "true"], ["void", "pourCup()", "Pours 250ml hot water.", "waterMl", "550"], ["void", "finishBoil()", "Reaches 100C and stops.", "waterTempC", "100"]]],
  ["Avocado", "Food & Drink", "Fruit transitioning from firm green to ripe perfection.", "Time-based enum state: UNRIPE -> RIPE -> OVERRIPE.", [["String", "ripeness", "\"Firm\"", "UNRIPE, RIPE, or SOFT"], ["boolean", "isHalved", "false", "Sliced open around pit"], ["boolean", "hasPit", "true", "Large seed still inside"]], [["void", "ripenTwoDays()", "Softens to creamy ripe.", "ripeness", "\"Ripe\""], ["void", "sliceOpen()", "Halves fruit neatly.", "isHalved", "true"], ["void", "removePit()", "Pops out center seed.", "hasPit", "false"]]],
  ["Burger", "Food & Drink", "Layered stack holding patty count, cheese melt, and bite state.", "Component composition in food form: layers stacked cleanly.", [["int", "pattyCount", "1", "Grilled patties stacked"], ["boolean", "hasCheese", "true", "Cheddar slice melted"], ["int", "bitesLeft", "6", "Remaining bites"]], [["void", "doubleUp()", "Adds a second patty.", "pattyCount", "2"], ["void", "takeBite()", "Reduces remaining bites.", "bitesLeft", "5"], ["void", "removeCheese()", "Makes it dairy-free.", "hasCheese", "false"]]],
  ["IceCream", "Food & Drink", "Frozen scoop cone racing against ambient heat before melting.", "Countdown state where meltPct grows if left idle.", [["int", "scoops", "2", "Stacked gelato spheres"], ["String", "flavor", "\"Pistachio\"", "Primary scoop flavor"], ["int", "meltPct", "5", "Softening percentage"]], [["void", "addScoop()", "Stacks a third scoop.", "scoops", "3"], ["void", "lick()", "Prevents drips quickly.", "meltPct", "0"], ["void", "sitInSun()", "Accelerates melting.", "meltPct", "45"]]],
  ["Bottle", "Everyday", "Sealed vessel holding liquid volume and screw-cap status.", "Simple container interface: fillLevel + isCapped.", [["int", "liquidMl", "500", "Milliliters inside"], ["boolean", "capOn", "true", "Screw top sealed"], ["boolean", "isChilled", "false", "Cold from cooler"]], [["void", "openCap()", "Twists seal open.", "capOn", "false"], ["void", "drink()", "Reduces volume by 150ml.", "liquidMl", "350"], ["void", "refill()", "Fills back to 750ml.", "liquidMl", "750"]]],
  ["Plant", "Nature", "Houseplant tracking soil moisture, sunlight, and leaf count.", "Care dashboard widget: hydration state drives health.", [["int", "moisturePct", "45", "Soil hydration level"], ["int", "leafCount", "12", "Healthy green leaves"], ["boolean", "needsSun", "true", "Seeking brighter window"]], [["void", "water()", "Hydrates roots cleanly.", "moisturePct", "85"], ["void", "moveToWindow()", "Gives bright indirect light.", "needsSun", "false"], ["void", "sproutLeaf()", "Grows a fresh leaf.", "leafCount", "13"]]],
  ["River", "Nature", "Flowing freshwater channel measured by depth, current, and clarity.", "Streaming data pipeline: continuous flowRate with level alerts.", [["double", "flowRate", "4.2", "Current speed in m/s"], ["double", "depthM", "3.1", "Channel depth"], ["boolean", "isFlooding", "false", "Above bank threshold"]], [["void", "stormSurge()", "Raises depth & triggers alert.", "isFlooding", "true"], ["void", "calmCurrent()", "Slows stream smoothly.", "flowRate", "2.0"], ["void", "recede()", "Returns safely to banks.", "isFlooding", "false"]]],
  ["Ocean", "Nature", "Vast saltwater basin governing tide height, waves, and salinity.", "Global state store driving coastal tide animations.", [["String", "tide", "\"Rising\"", "LOW, RISING, HIGH, EBB"], ["double", "waveHeightM", "1.4", "Average swell height"], ["int", "tempC", "19", "Surface water degrees"]], [["void", "highTide()", "Peaks coastal water line.", "tide", "\"High\""], ["void", "swellStorm()", "Builds 4m swells.", "waveHeightM", "4.2"], ["void", "calmSeas()", "Flattens surface ripples.", "waveHeightM", "0.5"]]],
  ["Mountain", "Nature", "Geological peak holding elevation, snowline, and trail status.", "Static-feeling objects still hold seasonal state like snowCap.", [["int", "elevationM", "3776", "Summit height in meters"], ["boolean", "snowCapped", "true", "Winter snowpack present"], ["boolean", "trailOpen", "true", "Hikers permitted"]], [["void", "summerMelt()", "Clears summit snow.", "snowCapped", "false"], ["void", "blizzard()", "Closes upper trails.", "trailOpen", "false"], ["void", "clearTrail()", "Reopens climbing route.", "trailOpen", "true"]]],
  ["Volcano", "Nature", "Tectonic vent tracking magma pressure and dormancy state.", "High-stakes threshold trigger: pressure builds until erupt().", [["String", "status", "\"Dormant\"", "DORMANT, ACTIVE, ERUPTING"], ["int", "pressurePct", "32", "Subsurface magma buildup"], ["int", "tempC", "1100", "Core magma heat"]], [["void", "buildPressure()", "Rumbles magma chamber.", "pressurePct", "92"], ["void", "erupt()", "Vents lava & ash.", "status", "\"Erupting\""], ["void", "coolDown()", "Returns to quiet dormancy.", "status", "\"Dormant\""]]],
  ["Raindrop", "Nature", "Single falling bead of water governed by gravity and radius.", "Particle system item: x, y, velocity, and splash() on hit.", [["double", "radiusMm", "2.4", "Droplet diameter"], ["double", "fallSpeed", "7.8", "Terminal velocity m/s"], ["boolean", "hasSplashed", "false", "Hit surface yet"]], [["void", "accelerate()", "Picks up speed mid-air.", "fallSpeed", "9.1"], ["void", "splash()", "Breaks apart on pavement.", "hasSplashed", "true"], ["void", "evaporate()", "Turns back to vapor.", "radiusMm", "0.0"]]],
  ["Rainbow", "Nature", "Optical arc appearing only when sunlight meets falling mist.", "Derived UI state: visible = hasSun && isRaining.", [["boolean", "isVisible", "true", "Refraction conditions met"], ["int", "bandCount", "7", "Spectral color bands"], ["int", "arcAngleDeg", "42", "Optical cone angle"]], [["void", "appear()", "Shines across mist.", "isVisible", "true"], ["void", "fadeOut()", "Disappears as clouds part.", "isVisible", "false"], ["void", "doubleArc()", "Reflects secondary bow.", "bandCount", "14"]]],
  ["Piano", "Music & Art", "88-key instrument tracking sustain pedal, octave, and volume.", "Keyboard input mapper translating key presses to Hz notes.", [["int", "keyCount", "88", "Full grand keyboard span"], ["boolean", "sustainDown", "false", "Damper pedal pressed"], ["String", "lastNote", "\"C4\"", "Most recent struck key"]], [["void", "pressSustain()", "Lets chords ring freely.", "sustainDown", "true"], ["void", "playChord(\"Am\")", "Strikes A minor triad.", "lastNote", "\"A4\""], ["void", "releasePedal()", "Dampens ringing strings.", "sustainDown", "false"]]],
  ["Drum", "Music & Art", "Percussion cylinder storing skin tension and resonance decay.", "Pulse animation trigger: hit() fires instant amplitude spike.", [["int", "tension", "75", "Drumhead tuning tightness"], ["boolean", "snareOn", "true", "Wire rattle engaged"], ["int", "bpm", "120", "Current beat tempo"]], [["void", "hitRim()", "Produces crisp rimshot."], ["void", "dropSnare()", "Mutes wire rattle.", "snareOn", "false"], ["void", "speedTempo()", "Pushes groove to 138 BPM.", "bpm", "138"]]],
  ["Paintbrush", "Music & Art", "Artist brush holding bristle width, pigment color, and wetness.", "Canvas stroke config object: brushSize, hexColor, and dip().", [["String", "pigment", "\"Cobalt\"", "Loaded paint hue"], ["int", "sizeMm", "12", "Bristle stroke width"], ["boolean", "isWet", "true", "Loaded with paint"]], [["void", "dip(\"Ochre\")", "Loads warm gold paint.", "pigment", "\"Ochre\""], ["void", "wash()", "Rinses bristles clean.", "isWet", "false"], ["void", "paintStroke()", "Applies color to canvas."]]],
  ["Canvas", "Music & Art", "Woven frame tracking dimensions, background fill, and layer count.", "Literally mirrors the HTML5 <canvas> element you already use.", [["int", "widthPx", "1200", "Horizontal pixel span"], ["int", "heightPx", "800", "Vertical pixel span"], ["int", "layerCount", "1", "Active artwork layers"]], [["void", "addLayer()", "Stacks a fresh layer.", "layerCount", "2"], ["void", "resizeHD()", "Scales up to 1920px.", "widthPx", "1920"], ["void", "clear()", "Resets back to blank.", "layerCount", "1"]]],
  ["Movie", "Music & Art", "Feature film tracking runtime, playback timestamp, and rating.", "Video player state: currentTime, isPaused, and fullscreen.", [["String", "title", "\"Arrival\"", "Film display title"], ["int", "minuteMark", "0", "Playback position"], ["boolean", "subtitlesOn", "true", "Captions visible"]], [["void", "seekMid()", "Jumps to 58-minute mark.", "minuteMark", "58"], ["void", "hideCaptions()", "Turns subtitles off.", "subtitlesOn", "false"], ["void", "restart()", "Rewinds to 0:00.", "minuteMark", "0"]]],
  ["Podcast", "Music & Art", "Episodic audio stream with playback speed and chapter index.", "Audio player widget: speed (1.0x–2.0x) and currentChapter.", [["double", "speed", "1.0", "Playback rate multiplier"], ["int", "chapter", "1", "Active episode section"], ["boolean", "downloaded", "false", "Saved for offline play"]], [["void", "speedUp()", "Sets brisk 1.5x pace.", "speed", "1.5"], ["void", "nextChapter()", "Skips to chapter 2.", "chapter", "2"], ["void", "saveOffline()", "Caches MP3 locally.", "downloaded", "true"]]],
  ["Robot", "UI & Tech", "Autonomous unit tracking battery, task queue, and active mode.", "Like a background worker thread with status and battery fields.", [["int", "batteryPct", "90", "Internal cell charge"], ["String", "mode", "\"Standby\"", "STANDBY, WORKING, CHARGING"], ["int", "tasksDone", "4", "Completed jobs count"]], [["void", "assignTask()", "Runs job and logs count.", "tasksDone", "5"], ["void", "dockCharge()", "Enters charging mode.", "mode", "\"Charging\""], ["void", "activate()", "Switches to working mode.", "mode", "\"Working\""]]],
  ["Drone", "Space & Travel", "Quadcopter maintaining hover altitude, GPS lock, and battery.", "3D transform coordinates (x, y, z) updated by flight methods.", [["int", "altitudeM", "0", "Height above launchpad"], ["boolean", "gpsLocked", "true", "Satellite fix ready"], ["int", "batteryPct", "95", "Flight pack charge"]], [["void", "takeOff()", "Hovers at 15 meters.", "altitudeM", "15"], ["void", "climbHigh()", "Ascends to 60 meters.", "altitudeM", "60"], ["void", "land()", "Descends gently to 0m.", "altitudeM", "0"]]],
  ["Train", "Space & Travel", "Rail transit moving along scheduled stops with door interlocks.", "Route stepper UI: stopIndex advances cleanly station by station.", [["int", "speedKmh", "110", "Cruising rail velocity"], ["int", "stopIndex", "3", "Current station number"], ["boolean", "doorsOpen", "false", "Platform boarding doors"]], [["void", "arriveStop()", "Brakes safely at station.", "speedKmh", "0"], ["void", "openDoors()", "Allows passengers aboard.", "doorsOpen", "true"], ["void", "depart()", "Advances to stop 4.", "stopIndex", "4"]]],
  ["Ship", "Space & Travel", "Ocean vessel tracking anchor state, heading, and cargo load.", "State guards prevent sailing while anchorDown is true.", [["boolean", "anchorDown", "true", "Moored in harbor"], ["int", "knots", "0", "Nautical speed"], ["int", "cargoTons", "450", "Freight loaded aboard"]], [["void", "raiseAnchor()", "Prepares hull for sailing.", "anchorDown", "false"], ["void", "sail()", "Cruises at 18 knots.", "knots", "18"], ["void", "dropAnchor()", "Holds position in bay.", "anchorDown", "true"]]],
  ["Submarine", "Space & Travel", "Deep-sea vessel regulating ballast depth and sonar pings.", "Depth slider + boolean periscopeUp toggle in underwater form.", [["int", "depthM", "0", "Meters below sea level"], ["boolean", "periscopeUp", "true", "Surface optics raised"], ["int", "oxygenPct", "98", "Cabin air reserve"]], [["void", "dive()", "Floods ballast to 120m.", "depthM", "120"], ["void", "lowerScope()", "Retracts optical mast.", "periscopeUp", "false"], ["void", "surface()", "Blows ballast to 0m.", "depthM", "0"]]],
  ["Telescope", "Space & Travel", "Optical tube adjusting zoom magnification and celestial target.", "Viewport pan/zoom controller aimed at sky coordinates.", [["String", "target", "\"Saturn\"", "Focused celestial body"], ["int", "zoomX", "120", "Eyepiece magnification"], ["boolean", "capRemoved", "true", "Aperture lens uncovered"]], [["void", "aimOrion()", "Slews mount to Orion.", "target", "\"Orion\""], ["void", "zoomIn()", "Doubles magnification.", "zoomX", "240"], ["void", "coverLens()", "Protects mirror glass.", "capRemoved", "false"]]],
  ["Microscope", "Space & Travel", "Bench optic switching objective lenses and stage illumination.", "Zoom inspector tool: magnification levels + focus knob.", [["int", "magnification", "40", "40x, 100x, or 400x"], ["boolean", "stageLight", "true", "Bottom LED illuminator"], ["String", "slide", "\"OnionCell\"", "Mounted specimen slide"]], [["void", "zoom400x()", "Rotates high-power lens.", "magnification", "400"], ["void", "loadBlood()", "Swaps specimen slide.", "slide", "\"BloodCell\""], ["void", "dimLight()", "Toggles stage lamp.", "stageLight", "false"]]],
  ["Navbar", "UI & Tech", "Top navigation bar managing links, mobile drawer, and sticky mode.", "Classic responsive header: isMenuOpen + activeRoute state.", [["boolean", "menuOpen", "false", "Mobile hamburger drawer"], ["String", "activeRoute", "\"/home\"", "Highlighted nav link"], ["boolean", "isSticky", "true", "Pinned to viewport top"]], [["void", "toggleMenu()", "Opens mobile nav panel.", "menuOpen", "true"], ["void", "goDocs()", "Highlights /docs route.", "activeRoute", "\"/docs\""], ["void", "closeMenu()", "Collapses mobile drawer.", "menuOpen", "false"]]],
  ["Dropdown", "UI & Tech", "Select menu storing expanded state, options count, and choice.", "Pure UI widget: isOpen, selectedOption, and select().", [["boolean", "isOpen", "false", "Menu list visible"], ["String", "selected", "\"Default\"", "Chosen item label"], ["int", "optionCount", "6", "Items in list"]], [["void", "open()", "Expands option list.", "isOpen", "true"], ["void", "choose(\"Java\")", "Picks item & closes.", "selected", "\"Java\""], ["void", "close()", "Collapses menu.", "isOpen", "false"]]],
  ["TextInput", "UI & Tech", "Form field tracking typed string, focus ring, and validation.", "Controlled input in React == value + isFocused + onChange().", [["String", "value", "\"\"", "Current typed text"], ["boolean", "isFocused", "false", "Active cursor focus"], ["boolean", "isValid", "true", "Passes validation rule"]], [["void", "focus()", "Highlights input border.", "isFocused", "true"], ["void", "type(\"Hello\")", "Updates stored value.", "value", "\"Hello\""], ["void", "clear()", "Empties field text.", "value", "\"\""]]],
  ["Toast", "UI & Tech", "Brief notification banner controlling visibility and severity.", "Auto-dismissing alert state: visible + variant + dismiss().", [["boolean", "visible", "true", "Mounted on screen"], ["String", "variant", "\"Success\"", "Info, Success, or Error"], ["int", "durationMs", "3000", "Auto-hide timeout"]], [["void", "showError()", "Switches to error alert.", "variant", "\"Error\""], ["void", "dismiss()", "Slides banner out.", "visible", "false"], ["void", "show()", "Triggers fresh banner.", "visible", "true"]]],
  ["Slider", "UI & Tech", "Range control scrubbing numeric value between min and max bounds.", "Direct numeric state binding with clamped setValue(n).", [["int", "value", "50", "Current thumb position"], ["int", "min", "0", "Minimum allowed value"], ["int", "max", "100", "Maximum allowed value"]], [["void", "slideTo(85)", "Moves thumb to 85.", "value", "85"], ["void", "zeroOut()", "Slides cleanly to 0.", "value", "0"], ["void", "maxOut()", "Snaps thumb to 100.", "value", "100"]]],
  ["Checkbox", "UI & Tech", "Binary toggle tracking checked, indeterminate, and disabled flags.", "Simplest stateful UI control: checked = !checked.", [["boolean", "checked", "false", "Tick mark active"], ["boolean", "disabled", "false", "Prevents toggling"], ["String", "label", "\"Agree\"", "Adjacent text label"]], [["void", "check()", "Ticks the box true.", "checked", "true"], ["void", "uncheck()", "Clears tick mark.", "checked", "false"], ["void", "disable()", "Locks toggle state.", "disabled", "true"]]],
  ["ShoppingCart", "UI & Tech", "E-commerce bag holding item count, subtotal, and promo code.", "Global store pattern: items array + total + checkout().", [["int", "itemCount", "2", "Products inside cart"], ["double", "subtotal", "49.50", "Sum before shipping"], ["boolean", "promoApplied", "false", "Discount code active"]], [["void", "addItem()", "Adds item & updates sum.", "itemCount", "3"], ["void", "applyPromo()", "Applies 20% discount.", "promoApplied", "true"], ["void", "emptyCart()", "Clears all items.", "itemCount", "0"]]],
  ["Notification", "UI & Tech", "Alert entry tracking read status, sender, and timestamp.", "Inbox list item: isRead toggles badge count immediately.", [["boolean", "isRead", "false", "Unread highlight state"], ["String", "sender", "\"System\"", "Originating source"], ["String", "priority", "\"Normal\"", "Low, Normal, or Urgent"]], [["void", "markRead()", "Clears unread indicator.", "isRead", "true"], ["void", "escalate()", "Flags as urgent alert.", "priority", "\"Urgent\""], ["void", "markUnread()", "Restores unread badge.", "isRead", "false"]]],
  ["Avatar", "UI & Tech", "User profile badge holding image URL, initials, and online status.", "Visual identity component with fallback initials field.", [["String", "initials", "\"JD\"", "Fallback 2-letter monogram"], ["String", "status", "\"Online\"", "Online, Away, or Busy"], ["int", "sizePx", "40", "Circle diameter"]], [["void", "setAway()", "Marks user idle.", "status", "\"Away\""], ["void", "setOnline()", "Restores active status.", "status", "\"Online\""], ["void", "enlarge()", "Scales up to 64px.", "sizePx", "64"]]],
  ["Tooltip", "UI & Tech", "Floating hint box triggered on hover with delay and placement.", "Hover-driven state: visible toggles after delayMs.", [["boolean", "visible", "false", "Floating bubble shown"], ["String", "placement", "\"Top\"", "Top, Bottom, Left, Right"], ["String", "text", "\"Copy\"", "Short hint message"]], [["void", "hoverIn()", "Reveals hint bubble.", "visible", "true"], ["void", "hoverOut()", "Hides hint bubble.", "visible", "false"], ["void", "flipBottom()", "Moves anchor below.", "placement", "\"Bottom\""]]],
  ["Router", "UI & Tech", "SPA navigation engine holding current path and history depth.", "Tracks active URL state and moves back/forward cleanly.", [["String", "currentPath", "\"/\"", "Active route string"], ["int", "historySize", "1", "Visited stack depth"], ["boolean", "canGoBack", "false", "Previous route exists"]], [["void", "push(\"/about\")", "Navigates & grows stack.", "currentPath", "\"/about\""], ["void", "enableBack()", "Marks history ready.", "canGoBack", "true"], ["void", "resetHome()", "Returns to root path.", "currentPath", "\"/\""]]],
  ["Database", "UI & Tech", "Persistent store tracking connection state, rows, and latency.", "Backend state store: connected flag + query() methods.", [["boolean", "connected", "true", "Active socket pool"], ["int", "recordCount", "1240", "Stored document rows"], ["int", "latencyMs", "12", "Average query time"]], [["void", "insertRow()", "Appends new record.", "recordCount", "1241"], ["void", "disconnect()", "Closes pool safely.", "connected", "false"], ["void", "reconnect()", "Restores connection.", "connected", "true"]]],
  ["Server", "UI & Tech", "HTTP listener handling incoming requests, port, and uptime.", "Express app instance: port + isListening + handleRequest().", [["int", "port", "3000", "Bound TCP port number"], ["boolean", "isListening", "true", "Accepting traffic"], ["int", "requests", "42", "Served HTTP count"]], [["void", "serveRequest()", "Handles call & increments.", "requests", "43"], ["void", "stop()", "Shuts listener down.", "isListening", "false"], ["void", "boot()", "Starts port listener.", "isListening", "true"]]],
  ["Email", "UI & Tech", "Electronic message holding subject, draft status, and attachments.", "Form state + send action: isSent locks editing.", [["String", "subject", "\"Hello\"", "Message header line"], ["boolean", "isSent", "false", "Dispatched to server"], ["int", "attachments", "1", "Files linked to draft"]], [["void", "attachFile()", "Adds another file.", "attachments", "2"], ["void", "send()", "Delivers & locks draft.", "isSent", "true"], ["void", "editSubject()", "Updates subject line.", "subject", "\"Java OOP\""]]],
  ["Password", "UI & Tech", "Credential wrapper storing masked state and strength score.", "Input toggle: isMasked flips between dots and plain text.", [["boolean", "isMasked", "true", "Hidden behind bullets"], ["int", "length", "12", "Character count"], ["String", "strength", "\"Strong\"", "Weak, Fair, or Strong"]], [["void", "reveal()", "Shows characters briefly.", "isMasked", "false"], ["void", "hide()", "Masks input again.", "isMasked", "true"], ["void", "strengthen()", "Upgrades to Strong.", "strength", "\"Strong\""]]],
  ["Cookie", "Food & Drink", "Baked treat with crunchiness, chocolate chips, and freshness.", "Also shares name with browser cookies—stores state until eaten!", [["int", "chipCount", "9", "Chocolate chunks inside"], ["boolean", "isWarm", "true", "Fresh off baking tray"], ["boolean", "isEaten", "false", "Still on plate"]], [["void", "coolDown()", "Reaches room temp.", "isWarm", "false"], ["void", "eat()", "Marks cookie enjoyed.", "isEaten", "true"], ["void", "addChips()", "Sprinkles extra chips.", "chipCount", "14"]]],
  ["Bread", "Food & Drink", "Artisan loaf storing slice count, crust crispness, and freshness.", "Slicing mutates sliceCount just like splitting array chunks.", [["int", "slices", "12", "Remaining bread slices"], ["String", "grain", "\"Sourdough\"", "Flour fermentation type"], ["boolean", "isToasted", "false", "Golden crisp surface"]], [["void", "slice()", "Cuts two fresh slices.", "slices", "10"], ["void", "toast()", "Crisps golden brown.", "isToasted", "true"], ["void", "freeze()", "Preserves remaining loaf."]]],
  ["Apple", "Food & Drink", "Orchard fruit tracking crispness, color variety, and bites.", "Simple state properties: variety, weightGrams, and bite().", [["String", "variety", "\"Honeycrisp\"", "Cultivar name"], ["int", "bitesLeft", "5", "Remaining fruit bites"], ["boolean", "isWashed", "false", "Rinsed clean"]], [["void", "wash()", "Rinses skin clean.", "isWashed", "true"], ["void", "takeBite()", "Reduces bites left.", "bitesLeft", "4"], ["void", "finish()", "Leaves only the core.", "bitesLeft", "0"]]],
  ["Sandwich", "Food & Drink", "Constructed meal tracking bread type, fillings, and cut style.", "Builder pattern classic: addLayer() composes final state.", [["int", "layers", "4", "Stacked ingredients"], ["boolean", "isCut", "false", "Halved diagonally"], ["boolean", "isGrilled", "false", "Pressed warm"]], [["void", "addAvocado()", "Stacks extra layer.", "layers", "5"], ["void", "cutDiagonal()", "Splits into triangles.", "isCut", "true"], ["void", "grill()", "Melts & toasts exterior.", "isGrilled", "true"]]],
  ["Soup", "Food & Drink", "Simmering bowl keeping temperature, broth type, and spoonfuls.", "Thermal state drops naturally unless reheat() is called.", [["int", "tempC", "74", "Serving warmth"], ["int", "spoonfuls", "18", "Portions in bowl"], ["String", "broth", "\"Miso\"", "Base stock flavor"]], [["void", "stir()", "Evenly distributes heat.", "tempC", "71"], ["void", "sipSpoon()", "Takes one spoonful.", "spoonfuls", "17"], ["void", "simmer()", "Heats back up to 85C.", "tempC", "85"]]],
  ["Tea", "Food & Drink", "Steeping infusion tracking brew seconds, strength, and honey.", "Async timer state: steep() increases strength over time.", [["int", "steepSec", "90", "Time leaves soaked"], ["String", "strength", "\"Light\"", "Light, Medium, Bold"], ["boolean", "hasHoney", "false", "Sweetened state"]], [["void", "steepLonger()", "Deepens amber flavor.", "strength", "\"Bold\""], ["void", "addHoney()", "Stirs in raw honey.", "hasHoney", "true"], ["void", "pour()", "Serves hot cup."]]],
  ["Smoothie", "Food & Drink", "Blended drink storing berry base, thickness, and straw status.", "Array-like ingredient blend transformed by blend() method.", [["String", "base", "\"Mango\"", "Primary fruit puree"], ["boolean", "isBlended", "false", "Smooth texture reached"], ["boolean", "hasStraw", "false", "Reusable straw added"]], [["void", "blend()", "Pulverizes ice smooth.", "isBlended", "true"], ["void", "insertStraw()", "Readies for sipping.", "hasStraw", "true"], ["void", "swapBerry()", "Switches to Berry mix.", "base", "\"Berry\""]]],
  ["Sushi", "Food & Drink", "Hand-rolled maki tracking piece count, soy dip, and wasabi.", "Ordered collection of pieces consumed one by one.", [["int", "pieces", "8", "Rolls left on board"], ["boolean", "dippedSoy", "false", "Seasoned with soy"], ["String", "filling", "\"Salmon\"", "Core fish or veggie"]], [["void", "dipSoy()", "Coats edge in soy.", "dippedSoy", "true"], ["void", "eatPiece()", "Consumes one roll.", "pieces", "7"], ["void", "orderMore()", "Brings fresh 8-piece set.", "pieces", "16"]]],
  ["Pasta", "Food & Drink", "Boiled noodles tracking al-dente firmness, sauce, and parmesan.", "Cooking state transitions: raw -> alDente -> sauced.", [["String", "shape", "\"Rigatoni\"", "Noodle geometry"], ["boolean", "alDente", "false", "Firm bite achieved"], ["boolean", "hasCheese", "false", "Grated parmesan added"]], [["void", "boilTenMin()", "Reaches al-dente bite.", "alDente", "true"], ["void", "grateCheese()", "Sprinkles fresh parm.", "hasCheese", "true"], ["void", "tossSauce()", "Coats ridges evenly."]]],
  ["Skateboard", "Space & Travel", "Wooden deck on urethane wheels rolling, carving, and flipping.", "Physics state: speed + inAir + trick() animations.", [["int", "speedKmh", "12", "Rolling momentum"], ["boolean", "inAir", "false", "Popped off ground"], ["String", "lastTrick", "\"Push\"", "Recent maneuver"]], [["void", "ollie()", "Leaps deck mid-air.", "inAir", "true"], ["void", "kickflip()", "Spins board 360 deg.", "lastTrick", "\"Kickflip\""], ["void", "stopFoot()", "Brakes cleanly to 0.", "speedKmh", "0"]]],
  ["Scooter", "Space & Travel", "Compact commuter frame tracking battery range and folded lock.", "Mobile state card: batteryPct + speedMode + fold().", [["int", "batteryPct", "82", "Hub motor charge"], ["int", "speedKmh", "18", "Cruising pace"], ["boolean", "isFolded", "false", "Stem latched down"]], [["void", "sportMode()", "Boosts speed to 25km/h.", "speedKmh", "25"], ["void", "foldStem()", "Collapses for transit.", "isFolded", "true"], ["void", "brake()", "Halts hub motor.", "speedKmh", "0"]]],
  ["Motorcycle", "Space & Travel", "Two-wheel cruiser storing RPM, gear, and kickstand safety.", "Safety check before drive(): kickstandDown must be false.", [["int", "gear", "1", "Sequential gear 1–6"], ["int", "speedKmh", "0", "Road speed"], ["boolean", "kickstandDown", "true", "Parked side stand"]], [["void", "raiseStand()", "Clears safety lock.", "kickstandDown", "false"], ["void", "throttle()", "Accelerates to 75km/h.", "speedKmh", "75"], ["void", "shiftUp()", "Engages next gear.", "gear", "2"]]],
  ["Bus", "Space & Travel", "City transit tracking passenger count, next stop, and ramp.", "Queue + counter object managing boarding and stops.", [["int", "passengers", "18", "Riders onboard"], ["String", "nextStop", "\"Central\"", "Upcoming station"], ["boolean", "stopRequested", "false", "Pull-cord bell rung"]], [["void", "pullCord()", "Signals driver to stop.", "stopRequested", "true"], ["void", "boardFive()", "Adds 5 riders onboard.", "passengers", "23"], ["void", "clearBell()", "Resets stop indicator.", "stopRequested", "false"]]],
  ["Taxi", "Space & Travel", "Metered cab toggling roof sign availability and fare counter.", "Boolean roofLight directly mirrors available state.", [["boolean", "isAvailable", "true", "Roof sign illuminated"], ["double", "fareUsd", "0.0", "Running trip meter"], ["int", "kmDriven", "0", "Trip distance"]], [["void", "pickUpRider()", "Turns roof light off.", "isAvailable", "false"], ["void", "driveMile()", "Adds distance to meter.", "fareUsd", "8.50"], ["void", "dropOff()", "Frees cab for next fare.", "isAvailable", "true"]]],
  ["Lighthouse", "Space & Travel", "Coastal beacon rotating its Fresnel lens when fog rolls in.", "Looping rotation state toggled by visibility conditions.", [["boolean", "beamOn", "false", "Halogen lamp lit"], ["int", "rotationRpm", "4", "Lens spin speed"], ["boolean", "fogHornOn", "false", "Audible warning blast"]], [["void", "turnOnBeam()", "Sweeps light over sea.", "beamOn", "true"], ["void", "soundHorn()", "Blasts low fog tone.", "fogHornOn", "true"], ["void", "dawnShutoff()", "Powers down at sunrise.", "beamOn", "false"]]],
  ["Bridge", "Space & Travel", "Spanning structure tracking drawbridge tilt, load, and traffic.", "State interlock: openDraw() halts trafficAllowed first.", [["boolean", "drawRaised", "false", "Lifted for tall ships"], ["boolean", "trafficOpen", "true", "Cars permitted across"], ["int", "carCount", "14", "Vehicles on span"]], [["void", "raiseSpan()", "Blocks cars & lifts span.", "drawRaised", "true"], ["void", "haltCars()", "Turns entry gates red.", "trafficOpen", "false"], ["void", "lowerSpan()", "Resumes road crossing.", "drawRaised", "false"]]],
  ["House", "Everyday", "Dwelling storing room count, thermostat, and security alarm.", "Parent container holding child objects like Door and Lamp.", [["int", "rooms", "5", "Total interior rooms"], ["boolean", "alarmArmed", "false", "Perimeter security active"], ["int", "lightsOn", "2", "Illuminated rooms"]], [["void", "armAlarm()", "Secures doors & windows.", "alarmArmed", "true"], ["void", "allLightsOff()", "Saves power at bedtime.", "lightsOn", "0"], ["void", "disarm()", "Welcomes residents home.", "alarmArmed", "false"]]],
  ["Bed", "Everyday", "Sleeping frame tracking neatness, pillow count, and warmth.", "Morning routine method makeBed() flips isMade to true.", [["boolean", "isMade", "false", "Sheets tucked neatly"], ["int", "pillows", "4", "Cushions arranged"], ["boolean", "lampOn", "true", "Bedside reading light"]], [["void", "makeBed()", "Smooths duvet neatly.", "isMade", "true"], ["void", "sleep()", "Turns reading light off.", "lampOn", "false"], ["void", "fluffPillows()", "Resets pillow loft."]]],
  ["Mirror", "Everyday", "Reflective glass tracking cleanliness, fog, and vanity LED.", "Reflects current viewer state—clean() clears smudges.", [["boolean", "isFogged", "true", "Steam after shower"], ["boolean", "ledRingOn", "false", "Backlit halo enabled"], ["int", "angleDeg", "0", "Tilt adjustment"]], [["void", "wipeClear()", "Removes steam haze.", "isFogged", "false"], ["void", "toggleLed()", "Lights halo border.", "ledRingOn", "true"], ["void", "tiltUp()", "Adjusts reflection angle.", "angleDeg", "15"]]],
  ["Shower", "Everyday", "Bath fixture mixing hot/cold valves and flow spray pattern.", "Dual-control state: tempC + flowMode + isRunning.", [["boolean", "isRunning", "false", "Water flowing from head"], ["int", "tempC", "39", "Mixed water warmth"], ["String", "sprayMode", "\"Rain\"", "Rain, Mist, or Jet"]], [["void", "turnOn()", "Starts warm water flow.", "isRunning", "true"], ["void", "switchJet()", "Focuses spray pressure.", "sprayMode", "\"Jet\""], ["void", "turnOff()", "Shuts water valves.", "isRunning", "false"]]],
  ["WashingMachine", "Everyday", "Drum appliance stepping through wash, rinse, and spin cycles.", "Multi-step wizard UI: cyclePhase advances cleanly.", [["String", "cycle", "\"Idle\"", "IDLE, WASH, RINSE, SPIN"], ["int", "rpm", "0", "Drum spin speed"], ["boolean", "doorLocked", "false", "Safety latch engaged"]], [["void", "startWash()", "Locks door & fills drum.", "doorLocked", "true"], ["void", "spinDry()", "Spins drum at 1200 RPM.", "rpm", "1200"], ["void", "finish()", "Unlocks hatch safely.", "doorLocked", "false"]]],
  ["Fan", "Everyday", "Rotating blades cycling speed levels and oscillation sweep.", "Multi-state button: cycles 0 -> 1 -> 2 -> 3.", [["int", "speedLevel", "1", "Setting 0 (off) to 3"], ["boolean", "oscillating", "false", "Side-to-side sweep"], ["int", "timerMin", "0", "Auto-shutoff countdown"]], [["void", "boostMax()", "Sets speed level to 3.", "speedLevel", "3"], ["void", "oscillate()", "Sweeps airflow across room.", "oscillating", "true"], ["void", "powerOff()", "Stops motor blades.", "speedLevel", "0"]]],
  ["Radio", "Music & Art", "Tuner receiver locking onto FM frequencies and volume gain.", "Slider + presets: tune(101.5) updates station string.", [["double", "frequency", "98.5", "Tuned MHz band"], ["int", "volume", "40", "Speaker output level"], ["boolean", "isStatic", "false", "Weak signal noise"]], [["void", "tuneJazz()", "Locks onto 104.3 FM.", "frequency", "104.3"], ["void", "turnUp()", "Raises speaker volume.", "volume", "70"], ["void", "seekNext()", "Scans for clear signal.", "isStatic", "false"]]],
  ["Television", "UI & Tech", "Large display managing HDMI input, volume, and power state.", "Remote control buttons each call a single method on Television.", [["boolean", "isOn", "false", "Panel power state"], ["String", "input", "\"HDMI 1\"", "Active video source"], ["int", "volume", "22", "Audio output level"]], [["void", "powerOn()", "Wakes OLED display.", "isOn", "true"], ["void", "switchHdmi2()", "Changes source input.", "input", "\"HDMI 2\""], ["void", "mute()", "Silences speakers.", "volume", "0"]]],
  ["Gamepad", "UI & Tech", "Controller tracking button presses, rumble motor, and battery.", "Input event emitter holding live stick & trigger states.", [["int", "batteryPct", "68", "Wireless pack charge"], ["boolean", "isRumbling", "false", "Haptic feedback active"], ["int", "playerSlot", "1", "Assigned LED player index"]], [["void", "vibrate()", "Fires haptic motors.", "isRumbling", "true"], ["void", "stopRumble()", "Calms haptic vibration.", "isRumbling", "false"], ["void", "switchPlayer2()", "Assigns slot 2 LED.", "playerSlot", "2"]]],
  ["Printer", "UI & Tech", "Paper device tracking ink levels, paper tray, and active queue.", "Queue consumer: printPage() decrements paper & ink.", [["int", "paperLeft", "45", "Sheets in feed tray"], ["int", "inkPct", "70", "Black toner remaining"], ["boolean", "isPrinting", "false", "Roller actively feeding"]], [["void", "printPage()", "Outputs 1 sheet.", "paperLeft", "44"], ["void", "startJob()", "Engages paper rollers.", "isPrinting", "true"], ["void", "refillTray()", "Loads 100 fresh sheets.", "paperLeft", "100"]]],
  ["Flashlight", "Everyday", "Handheld torch toggling beam modes between low, high, and SOS.", "Mode cycler button: OFF -> LOW -> HIGH -> SOS.", [["boolean", "isOn", "false", "LED emitter lit"], ["String", "beamMode", "\"High\"", "Low, High, or Strobe"], ["int", "batteryPct", "85", "Cell power remaining"]], [["void", "clickOn()", "Illuminates dark path.", "isOn", "true"], ["void", "switchStrobe()", "Flashes emergency SOS.", "beamMode", "\"Strobe\""], ["void", "clickOff()", "Turns beam off.", "isOn", "false"]]],
  ["Lock", "Everyday", "Padlock securing a clasp with a numeric combination code.", "Validation logic: only opens when enteredCode matches secret.", [["boolean", "isLocked", "true", "Shackle snapped shut"], ["int", "dialNumber", "0", "Current dial position"], ["int", "attempts", "0", "Wrong tries counter"]], [["void", "unlock()", "Releases steel shackle.", "isLocked", "false"], ["void", "snapShut()", "Engages locking latch.", "isLocked", "true"], ["void", "spinDial()", "Scrambles dial to 27.", "dialNumber", "27"]]],
  ["Key", "Everyday", "Cut metal blade carrying tooth pattern ID and keychain tag.", "Like an API token: matches(lock) grants access cleanly.", [["String", "toothCode", "\"K-409\"", "Unique groove pattern"], ["boolean", "onKeychain", "true", "Attached to ring"], ["String", "label", "\"FrontDoor\"", "Engraved tag name"]], [["void", "detach()", "Slides off metal ring.", "onKeychain", "false"], ["void", "attach()", "Clips back onto ring.", "onKeychain", "true"], ["boolean", "fitsLock()", "Checks groove alignment."]]],
  ["Suitcase", "Space & Travel", "Rolling luggage tracking weight limit, TSA lock, and packing.", "Form validator: isOverweight() checks weightKg > 23.", [["double", "weightKg", "16.5", "Packed bag mass"], ["boolean", "isLocked", "true", "TSA zipper lock"], ["boolean", "handleUp", "false", "Telescoping handle"]], [["void", "extendHandle()", "Pulls grip up to roll.", "handleUp", "true"], ["void", "packShoes()", "Adds 2kg to luggage.", "weightKg", "18.5"], ["void", "unlock()", "Opens TSA latch.", "isLocked", "false"]]],
  ["Ticket", "Space & Travel", "Boarding pass holding seat number, gate, and scanned flag.", "One-time token state: scan() flips isUsed to true.", [["String", "seat", "\"14A\"", "Assigned window seat"], ["String", "gate", "\"B12\"", "Departure boarding gate"], ["boolean", "isScanned", "false", "Validated at turnstile"]], [["void", "scan()", "Marks pass redeemed.", "isScanned", "true"], ["void", "upgradeSeat()", "Moves to 2A first class.", "seat", "\"2A\""], ["void", "changeGate()", "Updates to Gate C4.", "gate", "\"C4\""]]],
  ["Coin", "Everyday", "Minted disc flipping randomly between Heads and Tails state.", "Random binary state generator: flip() sets faceUp.", [["String", "faceUp", "\"Heads\"", "Heads or Tails"], ["int", "valueCents", "25", "Monetary denomination"], ["int", "flipCount", "0", "Total tosses recorded"]], [["void", "flip()", "Tosses and lands Tails.", "faceUp", "\"Tails\""], ["void", "flipHeads()", "Lands Heads up.", "faceUp", "\"Heads\""], ["void", "tally()", "Increments toss count.", "flipCount", "1"]]],
  ["Dice", "Music & Art", "Six-sided cube rolling integers strictly between 1 and 6.", "Bounded random state: roll() updates topFace.", [["int", "topFace", "6", "Upward pip count 1–6"], ["int", "sides", "6", "Cube geometry faces"], ["boolean", "isRolling", "false", "Tumbling on felt"]], [["void", "rollOne()", "Lands showing 1 pip.", "topFace", "1"], ["void", "rollFour()", "Lands showing 4 pips.", "topFace", "4"], ["void", "rollSix()", "Lands lucky 6.", "topFace", "6"]]],
  ["ChessBoard", "Music & Art", "64-square arena tracking turn color, move count, and check.", "Turn-based game state: whiteTurn flips every move().", [["String", "turn", "\"White\"", "Active player color"], ["int", "moveCount", "12", "Completed half-moves"], ["boolean", "inCheck", "false", "King under threat"]], [["void", "playMove()", "Hands turn to Black.", "turn", "\"Black\""], ["void", "callCheck()", "Flags King threatened.", "inCheck", "true"], ["void", "resetBoard()", "Sets pieces to start.", "moveCount", "0"]]],
  ["SoccerBall", "Everyday", "Pressurized sphere tracking air PSI, spin, and velocity.", "Physics entity reacting to kick() and inflate() methods.", [["int", "psi", "11", "Internal air pressure"], ["int", "speedKmh", "0", "Flight speed after kick"], ["boolean", "inGoal", "false", "Crossed goal line"]], [["void", "kick()", "Launches ball at 85km/h.", "speedKmh", "85"], ["void", "score()", "Crosses into net.", "inGoal", "true"], ["void", "inflate()", "Pumps firm to 12 PSI.", "psi", "12"]]],
  ["TennisRacket", "Everyday", "Strung frame storing string tension, grip tape, and swing speed.", "Equipment config object shaping ball rebound physics.", [["int", "tensionLbs", "54", "String bed tightness"], ["int", "swingKmh", "0", "Peak racquet velocity"], ["boolean", "freshGrip", "true", "Overgrip condition"]], [["void", "serveAce()", "Swings fast at 140km/h.", "swingKmh", "140"], ["void", "restring()", "Tightens bed to 58 lbs.", "tensionLbs", "58"], ["void", "rest()", "Lowers swing to 0.", "swingKmh", "0"]]],
  ["Microphone", "Music & Art", "Transducer capturing voice with gain level and mute switch.", "Video-call audio toggle: isMuted + gainDb.", [["boolean", "isMuted", "false", "Blocks audio capture"], ["int", "gainDb", "24", "Preamp input boost"], ["boolean", "popFilter", "true", "Plosive shield mounted"]], [["void", "mute()", "Silences mic input.", "isMuted", "true"], ["void", "unmute()", "Re-enables voice audio.", "isMuted", "false"], ["void", "boostGain()", "Raises preamp to 36dB.", "gainDb", "36"]]],
  ["Speaker", "Music & Art", "Acoustic cabinet pushing bass, volume, and Bluetooth pairing.", "Media output endpoint controlled by volume & mute methods.", [["int", "volume", "45", "Output level 0–100"], ["int", "bassBoost", "4", "Low-end EQ setting"], ["boolean", "isConnected", "true", "Audio stream linked"]], [["void", "partyVolume()", "Cranks level to 90.", "volume", "90"], ["void", "boostBass()", "Raises EQ to +8.", "bassBoost", "8"], ["void", "mute()", "Drops level to 0.", "volume", "0"]]],
  ["Sunglasses", "Everyday", "Tinted eyewear folding hinges and blocking UV wavelengths.", "Filter overlay state: uvProtection + isFolded.", [["boolean", "isFolded", "false", "Temples tucked shut"], ["String", "lensTint", "\"Polarized\"", "Optical coating type"], ["boolean", "inCase", "false", "Stored inside hard shell"]], [["void", "fold()", "Tucks arms neatly.", "isFolded", "true"], ["void", "putOn()", "Unfolds over eyes.", "isFolded", "false"], ["void", "storeCase()", "Protects lenses.", "inCase", "true"]]],
  ["Shoe", "Everyday", "Footwear storing size, lace tightness, and cleanliness state.", "Simple state flags: isTied and stepCount.", [["int", "sizeEu", "42", "European fit size"], ["boolean", "lacesTied", "true", "Double-knotted secure"], ["int", "stepsToday", "3400", "Recorded stride count"]], [["void", "untie()", "Loosens laces off.", "lacesTied", "false"], ["void", "tieLaces()", "Secures snug knot.", "lacesTied", "true"], ["void", "walkMile()", "Adds 2000 steps.", "stepsToday", "5400"]]],
  ["Jacket", "Everyday", "Outerwear tracking zipper height, hood state, and waterproofing.", "Weather-reactive state: flipHood() when rain starts.", [["boolean", "zippedUp", "false", "Front zipper closed"], ["boolean", "hoodUp", "false", "Covering head"], ["boolean", "waterproof", "true", "GORE-TEX shell"]], [["void", "zipUp()", "Seals warmth inside.", "zippedUp", "true"], ["void", "pullHoodUp()", "Shields from drizzle.", "hoodUp", "true"], ["void", "unzip()", "Vents excess heat.", "zippedUp", "false"]]],
  ["Thermos", "Food & Drink", "Vacuum flask keeping drinks hot for 12 hours with sealed lid.", "Preserves initial temperature state much longer than Cup.", [["int", "tempC", "84", "Insulated liquid heat"], ["int", "volumeMl", "500", "Remaining beverage"], ["boolean", "lidSealed", "true", "Vacuum seal tight"]], [["void", "unscrewLid()", "Breaks vacuum seal.", "lidSealed", "false"], ["void", "pourCup()", "Pours 200ml out.", "volumeMl", "300"], ["void", "sealTight()", "Locks warmth inside.", "lidSealed", "true"]]],
  ["Watermelon", "Food & Drink", "Heavy striped melon tracking slice count and seedless state.", "Container of slices waiting to be cut and served.", [["double", "weightKg", "5.4", "Whole melon weight"], ["int", "wedges", "0", "Cut triangular pieces"], ["boolean", "isChilled", "true", "Cooled in icebox"]], [["void", "sliceUp()", "Cuts into 12 wedges.", "wedges", "12"], ["void", "eatWedge()", "Serves one slice.", "wedges", "11"], ["void", "chill()", "Cools fruit crisp.", "isChilled", "true"]]],
  ["Sunflower", "Nature", "Heliotropic bloom rotating its head to follow sunlight.", "Reactive orientation: tracks solarAngle across the day.", [["int", "facingDeg", "90", "East-to-west bloom angle"], ["int", "heightCm", "185", "Stalk height"], ["boolean", "inBloom", "true", "Golden petals open"]], [["void", "trackSun()", "Turns facing 240 deg West.", "facingDeg", "240"], ["void", "growTall()", "Adds 15cm height.", "heightCm", "200"], ["void", "faceEast()", "Resets for sunrise.", "facingDeg", "90"]]],
  ["Bee", "Nature", "Pollinator buzzing between flowers while carrying nectar load.", "Worker agent state: nectarPct fills on visitFlower().", [["int", "nectarPct", "20", "Pollen basket fullness"], ["boolean", "isFlying", "true", "Wings beating 230Hz"], ["String", "role", "\"Forager\"", "Hive caste role"]], [["void", "visitFlower()", "Collects sweet nectar.", "nectarPct", "90"], ["void", "returnHive()", "Deposits honey load.", "nectarPct", "0"], ["void", "land()", "Rests on petal.", "isFlying", "false"]]],
  ["Butterfly", "Nature", "Metamorphosis object transitioning from caterpillar to winged flight.", "Lifecycle state machine: LARVA -> CHRYSALIS -> BUTTERFLY.", [["String", "stage", "\"Adult\"", "Current life stage"], ["String", "wingColor", "\"Monarch\"", "Pattern pigment"], ["boolean", "wingsOpen", "true", "Basking in sun"]], [["void", "foldWings()", "Rests wings upright.", "wingsOpen", "false"], ["void", "flutter()", "Opens wings in flight.", "wingsOpen", "true"], ["void", "pollinate()", "Transfers flower pollen."]]],
  ["Firefly", "Nature", "Bioluminescent beetle pulsing warm amber light signals at dusk.", "Animated opacity blink state: glowing flips on and off.", [["boolean", "isGlowing", "true", "Abdomen lantern lit"], ["int", "pulseMs", "600", "Flash interval timing"], ["boolean", "inFlight", "true", "Hovering over meadow"]], [["void", "flashOn()", "Emits amber pulse.", "isGlowing", "true"], ["void", "dimOut()", "Darkens between blinks.", "isGlowing", "false"], ["void", "speedPulse()", "Flashes faster.", "pulseMs", "300"]]],
  ["Anchor", "Space & Travel", "Heavy iron hook resting on seabed to hold vessels steady.", "Binary constraint flag: when dropped, ship speed stays 0.", [["boolean", "dropped", "true", "Resting on ocean floor"], ["int", "chainMeters", "35", "Deployed rode length"], ["int", "weightKg", "850", "Cast iron mass"]], [["void", "weighAnchor()", "Winches up off seabed.", "dropped", "false"], ["void", "drop()", "Sinks to seabed.", "dropped", "true"], ["void", "payOutChain()", "Extends slack to 50m.", "chainMeters", "50"]]],
  ["Map", "Space & Travel", "Cartographic view storing center coordinates, zoom, and pins.", "Interactive viewport model: pan(), zoomIn(), and addPin().", [["double", "zoom", "12.0", "Scale level 1–20"], ["int", "pinCount", "3", "Saved location markers"], ["String", "style", "\"Terrain\"", "Street, Terrain, Satellite"]], [["void", "zoomIn()", "Focuses closer at 16x.", "zoom", "16.0"], ["void", "addPin()", "Drops new marker.", "pinCount", "4"], ["void", "satellite()", "Switches aerial view.", "style", "\"Satellite\""]]],
  ["CompassRose", "Space & Travel", "Navigation dial highlighting North, East, South, and West.", "Directional state tracker mapping degrees to labels.", [["int", "angle", "0", "Bearing 0–359"], ["String", "label", "\"North\"", "Cardinal heading"], ["boolean", "locked", "false", "Freezes current bearing"]], [["void", "pointWest()", "Turns dial to 270 deg.", "angle", "270"], ["void", "lockDial()", "Freezes heading.", "locked", "true"], ["void", "resetNorth()", "Points cleanly to 0.", "angle", "0"]]],
  ["Timer", "UI & Tech", "Countdown utility tracking remaining seconds and running state.", "Classic setInterval UI model: start(), pause(), reset().", [["int", "secondsLeft", "60", "Remaining countdown"], ["boolean", "isRunning", "false", "Actively ticking down"], ["boolean", "finished", "false", "Reached zero mark"]], [["void", "start()", "Begins ticking down.", "isRunning", "true"], ["void", "pause()", "Freezes remaining time.", "isRunning", "false"], ["void", "reset()", "Restores 60 seconds.", "secondsLeft", "60"]]],
  ["Stopwatch", "UI & Tech", "Precision chronometer recording elapsed milliseconds and lap splits.", "Mirrors performance.now() delta timers in frontend apps.", [["double", "elapsedSec", "0.0", "Accumulated seconds"], ["int", "laps", "0", "Recorded split marks"], ["boolean", "running", "false", "Timer active"]], [["void", "start()", "Starts counting time.", "running", "true"], ["void", "lap()", "Records split marker.", "laps", "1"], ["void", "reset()", "Clears back to 0.0.", "elapsedSec", "0.0"]]],
  ["Calculator", "UI & Tech", "Arithmetic engine storing accumulator total and active operator.", "Controlled display string + operation methods.", [["double", "display", "0.0", "Screen numeric readout"], ["String", "operator", "\"+\"", "Pending math symbol"], ["boolean", "hasError", "false", "Divide-by-zero flag"]], [["void", "addTen()", "Adds 10 to display.", "display", "10.0"], ["void", "multiplyTwo()", "Doubles value to 20.", "display", "20.0"], ["void", "clear()", "Resets readout to 0.", "display", "0.0"]]],
  ["Notepad", "UI & Tech", "Plain-text editor tracking content, word count, and dirty flag.", "Editor state: hasUnsavedChanges flips on type(), clears on save().", [["int", "wordCount", "18", "Words in document"], ["boolean", "unsaved", "false", "Modified since last save"], ["int", "fontSize", "14", "Editor text scale px"]], [["void", "typeParagraph()", "Adds words & marks dirty.", "unsaved", "true"], ["void", "save()", "Writes disk & clears flag.", "unsaved", "false"], ["void", "zoomText()", "Increases font to 18px.", "fontSize", "18"]]],
  ["Folder", "UI & Tech", "Directory node holding file count, name, and expanded tree state.", "Tree-view UI node: isExpanded toggles child list visibility.", [["String", "name", "\"src\"", "Directory label"], ["int", "fileCount", "8", "Nested items inside"], ["boolean", "isExpanded", "false", "Tree node opened"]], [["void", "expand()", "Reveals nested files.", "isExpanded", "true"], ["void", "addFile()", "Creates new child file.", "fileCount", "9"], ["void", "collapse()", "Hides child files.", "isExpanded", "false"]]],
  ["Terminal", "UI & Tech", "Command shell tracking working directory, exit code, and prompt.", "Streams text lines into scrollback buffer with runCommand().", [["String", "cwd", "\"~/app\"", "Current working folder"], ["int", "exitCode", "0", "Last command status"], ["int", "historyCount", "14", "Executed commands"]], [["void", "runBuild()", "Runs build & logs job.", "historyCount", "15"], ["void", "cdSrc()", "Changes folder to src.", "cwd", "\"~/app/src\""], ["void", "clear()", "Clears visible lines."]]],
  ["Wifi", "UI & Tech", "Wireless radio tracking SSID network, signal bars, and status.", "Connection banner state: connected + signalBars.", [["String", "ssid", "\"Studio_5G\"", "Connected network name"], ["int", "signalBars", "4", "Strength from 0 to 4"], ["boolean", "connected", "true", "Active IP link"]], [["void", "disconnect()", "Drops wireless link.", "connected", "false"], ["void", "weakSignal()", "Drops bars to 1.", "signalBars", "1"], ["void", "reconnect()", "Restores 4-bar link.", "connected", "true"]]],
  ["Battery", "UI & Tech", "Power cell tracking charge percentage, voltage, and charging.", "Progress indicator driven by levelPct and isCharging.", [["int", "levelPct", "42", "Charge 0 to 100"], ["boolean", "isCharging", "false", "Plugged into adapter"], ["boolean", "lowPowerMode", "false", "Throttles background work"]], [["void", "plugIn()", "Starts charging cell.", "isCharging", "true"], ["void", "enableSaver()", "Activates low power.", "lowPowerMode", "true"], ["void", "fullCharge()", "Reaches 100% power.", "levelPct", "100"]]],
  ["CreditCard", "Everyday", "Payment card holding masked last 4 digits, freeze state, and limit.", "Security toggle: freeze() blocks all charge() attempts.", [["String", "lastFour", "\"4242\"", "Visible trailing digits"], ["boolean", "isFrozen", "false", "Temporary card lock"], ["double", "balance", "120.0", "Current statement owed"]], [["void", "freeze()", "Blocks new charges.", "isFrozen", "true"], ["void", "payBill()", "Clears balance to 0.", "balance", "0.0"], ["void", "unfreeze()", "Re-enables spending.", "isFrozen", "false"]]],
  ["PiggyBank", "Everyday", "Ceramic coin saver accumulating balance until cracked or emptied.", "Accumulator object: deposit() only adds upward.", [["double", "savedUsd", "28.50", "Total coins inside"], ["int", "coinCount", "41", "Physical coins held"], ["boolean", "isIntact", "true", "Unbroken ceramic shell"]], [["void", "dropDollar()", "Adds $1 coin inside.", "savedUsd", "29.50"], ["void", "countCoins()", "Updates tally to 42.", "coinCount", "42"], ["void", "empty()", "Withdraws savings.", "savedUsd", "0.0"]]],
  ["DiceCup", "Music & Art", "Shaker holding multiple dice ready for simultaneous random rolls.", "Collection wrapper: shake() mutates every Die inside.", [["int", "diceCount", "5", "Cubes inside cup"], ["int", "lastTotal", "19", "Sum of last roll"], ["boolean", "isCovered", "true", "Hand over rim"]], [["void", "shake()", "Rattles all 5 dice."], ["void", "rollAll()", "Reveals new sum 24.", "lastTotal", "24"], ["void", "removeDie()", "Drops down to 4 dice.", "diceCount", "4"]]],
  ["TelescopeLens", "Space & Travel", "Glass optic tracking focal length, coating, and dust cover.", "Camera lens equivalent: focalMm controls field of view.", [["int", "focalMm", "200", "Optical focal length"], ["boolean", "fogged", "false", "Dew on glass surface"], ["boolean", "capOn", "false", "Protective front cap"]], [["void", "zoom300()", "Extends focal length.", "focalMm", "300"], ["void", "warmHeater()", "Clears evening dew.", "fogged", "false"], ["void", "cap()", "Protects glass optic.", "capOn", "true"]]],
  ["Star", "Space & Travel", "Luminous plasma sphere tracking brightness magnitude and color.", "Astronomical data record: kelvin + luminosity + twinkle().", [["String", "spectralClass", "\"A0\"", "Blue-white star class"], ["int", "kelvin", "9500", "Surface temperature"], ["double", "magnitude", "0.03", "Apparent brightness"]], [["void", "flareUp()", "Brightens output.", "magnitude", "-0.4"], ["void", "coolRedGiant()", "Expands cooler outer shell.", "kelvin", "3400"], ["void", "pulse()", "Subtle luminosity cycle."]]],
  ["Planet", "Space & Travel", "Orbiting world tracking moons, atmosphere, and orbital day.", "3D sphere object: angle advances every animation frame.", [["int", "moons", "2", "Natural satellites"], ["boolean", "hasRings", "false", "Planetary ice rings"], ["double", "gravityG", "0.92", "Surface gravity vs Earth"]], [["void", "addRings()", "Encircles with ice band.", "hasRings", "true"], ["void", "captureMoon()", "Adds 3rd orbiting moon.", "moons", "3"], ["void", "spinAxis()", "Advances planetary day."]]],
  ["Meteor", "Space & Travel", "Space rock entering atmosphere, heating up, and streaking bright.", "Particle trail object: altitude drops while heat spikes.", [["int", "altitudeKm", "95", "Height above Earth"], ["boolean", "isGlowing", "true", "Atmospheric friction light"], ["int", "speedKms", "42", "Entry velocity km/s"]], [["void", "burnBrighter()", "Plunges down to 40km.", "altitudeKm", "40"], ["void", "impact()", "Reaches ground at 0km.", "altitudeKm", "0"], ["void", "cool()", "Extinguishes plasma tail.", "isGlowing", "false"]]],
  ["Satellite", "Space & Travel", "Orbital relay unfolding solar arrays and transmitting telemetry.", "Background worker syncing state at scheduled orbit passes.", [["boolean", "panelsOpen", "true", "Solar wings deployed"], ["int", "batteryPct", "91", "Power cell reserve"], ["boolean", "transmitting", "true", "Beaming downlink data"]], [["void", "pauseLink()", "Enters quiet eclipse.", "transmitting", "false"], ["void", "sendPacket()", "Beams telemetry burst.", "transmitting", "true"], ["void", "foldPanels()", "Tucks wings for burn.", "panelsOpen", "false"]]],
  ["CompassNeedle", "Space & Travel", "Magnetized pointer oscillating smoothly until settling North.", "Spring-damped CSS rotation bound to headingDeg.", [["double", "angleDeg", "12.5", "Current pointer angle"], ["boolean", "settled", "false", "Stopped oscillating"], ["boolean", "magnetized", "true", "Responds to North pole"]], [["void", "settleNorth()", "Damps smoothly to 0.", "angleDeg", "0.0"], ["void", "lock()", "Marks pointer steady.", "settled", "true"], ["void", "deflect()", "Reacts near iron.", "angleDeg", "48.0"]]],
  ["Snowflake", "Nature", "Six-sided ice crystal drifting downward until melting on warmth.", "Unique geometric instance—every Snowflake holds 6-fold symmetry.", [["int", "branches", "6", "Hexagonal crystal arms"], ["double", "tempC", "-4.0", "Crystal temperature"], ["boolean", "melted", "false", "Turned to droplet"]], [["void", "melt()", "Warms above 0C.", "melted", "true"], ["void", "freezeHard()", "Cools to -10C.", "tempC", "-10.0"], ["void", "drift()", "Floats sideways in breeze."]]],
  ["Wave", "Nature", "Ocean swell carrying crest height, period, and break state.", "Sine-wave animation driven by amplitude and phase.", [["double", "heightM", "2.1", "Crest-to-trough height"], ["int", "periodSec", "9", "Time between crests"], ["boolean", "breaking", "false", "Curling whitewater foam"]], [["void", "crest()", "Builds height to 3.4m.", "heightM", "3.4"], ["void", "breakShore()", "Curls into white foam.", "breaking", "true"], ["void", "subside()", "Flattens to gentle ripple.", "heightM", "0.6"]]],
  ["Seed", "Nature", "Dormant plant embryo waiting for water and warmth to germinate.", "Lazy-loaded object: stays dormant until hydrate() runs.", [["boolean", "dormant", "true", "Sleeping shell state"], ["boolean", "sprouted", "false", "Root emerged"], ["int", "waterDrops", "0", "Moisture absorbed"]], [["void", "water()", "Absorbs hydration.", "waterDrops", "5"], ["void", "germinate()", "Cracks open & sprouts.", "sprouted", "true"], ["void", "wake()", "Ends dormancy.", "dormant", "false"]]],
  ["Owl", "Nature", "Nocturnal bird rotating its head 270 degrees and hunting silently.", "Night-mode watcher: activeAtNight toggles hunting behavior.", [["boolean", "isAwake", "true", "Active nocturnal watch"], ["int", "headAngle", "0", "Neck rotation degrees"], ["boolean", "perched", "true", "Resting on branch"]], [["void", "turnHead()", "Rotates 180 deg silently.", "headAngle", "180"], ["void", "takeFlight()", "Glides silently off branch.", "perched", "false"], ["void", "sleepDawn()", "Closes eyes at sunrise.", "isAwake", "false"]]],
  ["Turtle", "Nature", "Shelled reptile toggling between swimming and tucked protection.", "Defensive state guard: retract() hides head inside shell.", [["boolean", "inShell", "false", "Head & limbs tucked"], ["int", "ageYears", "48", "Long lifespan count"], ["boolean", "swimming", "true", "Gliding through water"]], [["void", "retract()", "Tucks safely in shell.", "inShell", "true"], ["void", "emerge()", "Pokes head back out.", "inShell", "false"], ["void", "baskOnLog()", "Rests in warm sun.", "swimming", "false"]]],
  ["Whale", "Nature", "Marine giant diving deep, holding breath, and singing sonar songs.", "State cycle: dive() -> holdBreath -> surface() -> spout().", [["int", "depthM", "40", "Current ocean depth"], ["int", "breathPct", "88", "Oxygen reserve"], ["boolean", "singing", "false", "Emitting low-Hz song"]], [["void", "diveDeep()", "Descends to 600 meters.", "depthM", "600"], ["void", "sing()", "Broadcasts ocean song.", "singing", "true"], ["void", "surface()", "Rises & refills breath.", "depthM", "0"]]],
  ["Balloon", "Everyday", "Inflated latex sphere floating upward until popped or untied.", "Volume-bounded state: inflate() increases radius until max.", [["int", "airPct", "75", "Inflation level"], ["String", "color", "\"Coral\"" , "Latex hue"], ["boolean", "isPopped", "false", "Burst state"]], [["void", "inflateMore()", "Fills close to 95%.", "airPct", "95"], ["void", "releaseAir()", "Deflates zooming around.", "airPct", "0"], ["void", "pop()", "Bursts loudly.", "isPopped", "true"]]],
  ["Kite", "Everyday", "Tethered wing catching gusts and climbing higher on string.", "Wind-coupled position: climb() extends stringMeters.", [["int", "altitudeM", "28", "Height above park"], ["int", "windKnots", "14", "Breeze strength"], ["boolean", "inAir", "true", "Flying steadily"]], [["void", "pullString()", "Climbs to 45 meters.", "altitudeM", "45"], ["void", "reelIn()", "Brings down to hand.", "altitudeM", "0"], ["void", "diveLoop()", "Performs figure-eight spin."]]],
  ["Brush", "Everyday", "Grooming bristles tracking stroke count and cleanliness.", "Simple utility state tracking usage and clean() resets.", [["int", "bristleRows", "7", "Parallel bristle tracks"], ["boolean", "isClean", "true", "Free of dust/hair"], ["String", "handle", "\"Bamboo\"", "Grip material"]], [["void", "useBrush()", "Smooths hair neatly."], ["void", "rinseClean()", "Restores fresh bristles.", "isClean", "true"], ["void", "dustOff()", "Marks ready for use."]]],
  ["Scissors", "Everyday", "Pivoting twin blades toggling open and closed to slice paper.", "Hinge angle state: open() spreads blades, cut() snaps shut.", [["boolean", "bladesOpen", "false", "Pivot spread state"], ["boolean", "isSharp", "true", "Edge keenness"], ["int", "cutsMade", "12", "Total snips performed"]], [["void", "openBlades()", "Spreads handles apart.", "bladesOpen", "true"], ["void", "snip()", "Cuts & increments count.", "cutsMade", "13"], ["void", "sharpen()", "Restores crisp edge.", "isSharp", "true"]]],
  ["Notebook", "Everyday", "Bound grid paper tracking page index, cover color, and ribbon.", "Tab-like page state: flipTo(index) updates activePage.", [["int", "activePage", "14", "Open sheet number"], ["String", "ruling", "\"Dotted\"", "Grid, Lined, or Blank"], ["boolean", "ribbonIn", "true", "Bookmark tucked inside"]], [["void", "nextPage()", "Turns to page 15.", "activePage", "15"], ["void", "switchGrid()", "Uses grid sheet.", "ruling", "\"Grid\""], ["void", "closeBook()", "Folds cover shut.", "ribbonIn", "true"]]],
  ["Desk", "Everyday", "Standing workstation storing height in cm and clutter count.", "Adjustable height prop: standMode() raises desk smoothly.", [["int", "heightCm", "74", "Desktop surface level"], ["boolean", "standingMode", "false", "Raised for standing"], ["int", "monitors", "2", "Mounted screens"]], [["void", "standUp()", "Motors up to 112cm.", "heightCm", "112"], ["void", "sitMode()", "Lowers back to 74cm.", "heightCm", "74"], ["void", "toggleStand()", "Switches posture mode.", "standingMode", "true"]]],
  ["Mug", "Food & Drink", "Thick stoneware cup keeping cocoa hot with marshmallow topping.", "Warm drink container tracking temperature and sip state.", [["int", "tempC", "62", "Drink warmth"], ["int", "marshmallows", "3", "Floating toppings"], ["boolean", "isEmpty", "false", "Liquid remaining"]], [["void", "addMarshmallows()", "Drops 2 more on top.", "marshmallows", "5"], ["void", "sip()", "Cools slightly to 58C.", "tempC", "58"], ["void", "empty()", "Finishes cocoa.", "isEmpty", "true"]]],
  ["Lemon", "Food & Drink", "Citrus fruit holding juice milliliters, zest, and acidity.", "Source data object yielding juiceMl when squeeze() runs.", [["int", "juiceMl", "45", "Available citrus juice"], ["boolean", "isZested", "false", "Outer peel grated"], ["boolean", "isSliced", "false", "Cut into halves"]], [["void", "zestPeel()", "Grates aromatic peel.", "isZested", "true"], ["void", "cutHalf()", "Splits citrus open.", "isSliced", "true"], ["void", "squeeze()", "Extracts juice out.", "juiceMl", "0"]]],
  ["SandwichPress", "Food & Drink", "Heated plates clamping bread crisp with melt timer.", "Thermal state machine: heat() -> clamp() -> open().", [["int", "tempC", "200", "Plate surface heat"], ["boolean", "lidClosed", "false", "Top plate clamped down"], ["boolean", "isOn", "true", "Heating coils active"]], [["void", "clampShut()", "Presses panini crisp.", "lidClosed", "true"], ["void", "liftLid()", "Releases toasted bread.", "lidClosed", "false"], ["void", "unplug()", "Cuts power safely.", "isOn", "false"]]],
  ["Badge", "UI & Tech", "Small status counter displaying count and unread visibility.", "Minimal numeric indicator: increment() and clear().", [["int", "count", "3", "Displayed notification number"], ["boolean", "visible", "true", "Shown when count > 0"], ["String", "tone", "\"Lime\"", "Highlight accent color"]], [["void", "increment()", "Raises count to 4.", "count", "4"], ["void", "clear()", "Resets count to 0.", "count", "0"], ["void", "hide()", "Fades badge out.", "visible", "false"]]],
  ["Accordion", "UI & Tech", "Collapsible section panel toggling expanded height and icon.", "Pure boolean state: toggle() flips isExpanded.", [["boolean", "isExpanded", "false", "Body content visible"], ["String", "heading", "\"FAQ\"", "Clickable summary row"], ["int", "panelIndex", "0", "Section order index"]], [["void", "expand()", "Reveals section body.", "isExpanded", "true"], ["void", "collapse()", "Hides section body.", "isExpanded", "false"], ["void", "rename()", "Updates heading text.", "heading", "\"Details\""]]],
  ["ProgressBar", "UI & Tech", "Horizontal meter mapping completion percent from 0 to 100.", "Direct CSS width percentage bound to percent field.", [["int", "percent", "35", "Completed progress 0–100"], ["boolean", "isIndeterminate", "false", "Looping pulse mode"], ["boolean", "isDone", "false", "Reached 100% mark"]], [["void", "advance()", "Steps forward to 70%.", "percent", "70"], ["void", "complete()", "Fills cleanly to 100%.", "percent", "100"], ["void", "reset()", "Resets back to 0%.", "percent", "0"]]],
  ["Pagination", "UI & Tech", "Page switcher tracking current page, total pages, and page size.", "Prevents out-of-bounds navigation using hasNext checks.", [["int", "currentPage", "1", "Active page number"], ["int", "totalPages", "12", "Total available pages"], ["int", "pageSize", "20", "Items shown per page"]], [["void", "nextPage()", "Moves to page 2.", "currentPage", "2"], ["void", "lastPage()", "Jumps to page 12.", "currentPage", "12"], ["void", "firstPage()", "Returns to page 1.", "currentPage", "1"]]],
  ["Carousel", "UI & Tech", "Horizontal slide deck cycling activeIndex with autoplay flag.", "Index modulo arithmetic wrapped in next() and prev() methods.", [["int", "activeSlide", "0", "Visible slide index"], ["int", "slideCount", "5", "Total slides in deck"], ["boolean", "autoPlay", "true", "Auto-advances on timer"]], [["void", "nextSlide()", "Advances to slide 1.", "activeSlide", "1"], ["void", "pause()", "Stops auto-advance.", "autoPlay", "false"], ["void", "goStart()", "Rewinds to slide 0.", "activeSlide", "0"]]],
  ["TableGrid", "UI & Tech", "Sortable data grid storing sort column, direction, and rows.", "Click column header -> toggleSort() flips ASC / DESC.", [["String", "sortBy", "\"name\"", "Active sort column"], ["String", "order", "\"ASC\"", "ASC or DESC direction"], ["int", "rowCount", "50", "Visible dataset rows"]], [["void", "sortDesc()", "Flips sort to Z–A.", "order", "\"DESC\""], ["void", "sortByDate()", "Sorts by timestamp.", "sortBy", "\"date\""], ["void", "filterTen()", "Narrows rows to 10.", "rowCount", "10"]]],
  ["VideoPlayer", "UI & Tech", "Media viewport managing play/pause, buffering, and resolution.", "Event-driven player: play(), pause(), toggleFullscreen().", [["boolean", "isPlaying", "false", "Playback running"], ["String", "quality", "\"1080p\"", "Stream resolution"], ["boolean", "fullscreen", "false", "Expanded viewport"]], [["void", "play()", "Starts video stream.", "isPlaying", "true"], ["void", "set4K()", "Switches to 2160p.", "quality", "\"4K\""], ["void", "enterFull()", "Expands to full screen.", "fullscreen", "true"]]],
  ["SearchBar", "UI & Tech", "Query input box managing search text, results count, and focus.", "Debounced input state triggering fetchResults(query).", [["String", "query", "\"\"", "Current search text"], ["int", "resultsCount", "0", "Matched items found"], ["boolean", "isLoading", "false", "Fetching matches"]], [["void", "search(\"Java\")", "Sets query to Java.", "query", "\"Java\""], ["void", "finishFetch()", "Populates 12 hits.", "resultsCount", "12"], ["void", "clear()", "Empties query box.", "query", "\"\""]]],
  ["CodeEditor", "UI & Tech", "Syntax-highlighted buffer storing cursor line, theme, and tab size.", "Text buffer + cursor coordinates + formatCode() behaviour.", [["int", "cursorLine", "14", "Active editor line"], ["int", "tabSize", "2", "Spaces per indent"], ["boolean", "wordWrap", "true", "Wraps long lines"]], [["void", "gotoLine(42)", "Jumps cursor to line 42.", "cursorLine", "42"], ["void", "setTabFour()", "Changes indent to 4.", "tabSize", "4"], ["void", "toggleWrap()", "Disables line wrapping.", "wordWrap", "false"]]],
  ["WalletApp", "UI & Tech", "Digital ledger tracking balance, currency code, and lock.", "Secure state: requireAuth() before transfer() runs.", [["double", "balance", "250.0", "Available funds"], ["String", "currency", "\"USD\"", "Display currency code"], ["boolean", "locked", "true", "Biometric lock active"]], [["void", "unlock()", "Authenticates biometric.", "locked", "false"], ["void", "sendFifty()", "Transfers $50 out.", "balance", "200.0"], ["void", "switchEur()", "Converts display to EUR.", "currency", "\"EUR\""]]],
  ["WeatherCard", "UI & Tech", "Dashboard widget displaying forecast temperature, icon, and unit.", "Toggling Celsius/Fahrenheit simply recalculates tempDisplay.", [["int", "tempC", "21", "Current forecast temp"], ["String", "condition", "\"Clear\"", "Sky summary label"], ["String", "unit", "\"C\"", "Celsius or Fahrenheit"]], [["void", "toFahrenheit()", "Converts unit to F.", "unit", "\"F\""], ["void", "setRainy()", "Updates forecast icon.", "condition", "\"Rain\""], ["void", "refresh()", "Fetches latest reading."]]],
  ["Alarm", "Everyday", "Scheduled wake-up trigger storing hour, label, and snooze state.", "Time-matching watcher firing ring() at set timestamp.", [["String", "time", "\"07:00\"", "Scheduled wake time"], ["boolean", "isEnabled", "true", "Armed for morning"], ["boolean", "isRinging", "false", "Currently sounding"]], [["void", "trigger()", "Sounds morning chime.", "isRinging", "true"], ["void", "snooze()", "Silences for 9 mins.", "isRinging", "false"], ["void", "disable()", "Turns alarm off.", "isEnabled", "false"]]],
  ["CompassWatch", "Space & Travel", "Adventure timepiece combining altimeter, barometer, and heading.", "Multi-sensor state container updating elevation and north.", [["int", "altitudeM", "1420", "Barometric elevation"], ["int", "headingDeg", "315", "Northwest bearing"], ["boolean", "backlight", "false", "Night display glow"]], [["void", "lightUp()", "Illuminates dial face.", "backlight", "true"], ["void", "climbPeak()", "Updates height to 1980m.", "altitudeM", "1980"], ["void", "dim()", "Conserves watch cell.", "backlight", "false"]]],
  ["Violin", "Music & Art", "Four-string bowed instrument tracking tuning, rosin, and mute.", "Precision pitch fields (G-D-A-E) calibrated via tune().", [["int", "strings", "4", "Tuned fifths G-D-A-E"], ["boolean", "bowRosined", "true", "Friction grip ready"], ["boolean", "practiceMute", "false", "Bridge damper fitted"]], [["void", "attachMute()", "Softens acoustic volume.", "practiceMute", "true"], ["void", "rosinBow()", "Coats horsehair grip.", "bowRosined", "true"], ["void", "playVibrato()", "Modulates sustained pitch."]]],
  ["Flute", "Music & Art", "Woodwind tube controlling key pads, embouchure, and octave.", "Airflow velocity + fingered keys produce exact note pitch.", [["String", "material", "\"Silver\"", "Body alloy finish"], ["int", "octave", "5", "Current pitch register"], ["boolean", "assembled", "true", "Headjoint aligned"]], [["void", "overblow()", "Jumps up one octave.", "octave", "6"], ["void", "dropOctave()", "Returns to middle C4.", "octave", "4"], ["void", "disassemble()", "Packs into velvet case.", "assembled", "false"]]],
  ["Sketchbook", "Music & Art", "Thick-paper pad tracking blank sheets, orientation, and medium.", "Drawing container storing pagesLeft and orientation.", [["int", "pagesLeft", "64", "Remaining blank sheets"], ["String", "layout", "\"Landscape\"", "Portrait or Landscape"], ["String", "paperGsm", "\"180gsm\"", "Paper thickness weight"]], [["void", "drawPage()", "Uses one fresh sheet.", "pagesLeft", "63"], ["void", "rotateBook()", "Flips to Portrait.", "layout", "\"Portrait\""], ["void", "tearPage()", "Removes finished sketch.", "pagesLeft", "62"]]],
  ["Sculpture", "Music & Art", "Carved form tracking medium, pedestal lighting, and finish.", "Gallery specimen with spotlight and plaque state.", [["String", "medium", "\"Marble\"", "Carved material"], ["boolean", "spotlightOn", "true", "Gallery track light"], ["int", "heightCm", "140", "Installed height"]], [["void", "dimGallery()", "Turns spotlight off.", "spotlightOn", "false"], ["void", "polish()", "Brings surface sheen."], ["void", "illuminate()", "Lights marble contours.", "spotlightOn", "true"]]],
  ["Gallery", "Music & Art", "Exhibition space managing open hours, visitor count, and show.", "Venue state object enforcing maxCapacity on admitVisitor().", [["int", "visitors", "34", "Guests inside hall"], ["boolean", "isOpen", "true", "Doors open to public"], ["String", "exhibition", "\"Dither\"", "Current show title"]], [["void", "admitGuest()", "Increments visitor count.", "visitors", "35"], ["void", "closeDoors()", "Ends daily admission.", "isOpen", "false"], ["void", "openDoors()", "Starts gallery hours.", "isOpen", "true"]]],
  ["TrainTicket", "Space & Travel", "Rail pass storing origin, destination, class, and validation.", "Route record paired with stamp() state transition.", [["String", "route", "\"Tokyo→Kyoto\"", "Origin & destination"], ["String", "cabinClass", "\"Green\"", "Standard or Green"], ["boolean", "validated", "false", "Punched by conductor"]], [["void", "punch()", "Marks ticket checked.", "validated", "true"], ["void", "upgrade()", "Switches to First Class.", "cabinClass", "\"Gran\""], ["void", "rebook()", "Changes to Osaka route.", "route", "\"Tokyo→Osaka\""]]],
  ["PassportStamp", "Space & Travel", "Ink impression storing port of entry, date, and visa days.", "Immutable-feeling log entry created on border arrival.", [["String", "city", "\"Lisbon\"", "Port of entry"], ["int", "allowedDays", "90", "Tourist stay limit"], ["String", "inkColor", "\"Indigo\"", "Stamp pad pigment"]], [["void", "extendStay()", "Updates limit to 180d.", "allowedDays", "180"], ["void", "reInk()", "Freshens blue pigment.", "inkColor", "\"Royal\""], ["String", "readCity()", "Returns stamped port."]]],
  ["Campfire", "Nature", "Wood blaze managing flame height, ember glow, and safety.", "Thermal state: feedLog() raises flame, douse() zeros heat.", [["int", "flameLevel", "3", "Intensity 0 (out) to 5"], ["boolean", "isSmoking", "true", "Rising wood smoke"], ["int", "logsLeft", "4", "Fuel logs burning"]], [["void", "addLog()", "Feeds bright flame.", "flameLevel", "5"], ["void", "douseWater()", "Extinguishes completely.", "flameLevel", "0"], ["void", "roast()", "Toasts marshmallows cleanly."]]],
  ["Tent", "Space & Travel", "Canvas shelter tracking stake pegs, rainfly, and zipper flap.", "Weatherproof toggle: zipRainfly() protects interior.", [["boolean", "rainflyOn", "false", "Outer waterproof tarp"], ["boolean", "doorZipped", "true", "Mesh screen sealed"], ["int", "campers", "2", "Occupants sleeping"]], [["void", "attachFly()", "Secures storm cover.", "rainflyOn", "true"], ["void", "unzipDoor()", "Opens morning breeze.", "doorZipped", "false"], ["void", "zipDoor()", "Keeps bugs outside.", "doorZipped", "true"]]],
  ["Glasses", "Everyday", "Optical frames storing lens diopter, smudge state, and hinges.", "Clean state wrapper: wipe() restores crystal clarity.", [["boolean", "isClean", "false", "Smudges on lenses"], ["boolean", "folded", "false", "Resting on desk"], ["double", "diopter", "-1.75", "Lens prescription"]], [["void", "wipeLens()", "Polishes glass clear.", "isClean", "true"], ["void", "foldArms()", "Tucks into case.", "folded", "true"], ["void", "wear()", "Unfolds onto bridge.", "folded", "false"]]],
  ["Cupcake", "Food & Drink", "Frosted pastry holding wrapper state, sprinkles, and flavor.", "Visual dessert object: addSprinkles() mutates topping.", [["String", "frosting", "\"Vanilla\"", "Swirled icing flavor"], ["boolean", "hasSprinkles", "true", "Rainbow confetti top"], ["boolean", "unwrapped", "false", "Paper liner peeled"]], [["void", "peelWrapper()", "Readies cake for bite.", "unwrapped", "true"], ["void", "chocolateSwirl()", "Switches icing flavor.", "frosting", "\"Cocoa\""], ["void", "addSprinkles()", "Adds festive crunch.", "hasSprinkles", "true"]]],
  ["Croissant", "Food & Drink", "Flaky crescent pastry storing butter layers and oven crispness.", "Bakery item whose warmth cools gradually over time.", [["int", "butterLayers", "27", "Laminated pastry folds"], ["boolean", "isWarm", "true", "Fresh from bakery"], ["boolean", "isEaten", "false", "Waiting on saucer"]], [["void", "warmUp()", "Crisps flaky crust.", "isWarm", "true"], ["void", "tearHalf()", "Splits buttery center."], ["void", "eat()", "Finishes pastry.", "isEaten", "true"]]],
  ["Matcha", "Food & Drink", "Whisked green tea tracking bamboo froth, ice, and sweetness.", "Preparation state: whisk() creates smooth jade microfoam.", [["boolean", "isFrothed", "false", "Whisked with chasen"], ["boolean", "isIced", "true", "Poured over ice cubes"], ["String", "milk", "\"Oat\"", "Plant or dairy milk"]], [["void", "whisk()", "Builds velvety microfoam.", "isFrothed", "true"], ["void", "makeHot()", "Steams milk warm.", "isIced", "false"], ["void", "swapAlmond()", "Uses almond milk.", "milk", "\"Almond\""]]],
  ["CompassApp", "UI & Tech", "Digital orientation readout combining magnetometer and true north.", "Mobile sensor view updating headingDeg live.", [["int", "headingDeg", "18", "Degrees from North"], ["boolean", "trueNorth", "true", "Declination corrected"], ["int", "elevationM", "44", "Current GPS altitude"]], [["void", "toggleTrueNorth()", "Switches to Magnetic.", "trueNorth", "false"], ["void", "calibrate()", "Zeros drift sensor.", "headingDeg", "0"], ["void", "lockTarget()", "Marks hike bearing."]]],
  ["Recorder", "UI & Tech", "Audio capture tool managing recording flag, mic level, and duration.", "MediaRecorder state: record() -> pause() -> saveClip().", [["boolean", "isRecording", "false", "Writing audio buffer"], ["int", "seconds", "0", "Captured clip length"], ["int", "sampleRate", "48000", "Audio Hz fidelity"]], [["void", "startRec()", "Begins audio capture.", "isRecording", "true"], ["void", "stopRec()", "Finalizes WAV file.", "isRecording", "false"], ["void", "markTake()", "Logs 32s recording.", "seconds", "32"]]],
  ["Mailbox", "Everyday", "Roadside postbox holding letter count and red pickup flag.", "Notification queue: redFlagUp alerts carrier of outgoing mail.", [["int", "lettersInside", "3", "Delivered envelopes"], ["boolean", "redFlagUp", "false", "Outgoing mail waiting"], ["boolean", "doorOpen", "false", "Front flap lowered"]], [["void", "raiseFlag()", "Signals postal pickup.", "redFlagUp", "true"], ["void", "collectMail()", "Empties inbox to 0.", "lettersInside", "0"], ["void", "openFlap()", "Checks inside box.", "doorOpen", "true"]]],
  ["Doorbell", "UI & Tech", "Smart chime triggering ring sound, camera snapshot, and mute.", "Event trigger: press() notifies house and records snapshot.", [["boolean", "isRinging", "false", "Chime currently playing"], ["boolean", "doNotDisturb", "false", "Silences indoor chime"], ["int", "visitorsToday", "2", "Button presses logged"]], [["void", "press()", "Rings & logs visitor.", "visitorsToday", "3"], ["void", "muteNight()", "Enables quiet mode.", "doNotDisturb", "true"], ["void", "silence()", "Stops chime tone.", "isRinging", "false"]]],
  ["FountainPen", "Everyday", "Nibbed pen storing piston ink, nib size, and converter fill.", "Precision writing tool with refill() ink-draw behaviour.", [["int", "inkPct", "60", "Converter reservoir"], ["String", "nibSize", "\"Fine\"", "EF, Fine, Medium, Broad"], ["boolean", "posted", "false", "Cap fitted on tail"]], [["void", "postCap()", "Balances cap on barrel.", "posted", "true"], ["void", "refillBottle()", "Draws ink to 100%.", "inkPct", "100"], ["void", "writeLetter()", "Uses 15% ink.", "inkPct", "45"]]],
  ["RecordPlayer", "Music & Art", "Turntable spinning vinyl at 33 or 45 RPM with tonearm drop.", "Physical media player: dropNeedle() starts playback.", [["int", "rpm", "33", "33 or 45 speed setting"], ["boolean", "needleDown", "false", "Stylus resting in groove"], ["boolean", "spinning", "false", "Platter motor rotating"]], [["void", "dropNeedle()", "Lowers stylus & plays.", "needleDown", "true"], ["void", "switch45()", "Sets 45 RPM for singles.", "rpm", "45"], ["void", "liftArm()", "Pauses vinyl playback.", "needleDown", "false"]]],
  ["Thermometer", "Everyday", "Digital probe reading temperature and toggling C/F units.", "Pure sensor object with formatted readout methods.", [["double", "celsius", "36.6", "Measured temperature"], ["String", "unit", "\"C\"", "Celsius or Fahrenheit"], ["boolean", "isReading", "false", "Active measurement"]], [["void", "measure()", "Captures live reading.", "isReading", "true"], ["void", "toFahrenheit()", "Switches unit to F.", "unit", "\"F\""], ["void", "clear()", "Resets display.", "isReading", "false"]]],
  ["BatteryPack", "UI & Tech", "Portable USB-C powerbank charging two devices simultaneously.", "Resource allocator tracking remaining mAh and port active.", [["int", "chargePct", "78", "Stored bank energy"], ["int", "portsActive", "1", "Connected USB cables"], ["boolean", "fastCharge", "true", "USB-PD 65W enabled"]], [["void", "plugSecond()", "Powers 2nd device.", "portsActive", "2"], ["void", "rechargeSelf()", "Fills bank to 100%.", "chargePct", "100"], ["void", "unplugAll()", "Idles output ports.", "portsActive", "0"]]],
  ["StopwatchApp", "UI & Tech", "Minimalist time tracker with lap list and split reset.", "Interactive timer view showing tabular milliseconds.", [["String", "readout", "\"00:00.0\"", "Formatted time text"], ["boolean", "running", "false", "Clock actively ticking"], ["int", "lapCount", "0", "Saved split timestamps"]], [["void", "start()", "Starts precision tick.", "running", "true"], ["void", "recordLap()", "Logs split time.", "lapCount", "1"], ["void", "reset()", "Zeros timer display.", "readout", "\"00:00.0\""]]],
  ["CodeRepository", "UI & Tech", "Git project storing branch name, commit count, and CI status.", "Developer workflow object: commit() increments history.", [["String", "branch", "\"main\"", "Checked-out Git branch"], ["int", "commits", "24", "Total commits on branch"], ["boolean", "isClean", "true", "No uncommitted edits"]], [["void", "newBranch()", "Switches to feat/ui.", "branch", "\"feat/ui\""], ["void", "commit()", "Records change snapshot.", "commits", "25"], ["void", "editFile()", "Marks working tree dirty.", "isClean", "false"]]],
  ["ColorPicker", "UI & Tech", "Design tool storing active hex value, opacity, and format.", "UI state widget converting HEX <-> RGB on method call.", [["String", "hex", "\"#A4CDC3\"", "Selected color hex"], ["int", "opacityPct", "100", "Alpha channel 0–100"], ["String", "format", "\"HEX\"", "HEX, RGB, or HSL"]], [["void", "pickLime()", "Selects #E4F64B accent.", "hex", "\"#E4F64B\""], ["void", "halfAlpha()", "Sets 50% transparency.", "opacityPct", "50"], ["void", "toHsl()", "Switches readout to HSL.", "format", "\"HSL\""]]],
  ["SandwichShop", "Food & Drink", "Deli counter tracking open status, queue length, and specials.", "Service queue object processing orders FIFO.", [["int", "queueLength", "4", "Waiting customers"], ["boolean", "isOpen", "true", "Accepting lunch orders"], ["String", "dailySpecial", "\"Pesto\"", "Featured menu item"]], [["void", "serveOrder()", "Completes next ticket.", "queueLength", "3"], ["void", "newCustomer()", "Adds ticket to line.", "queueLength", "5"], ["void", "closeShop()", "Locks front door.", "isOpen", "false"]]],
  ["LighthouseBeacon", "Space & Travel", "Rotating halogen array pulsing an identifying maritime code.", "Interval signal broadcaster pulsing nautical flash pattern.", [["int", "flashSec", "5", "Seconds between beams"], ["boolean", "lit", "true", "Bulb actively glowing"], ["int", "rangeMiles", "22", "Visible sea horizon"]], [["void", "brighten()", "Extends range to 28mi.", "rangeMiles", "28"], ["void", "blackout()", "Cuts lamp power.", "lit", "false"], ["void", "fastPulse()", "Blinks every 2 seconds.", "flashSec", "2"]]],
  ["TrainStation", "Space & Travel", "Transit hub coordinating platforms, departures, and announcements.", "Schedule board controller updating nextDeparture.", [["int", "platforms", "8", "Active boarding tracks"], ["String", "nextTrain", "\"10:42\"", "Upcoming departure"], ["boolean", "isDelayed", "false", "Schedule disruption"]], [["void", "announceDelay()", "Flags platform delay.", "isDelayed", "true"], ["void", "dispatch()", "Clears track on time.", "isDelayed", "false"], ["void", "updateBoard()", "Shows 11:05 Express.", "nextTrain", "\"11:05\""]]],
  ["PaperPlane", "Everyday", "Folded A4 glider flying smoothly until touching down gently.", "Lightweight physics object with glide() and land() methods.", [["int", "altitudeM", "3", "Height above floor"], ["String", "foldStyle", "\"Dart\"", "Classic or Glider"], ["boolean", "isFlying", "true", "Airborne glide state"]], [["void", "toss()", "Launches smoothly upward.", "altitudeM", "5"], ["void", "bankLeft()", "Curves gracefully left."], ["void", "land()", "Settles onto carpet.", "isFlying", "false"]]],
  ["Hourglass", "Everyday", "Twin glass bulbs measuring fixed time as sand grains fall.", "Resettable timer: flip() swaps top and bottom sand.", [["int", "topSandPct", "100", "Sand left in upper bulb"], ["int", "durationMin", "3", "Total calibrated minutes"], ["boolean", "isFlowing", "false", "Grains trickling down"]], [["void", "flip()", "Starts sand trickling.", "isFlowing", "true"], ["void", "halfway()", "Reaches 50% balance.", "topSandPct", "50"], ["void", "finish()", "Empties top bulb to 0.", "topSandPct", "0"]]],
  ["Typewriter", "Music & Art", "Mechanical keys striking inked ribbon onto crisp cotton paper.", "Keystroke state: carriagePos advances until returnCarriage().", [["int", "carriageCol", "12", "Horizontal print column"], ["int", "inkPct", "82", "Ribbon ink saturation"], ["boolean", "shiftLocked", "false", "Mechanical caps lock"]], [["void", "typeWord()", "Advances carriage right.", "carriageCol", "20"], ["void", "carriageReturn()", "Dings bell & resets col 0.", "carriageCol", "0"], ["void", "lockShift()", "Engages uppercase keys.", "shiftLocked", "true"]]],
  ["ChessClock", "Music & Art", "Dual countdown timers ensuring only one player's clock ticks.", "Mutually exclusive state: hitButton() pauses self & starts foe.", [["String", "activeSide", "\"White\"", "Side currently ticking"], ["int", "whiteSec", "300", "White seconds left"], ["int", "blackSec", "300", "Black seconds left"]], [["void", "hitWhite()", "Switches tick to Black.", "activeSide", "\"Black\""], ["void", "hitBlack()", "Switches tick to White.", "activeSide", "\"White\""], ["void", "reset()", "Restores 5:00 each.", "whiteSec", "300"]]],
  ["CalendarEvent", "UI & Tech", "Meeting record storing title, duration, and RSVP acceptance.", "Calendar item card with accept() and reschedule() actions.", [["String", "title", "\"Java Sync\"", "Meeting summary line"], ["int", "durationMin", "30", "Block length"], ["boolean", "accepted", "false", "User RSVP confirmed"]], [["void", "accept()", "Confirms attendance.", "accepted", "true"], ["void", "extendHour()", "Doubles block to 60m.", "durationMin", "60"], ["void", "decline()", "Marks unavailable.", "accepted", "false"]]],
  ["BreadToaster", "Food & Drink", "Dual-slot heater popping golden toast when timer finishes.", "Simple appliance state with bagelMode toggle.", [["int", "shade", "4", "Browning dial 1–7"], ["boolean", "bagelMode", "false", "Heats cut side only"], ["boolean", "popped", "true", "Toast lifted up"]], [["void", "enableBagel()", "Toasts single side.", "bagelMode", "true"], ["void", "toast()", "Lowers bread inside.", "popped", "false"], ["void", "eject()", "Pops slices crisp.", "popped", "true"]]],
  ["CanvasPixel", "UI & Tech", "Single screen dot storing RGB color, alpha, and coordinates.", "Atomic unit of every display—even 1 pixel is an object.", [["String", "hexColor", "\"#151918\"", "Rendered pixel tint"], ["int", "x", "128", "Horizontal grid index"], ["int", "y", "64", "Vertical grid index"]], [["void", "invert()", "Flips to mint #A4CDC3.", "hexColor", "\"#A4CDC3\""], ["void", "highlight()", "Paints lime #E4F64B.", "hexColor", "\"#E4F64B\""], ["void", "moveRight()", "Shifts x to 129.", "x", "129"]]],
  ["JavaClass", "UI & Tech", "The blueprint itself! Holds field count, method count, and name.", "Meta-object showing how Java organizes every concept here.", [["String", "className", "\"Mote\"", "Blueprint identifier"], ["int", "fieldCount", "3", "Defined state fields"], ["int", "methodCount", "3", "Defined behaviours"]], [["void", "addField()", "Adds new state property.", "fieldCount", "4"], ["void", "addMethod()", "Adds new behaviour.", "methodCount", "4"], ["void", "instantiate()", "Creates live object."]]],
];

const EXPANDED_FROM_SPECS: JavaObjectBlueprint[] = EXTENDED_SPECS.map(
  ([displayName, category, summary, uiAnalogy, fields, methods]) => ({
    className: displayName.replace(/[^a-zA-Z0-9]/g, ""),
    displayName,
    category,
    summary,
    uiAnalogy,
    fields: fields.map(([type, name, initialValue, meaning]) => ({
      type,
      name,
      initialValue,
      meaning,
    })),
    methods: methods.map(([returnType, signature, effect, mutatesField, nextValue]) => ({
      returnType,
      signature,
      effect,
      mutatesField,
      nextValue,
    })),
  })
);

export const CURATED_OBJECTS: JavaObjectBlueprint[] = [
  ...FLAGSHIP_OBJECTS,
  ...EXPANDED_FROM_SPECS,
];

export const TOTAL_CURATED_OBJECTS = CURATED_OBJECTS.length;

// Everyday synonyms mapped to curated objects for instant zero-latency hits
const SYNONYM_MAP: Record<string, string> = {
  coffee: "Espresso",
  latte: "Espresso",
  cappuccino: "Espresso",
  cup: "Mug",
  btn: "Button",
  bike: "Bicycle",
  cycle: "Bicycle",
  tab: "BrowserTab",
  browser: "BrowserTab",
  lift: "Elevator",
  ac: "Thermostat",
  heater: "Thermostat",
  music: "Playlist",
  song: "Playlist",
  photo: "Camera",
  lens: "Camera",
  rain: "Cloud",
  weather: "WeatherCard",
  toast: "Toaster",
  keys: "Keyboard",
  time: "Clock",
  bag: "Backpack",
  light: "Lamp",
  bulb: "Lamp",
  phone: "Smartphone",
  mobile: "Smartphone",
  iphone: "Smartphone",
  android: "Smartphone",
  computer: "Laptop",
  macbook: "Laptop",
  pc: "Laptop",
  auto: "Car",
  vehicle: "Car",
  fridge: "Refrigerator",
  freezer: "Refrigerator",
  pup: "Dog",
  puppy: "Dog",
  kitten: "Cat",
  kitty: "Cat",
  novel: "Book",
  journal: "Notebook",
  diary: "Notebook",
  note: "Notepad",
  mail: "Email",
  inbox: "Email",
  input: "TextInput",
  form: "TextInput",
  menu: "Dropdown",
  select: "Dropdown",
  alert: "Toast",
  popup: "Modal",
  dialog: "Modal",
  nav: "Navbar",
  header: "Navbar",
  audio: "Speaker",
  sound: "Speaker",
  earphones: "Headphones",
  airpods: "Headphones",
  plane: "Airplane",
  flight: "Airplane",
  jet: "Airplane",
  ship: "Ship",
  boat: "Ship",
  sub: "Submarine",
  space: "Rocket",
  spaceship: "Rocket",
  moonlight: "Moon",
  sunshine: "Sun",
  earth: "Planet",
  globe: "Planet",
  pixel: "CanvasPixel",
  git: "CodeRepository",
  repo: "CodeRepository",
  code: "CodeEditor",
  editor: "CodeEditor",
  ide: "CodeEditor",
  java: "JavaClass",
  class: "JavaClass",
  object: "JavaClass",
  money: "Wallet",
  cash: "Wallet",
  card: "CreditCard",
  tea: "Tea",
  greentea: "Matcha",
  burger: "Burger",
  cheeseburger: "Burger",
  gelato: "IceCream",
  cone: "IceCream",
  pizza: "Pizza",
  pastry: "Croissant",
  cake: "Cupcake",
  cupcake: "Cupcake",
  flower: "Sunflower",
  fire: "Campfire",
  flame: "Candle",
  flamelet: "Candle",
};

const LETTER_SUGGESTIONS: Record<string, string> = {
  A: "Airplane",
  B: "Bicycle",
  C: "Compass",
  D: "Dropdown",
  E: "Espresso",
  F: "Flashlight",
  G: "Guitar",
  H: "Headphones",
  I: "IceCream",
  J: "Jacket",
  K: "Keyboard",
  L: "Lighthouse",
  M: "Modal",
  N: "Navbar",
  O: "Ocean",
  P: "Playlist",
  Q: "Keyboard",
  R: "Rocket",
  S: "Skateboard",
  T: "Thermostat",
  U: "Umbrella",
  V: "Volcano",
  W: "Watch",
  X: "Camera",
  Y: "Tree",
  Z: "Backpack",
};

export function inspectSingleCharacter(rawChar: string): JavaObjectBlueprint {
  const ch = rawChar.slice(0, 1);
  const code = ch.charCodeAt(0);
  const isLetter = /[a-zA-Z]/.test(ch);
  const isUpper = /[A-Z]/.test(ch);
  const isDigit = /[0-9]/.test(ch);
  const isVowel = /[aeiouAEIOU]/.test(ch);
  const kind = isLetter ? (isVowel ? "Vowel" : "Consonant") : isDigit ? "Digit" : "Symbol";
  const toggledCase = isLetter ? (isUpper ? ch.toLowerCase() : ch.toUpperCase()) : ch;
  const nextChar = String.fromCharCode(code + 1);

  const safeTitle = isLetter ? `Letter '${ch}'` : isDigit ? `Digit '${ch}'` : `Symbol '${ch}'`;
  const classSuffix = isLetter ? ch.toUpperCase() : isDigit ? `Digit${ch}` : `Code${code}`;
  const suggested = LETTER_SUGGESTIONS[ch.toUpperCase()] || "Button";

  return {
    className: `Character_${classSuffix}`,
    displayName: safeTitle,
    category: "Character",
    summary: isLetter
      ? `Even a single letter '${ch}' is an object in Java carrying its glyph, Unicode number, and case state.`
      : `Every symbol or digit '${ch}' stores a numeric Unicode code point and exposes classification methods.`,
    uiAnalogy: `Like a single key cap or text glyph in CSS: it holds its character ('${ch}') and exposes transforms like toUpperCase().`,
    fields: [
      { type: "char", name: "glyph", initialValue: `'${ch}'`, meaning: "Literal character symbol stored" },
      { type: "int", name: "unicode", initialValue: String(code), meaning: "Numeric UTF-16 / ASCII code" },
      { type: "String", name: "kind", initialValue: `"${kind}"`, meaning: "Vowel, consonant, digit, or symbol" },
      { type: "boolean", name: "isUpperCase", initialValue: String(isUpper), meaning: "Case state of the character" },
    ],
    methods: [
      {
        returnType: "char",
        signature: isUpper ? "toLowerCase()" : "toUpperCase()",
        effect: isLetter ? `Flips '${ch}' into '${toggledCase}'.` : "Returns symbol unchanged.",
        mutatesField: "glyph",
        nextValue: `'${toggledCase}'`,
      },
      {
        returnType: "char",
        signature: "nextCharacter()",
        effect: `Steps forward one code point to '${nextChar}'.`,
        mutatesField: "glyph",
        nextValue: `'${nextChar}'`,
      },
      {
        returnType: "int",
        signature: "getUnicode()",
        effect: `Returns integer code point ${code}.`,
      },
      {
        returnType: "boolean",
        signature: "isLetterOrDigit()",
        effect: `Returns ${isLetter || isDigit} for '${ch}'.`,
      },
    ],
    suggestedWord: suggested,
  };
}

export function findCuratedObject(query: string): JavaObjectBlueprint | null {
  const clean = query.trim();
  if (!clean) return null;
  if (clean.length === 1) {
    return inspectSingleCharacter(clean);
  }
  const lower = clean.toLowerCase();

  // 1. Exact match on displayName or className
  const exact = CURATED_OBJECTS.find(
    (item) =>
      item.displayName.toLowerCase() === lower ||
      item.className.toLowerCase() === lower
  );
  if (exact) return exact;

  // 2. Synonym match
  const synTarget = SYNONYM_MAP[lower];
  if (synTarget) {
    const synHit = CURATED_OBJECTS.find(
      (item) => item.displayName.toLowerCase() === synTarget.toLowerCase()
    );
    if (synHit) return synHit;
  }

  // 3. Partial prefix/substring match
  const startsWith = CURATED_OBJECTS.find(
    (item) =>
      item.displayName.toLowerCase().startsWith(lower) ||
      item.className.toLowerCase().startsWith(lower)
  );
  if (startsWith) return startsWith;

  const partial = CURATED_OBJECTS.find(
    (item) =>
      item.displayName.toLowerCase().includes(lower) ||
      item.className.toLowerCase().includes(lower)
  );
  return partial || null;
}

/**
 * Domain-aware client-side OOP blueprint synthesizer so any of the 10,000+ words
 * (or any custom word searched by the user) yields meaningful State & Behaviour
 * even on static hosting like GitHub Pages.
 */
export function synthesizeLocalBlueprint(rawWord: string): JavaObjectBlueprint {
  const clean = rawWord.trim();
  if (clean.length <= 1) {
    return inspectSingleCharacter(clean || "A");
  }

  const words = clean
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const pascal =
    words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("") ||
    "CustomObject";
  const display =
    words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ") || clean;
  const lower = clean.toLowerCase();

  // Semantic domain matching for richer, realistic fields & methods across 10k+ words
  if (/city|town|village|country|nation|island|river|lake|sea|park|street|road|valley|forest|desert|coast/.test(lower)) {
    return {
      className: pascal,
      displayName: display,
      category: "Place & World",
      summary: `Even a place like ${display} is modeled in Java by what it holds (population, weather, status) and what happens there.`,
      uiAnalogy: `Like a map detail drawer: location attributes are Fields, and user actions like zoomIn() or visit() are Methods.`,
      fields: [
        { type: "String", name: "name", initialValue: `"${display}"`, meaning: "Official place name" },
        { type: "int", name: "visitorsToday", initialValue: "142", meaning: "Active people present" },
        { type: "String", name: "weather", initialValue: "\"Clear\"", meaning: "Current sky condition" },
        { type: "boolean", name: "isAccessible", initialValue: "true", meaning: "Open for travel or exploration" },
      ],
      methods: [
        { returnType: "void", signature: "visit()", effect: `Logs a new arrival at ${display}.`, mutatesField: "visitorsToday", nextValue: "143" },
        { returnType: "void", signature: "changeWeather()", effect: "Updates local forecast state.", mutatesField: "weather", nextValue: "\"Breezy\"" },
        { returnType: "void", signature: "closeAccess()", effect: "Marks area temporarily closed.", mutatesField: "isAccessible", nextValue: "false" },
        { returnType: "String", signature: "describe()", effect: `Returns summary of ${display}.` },
      ],
    };
  }

  if (/data|code|file|app|web|site|user|page|link|port|server|disk|byte|net|node|view|form|list|grid|menu|icon|font|text|pixel|api|bug|git/.test(lower)) {
    return {
      className: pascal,
      displayName: display,
      category: "Software & UI",
      summary: `${display} in Java maps directly to frontend mental models: stored configuration props (State) and event actions (Behaviour).`,
      uiAnalogy: `Identical to a React component: Fields hold your reactive state, and Methods handle user events.`,
      fields: [
        { type: "String", name: "id", initialValue: `"${lower.slice(0, 6)}_01"`, meaning: "Unique identifier string" },
        { type: "boolean", name: "isEnabled", initialValue: "true", meaning: "Whether active in runtime" },
        { type: "int", name: "version", initialValue: "1", meaning: "Current revision number" },
        { type: "boolean", name: "isDirty", initialValue: "false", meaning: "Has unsaved state changes" },
      ],
      methods: [
        { returnType: "void", signature: "update()", effect: `Mutates ${display} and marks dirty.`, mutatesField: "isDirty", nextValue: "true" },
        { returnType: "void", signature: "bumpVersion()", effect: "Increments revision counter.", mutatesField: "version", nextValue: "2" },
        { returnType: "void", signature: "disable()", effect: "Turns component off safely.", mutatesField: "isEnabled", nextValue: "false" },
        { returnType: "void", signature: "save()", effect: "Persists changes cleanly.", mutatesField: "isDirty", nextValue: "false" },
      ],
    };
  }

  if (/music|song|band|album|film|movie|story|book|poem|art|paint|stage|dance|show|game|play|sport|ball|team|race/.test(lower)) {
    return {
      className: pascal,
      displayName: display,
      category: "Culture & Play",
      summary: `${display} is represented as an interactive Java object tracking active progress, audience engagement, and playback state.`,
      uiAnalogy: `Like a media or scoreboard widget: score/progress are Fields, and start() or pause() are Methods.`,
      fields: [
        { type: "String", name: "title", initialValue: `"${display}"`, meaning: "Display title" },
        { type: "boolean", name: "isLive", initialValue: "false", meaning: "Currently active or playing" },
        { type: "int", name: "score", initialValue: "10", meaning: "Current points or rating" },
        { type: "int", name: "durationMin", initialValue: "45", meaning: "Typical session length" },
      ],
      methods: [
        { returnType: "void", signature: "start()", effect: `Starts ${display} session.`, mutatesField: "isLive", nextValue: "true" },
        { returnType: "void", signature: "boostScore()", effect: "Increases rating or score.", mutatesField: "score", nextValue: "25" },
        { returnType: "void", signature: "pause()", effect: "Pauses active session.", mutatesField: "isLive", nextValue: "false" },
        { returnType: "boolean", signature: "isFinished()", effect: "Checks if session has ended." },
      ],
    };
  }

  if (/tree|plant|flower|bird|fish|animal|lion|tiger|bear|wolf|eagle|shark|stone|rock|gold|iron|wood|fire|water|wind|rain|snow|star|moon/.test(lower)) {
    return {
      className: pascal,
      displayName: display,
      category: "Nature & Matter",
      summary: `In Java, natural objects like ${display} still follow the same pattern: physical properties as State, natural changes as Behaviour.`,
      uiAnalogy: `Just like an animated canvas particle: position, mass, and energy are Fields updated every frame by Methods.`,
      fields: [
        { type: "String", name: "element", initialValue: `"${display}"`, meaning: "Natural classification" },
        { type: "int", name: "energyLevel", initialValue: "80", meaning: "Stored vitality or intensity" },
        { type: "double", name: "scale", initialValue: "1.0", meaning: "Relative physical size" },
        { type: "boolean", name: "inMotion", initialValue: "false", meaning: "Currently shifting or growing" },
      ],
      methods: [
        { returnType: "void", signature: "energize()", effect: `Raises ${display} intensity.`, mutatesField: "energyLevel", nextValue: "100" },
        { returnType: "void", signature: "activateMotion()", effect: "Sets natural motion state.", mutatesField: "inMotion", nextValue: "true" },
        { returnType: "void", signature: "grow()", effect: "Increases physical scale.", mutatesField: "scale", nextValue: "1.5" },
        { returnType: "void", signature: "rest()", effect: "Returns to calm equilibrium.", mutatesField: "inMotion", nextValue: "false" },
      ],
    };
  }

  if (/january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|time|year|week|day|hour|season|winter|summer|spring|autumn/.test(lower)) {
    return {
      className: pascal,
      displayName: display,
      category: "Time & Cycle",
      summary: `Temporal concepts like ${display} act as Java objects holding current counters, labels, and advancement behaviours.`,
      uiAnalogy: `Just like a calendar or clock widget: stored counts are Fields, and tick() or next() are Methods.`,
      fields: [
        { type: "String", name: "label", initialValue: `"${display}"`, meaning: "Named time unit" },
        { type: "int", name: "stepIndex", initialValue: "1", meaning: "Current cycle position" },
        { type: "boolean", name: "isCurrent", initialValue: "true", meaning: "Active in current timeline" },
        { type: "int", name: "eventsLogged", initialValue: "4", meaning: "Tracked occurrences" },
      ],
      methods: [
        { returnType: "void", signature: "advance()", effect: "Moves forward to next unit.", mutatesField: "stepIndex", nextValue: "2" },
        { returnType: "void", signature: "logEvent()", effect: "Records an event in this period.", mutatesField: "eventsLogged", nextValue: "5" },
        { returnType: "void", signature: "archive()", effect: "Marks period completed.", mutatesField: "isCurrent", nextValue: "false" },
        { returnType: "int", name: "remaining()" as never, signature: "remaining()", effect: "Computes steps left." } as JavaMethod,
      ].map((m) => ({
        returnType: m.returnType,
        signature: m.signature,
        effect: m.effect,
        mutatesField: m.mutatesField,
        nextValue: m.nextValue,
      })),
    };
  }

  return {
    className: pascal,
    displayName: display,
    category: "Object Lexicon",
    summary: `In Java, "${display}" is modeled as a class pairing what it remembers (State fields) with what it can perform (Behaviour methods).`,
    uiAnalogy: `Think of ${display} like a stateful UI element: its properties are stored in Fields, and interactions run via Methods.`,
    fields: [
      { type: "String", name: "label", initialValue: `"${display}"`, meaning: "Primary object identifier" },
      { type: "boolean", name: "isActive", initialValue: "false", meaning: "Current active state" },
      { type: "int", name: "strengthPct", initialValue: "100", meaning: "Integrity or readiness level" },
      { type: "int", name: "interactions", initialValue: "0", meaning: "Times triggered" },
    ],
    methods: [
      {
        returnType: "void",
        signature: "activate()",
        effect: `Turns ${display} active.`,
        mutatesField: "isActive",
        nextValue: "true",
      },
      {
        returnType: "void",
        signature: "interact()",
        effect: `Runs primary ${display} behaviour.`,
        mutatesField: "interactions",
        nextValue: "1",
      },
      {
        returnType: "void",
        signature: "adjust(80)",
        effect: "Modifies readiness state to 80%.",
        mutatesField: "strengthPct",
        nextValue: "80",
      },
      {
        returnType: "void",
        signature: "reset()",
        effect: `Returns ${display} to initial standby.`,
        mutatesField: "isActive",
        nextValue: "false",
      },
    ],
  };
}

let cachedLexiconMax: string[] | null = null;

export async function loadLexicon10k(): Promise<string[]> {
  if (cachedLexiconMax) return cachedLexiconMax;
  try {
    const res = await fetch("./data/words-max.txt");
    if (!res.ok) throw new Error("Failed to fetch lexicon");
    const rawText = await res.text();
    const lines = rawText.split("\n").filter((w) => w.length >= 2);
    if (lines.length > 0) {
      const curatedNames = CURATED_OBJECTS.map((o) => o.displayName);
      const curatedLower = new Set(curatedNames.map((n) => n.toLowerCase()));
      const extra: string[] = [];
      for (let i = 0; i < lines.length; i++) {
        const w = lines[i];
        if (!curatedLower.has(w)) {
          extra.push(w);
        }
      }
      cachedLexiconMax = [...curatedNames, ...extra];
      return cachedLexiconMax;
    }
  } catch {
    // Fallback to curated list if static fetch fails
  }
  const fallback = CURATED_OBJECTS.map((o) => o.displayName);
  cachedLexiconMax = fallback;
  return fallback;
}

