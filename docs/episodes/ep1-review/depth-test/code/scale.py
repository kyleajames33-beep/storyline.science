"""people the right size for the room. the camera is set from their eyes: everybody's eye level sits on the room's horizon"""
import numpy as np
EYE=1.0          # the paintings' camera is one unit off the floor: that is a grown man's eye level, about 1.6 m
def fitcam(room,eye,ppu,Zc,cx=None,X=0.,zoom=1.0):
    """eye: where a grown man's eyes are on screen (x,y). ppu: how many pixels one unit (floor to his eyes) is on screen.
    Zc: how deep in the room he stands, X: how far left/right of the middle. -> camera for room.draw"""
    cz=Zc-room.f*zoom/ppu;return (X,0.,cz,zoom,eye[0],eye[1])
