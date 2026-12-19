import os, shutil, sys, glob
from PIL import Image
UP, REPO = sys.argv[1], sys.argv[2]
M = glob.glob(f'{UP}/5a2200e7*/Brasileiros_No_Mundo')[0]
C = glob.glob(f'{UP}/ed4306c0*/Construtores_Esquecidos')[0]
H = glob.glob(f'{UP}/b9c0a7ee*/Herois_do_Cotidiano')[0]
P = glob.glob(f'{UP}/0e73a746*')[0]
R, Hi, Ca = 'Realista', 'Historico_Editorial', 'Cartoon'
def f(base, st, name, suf): return f'{base}/{st}/{name}_{suf}.jpg'
# (pilar, slug): {estilo: arquivo de origem}. Corrige os arquivos com estilos trocados (conferidos visualmente).
mapa = {
 ('cotidiano','heley-de-abreu'): {'historico': f(H,Ca,'01_Heley_de_Abreu_Silva_Batista','Cartoon'), 'cartoon': f(H,Hi,'01_Heley_de_Abreu_Silva_Batista','Historico'), 'realista': f(H,R,'01_Heley_de_Abreu_Silva_Batista','Realista')},
 ('construtores','barao-de-maua'): {'historico': f(C,Hi,'03_Oswaldo_Cruz','Historico'), 'cartoon': f(C,Hi,'01_Barao_de_Maua','Historico'), 'realista': f(C,Hi,'02_Andre_Reboucas','Historico')},
 ('construtores','andre-reboucas'): {'historico': f(C,R,'01_Barao_de_Maua','Realista'), 'cartoon': f(C,Ca,'02_Andre_Reboucas','Cartoon'), 'realista': f(C,Ca,'03_Oswaldo_Cruz','Cartoon')},
 ('construtores','oswaldo-cruz'): {'historico': f(C,Ca,'01_Barao_de_Maua','Cartoon'), 'cartoon': f(C,R,'03_Oswaldo_Cruz','Realista'), 'realista': f(C,R,'02_Andre_Reboucas','Realista')},
 ('mundo','marcelo-gleiser'): {'historico': f(M,R,'08_Sergio_Vieira_de_Mello','Realista'), 'cartoon': f(M,R,'07_Marcelo_Gleiser','Realista'), 'realista': f(M,Ca,'07_Marcelo_Gleiser','Cartoon')},
 ('mundo','sergio-vieira-de-mello'): {'historico': f(M,Hi,'08_Sergio_Vieira_de_Mello','Historico'), 'cartoon': f(M,R,'09_Isaquias_Queiroz','Realista'), 'realista': f(M,Hi,'09_Isaquias_Queiroz','Historico')},
 ('mundo','isaquias-queiroz'): {'historico': f(M,Ca,'08_Sergio_Vieira_de_Mello','Cartoon'), 'cartoon': f(M,Ca,'09_Isaquias_Queiroz','Cartoon'), 'realista': f(M,Hi,'07_Marcelo_Gleiser','Historico')},
}
corretos = {
 'construtores': [('04_Vital_Brazil','vital-brazil'),('05_Candido_Rondon','candido-rondon'),('06_Carlos_Chagas','carlos-chagas'),('07_Teodoro_Sampaio','teodoro-sampaio'),('08_Pereira_Passos','pereira-passos'),('09_Saturnino_de_Brito','saturnino-de-brito'),('10_Aarao_Reis','aarao-reis')],
 'mundo': [('01_Miguel_Nicolelis','miguel-nicolelis'),('02_Artur_Avila','artur-avila'),('03_Mayana_Zatz','mayana-zatz'),('04_Duilia_de_Mello','duilia-de-mello'),('05_Jaqueline_Goes_de_Jesus','jaqueline-goes-de-jesus'),('06_Ester_Sabino','ester-sabino'),('10_Rebeca_Andrade','rebeca-andrade')],
}
for pil, lst in corretos.items():
  base = C if pil == 'construtores' else M
  for n, slug in lst:
    mapa[(pil, slug)] = {'historico': f(base,Hi,n,'Historico'), 'cartoon': f(base,Ca,n,'Cartoon'), 'realista': f(base,R,n,'Realista')}
acervo = f'{REPO}/acervo/imagens'; pub = f'{REPO}/public/herois'
os.makedirs(pub, exist_ok=True)
for (pil, slug), est in mapa.items():
  d = f'{acervo}/{pil}/{slug}'; os.makedirs(d, exist_ok=True)
  for e, src in est.items():
    assert os.path.exists(src), src
    shutil.copyfile(src, f'{d}/{e}.jpg')
  im = Image.open(est['historico']).convert('RGB'); im = im.resize((720, 960), Image.LANCZOS)
  im.save(f'{pub}/{slug}.jpg', quality=82, progressive=True)
os.makedirs(f'{acervo}/posteres', exist_ok=True)
for src in sorted(glob.glob(f'{P}/03_posteres_categorias/*.jpg')):
  shutil.copyfile(src, f'{acervo}/posteres/{os.path.basename(src)}')
os.makedirs(f'{REPO}/public/pilares', exist_ok=True)
for src, dst in [('02_construtores_esquecidos_historico','construtores'),('10_brasileiros_no_mundo_historico','mundo'),('05_herois_do_cotidiano_historico','cotidiano'),('04_banner_caricatura_grupo','banner')]:
  im = Image.open(f'{P}/03_posteres_categorias/{src}.jpg').convert('RGB'); im.thumbnail((1200, 1600)); im.save(f'{REPO}/public/pilares/{dst}.jpg', quality=80, progressive=True)
print(len(mapa), 'personagens')
# Segundo lote (Heróis do Cotidiano completo): arquivos 02 a 10 vieram com nomes corretos.
