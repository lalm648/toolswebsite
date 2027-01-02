"""Installs the app on the running Android, uses it as a person would, and stops with an error when something is missing."""
import atexit, re, subprocess, sys, time
import xml.etree.ElementTree as ET

apk, out = sys.argv[1], sys.argv[2]
APP = "com.webutilia.brahuidictionary"

def adb(*args, check=True, raw=False):
    done = subprocess.run(["adb", *args], capture_output=True, timeout=120)
    if check and done.returncode: raise SystemExit(f"adb {args}: {done.stderr.decode()}")
    return done.stdout if raw else done.stdout.decode(errors="replace")

def nodes():
    for _ in range(4):
        adb("shell", "uiautomator", "dump", "/sdcard/ui.xml", check=False)
        text = adb("shell", "cat", "/sdcard/ui.xml", check=False)
        try: return list(ET.fromstring(text[text.index("<?xml"):]).iter("node"))
        except (ValueError, ET.ParseError): time.sleep(1)
    raise SystemExit("Could not read the screen")
label = lambda node: node.get("content-desc") or node.get("text") or ""
def find(pattern, seconds=15):
    end = time.time() + seconds
    while True:
        seen = nodes()
        for node in seen:
            if re.search(pattern, label(node)): return node
        if time.time() > end:
            picture("missing")
            raise SystemExit(f"Not on the screen: {pattern}\nThere is: {[label(n) for n in seen if label(n)][:40]}")
        time.sleep(0.5)
def press(pattern, last=False):
    x1, y1, x2, y2 = map(int, re.findall(r"\d+", find(pattern).get("bounds")))
    adb("shell", "input", "tap", str((x1 + x2) // 2), str((y1 + y2) // 2))
    time.sleep(0.8)
def picture(name):
    open(f"{out}/{name}.png", "wb").write(adb("exec-out", "screencap", "-p", raw=True))
def heard(name):
    """The button says so when a sound does not play."""
    time.sleep(2.5)
    failed = [label(n) for n in nodes() if "did not play" in label(n)]
    if failed: picture("silent"); raise SystemExit(f"{name}: {failed}")
    print("sound plays:", name)

# A new Android is busy with itself for a while, and says that its own launcher does not answer. Wait until it is quiet.
adb("shell", "settings", "put", "global", "hide_error_dialogs", "1")
for _ in range(24):
    load = float(adb("shell", "cat", "/proc/loadavg").split()[0])
    if load < 4: break
    time.sleep(5)
print("the emulator's load before starting:", load)
if any("isn't responding" in label(n) for n in nodes()): press("^Wait$|^Close app$")
adb("install", "-r", apk)
adb("logcat", "-c")
atexit.register(lambda: print("\n".join(line[line.index("TIME "):].rstrip("'") for line in adb("logcat", "-d", check=False).splitlines() if "TIME " in line)))
# The words, the phrases and their sounds must be there with no internet from the first moment.
adb("shell", "svc", "wifi", "disable"); adb("shell", "svc", "data", "disable")
for turn in range(4):
    adb("shell", "am", "force-stop", APP); time.sleep(2)
    print("cold start", re.search(r"TotalTime: (\d+)", adb("shell", "am", "start", "-W", "-n", f"{APP}/.MainActivity")).group(1), "ms")
    time.sleep(3)
find("Word of the day"); picture("1-translate")
press("^where is your house$"); find("naa uraa araarek e"); picture("2-translation")
press("^Dictionary$"); find("Search the dictionary"); find("^aab, "); picture("3-dictionary")
press("^Words with G$|^Words with D$"); time.sleep(1)
press("Search the dictionary"); adb("shell", "input", "text", "happy"); time.sleep(1.5); find("^khwash, "); picture("4-search")
adb("shell", "input", "keyevent", "111"); time.sleep(0.5)
press("^khwash, "); find("^Sentences with"); picture("5-word")
press("^Save "); press("^Back$")
press("^Phrases$"); press("^Greetings"); press("^Listen to salaam alek"); heard("a phrase, without internet"); picture("6-phrases")
press("^Back$"); press("^Saved$"); find("^khwash, "); picture("7-saved")
press("^Practise 10 words"); find("What does it mean"); picture("8-practice"); press("^Leave practice$")

adb("shell", "svc", "wifi", "enable"); adb("shell", "svc", "data", "enable"); time.sleep(8)
press("^Dictionary$"); press("^Clear the search$"); press("^Listen to aab$"); heard("a word, from the site"); 
adb("shell", "svc", "wifi", "disable"); adb("shell", "svc", "data", "disable"); time.sleep(2)
press("^Listen to aab$"); heard("the same word, kept on the phone")
adb("shell", "cmd", "uimode", "night", "yes"); time.sleep(2); press("^Translate$"); picture("9-dark")
# For people who have made the phone's letters large.
adb("shell", "cmd", "uimode", "night", "no"); adb("shell", "settings", "put", "system", "font_scale", "1.5"); time.sleep(4)
find("^Translate$"); picture("10-large-translate")
press("^Dictionary$"); find("^aab, "); picture("11-large-dictionary"); press("^aab, "); time.sleep(1); picture("12-large-word"); press("^Back$")
press("^Phrases$"); press("^Greetings"); find("^Play all$"); picture("13-large-phrases"); press("^Back$")
press("^Saved$"); press("^Practise 10 words"); find("What does it mean"); picture("14-large-practice")

# Once more with everything moving, as on most phones. The test above ran with animations off, which the app respects.
adb("shell", "settings", "put", "system", "font_scale", "1.0")
for scale in ("window_animation_scale", "transition_animation_scale", "animator_duration_scale"): adb("shell", "settings", "put", "global", scale, "1")
adb("shell", "am", "force-stop", APP); time.sleep(1); adb("shell", "am", "start", "-W", "-n", f"{APP}/.MainActivity"); time.sleep(4)
press("^From Urdu$"); press("^Swap languages$"); press("^Phrases$"); press("^Greetings, "); picture("15-moving-phrases")
press("^Listen to salaam alek"); time.sleep(3); press("^Back$")
press("^Saved$"); press("^Translations"); press("^Words"); press("^Practise 10 words"); find("What does it mean"); time.sleep(3)
seen = [label(node) for node in nodes() if label(node)]
press(f"^{re.escape(seen[seen.index('What does it mean?') + 1])}$"); picture("16-moving-answer"); find("^Next word$"); press("^Next word$"); time.sleep(3); find("^Word 2 of 10"); press("^Leave practice$")

log = adb("logcat", "-d")
bad = [line for line in log.splitlines() if "FATAL EXCEPTION" in line or re.search(r"E ReactNativeJS", line)]
if bad: raise SystemExit("\n".join(bad[:20]))
print("All of it works.")
