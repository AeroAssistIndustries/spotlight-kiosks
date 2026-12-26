# The 3D kiosk stage: the kiosk on its city planet with the real interface on its glass.
# Markup lives in build/k3d/stage.html, the code in build/k3d/src (bundled to assets/k3d/city.js by build/k3d/build.sh).
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
V = "10"                                   # raise after every rebuild of assets/k3d so browsers fetch the new files
S = "7"                                   # the same for the two style files, which change more often than the films
CSS = (f"k3d/k3d.css?v={S}", f"k3d/renders.css?v={S}")
JS = (f"k3d/city.js?v={V}",)

def stage(first="", title="", intro="", tour=True):
    """first: the view it opens on (touch, city, ad, parts, sizes). title and intro replace the opening words."""
    h = open(os.path.join(HERE, "k3d", "stage.html"), encoding="utf-8").read().strip()
    h = h.replace("k3d/", "{R}assets/k3d/").replace("https://citypulsekiosks.com/#get-started", "{R}#get-started").replace("https://citypulsekiosks.com/test-the-kiosk/", "{R}kiosk-app/?demo=1")
    h = re.sub(r'(assets/k3d/film/[a-z0-9-]+\.(?:avif|jpg))', rf'\1?v={V}', h)  # the opening pictures change with the scene, so they carry the same number
    h = h.replace('id="k3" aria', f'id="k3" data-assets="{{R}}assets/k3d/" data-v="{V}" data-live="1" data-start="{first}" data-tour="{1 if tour else 0}" aria')
    if title:
        h = h.replace("<h1>One screen. <span>A world of possibility.</span></h1>", f"<h1>{title}</h1>")
    if intro:
        h = h.replace("Tap the kiosk. It runs the real CityPulse interface, and every touch lights up the city around it.", intro)
    return "\n" + h.replace('class="k3" id', 'class="k3 k3-site" id') + "\n"

def renders():
    """The render sections: the lobby, the two finishes, the ad space and the five sizes."""
    h = open(os.path.join(HERE, "k3d", "renders.html"), encoding="utf-8").read().strip()
    h = h.replace('class="r3 ', 'class="r3 k3-site ')
    return "\n" + re.sub(r'src="(k3d/img/)(lobby|macro)\.webp"', r'src="\1\2.webp" srcset="\1\2.webp 2400w, \1\2-3840.webp 3840w" sizes="100vw"', h).replace("k3d/img/", "{R}assets/k3d/img/").replace("https://citypulsekiosks.com/#get-started", "{R}#get-started").replace(' target="_blank" rel="noopener"', "") + "\n"

def film():
    """The home page hero: the same stage with no buttons to learn. It plays by itself behind the home headline (build/k3d/film.html)."""
    import re
    f = open(os.path.join(HERE, "k3d", "film.html"), encoding="utf-8").read().strip()
    h = re.sub(r'<div data-m="orbit" class="on">.*?</div>\n(?=<div data-m="touch">)', lambda m: f + "\n", stage(), count=1, flags=re.S)
    assert "k3-cta" in h
    h = h.replace("k3d/film/kiosk-", "k3d/film/open-")  # the home page opens with the first picture of its film
    h = h.replace('class="k3 k3-site" id="k3"', 'class="k3 k3-site k3-film" id="k3" data-reel="1"').replace("https://citypulsekiosks.com/#get-started", "#get-started").replace("https://citypulsekiosks.com/hosts/", "{R}hosts/")
    strip = open(os.path.join(HERE, "k3d", "strip.html"), encoding="utf-8").read().strip()
    return h + strip + "\n"
