#!/usr/bin/env bash
# Makes the site's images from the screenshots in assets-src/: AVIF and a PNG fallback at a few
# widths each (static/img/), the skins doubled with nearest-neighbour (pixel art stays crisp),
# the social card and the icons. Needs ImageMagick, avifenc and ffmpeg (Homebrew).
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=assets-src
OUT=static/img
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
rm -rf "$OUT"
mkdir -p "$OUT/skins"

# <png> <avif> [quality]: text in screenshots stays sharp at a higher quality.
avif() { avifenc --speed 4 -q "${3:-70}" -y 444 "$1" "$2" >/dev/null; }

# <name> <source> <crop or ""> <avif quality> <widths...>
shot() {
  local name=$1 src=$2 crop=$3 quality=$4
  shift 4
  local base="$TMP/$name.png"
  if [[ -n "$crop" ]]; then magick "$src" -crop "$crop" +repage "$base"; else cp "$src" "$base"; fi
  for w in "$@"; do
    magick "$base" -resize "${w}x>" -strip "$TMP/$name-$w.png"
    avif "$TMP/$name-$w.png" "$OUT/$name-$w.avif" "$quality"
    magick "$TMP/$name-$w.png" -strip -define png:compression-level=9 PNG24:"$OUT/$name-$w.png"
  done
  magick identify -format "$name %w %h\n" "$base"
}

{
  shot radio "$SRC/radio.png" "" 88 640 1280 1920
  shot visualizer-poster "$SRC/visualizer-poster.png" "" 72 1120

  # The DJ deck alone: its plinth, the corners around it transparent.
  magick "$SRC/dj.png" -crop 1097x627+767+243 +repage \
    \( +clone -alpha extract -fill black -colorize 100 -fill white -draw "roundrectangle 0,0 1096,626 20,20" \) \
    -alpha off -compose CopyOpacity -composite "$TMP/dj-deck.png"
  for w in 640 1097; do
    magick "$TMP/dj-deck.png" -resize "${w}x>" -strip "$TMP/dj-$w.png"
    avif "$TMP/dj-$w.png" "$OUT/dj-$w.avif" 80
    magick "$TMP/dj-$w.png" -strip -define png:compression-level=9 "$OUT/dj-$w.png"
  done
  magick identify -format "dj %w %h\n" "$TMP/dj-deck.png"

  # Classic skins are pixel art: doubled with nearest-neighbour they stay crisp on dense screens.
  # Modern skins are drawn, not pixel art: kept at the size the app shows them.
  for f in "$SRC"/skins/*.png; do
    name="$(basename "$f" -1.png)"
    case "$name" in
      headamp | vanhelsing) cp "$f" "$TMP/skin-$name.png" ;;
      *) magick "$f" -filter point -resize 200% "$TMP/skin-$name.png" ;;
    esac
    avif "$TMP/skin-$name.png" "$OUT/skins/$name.avif"
    magick "$TMP/skin-$name.png" -strip -define png:compression-level=9 "$OUT/skins/$name.png"
    magick identify -format "skin-$name %w %h\n" "$TMP/skin-$name.png"
  done
} > "$OUT/sizes.txt"

cp "$SRC/visualizer.mp4" static/visualizer.mp4

# The social card: the radio map in a frame on the brand gradient, 1200x630.
magick -size 1200x630 gradient:'#2a1260'-'#0a0a0f' \
  \( -size 1200x630 radial-gradient:'#c026d3'-'#0a0a0f00' -alpha set -channel A -evaluate multiply 0.55 +channel \) -compose screen -composite \
  \( "$SRC/radio.png" -resize 1000x \( +clone -alpha extract -draw "fill black polygon 0,0 0,18 18,0 fill white circle 18,18 18,0" \( +clone -flip \) -compose Multiply -composite \( +clone -flop \) -compose Multiply -composite \) -alpha off -compose CopyOpacity -composite \) \
  -gravity north -geometry +0+150 -compose over -composite \
  -font "/System/Library/Fonts/Supplemental/Arial Bold.ttf" -pointsize 58 -fill white -gravity north -annotate +0+46 'Anyamp' \
  -font "/System/Library/Fonts/Supplemental/Arial.ttf" -pointsize 26 -fill '#d9d5e6' -annotate +0+112 'All your music. Every source. One player.' \
  -strip -quality 86 static/og.jpg

magick src/lib/assets/icon.png -resize 180x180 static/apple-touch-icon.png
magick src/lib/assets/icon.png -resize 192x192 static/icon-192.png
magick src/lib/assets/icon.png -resize 512x512 static/icon-512.png
cp src/lib/assets/icon.svg static/favicon.svg
cat "$OUT/sizes.txt"
