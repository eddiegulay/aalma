import numpy as np,json; from scipy.sparse.csgraph import connected_components; import scipy.sparse as sp; from scipy.interpolate import RBFInterpolator
B=dict(np.load('body.npz')); s,off=1.05,np.array([0,-.006,.045]); P=B['P']*s+off; N=B['N'].copy(); T=B['T']; U=B['U']; WI=B['WI']; WW=B['WW']; kind=B['kind'].copy(); n=len(P)
E=np.concatenate([T[:,[0,1]],T[:,[1,2]]]); c=connected_components(sp.csr_matrix((np.ones(len(E)),(E[:,0],E[:,1])),shape=(n,n)),directed=False)[1]
for i in range(c.max()+1):
    m=c==i; k=np.bincount(kind[m],minlength=5); kind[m]=k.argmax()
    if m.sum()>20: print(i,m.sum(),k,P[m].min(0).round(2),P[m].max(0).round(2),U[m].min(0).round(2),U[m].max(0).round(2))
np.savez('b2.npz',P=P,N=N,T=T,U=U,WI=WI,WW=WW,kind=kind,comp=c)
