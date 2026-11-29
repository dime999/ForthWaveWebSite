"""Make the QR code for the Šanko business cards.

usage: py qr.py   (needs segno: py -m pip install segno)
Writes qr-reklama.svg (vector, for print), qr-reklama-transparent.svg,
qr-reklama.png (about 2400 px) and qr-inline.svg, whose path vizitka.html
draws inline.
"""
import segno

URL = "https://fourthwave.info/reklama/"
NAVY = "#0c1c2d"

qr = segno.make(URL, error="q", micro=False)
print("version", qr.version, "error", qr.error, "size", qr.symbol_size(border=0))

qr.save("qr-reklama.svg", scale=10, border=4, dark=NAVY, light="#ffffff", xmldecl=False)
qr.save("qr-reklama-transparent.svg", scale=10, border=0, dark=NAVY, light=None, xmldecl=False)
size = qr.symbol_size(border=4)[0]
qr.save("qr-reklama.png", scale=max(1, 2400 // size), border=4, dark=NAVY, light="#ffffff")

# One path, 1 unit per module, no border: the card page scales it.
inline = qr.svg_inline(scale=1, border=0, dark=NAVY, light=None)
open("qr-inline.svg", "w", encoding="utf-8").write(inline)
