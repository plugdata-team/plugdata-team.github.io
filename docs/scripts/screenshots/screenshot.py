#!/usr/bin/env python3
"""Screenshots of patches, rendered by a plugdata Linux release on a virtual X11 display in Docker.

  screenshot.py patch.pd                        crop to the patch contents, writes patch.webp and patch@2x.webp
  screenshot.py patch.pd --area 40,60,300,200   crop to x,y,width,height in patch coordinates
  screenshot.py patch.pd --grid                 label the patch coordinates, to pick an --area
  screenshot.py patch.pd --edit                 edit mode (grid dots, coloured iolets) instead of run mode
  screenshot.py patch.pd --window               the whole plugdata window
  screenshot.py patch.pd --window --grid        label the window coordinates, to pick a --crop or click positions
  screenshot.py patch.pd --window --crop 0,0,400,300
  screenshot.py patch.pd --step "rightclick patch 80 40" --step "key Down"
  screenshot.py page.md#a-heading               the first patch in the code blocks under that heading
  screenshot.py --object "knob -size 60"        a single object
  screenshot.py shots.json                      many at once; paths are relative to the json file:
      [{"patch": "osc.pd", "out": "images/osc.webp", "area": [40, 60, 300, 200]},
       {"object": "vsl", "out": "images/vsl.webp", "theme": "dark"}]
Keys in shots.json have the same names as the options; options on the command line apply to all shots.
Keys for json only: "settings" is merged into plugdata's settings.json, "toolchain": true makes plugdata think
the compiler toolchain is installed, to screenshot the compile dialog, and "ignore": [x, y, w, h] is a box in @2x image pixels
(not counting the shadow) whose content changes on every run.

Images are lossless webp with rounded corners, rendered at 2x and scaled down for the 1x version. "frame" is "border" (the default for canvas shots), "shadow"
(the default for --window without --crop) or "none" (the default with --crop).

Steps are performed in order, after the patch has started (and after switching to edit mode with --edit):
  click|rightclick|doubleclick|move X Y      window coordinates, or patch coordinates: click patch X Y
  drag X1 Y1 X2 Y2                           likewise: drag patch X1 Y1 X2 Y2
  key|keydown|keyup NAME                     xdotool key names, like ctrl+period
  type TEXT
  wait SECONDS
The mouse is moved out of the way afterwards, unless the last step is a move.

Needs Docker. The first run builds the image, which downloads plugdata, and each shot takes 10 to 60 seconds.
An existing image is only overwritten when something visibly changed: faint rendering noise, the CPU meter and the window
corners don't count. Scopes and running metros still differ on every run.
"""
import argparse, functools, hashlib, json, os, platform, re, shutil, subprocess, sys, tempfile, threading, time
from pathlib import Path

VERSION = "v0.9.4-test2"
RELEASES = "https://github.com/plugdata-team/plugdata/releases/download"
DEFAULTS = {"area": None, "theme": "light", "scale": 2, "margin": 20, "size": None, "edit": False,
            "grid": False, "window": False, "wait": 1.5, "crop": None, "steps": [], "settings": {},
            "toolchain": False, "ignore": None, "frame": None}

DOCKERFILE = """FROM ubuntu:24.04
RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \\
    xvfb xauth xdotool xcompmgr python3-pil xz-utils ca-certificates libasound2t64 libjack-jackd2-0 \\
    libgl1 libglx-mesa0 libgl1-mesa-dri libegl1 libfreetype6 libfontconfig1 libcurl4t64 libxkbcommon0 \\
    libx11-6 libxext6 libxinerama1 libxrandr2 libxcursor1 libxi6 libxcomposite1 libxrender1 && rm -rf /var/lib/apt/lists/*
ADD {source} /opt/plugdata.tar.xz
RUN tar -xf /opt/plugdata.tar.xz -C /opt && rm /opt/plugdata.tar.xz
ENV HOME=/home/shot
RUN mkdir -p $HOME && (timeout 40 xvfb-run -a /opt/plugdata/Standalone/plugdata || true) \\
    && cp $HOME/Documents/plugdata/settings.json /opt/settings.json && chmod -R a+rwX $HOME
"""


