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

## Which computers get what (December 2026)

`assets/k3d/city.js` is small (5 KB) and only decides; `stage.js` is the 3D itself (0.7 MB) and is read when it is used.

| Page | Strong graphics | Every other computer and phone |
| --- | --- | --- |
| Home | live 3D by itself | the same scene as a film (`assets/k3d/film/home-*.mp4`), sharp still picture first |
| /kiosk/, /test-the-kiosk/ | live 3D by itself | still picture with a key "Start it in 3D"; any view button starts it too |

Add `?3d=0`, `?3d=1` or `?3d=2` to an address to see each of the three. Started by hand, the stage gets ready in small
steps, draws at most 30 pictures a second, rests when nobody touches it, and draws one last picture at full sharpness.

### Making the film again

```
python3 capture/film.py http://127.0.0.1:8822/ /tmp/wide 1920 970 1.33334       # 912 pictures, 2560 wide
python3 capture/film.py http://127.0.0.1:8822/ /tmp/phone 390 844 2.76924       # 1080 wide
bash capture/film_join.sh /tmp/wide  ../../assets/k3d/film/home-2560.mp4 2560 1190 28
bash capture/film_join.sh /tmp/wide  ../../assets/k3d/film/home-1600.mp4 1600 744 25
bash capture/film_join.sh /tmp/phone ../../assets/k3d/film/home-phone.mp4 1080 2124 31
PICK=898 python3 capture/film.py ... /tmp/open 1920 970 2                      # the opening picture, 3840 wide
```

Afterwards raise `V` in `build/stage3d.py` and `CITYPULSE_3D` in the WordPress theme's `functions.php`.
