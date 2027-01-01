// Des holds the copper door, facing RIGHT, his hat on his chest (Episode 4, scene 11: "Home. After you."). parts: build_desfour.py. head: the standing Des's
// pose: door (far fist on the edge of the door; the hand stays there, p.arm={F:{x,y}} moves it with the door, x -90..10). near hand with the hat goes with his chest. looks: bare (talks), down. hat, blow: with a hat on his head, not here
// soles y 1490 (near), 1475 (far), middle x 360. hips and knees: people/desup.js
const {DesUp,headOn}=require('./desup');
const N={k:'N',part:'armN',S:[228,420],E:[160,612],W:[272,570]},F={k:'F',part:'armF',S:[470,425],E:[676,432],W:[838,398],plant:true};
class DesDoor extends DesUp{constructor(){super({art:'desdoor',mid:360,sole:1490,hip:[360,720],top:420,mu:780,...headOn([[.8905,.1208,-94.72],[-.1208,.8905,-9.62]]),
 poses:{door:{look:'bare',hold:{c:[340,530],k:1},back:[F],mid:[{obj:'hat'}],front:[N,{...N,part:'slN',with:true,w:0}]}}},
 {LEG:{N:{S:[292,760],E:[275,1080],W:[255,1290]},F:{S:[428,760],E:[430,1075],W:[432,1280]}},bend:1,split:[345,395],seat:[790,930]});}}
const desDoor=()=>new DesDoor();
module.exports={desDoor,DesDoor};
