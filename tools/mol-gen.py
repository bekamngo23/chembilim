import json
from rdkit import Chem
from rdkit.Chem import AllChem, rdMolDescriptors, Descriptors
L=[ # id, қазақша атауы, іздеу сөздері (en/ru), SMILES, топ
("h2","Сутек","hydrogen водород","[H][H]","inorg"),
("o2","Оттек","oxygen кислород","O=O","inorg"),
("n2","Азот","nitrogen азот","N#N","inorg"),
("cl2","Хлор","chlorine хлор","ClCl","inorg"),
("o3","Озон","ozone озон","[O-][O+]=O","inorg"),
("h2o","Су","water вода","O","inorg"),
("h2o2","Сутек пероксиді","hydrogen peroxide пероксид водорода","OO","inorg"),
("co2","Көмірқышқыл газ (CO₂)","carbon dioxide углекислый газ","O=C=O","inorg"),
("co","Көміртек монооксиді (иіс газы)","carbon monoxide угарный газ","[C-]#[O+]","inorg"),
("nh3","Аммиак","ammonia аммиак","N","inorg"),
("hcl","Хлорсутек","hydrogen chloride хлороводород","Cl","inorg"),
("h2s","Күкіртсутек","hydrogen sulfide сероводород","S","inorg"),
("so2","Күкірт диоксиді (SO₂)","sulfur dioxide диоксид серы","O=S=O","inorg"),
("so3","Күкірт триоксиді (SO₃)","sulfur trioxide триоксид серы","O=S(=O)=O","inorg"),
("no2","Азот диоксиді (NO₂)","nitrogen dioxide диоксид азота","[O-][N+]=O","inorg"),
("h2so4","Күкірт қышқылы","sulfuric acid серная кислота","OS(=O)(=O)O","inorg"),
("hno3","Азот қышқылы","nitric acid азотная кислота","O[N+](=O)[O-]","inorg"),
("h3po4","Фосфор қышқылы","phosphoric acid фосфорная кислота","OP(=O)(O)O","inorg"),
("h2co3","Көмір қышқылы","carbonic acid угольная кислота","OC(=O)O","inorg"),
("bf3","Бор трифториді","boron trifluoride трифторид бора","FB(F)F","inorg"),
("ch4","Метан","methane метан","C","org"),
("c2h6","Этан","ethane этан","CC","org"),
("c3h8","Пропан","propane пропан","CCC","org"),
("c4h10","Бутан","butane бутан","CCCC","org"),
("ibut","Изобутан (2-метилпропан)","isobutane изобутан","CC(C)C","org"),
("c2h4","Этилен","ethylene ethene этилен этен","C=C","org"),
("c3h6","Пропен","propene propylene пропилен","CC=C","org"),
("c4h6","Бутадиен-1,3","butadiene бутадиен","C=CC=C","org"),
("c2h2","Ацетилен","acetylene ethyne ацетилен этин","C#C","org"),
("chx","Циклогексан","cyclohexane циклогексан","C1CCCCC1","org"),
("c6h6","Бензол","benzene бензол","c1ccccc1","org"),
("tol","Толуол","toluene толуол","Cc1ccccc1","org"),
("sty","Стирол","styrene стирол","C=Cc1ccccc1","org"),
("naph","Нафталин","naphthalene нафталин","c1ccc2ccccc2c1","org"),
("chcl3","Хлороформ","chloroform хлороформ","ClC(Cl)Cl","org"),
("ccl4","Тетрахлорметан","carbon tetrachloride тетрахлорметан","ClC(Cl)(Cl)Cl","org"),
("meoh","Метанол","methanol метанол","CO","org"),
("etoh","Этанол","ethanol этанол спирт","CCO","org"),
("eg","Этиленгликоль","ethylene glycol этиленгликоль","OCCO","org"),
("gly","Глицерин","glycerol glycerin глицерин","OCC(O)CO","org"),
("phoh","Фенол","phenol фенол","Oc1ccccc1","org"),
("et2o","Диэтил эфирі","diethyl ether диэтиловый эфир","CCOCC","org"),
("hcho","Формальдегид","formaldehyde формальдегид","C=O","org"),
("mecho","Ацетальдегид","acetaldehyde ацетальдегид","CC=O","org"),
("acet","Ацетон","acetone ацетон","CC(C)=O","org"),
("hcooh","Құмырсқа қышқылы","formic acid муравьиная кислота","OC=O","org"),
("acoh","Сірке қышқылы","acetic acid уксусная кислота","CC(=O)O","org"),
("etac","Этилацетат","ethyl acetate этилацетат","CCOC(C)=O","org"),
("mea","Метиламин","methylamine метиламин","CN","org"),
("anil","Анилин","aniline анилин","Nc1ccccc1","org"),
("urea","Мочевина","urea мочевина карбамид","NC(N)=O","org"),
("glyc","Глицин","glycine глицин","NCC(=O)O","bio"),
("ala","Аланин","alanine аланин","C[C@H](N)C(=O)O","bio"),
("glu","Глюкоза (β-D-глюкопираноза)","glucose глюкоза","OC[C@H]1O[C@@H](O)[C@H](O)[C@@H](O)[C@@H]1O","bio"),
("asp","Аспирин (ацетилсалицил қышқылы)","aspirin аспирин","CC(=O)Oc1ccccc1C(=O)O","bio"),
("caf","Кофеин","caffeine кофеин","Cn1cnc2c1c(=O)n(C)c(=O)n2C","bio"),
]
import math
# Кіші бейорганикалық молекулалар үшін тәжірибелік геометрия (NIST CCCBDB): байланыс ұзындығы Å, бұрыш °
def tri(r,th):
    def f(A,B):
        c=[i for i,a in enumerate(A) if all(b[0]==i or b[1]==i for b in B)] # орталық атом
        ci=c[0]; o=[i for i in range(len(A)) if i!=ci]; h=math.radians(th/2)
        A[ci][1:]=[0.0,0.0,0.0]; A[o[0]][1:]=[round(r*math.sin(h),4),round(r*math.cos(h),4),0.0]; A[o[1]][1:]=[round(-r*math.sin(h),3),round(r*math.cos(h),4),0.0]
        cy=sum(a[2] for a in A)/len(A)
        for a in A: a[2]=round(a[2]-cy,4)
        return A,B
    return f
