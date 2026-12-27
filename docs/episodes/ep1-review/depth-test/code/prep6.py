"""the rescue drawings (28 Dec): cut out into new files"""
import sys;sys.path.insert(0,'/home/claude/w/depth')
import cut
cut.S='/home/claude/w/masters/ep1/depth/';cut.HO.clear();cut.HO.update({n:[] for n in('letgo','clockhand','semmfaces')});cut.HO['letgo']=[(1285,795)]
if __name__=='__main__':
    for n in cut.HO:cut.cut(n)
