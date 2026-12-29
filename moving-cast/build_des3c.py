# desl (London), des5 and des_thumb: the new Des (des.json) with the extra pieces those files had. run after build_des3b.py
import json,sys
N=json.load(open('art/des.json'));O=sys.argv[1] if len(sys.argv)>1 else 'art/'
for f in('desl','des5','des_thumb'):
    D=json.load(open(O+f+'.json'));D['parts'].update({k:v for k,v in N['parts'].items() if k[0]=='w' and k[1].isupper()})
    if f=='desl':D['parts']['kettle']=N['parts']['wKettle']
    json.dump(D,open('art/'+f+'.json','w'));print(f,len(D['parts']))