def nh3(A,B):
    r,th=1.012,106.7; ca=math.sqrt((2*math.cos(math.radians(th))+1)/3); sa=math.sqrt(1-ca*ca)
    A[0][1:]=[0.0,0.0,0.0]
    for k,i in enumerate([1,2,3]):
        p=2*math.pi*k/3; A[i][1:]=[round(r*sa*math.cos(p),3),round(-r*ca,3),round(r*sa*math.sin(p),3)]
    cy=sum(a[2] for a in A)/4
    for a in A: a[2]=round(a[2]-cy,4)
    return A,B
EXP={"h2o":tri(0.958,104.48),"h2s":tri(1.336,92.1),"so2":tri(1.431,119.5),"o3":tri(1.278,116.8),"no2":tri(1.193,134.1),"nh3":nh3}
out=[]
for id_,kk,al,smi,g in L:
    m=Chem.MolFromSmiles(smi); m=Chem.AddHs(m)
    ok=AllChem.EmbedMolecule(m,randomSeed=7)
    if ok!=0: ok=AllChem.EmbedMolecule(m,randomSeed=7,useRandomCoords=True)
    assert ok==0,id_
    if AllChem.MMFFHasAllMoleculeParams(m): AllChem.MMFFOptimizeMolecule(m,maxIters=2000); ff='MMFF'
    else: AllChem.UFFOptimizeMolecule(m,maxIters=2000); ff='UFF'
    Chem.Kekulize(m,clearAromaticFlags=True)
    c=m.GetConformer(); cen=[sum(c.GetAtomPosition(i)[k] for i in range(m.GetNumAtoms()))/m.GetNumAtoms() for k in range(3)]
    A=[[a.GetSymbol()]+[round(c.GetAtomPosition(a.GetIdx())[k]-cen[k],3) for k in range(3)] for a in m.GetAtoms()]
    B=[[b.GetBeginAtomIdx(),b.GetEndAtomIdx(),int(b.GetBondTypeAsDouble())] for b in m.GetBonds()]
    if id_ in EXP:
        A,B=EXP[id_](A,B)
    f=rdMolDescriptors.CalcMolFormula(m); mw=Descriptors.MolWt(m)
    out.append({"x":1} if False else {"e":1 if id_ in EXP else 0,"id":id_,"n":kk,"q":al,"s":smi,"g":g,"f":f,"a":A,"b":B})
    print(f"{id_:6} {f:12} {mw:8.2f} {ff} atoms={len(A)}")
json.dump(out,open('/tmp/mol/mols.json','w'),ensure_ascii=False,separators=(',',':'))
import os;print(os.path.getsize('/tmp/mol/mols.json'))