def docker_image(plugdata):
    arch = "aarch64" if platform.machine() in ("arm64", "aarch64") else "x64"
    local = Path(plugdata).is_file()
    source = "plugdata.tar.xz" if local else f"{RELEASES}/{plugdata}/plugdata-Ubuntu-24.04-{arch}.tar.xz"
    dockerfile = DOCKERFILE.replace("{source}", source)
    stamp = f"{Path(plugdata).stat().st_mtime_ns}" if local else ""
    tag = "plugdata-screenshot:" + hashlib.sha1((dockerfile + stamp).encode()).hexdigest()[:12]
    if subprocess.run(["docker", "image", "inspect", tag], capture_output=True).returncode:
        with tempfile.TemporaryDirectory() as context:
            Path(context, "Dockerfile").write_text(dockerfile)
            if local:
                shutil.copy(plugdata, Path(context, source))
            subprocess.run(["docker", "build", "-t", tag, context], check=True)
    return tag


def host():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("input", nargs="?", help="a .pd patch or a .json list of shots")
    parser.add_argument("-o", "--out")
    parser.add_argument("--object", help="screenshot a single object box with this text")
    parser.add_argument("--area", type=lambda s: [int(v) for v in s.split(",")], help="x,y,width,height")
    parser.add_argument("--theme")
    parser.add_argument("--frame", choices=["border", "shadow", "none"])
    parser.add_argument("--scale", type=float, help="pixels per patch unit of the @2x image (default 2)")
    parser.add_argument("--margin", type=int, help="space around the contents when there's no --area (default 20)")
    parser.add_argument("--size", help="plugdata window size, default 1200x800, or 1000x660 with --window")
    parser.add_argument("--wait", type=float, help="seconds the patch runs before capturing (default 1.5)")
    parser.add_argument("--crop", type=lambda s: [int(v) for v in s.split(",")], help="x,y,width,height of the window")
    parser.add_argument("--step", dest="steps", action="append", help="mouse or keyboard action, can be repeated")
    parser.add_argument("--only", action="append", help="only the shots with this file name (without .webp)")
    for flag in ("edit", "grid", "window"):
        parser.add_argument(f"--{flag}", action="store_true", default=None)
    parser.add_argument("--plugdata", default=VERSION, help=f"release tag or Linux .tar.xz (default {VERSION})")
    args = parser.parse_args()

    options = {k: v for k, v in vars(args).items() if k in DEFAULTS and v is not None}
    if args.input and args.input.endswith(".json"):
        base, shots = Path(args.input).resolve().parent, json.loads(Path(args.input).read_text())
    else:
        if not args.input and not args.object:
            parser.error("give a patch, a shots.json or --object")
        base, shots = Path.cwd(), [{"patch": args.input, "object": args.object, "out": args.out}]
    if args.only:
        shots = [shot for shot in shots if Path(shot.get("out") or "").stem in args.only]
        if len(shots) < len(set(args.only)):
            parser.error("no shot with that name")

    jobs, mounts = [], {}
    for shot in shots:
        job = {**DEFAULTS, **shot, **options}
        if job["area"] and len(job["area"]) != 4:
            parser.error("--area takes x,y,width,height")
        if job["window"] and job["area"]:
            parser.error("--window can't be combined with --area, use --crop")
        if job["crop"] and (not job["window"] or len(job["crop"]) != 4):
            parser.error("--crop takes x,y,width,height, together with --window")
        if job.get("patch"):
            path, _, job["heading"] = job["patch"].partition("#")
            job["patch"] = str((base / path).resolve())
            if not Path(job["patch"]).is_file():
                parser.error(f"no such patch: {job['patch']}")
            mounts.setdefault(str(Path(job["patch"]).parent), "ro")
        name = job.get("heading") or Path(job["patch"]).stem if job.get("patch") else job["object"].split()[0].split("/")[-1]
        out = (base / (job.get("out") or name + ".webp")).resolve()
        out.parent.mkdir(parents=True, exist_ok=True)
        job["out"], mounts[str(out.parent)] = str(out), "rw"
        jobs.append(job)

    command = ["docker", "run", "--rm", "--init", "-v", f"{Path(__file__).resolve()}:/screenshot.py:ro"]
    if hasattr(os, "getuid"):
        command += ["-u", f"{os.getuid()}:{os.getgid()}"]
    for folder, mode in mounts.items():
        command += ["-v", f"{folder}:{folder}:{mode}"]
    command += [docker_image(args.plugdata), "python3", "/screenshot.py", "--in-container", json.dumps(jobs)]
    sys.exit(subprocess.run(command).returncode)


