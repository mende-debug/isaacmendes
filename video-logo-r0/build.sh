#!/usr/bin/env bash
# Uso: ./build.sh   (gera roteiro2-sua-logo-vale-r0.mp4)
set -e; cd "$(dirname "$0")"
node render.js
ffmpeg -y -f lavfi -i "aevalsrc='0.05*sin(2*PI*110*t)+0.04*sin(2*PI*164.81*t)+0.035*sin(2*PI*220*t)+0.03*sin(2*PI*277.18*t)*(0.6+0.4*sin(2*PI*0.2*t))':s=44100:d=50" -af "lowpass=f=900,afade=t=in:d=2,afade=t=out:st=47:d=3,volume=1.4" pad.wav
ffmpeg -y -framerate 30 -i frames/f%04d.jpg -i pad.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart roteiro2-sua-logo-vale-r0.mp4
