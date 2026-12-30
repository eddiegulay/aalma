import numpy as np, re, glob
from PIL import Image
from ai_edge_litert.interpreter import Interpreter
D=open(glob.glob('sources/face_mesh/face_mesh_solution_packed_assets.data')[0],'rb').read(); I=Interpreter(model_content=D[2495952:3737848]); I.allocate_tensors(); inp=I.get_input_details()[0]; outs=I.get_output_details()
def run(img, box):
    """img HxWx3 float 0..1; box (cx,cy,size) -> points in picture pixels"""
    cx,cy,s=box; im=Image.fromarray((np.clip(img,0,1)*255).astype(np.uint8)).transform((192,192),Image.AFFINE,(s/192,0,cx-s/2,0,s/192,cy-s/2),Image.BICUBIC if s<400 else Image.BICUBIC) if s<260 else Image.fromarray((np.clip(img,0,1)*255).astype(np.uint8)).crop((int(cx-s/2),int(cy-s/2),int(cx+s/2),int(cy+s/2))).resize((192,192),Image.LANCZOS)
    I.set_tensor(inp['index'],np.asarray(im).astype(np.float32)[None]/255); I.invoke(); r={}
    for o in outs: r[(o['name'],tuple(o['shape']))]=I.get_tensor(o['index'])[0]
    g=lambda n,k,d:[v for (a,sh),v in r.items() if sh[-1]==n*d][k].reshape(n,d)*s/192+(np.array([cx-s/2,cy-s/2,0])[:d])
    return r,g
