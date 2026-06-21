const screen = document.getElementById("screen");
const counter = document.getElementById("counter");
const dangerBg = document.getElementById("danger-bg");
const flashOverlay = document.getElementById("flash-overlay");

let i = 0;
let stolen = 0;

const folders = [
"C:/Windows/System32/",
"C:/Users/Admin/AppData/",
"C:/Program Files/",
"C:/Users/Public/",
"C:/System/"
];

const files = [
"passwords.txt",
"bank_info.dat",
"photos.zip",
"history.db",
"session.log",
"cookies.dat",
"discord_tokens.json",
"notes_private.txt",
"browser_cache.tmp"
];

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function fakeFile() {
  return rand(folders) + rand(files);
}

const troll = [
    "",
    "[OK] System halted.",
    "[OK] All processes terminated.",
    "[OK] Cleaning temporary data...",
    "[OK] Unmounting /home",
    "",
    "[INFO] Running final security check...",
    "[INFO] Scanning user environment...",
    "",
    "[RESULT]",
    "Error: Aucune donnée sensible trouvée.",
    "",
    "Conclusion:",
    "Vous n'avez pas été piraté.",
    "",
    "",
    "Vous avez juste torp stressé.",
    "",
    "",
    "Relax :)",
    "",
    "",
    "jk.",
    "",
    "Tout était une simulation",
    "",
    "Bonne journée",
    "F5 pour recommencer"
];

function write(line) {
  const div = document.createElement("div");
  div.textContent = line;

  screen.appendChild(div);

  while (screen.children.length > 300) {
    screen.removeChild(screen.firstChild);
  }

  screen.scrollTop = screen.scrollHeight;
}

async function runIntro() {

  const intro = [
    "[0.000000] Linux version 6.x.x (gcc version ...)",
    "[0.000000] Command line: BOOT_IMAGE=/vmlinuz root=/dev/sda1 rw",
    "",
    "[0.042113] x86/fpu: Supporting XSAVE feature 0x001: 'x87 floating point registers'",
    "[0.043221] BIOS-provided physical RAM map:",
    "[0.044002] Kernel command line parsed successfully",
    "",
    "[0.120981] systemd[1]: Initializing system manager...                                                                                                                              ",
    "[OK] Mounted /proc filesystem",
    "[OK] Mounted /sys filesystem",
    "[OK] Started Journal Service",
    "",
    "[1.002331] usb 1-1: new high-speed USB device detected",
    "[OK] Loaded kernel modules",
    "",
    "[1.843221] systemd[1]: Mounting local filesystems...                              ",
    "[OK] Mounted /home",
    "[OK] Mounted /var",
    "",
    "[2.112442] systemd[1]: Starting network services...                                             ",
    "[OK] Reached target Network",
    "[OK] Started Network Manager",
    "",
    "[2.933221] systemd[1]: Starting user session...                                                 ",
    "[OK Created slice User Slice of user",
    "[OK] Started Session 1 of user user",
    "",
    "[3.221998] audit: type=1400 audit(…): initializing audit subsystem",
    "",
    "[OK] System ready.",
    ""
    ];

  for (const line of intro) {
    await typeLine(line);
    await new Promise(resolve =>
      setTimeout(resolve, 100)
    );
  }

  runFlood();
}

function flashBurst() {
  flashOverlay.style.background = "rgba(150,0,0,0.6)";

  setTimeout(() => {
    flashOverlay.style.background = "transparent";
  }, 300);
}

let counterSize = 14;

function runFlood() {

  dangerBg.style.display = "block";
  document.body.classList.add("shake");

  if (i < 2000) {

    write("EXFILTRATION >> " + fakeFile());

    stolen += Math.floor(Math.random() * 3) + 1;
    counter.innerText = "FICHIERS VOLES: " + stolen;

    counterSize += 0.02;
    counter.style.fontSize = counterSize + "px";

    document.body.style.transform =
      "translate(" + (Math.random()*10-5) + "px," + (Math.random()*10-5) + "px)";

    if (i % 100 === 0) {
      flashBurst();
    }

    i++;

    if (i % 20 === 0) {
      screen.scrollTop = screen.scrollHeight;
    }

    setTimeout(runFlood, 5);

  } else {

    write("\n[ SYSTEM HALTED... ]");

    document.body.classList.remove("shake");
    dangerBg.style.display = "none";

    document.body.style.transform = "none";
    document.body.style.color = "#ff0000";

    setTimeout(() => {
      document.body.style.color = "#00ff00";
      runTroll();
    }, 200);
  }
}

function runTroll() {
  let j = 0;

  function next() {
    if (j < troll.length) {
      write(troll[j]);
      j++;
      setTimeout(next, 1000);
    }
  }

  next();
}

async function typeLine(text, speed = 1) {
  const div = document.createElement("div");
  screen.appendChild(div);

  for (let i = 0; i < text.length; i++) {
    div.textContent += text[i];

    const delay = speed + Math.random() * 30;

    await new Promise(resolve =>
      setTimeout(resolve, delay)
    );
  }

  screen.scrollTop = screen.scrollHeight;
}

runIntro();