# Everything below runs inside the container

SHADOW = 18  # plugdata's window shadow, which is outside the screenshots
SHADOW_PAD = 30  # room for the shadow that add_frame draws
audio_starts = []  # when the current plugdata began playing into the sound card
ELEMENT = re.compile(r"^(#X (?:obj|msg|text|floatatom|symbolatom|listbox|restore)\s+)(-?\d+)(\s+)(-?\d+)")
COORDS = re.compile(r"^(#X coords (?:\S+ ){6}[12] )(-?\d+) (-?\d+)")


def top_level(patch):
    """Splits a patch into records, and also returns the indices of those placed on the top-level canvas."""
    records, depth, indices = re.split(r"(?<!\\);\r?\n", patch), 0, []
    for i, record in enumerate(records):
        if record.startswith("#N canvas"):
            depth += 1
            continue
        if record.startswith("#X restore"):
            depth -= 1
        if depth == 1 and ELEMENT.match(record):
            indices.append(i)
    return records, indices


def markdown_patch(path, heading):
    """The first patch in a code block under the heading (a slug like "a-simple-synth")."""
    current, block = "", None
    for line in path.read_text().splitlines():
        if block is None:
            if line.startswith("```"):
                block = []
            elif line.startswith("#"):
                current = re.sub(r"[^\w\- ]", "", line.lstrip("#").strip().lower()).replace(" ", "-")
        elif not line.startswith("```"):
            block.append(line)
        else:
            if current == heading and block and block[0].startswith("#"):
                return "#N canvas 0 0 450 300 12;\n" + "\n".join(block) + "\n"
            block = None
    sys.exit(f"no patch under #{heading} in {path.name}")


def prepare_patch(job, folder):
    """Writes a copy of the patch, moved so that the wanted part is in view. Returns its path and the offset."""
    if job.get("patch"):
        source = Path(job["patch"])
        for sibling in source.parent.iterdir():  # keeps abstractions and relative files working
            if sibling.name != source.name:
                (folder / sibling.name).symlink_to(sibling)
        name, text = source.name, source.read_text(errors="surrogateescape")
        if job["heading"]:
            name, text = job["heading"] + ".pd", markdown_patch(source, job["heading"])
    else:
        box = job["object"].replace("$", "\\$").replace(",", " \\,").replace(";", " \\;")
        name, text = "object.pd", f"#N canvas 0 0 450 300 12;\n#X obj 0 0 {box};\n"

    dx = dy = 0
    if not job["window"]:
        records, indices = top_level(text)
        pad = max(job["margin"], 20)
        if job["area"]:
            x, y = job["area"][:2]
        else:
            positions = [ELEMENT.match(records[i]) for i in indices] or sys.exit(f"{name} is empty")
            x, y = min(int(m[2]) for m in positions), min(int(m[4]) for m in positions)
        dx, dy = pad - x, pad - y
        for i in indices:
            records[i] = ELEMENT.sub(lambda m: f"{m[1]}{int(m[2]) + dx}{m[3]}{int(m[4]) + dy}", records[i])
        # the graph-on-parent area of the patch itself has to move along
        for i in (-2, -1):
            records[i] = COORDS.sub(lambda m: f"{m[1]}{int(m[2]) + dx} {int(m[3]) + dy}", records[i])
        text = ";\n".join(records)

    (folder / name).write_text(text, errors="surrogateescape")
    return folder / name, (dx, dy)


