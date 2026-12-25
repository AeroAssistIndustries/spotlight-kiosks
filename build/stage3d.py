# The 3D kiosk stage: the kiosk on its city planet with the real interface on its glass.
# Markup lives in build/k3d/stage.html, the code in build/k3d/src (bundled to assets/k3d/city.js by build/k3d/build.sh).
import os
HERE = os.path.dirname(os.path.abspath(__file__))
V = "1"                                   # raise after every rebuild of assets/k3d so browsers fetch the new files
CSS = (f"k3d/k3d.css?v={V}", f"k3d/renders.css?v={V}")
JS = (f"k3d/city.js?v={V}",)

def stage(first="", title="", intro="", tour=True):
    """first: the view it opens on (touch, city, ad, parts, sizes). title and intro replace the opening words."""
    h = open(os.path.join(HERE, "k3d", "stage.html"), encoding="utf-8").read().strip()
    h = h.replace("k3d/", "{R}assets/k3d/").replace("https://citypulsekiosks.com/#get-started", "{R}#get-started").replace("https://citypulsekiosks.com/test-the-kiosk/", "{R}kiosk-app/?demo=1")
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
    return "\n" + h.replace("k3d/img/", "{R}assets/k3d/img/").replace("https://citypulsekiosks.com/#get-started", "{R}#get-started").replace(' target="_blank" rel="noopener"', "") + "\n"
