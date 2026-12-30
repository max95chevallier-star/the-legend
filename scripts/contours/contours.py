"""Étape 2 : trace une ligne souple qui fait le tour de chaque logo.
python3 scripts/contours/contours.py <dossier> -> data/contours.json
(opencv-python-headless et numpy, hors du site). Repère : fichier large de 1000."""
import json, sys
import cv2
import numpy as np

dossier = sys.argv[1]
M = 260  # marge
sortie = {}
for slug, (x, y, l, h) in json.load(open(f"{dossier}/boites.json")).items():
    a = cv2.imread(f"{dossier}/{slug}.png", cv2.IMREAD_UNCHANGED)[:, :, 3]
    m = (cv2.copyMakeBorder(a, M, M, M, M, cv2.BORDER_CONSTANT, value=0) > 90).astype(np.uint8)
    taille = (l * h) ** 0.5
    rond = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * int(r) + 1,) * 2)
    ecart = taille * 0.055
    # d'abord réunir les morceaux du logo, puis s'en écarter
    for joint in np.arange(0.03, 0.4, 0.02):
        r = rond(taille * joint)
        plein = cv2.morphologyEx(m, cv2.MORPH_CLOSE, r)
        large = cv2.dilate(plein, rond(ecart))
        if len(cv2.findContours(large, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]) == 1:
            break
    doux = cv2.GaussianBlur(large.astype(np.float32), (0, 0), taille * 0.018)
    c = max(cv2.findContours((doux > 0.5).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=len)[:, 0].astype(float)
    # points réguliers, lissés, reliés par des courbes
    n = max(40, int(len(c) / (taille * 0.045)))
    k = max(3, int(len(c) / n / 2)) | 1
    boucle = np.vstack([c[-k:], c, c[:k]])
    lisse = np.stack([np.convolve(boucle[:, i], np.ones(k) / k, "same")[k:-k] for i in (0, 1)], 1)
    p = lisse[np.linspace(0, len(c), n, endpoint=False).astype(int)] - M
    d = f"M{p[0][0]:.0f} {p[0][1]:.0f}"
    for i in range(n):
        a0, a1, a2, a3 = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]
        b1, b2 = a1 + (a2 - a0) / 6, a2 - (a3 - a1) / 6
        d += f"C{b1[0]:.0f} {b1[1]:.0f} {b2[0]:.0f} {b2[1]:.0f} {a2[0]:.0f} {a2[1]:.0f}"
    sortie[slug] = d + "Z"
json.dump(sortie, open("data/contours.json", "w"), separators=(",", ":"))
print({s: len(d) for s, d in sortie.items()})