def built_in_themes():
    """The default themes, which are a JSON string inside the plugdata binary."""
    binary = Path("/opt/plugdata/Standalone/plugdata").read_bytes()
    start = binary.rfind(b"[", 0, binary.index(b'"name": "max"'))
    themes = json.JSONDecoder().raw_decode(binary[start:start + 100000].decode(errors="ignore"))[0]
    return {theme["name"]: theme for theme in themes}


def write_settings(job, size):
    themes = built_in_themes()
    if job["theme"] not in themes:
        sys.exit(f"unknown theme {job['theme']}, choose from: " + ", ".join(themes))
    background = themes[job["theme"]]["canvas_background"]
    settings = json.loads(Path("/opt/settings.json").read_text())
    settings.update(onboarding_completed=True, autosave_enabled=False, theme=job["theme"], global_scale=job["scale"],
                    active_themes=[job["theme"], "dark" if job["theme"] == "light" else "light"],
                    window_size=[v + 2 * SHADOW for v in size], default_zoom=100.0,
                    audio_setup={"device_type": "ALSA", "audio_output_device_name": "Built-in Audio",
                                 "audio_input_device_name": ""})
    if not job["window"]:
        settings.update(show_minimap=0, overlays={"edit": 0, "lock": 256, "run": 0, "alt": 0})
    settings.update(job["settings"])
    Path(os.environ["HOME"], "Documents/plugdata/settings.json").write_text(json.dumps(settings))
    return tuple(bytes.fromhex(background[2:]))


def perform(step, scale, origin, xdotool):
    """One step of job["steps"]. origin is where patch coordinate (0, 0) is, in window coordinates."""
    name, _, rest = step.partition(" ")
    args = rest.split()
    if name == "wait":
        time.sleep(float(rest))
    elif name in ("key", "keydown", "keyup"):
        xdotool(name, *args)
    elif name == "type":
        xdotool("type", "--delay", "50", rest)
    else:
        x0, y0 = origin if args[0] == "patch" else (0, 0)
        values = [float(v) for v in args[args[0] == "patch":]]
        points = [(str(round((x0 + x + SHADOW) * scale)), str(round((y0 + y + SHADOW) * scale)))
                  for x, y in zip(values[::2], values[1::2])]
        xdotool("mousemove", *points[0])
        time.sleep(0.2)
        if name == "drag":
            xdotool("mousedown", "1")
            for fraction in (0.1, 0.5, 1):
                xdotool("mousemove", *(str(round(int(a) + (int(b) - int(a)) * fraction)) for a, b in zip(*points)))
                time.sleep(0.1)
            xdotool("mouseup", "1")
        elif name != "move":
            button = {"click": ["1"], "rightclick": ["3"], "doubleclick": ["--repeat", "2", "--delay", "100", "1"]}
            xdotool("click", *button[name])


