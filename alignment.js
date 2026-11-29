'use strict';
// One fixed transform per sequence: preserve breathing, head motion and toe motion.
// Reference: breath1. Coordinates are on the 512 x 768 canvas, anchored at (256, 400).
window.SeatedAlignment = {
 breath1:   {sx:1,      sy:1,      x:0,   y:0},
 breath2:   {sx:.9825,  sy:.995,   x:0,   y:.5},
 suppress2: {sx:.97,    sy:1.0125, x:-9,  y:3},
 suppress1: {sx:.9875,  sy:1,      x:0,   y:-1},
 laugh1:    {sx:.98,    sy:.995,   x:.5,  y:0},
 laugh3:    {sx:1,      sy:1.015,  x:2.5, y:8},
 shake2:    {sx:.9775,  sy:1.0025, x:.5,  y:-2},
 shake1:    {sx:.9775,  sy:1.0025, x:.5,  y:-2},
 angry:     {sx:.99,    sy:.995,   x:.5,  y:.5},
 mouth1:    {sx:.99,    sy:.9925,  x:0,   y:-.5},
 mouth3:    {sx:.9825,  sy:.995,   x:.5,  y:-1}
};
window.drawSeatedFrame = function(ctx, im, action, background) {
 const t=SeatedAlignment[action]||SeatedAlignment.breath1;
 const left=256*(1-t.sx)+t.x, top=400*(1-t.sy)+t.y;
 const width=512*t.sx, height=768*t.sy;
 ctx.imageSmoothingEnabled=false;
 // Scenery and contact/cast shadows stay fixed; only the character is aligned.
 ctx.drawImage(background,0,0,512,768);
 ctx.drawImage(im,left,top,width,height);
};
