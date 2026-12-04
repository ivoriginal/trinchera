/* NIVEL 1 — datos puros. El motor (index.html) los lee con loadLevel(). Para un nivel nuevo: copia este archivo y cambia las listas.
   Coordenadas: x = avance (izquierda→derecha), z = lateral (|z| ≤ 7.1 jugable). Unidades en metros.
   boxes:   [tipo, x, z, ancho(x), fondo(z), opciones]   tipo 'w' = muro alto (bloquea balas y vista, h=3)  ·  'l' = cobertura baja (h=1.1, se salta)
            opciones: {h, col, cutN:true → se oculta en la vista lateral}
   enemies: [tipo, x, z]   'g' soldado · 'r' granadero
   pickups: [tipo, x, z]   'ammo' · 'health' · 'gren'
   cam:     [desde x, preset de cámara]  (presets en CAMS: iso · alta · lateral)
   music:   [desde x, transposición en semitonos, bpm]
   hints:   [x, texto]  mensaje que aparece una vez al pasar por x */
(window.LEVELS=window.LEVELS||[]).push({
  name:'NIVEL 1', length:195,
  goal:{x0:184,x1:189,z0:-4.5,z1:4.5},
  checkpoints:[33,66,106,122,137.5,152.5],   // x donde se guarda la partida (si no hay enemigos en combate cerca)
  cam:[[0,'iso'],[34,'alta'],[73.5,'lateral'],[105,'iso']],
  music:[[0,0,92],[34,-2,100],[73.5,5,112],[105,-4,104],[150,-2,116]],
  hints:[
    [3,'Avanza a la derecha · stick der. apunta · R2 dispara'],
    [14,'Muro bajo delante: R1 mirándolo = saltar · L2 pegado = cobertura'],
    [36,'Granaderos: si ves el círculo rojo, sal de él o rueda con R1'],
    [74,'Pasillo: salta cada barrera con R1'],
    [106,'Última zona: todo lo aprendido. Hay botiquines por el camino']
  ],
  boxes:[
    // perímetro
    ['w',97,-8.06,196,1.5,{col:0x7d7862}],['w',97,8.06,196,1.5,{col:0x7d7862}],
    ['w',-5,0,2,17.4,{col:0x7d7862}],['w',195,0,2,17.4,{col:0x7d7862}],
    // ACTO 1 · patio de entrada (x 0–35): disparar y cubrirse
    ['l',10,-3.72,1,2.4],['l',12,3.72,1,2.4],['l',17,0,1,2.4],['l',24,-3.1,1,2.8],['l',26,3.1,1,2.8],['l',21,-5.58,1,1.8],['l',20,5.58,1,1.8],
    // puerta 1 (hueco central)
    ['w',35,-4.96,2,6.2],['w',35,4.96,2,6.2],
    // ACTO 2 · patio con coberturas (x 36–68): granaderos y flanqueo
    ['l',42,-4.34,1,2.4],['l',42,4.34,1,2.4],['l',48,0,1,2.8],['l',54,-5.58,1,2.4],['l',54,5.58,1,2.4],['l',59,0,1,2.4],['l',63,-3.1,1,2.0],['l',63,3.1,1,2.0],
    // puerta 2 (hueco lateral por z>4.3)
    ['w',68,-1.86,2,12.4],
    // ACTO 3 · pasillo 2D (x 69–104): paredes altas, techo visual y una barrera baja cada 8 m
    ['w',86.5,-2.6,35,1.2,{h:4.6,col:0x6f6c58}],['w',88.5,2.6,31,1.2,{h:4.6,col:0x6f6c58,cutN:true}],
    ['l',75,0,1.2,4],['l',83,0,1.2,4],['l',91,0,1.2,4],['l',99,0,1.2,4],
    // ACTO 4 · zona final (x 106–190): tres oleadas
    ['l',113,-4.2,1,2.4],['l',113,4.2,1,2.4],['l',117,0,1,2.8],['l',120,-5.58,1,1.8],['l',120,5.58,1,1.8],       // entrada
    ['w',126,-4.6,2,5.4],['l',124,3.5,1,2.4],                                                                      // oleada 1: muro que corta la vista
    ['w',141,4.6,2,5.4],['l',135,-4,1,2.8],['l',136,3,1,2.4],['l',139,-1,1,2.4],['l',146,-5.58,1,1.8],['l',146,5.58,1,1.8],['l',149,0,1,2.8], // oleada 2
    ['l',156,-4.5,1,2.6],['l',156,0,1,2.6],['l',156,4.5,1,2.6],['l',164,-2.4,1,2.6],['l',164,2.4,1,2.6],
    ['l',172,-4.5,1,2.6],['l',172,0,1,2.6],['l',172,4.5,1,2.6],['l',180,-4,1,2.4],['l',180,4,1,2.4]               // oleada 3: barricadas
  ],
  ceilings:[{x:86.5,z:0,w:35,d:6.4,y:4.8,col:0x4d4b3c}],
  enemies:[
    ['g',22,0],['g',26.5,-3.1],['g',28.5,3.1],['g',31,0],                                              // acto 1 (4)
    ['g',39,0],['g',44.5,-4.34],['g',44.5,4.34],['g',50.5,0],['r',57,5.58],['g',60.5,-4.2],['r',65.5,-5.5], // acto 2 (7)
    ['g',77,0],['g',80,0],['g',85,0],['r',88,0],['g',93,0],                                           // acto 3 (5) · todos en z=0: tramo 2D
    ['g',129,-4.5],['g',128,3],['r',131,0],                                                              // acto 4 · oleada 1 (3)
    ['g',144,-3.5],['g',144,3.5],['g',147,0],['r',150,-5.5],                                             // oleada 2 (4)
    ['g',158.5,-2.5],['g',158.5,2.5],['g',166,0],['r',168,-5],['g',174,-2.5],['g',174,3]                // oleada 3 (6)
  ],
  pickups:[
    ['ammo',6,-6.2],['health',30,6.5],                                                                   // acto 1
    ['health',40,-6.82],['ammo',50,6.82],['gren',62,-6.82],                                              // acto 2
    ['ammo',72,0],['health',82,0],['ammo',96,0],                                                         // acto 3
    ['ammo',110,-6],['health',116,6.2],['ammo',124,-6.5],['ammo',134,6.5],['gren',138,-6.8],['health',148,6.5],  // acto 4
    ['ammo',152,0],['ammo',160,-6.8],['health',162,6.8],['gren',170,6.8],['ammo',178,0]
  ]
});