def run_plugdata(patch, job, size, origin=(0, 0)):
    """Opens the patch in a new plugdata on a new display. Returns screenshots of run mode and of the wanted mode."""
    from PIL import ImageChops, ImageGrab

    screen = "x".join(str(round((v + 2 * SHADOW) * job["scale"])) for v in size) + "x24"
    edge = round(SHADOW * job["scale"])
    window = (edge, edge, edge + round(size[0] * job["scale"]), edge + round(size[1] * job["scale"]))
    read, write = os.pipe()
    xvfb = subprocess.Popen(["Xvfb", "-displayfd", str(write), "-screen", "0", screen, "-nolisten", "tcp"],
                            pass_fds=[write], stderr=subprocess.DEVNULL)
    os.close(write)
    app = compositor = None
    try:
        with os.fdopen(read) as pipe:
            display = ":" + pipe.readline().strip()
        # llvmpipe draws wrong colours in the arm64 (OpenGL ES) build, softpipe is too slow to draw panels in time on x64
        driver = "softpipe" if platform.machine() == "aarch64" else "llvmpipe"
        env = {**os.environ, "DISPLAY": display, "GALLIUM_DRIVER": driver}
        # without a compositor, plugdata draws rectangular popups without shadows
        compositor = subprocess.Popen(["xcompmgr"], env=env, stderr=subprocess.DEVNULL)
        time.sleep(0.5)
        audio_starts.clear()
        app = subprocess.Popen(["/opt/plugdata/Standalone/plugdata", str(patch)], env=env,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

        def xdotool(*args):
            return subprocess.run(["xdotool", *args], env=env, capture_output=True, text=True).stdout.split()

        def screenshot():
            return ImageGrab.grab(xdisplay=display).crop(window).convert("RGB")

        def grab(run_time, unlike=None, timeout=60, settle=2):
            deadline, previous, changed, appeared = time.time() + timeout, None, time.time(), None
            while True:
                time.sleep(0.4)
                if app.poll() is not None:
                    sys.exit(f"plugdata exited with code {app.returncode}")
                image = screenshot()
                # Without the toolbar (live CPU meter) and status bar (hover effects)
                bar = round(40 * job["scale"])
                content = image.crop((0, bar, image.width, image.height - bar))
                drawn = content.getcolors(8) is None
                if drawn and unlike:
                    drawn = ImageChops.difference(content, unlike).getbbox() is not None
                if not drawn or previous is None or ImageChops.difference(content, previous).getbbox():
                    changed = time.time()
                previous = content
                if drawn:
                    appeared = appeared or time.time()
                if drawn and audio_starts:  # Pd's clock only runs once audio does
                    # Wait for the screen to settle, but not forever: animated patches never do
                    running, quiet = time.time() - max(appeared, audio_starts[0]), time.time() - changed
                    if running >= run_time and (quiet >= settle or running >= run_time + settle + 3):
                        return image, content
                if time.time() > deadline:
                    sys.exit("couldn't switch to edit mode" if unlike else "plugdata didn't draw or didn't start audio")

        xdotool("mousemove", "100000", "100000")
        image, content = grab(job["wait"])
        final = image
        if job["edit"]:
            # Patches open in run mode. A click on empty canvas gives the window keyboard focus
            xdotool("mousemove", str(round((SHADOW + 5) * job["scale"])), str(round((SHADOW + size[1] - 50) * job["scale"])), "click", "1")
            xdotool("mousemove", "100000", "100000")
            xdotool("key", "ctrl+e")
            final = grab(0, unlike=content)[0]
        if job["steps"]:
            for step in job["steps"]:
                perform(step, job["scale"], origin, xdotool)
                if step.split()[0] not in ("wait", "keydown", "keyup"):
                    grab(0, settle=6)  # panels can take seconds to draw, the next step must not arrive earlier
            if not job["steps"][-1].startswith("move "):
                xdotool("mousemove", "100000", "100000")
            final = grab(job["wait"])[0]
        # A text cursor blinks: of the frames over a few cycles, always take the same one
        frames, bar = [final], round(40 * job["scale"])
        for _ in range(8):
            time.sleep(0.25)
            frames.append(screenshot())
        final = min(frames, key=lambda frame: frame.crop((0, bar, frame.width, frame.height)).tobytes())
        return (image if job["edit"] else final), final
    finally:
        for process in (app, compositor, xvfb):
            if process:
                process.kill()
                process.wait()


def find_canvas(scale, size, tmp):
    """Where the patch canvas is on screen: a huge magenta [cnv] at (1, 1) fills all of it."""
    from PIL import Image, ImageChops

    patch = tmp / "calibrate.pd"
    patch.write_text("#N canvas 0 0 450 300 12;\n"
                     "#X obj 1 1 cnv 15 4000 4000 empty empty empty 20 12 0 14 #ff00ff #404040 0;\n")
    job = {**DEFAULTS, "scale": scale}
    write_settings(job, size)
    image = run_plugdata(patch, job, size)[0]
    difference = ImageChops.difference(image, Image.new("RGB", image.size, (255, 0, 255))).convert("L")
    box = difference.point(lambda p: 255 if p == 0 else 0).getbbox() or sys.exit("couldn't find the patch canvas")
    scrollbar = round(12 * scale)
    return box[0], box[1], box[2] - scrollbar, box[3] - scrollbar


def draw_grid(image, scale, left, top):
    """Lines every 50 patch units, where (left, top) is the patch coordinate of the image's corner."""
    from PIL import ImageDraw, ImageFont

    draw, font, step = ImageDraw.Draw(image, "RGBA"), ImageFont.load_default(10 * scale), 50
    for vertical, start, length in ((True, left, image.width), (False, top, image.height)):
        value = int(start // step + 1) * step
        while (p := (value - start) * scale) < length:
            line = (p, 0, p, image.height) if vertical else (0, p, image.width, p)
            draw.line(line, fill=(255, 0, 128, 110))
            draw.text((p + 2, 2) if vertical else (2, p + 2), str(value), fill=(200, 0, 100, 255), font=font)
            value += step


def rounded(size, radius, inset=0):
    """An antialiased mask of a rounded rectangle, filling an image of this size apart from the inset."""
    from PIL import Image, ImageDraw

    mask = Image.new("L", (size[0] * 4, size[1] * 4))
    box = (inset * 4, inset * 4, mask.width - inset * 4 - 1, mask.height - inset * 4 - 1)
    ImageDraw.Draw(mask).rounded_rectangle(box, (radius - inset) * 4, fill=255)
    return mask.resize(size, Image.LANCZOS)


def add_frame(image, frame, scale):
    """Rounds the corners, and draws the border of the reference page's object view, or a window shadow."""
    from PIL import Image, ImageChops, ImageFilter

    image = image.crop((0, 0, image.width // 2 * 2, image.height // 2 * 2))  # so that 1x is exactly half
    corners = rounded(image.size, round(12 * scale))
    if frame == "border":
        ring = ImageChops.subtract(corners, rounded(image.size, round(12 * scale), round(scale)))
        image.paste((226, 228, 233), mask=ring)
    image.putalpha(corners)
    if frame != "shadow":
        return image

    pad = round(SHADOW_PAD * scale)
    size = (image.width + 2 * pad, image.height + 2 * pad)
    alpha = Image.new("L", size)
    for offset, blur, opacity in ((6, 8, 0.25), (0, 0.75, 0.2)):  # drop shadow and a faint outline
        layer = Image.new("L", size)
        layer.paste(corners, (pad, pad + round(offset * scale)))
        layer = layer.filter(ImageFilter.GaussianBlur(blur * scale)).point(lambda p: round(p * opacity))
        alpha = ImageChops.screen(alpha, layer)
    framed = Image.new("RGBA", size)
    framed.putalpha(alpha)
    framed.alpha_composite(image, (pad, pad))
    return framed


def unchanged(image, path, noisy):
    """Whether the file at path already shows this image, apart from faint rendering noise and the noisy boxes."""
    from PIL import Image, ImageChops

    if not Path(path).is_file():
        return False
    old = Image.open(path)
    if (old.mode, old.size) != (image.mode, image.size):
        return False
    difference = ImageChops.difference(old, image)
    for box in noisy:
        difference.paste(0, box)
    return sum(functools.reduce(ImageChops.lighter, difference.split()).histogram()[6:]) <= 8


def capture(job, canvases, tmp):
    from PIL import Image, ImageChops

    scale = job["scale"]
    size = [int(v) for v in (job["size"] or ("1000x660" if job["window"] else "1200x800")).split("x")]
    folder = Path(tempfile.mkdtemp(dir=tmp))
    patch, (dx, dy) = prepare_patch(job, folder)

    origin = (0, 0)
    if not job["window"] or any(" patch " in step for step in job["steps"]):
        if (scale, tuple(size)) not in canvases:
            canvases[scale, tuple(size)] = find_canvas(scale, size, tmp)
        left, top = canvases[scale, tuple(size)][:2]
        origin = left / scale + dx - 1, top / scale + dy - 1

    background = write_settings(job, size)
    toolchain = Path(os.environ["HOME"], "Documents/plugdata/Toolchain")
    if job["toolchain"]:
        toolchain.mkdir()
        (toolchain / "VERSION").write_text("999.0.0")
    try:
        plain, image = run_plugdata(patch, job, size, origin)
    finally:
        shutil.rmtree(toolchain, ignore_errors=True)

    x, y, w, h = job["ignore"] or (0, 0, 0, 0)
    noisy = [(x, y, x + w, y + h)]
    if not job["window"]:
        view = canvases[scale, tuple(size)]
        plain, image = plain.crop(view), image.crop(view)
        pixel = lambda x, y: (round((x + dx - 1) * scale), round((y + dy - 1) * scale))
        if job["area"]:
            x, y, w, h = job["area"]
            box = (*pixel(x, y), *pixel(x + w, y + h))
            if box[2] > image.width or box[3] > image.height:
                sys.exit("the area doesn't fit in the window, use a bigger --size")
        else:
            difference = ImageChops.difference(plain, Image.new("RGB", plain.size, background))
            bounds = difference.point(lambda p: 255 if p > 3 else 0).getbbox() or sys.exit("nothing to see in this patch")
            if bounds[2] >= image.width or bounds[3] >= image.height:
                print("warning: the patch is cut off, use a bigger --size", file=sys.stderr)
            m = round(job["margin"] * scale)
            box = (max(bounds[0] - m, 0), max(bounds[1] - m, 0), bounds[2] + m, bounds[3] + m)
        cropped = Image.new("RGB", (box[2] - box[0], box[3] - box[1]), background)  # the margin may reach past the view
        cropped.paste(image, (-box[0], -box[1]))
        image = cropped
        if job["grid"]:
            draw_grid(image, scale, box[0] / scale + 1 - dx, box[1] / scale + 1 - dy)
    else:
        left, top = 0, 0
        if job["crop"]:
            left, top, w, h = job["crop"]
            image = image.crop(tuple(round(v * scale) for v in (left, top, left + w, top + h)))
        if job["grid"]:
            draw_grid(image, scale, left, top)
        w, h = size
        boxes = [(w - 390, 0, w - 340, 40)]  # CPU meter
        boxes += [(x, y, x + 12, y + 12) for x in (0, w - 12) for y in (0, h - 12)]
        noisy += [tuple(round((v - (left, top)[i % 2]) * scale) for i, v in enumerate(box)) for box in boxes]

    frame = job["frame"] or ("border" if not job["window"] else "none" if job["crop"] else "shadow")
    image = add_frame(image.convert("RGBA"), frame, scale)
    if frame == "shadow":
        pad = round(SHADOW_PAD * scale)
        noisy = [tuple(v + pad for v in box) for box in noisy]
    out = Path(job["out"])
    retina = out.with_stem(out.stem + "@2x")
    same = out.is_file() and unchanged(image, retina, noisy)
    if not same:
        small = image.resize((image.width // 2, image.height // 2), Image.LANCZOS)
        for picture, path in ((image, retina), (small, out)):
            picture.save(path, lossless=True, exact=True, method=6)
    print(f"{job['out']}  {image.width}x{image.height}" + ("  unchanged" if same else ""))


def audio_clock(tmp):
    """A silent sound card that plays into a pipe, drained in real time, so that DSP, metros and delays run."""
    fifo = tmp / "audio"
    os.mkfifo(fifo)
    Path(os.environ["HOME"], ".asoundrc").write_text(
        f'pcm.clock {{\n type file\n slave.pcm "null"\n file "{fifo}"\n format "raw"\n'
        ' hint {\n show on\n description "Built-in Audio"\n }\n}\n')

    def drain():
        due = 0
        while True:
            with open(fifo, "rb", buffering=0) as pipe:
                while data := pipe.read(4096):
                    if not audio_starts:
                        audio_starts.append(time.time())
                    due = max(due, time.time() - 0.1) + len(data) / (44100 * 8)
                    time.sleep(max(0, due - time.time()))

    threading.Thread(target=drain, daemon=True).start()


def container(jobs):
    with tempfile.TemporaryDirectory() as tmp:
        audio_clock(Path(tmp))
        canvases, failed = {}, 0
        for job in jobs:
            try:
                capture(job, canvases, Path(tmp))
            except (Exception, SystemExit) as error:
                print(f"{job['out']}: {error}", file=sys.stderr)
                failed += 1
        sys.exit(1 if failed else 0)


if __name__ == "__main__":
    if sys.argv[1:2] == ["--in-container"]:
        container(json.loads(sys.argv[2]))
    else:
        host()
