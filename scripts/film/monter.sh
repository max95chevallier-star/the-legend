# Montage du film de l’accueil. Avant : télécharger les vidéos Pexels 31220545 (phare), 31220480 (volant),
# 31220645 (grille) et 9737964 (arriere) dans /tmp/pv/<nom>.mp4, puis (opencv-python-headless et numpy requis) :
# rendre.py phare 2.4 4.6 0 0 ; volant 1 3.4 .54 .52 ; grille 4 3.4 .36 .44 ; arriere 2 4.4 .6 .5
set -e
cd /tmp/pv; O=/home/user/the-legend/public/accueil; mkdir -p $O
B="-colorspace bt709 -color_primaries bt709 -color_trc bt709"
for k in g p; do ffmpeg -v error -y -i $k-phare.mkv -i $k-volant.mkv -i $k-grille.mkv -i $k-arriere.mkv -i $k-phare.mkv -filter_complex "[0][1]xfade=duration=0.6:offset=3.983[a];[a][2]xfade=duration=0.6:offset=6.758[b];[b][3]xfade=duration=0.6:offset=9.533[c];[c][4]xfade=duration=0.6:offset=13.308,trim=0.6:13.908,setpts=PTS-STARTPTS,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset ultrafast -crf 8 $B m-$k.mp4 & done; wait
C="-an $B -movflags +faststart"
ffmpeg -v error -y -i m-g.mp4 -c:v libx264 -preset slow -crf 27 -profile:v high -level 4.1 $C $O/film-large.mp4 &
ffmpeg -v error -y -i m-p.mp4 -c:v libx264 -preset slow -crf 28 -profile:v high $C $O/film-haut.mp4 &
ffmpeg -v error -y -i m-g.mp4 -c:v libsvtav1 -preset 6 -crf 38 $C $O/film-large-av1.mp4 2>/dev/null &
ffmpeg -v error -y -i m-p.mp4 -c:v libsvtav1 -preset 6 -crf 40 $C $O/film-haut-av1.mp4 2>/dev/null & wait
for x in g:large p:haut; do ffmpeg -v error -y -i m-${x%:*}.mp4 -frames:v 1 1-${x#*:}.png; ffmpeg -v error -y -ss 2.6 -i m-${x%:*}.mp4 -frames:v 1 2-${x#*:}.png; done
cd /home/user/the-legend; node -e "
const s=require('sharp');(async()=>{for(const k of ['large','haut'])for(const [i,n] of [[1,'debut'],[2,'fixe']]){await s('/tmp/pv/'+i+'-'+k+'.png').webp({quality:72}).toFile('public/accueil/'+n+'-'+k+'.webp')}})()"
ls -la $O; for f in $O/*.mp4; do ffprobe -v error -select_streams v -show_entries stream=codec_name,profile,level,duration,nb_frames -of csv=p=0 $f; done
ffmpeg -v error -y -i $O/film-large.mp4 -vf "fps=1.2,scale=400:-1,tile=4x4" -frames:v 1 /tmp/pv/pl.png; ffmpeg -v error -y -i $O/film-haut-av1.mp4 -vf "fps=1.2,scale=200:-1,tile=8x2" -frames:v 1 /tmp/pv/ph.png
