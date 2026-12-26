# Draw Quby mascot: chibi rabbit, hand on hip, VERY LONG pointer stick
# extending diagonally up-left. Flat vector style, thick outlines, pastel
# palette matched to videos/what-vs-why/assets/host/quby_point_left.png
# (cream fur #F0F0F0, black outline, pink cheeks #F0B0B0, wood #C09060).
from PIL import Image, ImageDraw
import math, os

OUT = os.path.join(os.path.dirname(__file__), "quby_point_long.png")

W, H = 1000, 1150
FUR = (240, 240, 240, 255)
FUR_SH = (224, 224, 224, 255)
OUTLINE = (30, 30, 30, 255)
CHEEK = (240, 176, 176, 255)
CHEEK2 = (245, 195, 195, 255)
WOOD = (192, 144, 96, 255)
WOOD_DK = (150, 108, 66, 255)
EAR_IN = (250, 205, 215, 255)
EYE = (35, 30, 30, 255)
GLOW = (255, 255, 255, 255)
SHINE = (235, 242, 252, 255)

im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(im)


def ell(cx, cy, rx, ry, fill, outline=None, width=0):
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=fill, outline=outline, width=width)


def rot_ell(cx, cy, rx, ry, ang_deg, fill, outline=None, width=0):
    ang = math.radians(ang_deg)
    dx, dy = math.cos(ang), math.sin(ang)
    p1 = (cx - rx * dx, cy - rx * dy)
    p2 = (cx + rx * dx, cy + rx * dy)
    d.line([p1, p2], fill=outline or fill, width=int(ry * 2 + (width if width else 0)))
    d.ellipse([cx - ry, cy - ry, cx + ry, cy + ry], fill=fill)
    d.ellipse([p1[0] - ry, p1[1] - ry, p1[0] + ry, p1[1] + ry], fill=fill)
    d.ellipse([p2[0] - ry, p2[1] - ry, p2[0] + ry, p2[1] + ry], fill=fill)


# ---------------- stick (behind body) ----------------
# hand position (right of canvas, mid-low); tip goes far to top-left
hand = (640, 760)
tip = (118, 66)
# outline pass
d.line([hand, tip], fill=OUTLINE, width=34)
# wood body
d.line([hand, tip], fill=WOOD, width=22)
# darker wood underside (offset slightly down-right)
d.line([hand, (tip[0] + 6, tip[1] + 10)], fill=WOOD_DK, width=6)
# round cap at tip + small pointer knob
d.ellipse([tip[0] - 14, tip[1] - 14, tip[0] + 14, tip[1] + 14], fill=WOOD_DK)

# ---------------- body ----------------
# seated chibi body: big head + small rounded torso, bottom-right of canvas
body_cx, body_cy = 700, 900
# torso
d.ellipse([body_cx - 150, body_cy - 90, body_cx + 150, body_cy + 240], fill=FUR, outline=OUTLINE, width=10)
# Feet (two rounded stubs at bottom)
d.ellipse([body_cx - 130, body_cy + 180, body_cx - 30, body_cy + 250], fill=FUR, outline=OUTLINE, width=10)
d.ellipse([body_cx + 30, body_cy + 180, body_cx + 130, body_cy + 250], fill=FUR, outline=OUTLINE, width=10)

# ---------------- ears (behind head) ----------------
ear_l_c = (560, 300)
ear_r_c = (700, 285)
# left ear tilted toward the stick (looking up-left)
rot_ell(ear_l_c[0], ear_l_c[1], 60, 34, -55, FUR, OUTLINE, 4)
rot_ell(ear_l_c[0] - math.cos(math.radians(-55)) * 8, ear_l_c[1] - math.sin(math.radians(-55)) * 8, 30, 17, -55, EAR_IN)
rot_ell(ear_r_c[0], ear_r_c[1], 58, 34, -25, FUR, OUTLINE, 4)
rot_ell(ear_r_c[0] - math.cos(math.radians(-25)) * 8, ear_r_c[1] - math.sin(math.radians(-25)) * 8, 28, 16, -25, EAR_IN)

# ---------------- head ----------------
hx, hy, hr = 690, 520, 235
d.ellipse([hx - hr, hy - hr * 0.94, hx + hr, hy + hr * 0.94], fill=FUR, outline=OUTLINE, width=12)

# ---------------- arm on hip ----------------
d.line([(830, 640), (885, 760)], fill=FUR, width=44)
d.line([(830, 640), (885, 760)], fill=OUTLINE, width=2)
d.line([(826, 634), (881, 754)], fill=FUR, width=32)
d.ellipse([868, 742, 916, 790], fill=FUR, outline=OUTLINE, width=9)  # hand on hip
d.ellipse([806, 616, 854, 664], fill=FUR, outline=OUTLINE, width=9)  # shoulder

# ---------------- arm holding stick ----------------
d.line([(560, 660), (628, 742)], fill=OUTLINE, width=50)
d.line([(560, 660), (628, 742)], fill=FUR, width=36)
d.ellipse([536, 636, 584, 684], fill=FUR, outline=OUTLINE, width=9)  # shoulder
d.ellipse([600, 716, 668, 784], fill=FUR, outline=OUTLINE, width=10)  # fist around stick

# ---------------- face ----------------
# eyes: big shiny, pupils up-left along the stick
def eye(cx, cy):
    d.ellipse([cx - 46, cy - 52, cx + 46, cy + 52], fill=EYE)
    d.ellipse([cx - 30, cy - 40, cx + 4, cy - 4], fill=SHINE)      # top-left glow
    d.ellipse([cx + 8, cy + 6, cx + 30, cy + 28], fill=GLOW)       # bottom-right dot

eye(600, 470)
eye(760, 462)

# eyebrows faint
d.line([(560, 392), (636, 384)], fill=OUTLINE, width=8)
d.line([(722, 380), (798, 392)], fill=OUTLINE, width=8)

# cheeks
d.ellipse([508, 540, 588, 596], fill=CHEEK)
d.ellipse([792, 532, 872, 588], fill=CHEEK2 or CHEEK)

# mouth: small open smile
d.arc([640, 560, 730, 636], start=15, end=165, fill=OUTLINE, width=9)

# tail hint
d.ellipse([542, 840, 592, 890], fill=FUR, outline=OUTLINE, width=8)

im.save(OUT)
print("saved", OUT, im.size)
