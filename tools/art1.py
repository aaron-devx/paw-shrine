import re
d='/home/user/paw-shrine/app/js/'
def sub(f,a,b,n=1):
    s=open(d+f).read(); assert s.count(a)>=1,(f,a[:50]); open(d+f,'w').write(s.replace(a,b))
sub('kit2.js',"G(`rotate(${-18-i*24})`","G(`rotate(${-26+i*21})`")
sub('cast2.js',"top:G('translate(0 -14)',kasa())","top:G('translate(0 -28)',kasa())")
sub('cast2.js',"top:G('translate(0 -14)',kasa('#ffb0d0'","top:G('translate(0 -28)',kasa('#ffb0d0'")
sub('cast2.js',"S('M-84,-88 H-128 V-20 H-84Z','#ffffff','#c9b9dc',{w:4,fur:0,in:E(-106,-54,14,14,'#c02a3c')})","S('M-84,-88 H-128 V-20 L-106,-32 L-84,-20Z','#c02a3c','#5a0c24',{w:4,fur:0,in:star(-106,-60,1.5,'#ffcf4d')})")
sub('cast2.js',"tails:[[-150,-10,96,.8],[150,10,96,.8],[-172,-6,100,.9],[172,6,100,.9]]","tails:[[-158,-8,100,.5],[158,8,100,.5],[180,0,102,.62]]")
