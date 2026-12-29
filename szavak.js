const lists=[
[
'duda teve moha',
'kapa tuba pihe',
'pata füge komód',
'cérna puli tuja',
'kefe babér retek'
],
[
'pillangó csillag gyertya király szél szék',
'meggy hattyú nyuszi olló keret keres',
'kanna szilva asszony csiga kép kéz',
'csepp dinnye zsiráf pettyes méz néz',
'fütty gyökér csengő hosszú rét rém'
],
[
'Samu rajzol.|Samu fest.|Lili olvas.|Dió olvas.|Süt a nap.|Süt a pék.',
'A cica alszik.|A cica játszik.|A kutya alszik.|A kutya játszik.|Fut a ló.|Fut a fiú.',
'Csiling énekel.|Csiling táncol.|Pille énekel.|Pille táncol.|Beni ír.|Beni int.',
'Zizi labdázik.|Misi labdázik.|A béka ugrik.|A nyúl ugrik.|Hull a hó.|Hull a levél.',
'A víz hideg.|A víz meleg.|A tea meleg.|A tea hideg.|Lili nevet.|Lili zenél.'
]
].map((groups,l)=>groups.map(s=>s.split(l===2?'|':' ')))
