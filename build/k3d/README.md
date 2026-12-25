# The kiosk in 3D

The stage on `/kiosk/` and `/test-the-kiosk/`: the 43-inch kiosk on a small city planet, with the real interface on its glass.
Every file the browser loads is in `assets/k3d/`. Nothing comes from another server except the live forecast (weather.gov), the same one the lobby kiosk uses.

- `src/` – the code. `main.js` runs the scene, `screen.js` the interface, `city.js` the planet, `places.js` the neighborhood lights, `hud.js` the words and buttons.
- `stage.html`, `k3d.css` – the stage's markup and styles. `renders.html`, `renders.css` – the picture sections under it.
- `build.sh` – bundles `src/` into `assets/k3d/city.js`. Then raise `V` in `build/stage3d.py` and run `python3 build/build.py`.
- `capture/` – the screens on the 3D glass are photographs of the kiosk app, layer by layer, with its own tap areas. After the kiosk app changes: serve the repo (`python3 -m http.server 8801`), run `capture.py raw`, then `pack.py raw out`, and copy `out/` over `assets/k3d/ui` and `ui.json`. `cap_hi.py` takes the larger pictures the renders use.
- `model/` – the kiosk itself, all five sizes, in Blender Python (`pip install bpy svgelements shapely`). `studio.py` and `rooms.py` make the pictures, `export_web.py` writes `assets/k3d/kiosk.txt`.

## A link with a customer's name in it

`/kiosk/?b=Magnolia%20Pizza%20Co.&k=Pizza%20by%20the%20slice` opens with that name on the card and on the ring. `b` is the business, `k` is what they do.
