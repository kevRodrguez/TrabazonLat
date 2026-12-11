-- Corredores reales Sudamérica (roads-sa). Idempotente; no escribe estados (segment_state queda en sin_datos por trigger). Datos: docs/data/sa/*.json (OSM, ODbL).

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='São Paulo' and country='Brasil' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('São Paulo','Brasil','America/Sao_Paulo') returning id into rid;
  else update public.regions set timezone='America/Sao_Paulo' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'marginal-pinheiros-sp','Marginal Pinheiros','Pista expressa de la Marginal Pinheiros en São Paulo, de Santo Amaro a la Ponte do Jaguaré; una de las vías más congestionadas de Brasil.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Santo Amaro – Ponte Estaiada','Inicio en Chácara Santo Antônio, sentido Ponte do Jaguaré','[[-0.0018,0,1.0],[0.0147,0,0.9869],[0.0431,0,0.9707],[0.1379,0,0.936],[0.1742,0,0.9156],[0.2012,0,0.8922],[0.2163,0,0.8728],[0.2304,0,0.8483],[0.2445,0,0.8103],[0.2829,0,0.6183]]','LINESTRING(-46.71053 -23.62637, -46.70983 -23.62585, -46.70861 -23.62522, -46.70457 -23.62386, -46.70302 -23.62307, -46.70187 -23.62215, -46.70122 -23.62139, -46.70062 -23.62043, -46.70002 -23.61895, -46.69838 -23.61144)'),
  (2,'Ponte Estaiada – Vila Olímpia','Brooklin, altura de la Ponte Octávio Frias de Oliveira','[[0.2829,0,0.6183],[0.309,0,0.4956],[0.3618,0,0.3349],[0.3694,0,0.3195],[0.4033,0,0.2681],[0.4135,0,0.2428],[0.4191,0,0.2107],[0.4193,0,0.1681],[0.4227,0,0.1442],[0.429,0,0.1239]]','LINESTRING(-46.69838 -23.61144, -46.69727 -23.60664, -46.69501 -23.60035, -46.69469 -23.59975, -46.69324 -23.59774, -46.6928 -23.59675, -46.69257 -23.59549, -46.69256 -23.59382, -46.69241 -23.59289, -46.69214 -23.5921)'),
  (3,'Vila Olímpia – Jardim Europa','Paso por Vila Olímpia y la Ponte Cidade Jardim','[[0.429,0,0.1239],[0.4593,0,0.027],[0.4617,0,-0.0076],[0.4588,0,-0.0462],[0.451,0,-0.0697],[0.4378,0,-0.0973],[0.3589,0,-0.2473],[0.3328,0,-0.2936],[0.3233,0,-0.3067],[0.2871,0,-0.3442]]','LINESTRING(-46.69214 -23.5921, -46.69085 -23.58831, -46.69075 -23.58695, -46.69087 -23.58544, -46.6912 -23.58452, -46.69177 -23.58344, -46.69514 -23.57757, -46.69625 -23.57576, -46.69665 -23.57525, -46.6982 -23.57378)'),
  (4,'Jardim Europa – Vila Beatriz','Zona de Faria Lima y Jardim Europa','[[0.2871,0,-0.3442],[0.238,0,-0.3824],[0.2283,0,-0.3953],[0.2023,0,-0.4596],[0.1537,0,-0.6032],[0.1365,0,-0.6377],[0.123,0,-0.6577],[0.0839,0,-0.6972],[0.0537,0,-0.7178],[-0.0063,0,-0.7472]]','LINESTRING(-46.6982 -23.57378, -46.7003 -23.57229, -46.70071 -23.57178, -46.70182 -23.56927, -46.7039 -23.56365, -46.70463 -23.5623, -46.7052 -23.56152, -46.70687 -23.55998, -46.70816 -23.55917, -46.71072 -23.55802)'),
  (5,'Vila Beatriz – Ponte do Jaguaré','Tramo final hacia Boaçava y Jaguaré','[[-0.0063,0,-0.7472],[-0.0133,0,-0.7506],[-0.0645,0,-0.7803],[-0.347,0,-0.9308],[-0.3831,0,-0.9512],[-0.4441,0,-0.9909],[-0.4617,0,-1.0]]','LINESTRING(-46.71072 -23.55802, -46.71102 -23.55789, -46.71321 -23.55673, -46.72527 -23.55084, -46.7268 -23.55004, -46.72941 -23.54849, -46.73016 -23.54813)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='São Paulo' and country='Brasil' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('São Paulo','Brasil','America/Sao_Paulo') returning id into rid;
  else update public.regions set timezone='America/Sao_Paulo' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'marginal-tiete-sp','Marginal Tietê','Pista expressa de la Marginal Tietê en São Paulo, de la Lapa al centro; eje clave de la zona norte.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Lapa – Barra Funda','Inicio en la Lapa, sentido centro','[[-1.0,0,-0.1848],[-0.963,0,-0.1833],[-0.9255,0,-0.1777],[-0.7698,0,-0.1437],[-0.6142,0,-0.1097],[-0.5976,0,-0.1032]]','LINESTRING(-46.69634 -23.50851, -46.69516 -23.50855, -46.69397 -23.50871, -46.68904 -23.5097, -46.6841 -23.51069, -46.68358 -23.51088)'),
  (2,'Barra Funda – Ponte do Limão','Barra Funda hacia la Ponte do Limão','[[-0.5976,0,-0.1032],[-0.5568,0,-0.0784],[-0.4716,0,-0.0101],[-0.4298,0,0.0099],[-0.3953,0,0.0195],[-0.2246,0,0.0427]]','LINESTRING(-46.68358 -23.51088, -46.68228 -23.5116, -46.67958 -23.51359, -46.67826 -23.51417, -46.67716 -23.51445, -46.67175 -23.51512)'),
  (3,'Ponte do Limão – Ponte da Casa Verde','Paso por Casa Verde','[[-0.2246,0,0.0427],[-0.1736,0,0.0497],[-0.1227,0,0.0566],[-0.0207,0,0.0705],[0.0812,0,0.0843],[0.1831,0,0.0982]]','LINESTRING(-46.67175 -23.51512, -46.67013 -23.51532, -46.66851 -23.51552, -46.66528 -23.51593, -46.66205 -23.51633, -46.65882 -23.51673)'),
  (4,'Ponte da Casa Verde – Ponte das Bandeiras','Acercamiento al centro por la Luz','[[0.1831,0,0.0982],[0.2772,0,0.111],[0.3712,0,0.1238],[0.4261,0,0.1316],[0.4809,0,0.1395],[0.5906,0,0.1552]]','LINESTRING(-46.65882 -23.51673, -46.65583 -23.51711, -46.65285 -23.51748, -46.65111 -23.51771, -46.64937 -23.51794, -46.6459 -23.51839)'),
  (5,'Ponte das Bandeiras – Cruzeiro do Sul','Final cerca de la Ponte Cruzeiro do Sul','[[0.5906,0,0.1552],[0.6898,0,0.1734],[0.7518,0,0.1735],[0.8139,0,0.1736],[0.8892,0,0.1764],[1.0,0,0.1848]]','LINESTRING(-46.6459 -23.51839, -46.64275 -23.51892, -46.64078 -23.51892, -46.63882 -23.51893, -46.63643 -23.51901, -46.63291 -23.51925)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='Río de Janeiro' and country='Brasil' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('Río de Janeiro','Brasil','America/Sao_Paulo') returning id into rid;
  else update public.regions set timezone='America/Sao_Paulo' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'avenida-brasil-rio','Avenida Brasil','Avenida Brasil, principal eje de la zona norte de Río de Janeiro, de Manguinhos a Vigário Geral.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Manguinhos – Maré Sur','Inicio a la altura de la Fiocruz','[[1.0,0,0.9877],[0.9344,0,0.8963],[0.9169,0,0.8625],[0.9052,0,0.829],[0.9,0,0.8049],[0.887,0,0.7161],[0.8822,0,0.6646],[0.8902,0,0.3698]]','LINESTRING(-43.24393 -22.87388, -43.24608 -22.87112, -43.24665 -22.8701, -43.24704 -22.86909, -43.24721 -22.86836, -43.24763 -22.86568, -43.24779 -22.86413, -43.24753 -22.85522)'),
  (2,'Maré Sur – Maré Norte','Frente al Complexo da Maré','[[0.8902,0,0.3698],[0.8928,0,0.271],[0.9061,0,0.1715],[0.9059,0,0.1537],[0.9006,0,0.123],[0.8823,0,0.0787],[0.8572,0,0.0437],[0.6994,0,-0.1427],[0.6731,0,-0.171],[0.6536,0,-0.1868]]','LINESTRING(-43.24753 -22.85522, -43.24744 -22.85224, -43.24701 -22.84924, -43.24701 -22.8487, -43.24719 -22.84777, -43.24779 -22.84643, -43.24861 -22.84538, -43.25378 -22.83975, -43.25464 -22.83889, -43.25528 -22.83842)'),
  (3,'Maré Norte – Penha','Hacia Ramos y Penha','[[0.6536,0,-0.1868],[0.6403,0,-0.1975],[0.5932,0,-0.2264],[0.253,0,-0.4235],[0.2067,0,-0.4528],[0.1099,0,-0.5347]]','LINESTRING(-43.25528 -22.83842, -43.25572 -22.83809, -43.25726 -22.83722, -43.26841 -22.83127, -43.26992 -22.83039, -43.2731 -22.82791)'),
  (4,'Penha – Cordovil','Paso por Penha y Cordovil','[[0.1099,0,-0.5347],[-0.1108,0,-0.7215],[-0.2212,0,-0.8149],[-0.3315,0,-0.9082],[-0.3552,0,-0.9259],[-0.3897,0,-0.9447]]','LINESTRING(-43.2731 -22.82791, -43.28033 -22.82227, -43.28394 -22.81945, -43.28756 -22.81663, -43.28833 -22.8161, -43.28946 -22.81553)'),
  (5,'Cordovil – Vigário Geral','Tramo final hacia Vigário Geral','[[-0.3897,0,-0.9447],[-0.3962,0,-0.9482],[-0.4253,0,-0.9577],[-0.5367,0,-0.9854],[-0.5692,0,-0.9877],[-0.5922,0,-0.9845],[-0.8378,0,-0.9225],[-0.8776,0,-0.9099],[-0.917,0,-0.8909],[-1.0,0,-0.8358]]','LINESTRING(-43.28946 -22.81553, -43.28968 -22.81543, -43.29063 -22.81514, -43.29428 -22.8143, -43.29534 -22.81423, -43.2961 -22.81433, -43.30414 -22.8162, -43.30545 -22.81658, -43.30674 -22.81716, -43.30946 -22.81882)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='Buenos Aires' and country='Argentina' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('Buenos Aires','Argentina','America/Argentina/Buenos_Aires') returning id into rid;
  else update public.regions set timezone='America/Argentina/Buenos_Aires' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'av-general-paz-ba','Avenida General Paz','Autopista General Paz, límite entre la Ciudad y el Gran Buenos Aires, de Liniers/Versalles a Saavedra.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Av. Rivadavia – Villa Devoto','Inicio en Versalles, sentido Panamericana','[[-0.4055,0,1.0],[-0.4127,0,0.8584],[-0.4199,0,0.7168],[-0.4194,0,0.7022],[-0.4154,0,0.6849],[-0.3673,0,0.56]]','LINESTRING(-58.5301 -34.62816, -58.53047 -34.62224, -58.53084 -34.61632, -58.53081 -34.61571, -58.53061 -34.61498, -58.52816 -34.60976)'),
  (2,'Villa Devoto – Av. San Martín','Paso por Villa Devoto','[[-0.3673,0,0.56],[-0.3274,0,0.4566],[-0.2875,0,0.3532],[-0.2593,0,0.2935],[-0.2293,0,0.2029],[-0.2053,0,0.1408]]','LINESTRING(-58.52816 -34.60976, -58.52614 -34.60544, -58.52411 -34.60111, -58.52268 -34.59862, -58.52116 -34.59483, -58.51994 -34.59223)'),
  (3,'Av. San Martín – Av. Constituyentes','Villa Devoto hacia Constituyentes','[[-0.2053,0,0.1408],[-0.1647,0,0.0359],[-0.1242,0,-0.069],[-0.0836,0,-0.1738],[-0.0633,0,-0.2263],[-0.043,0,-0.2787]]','LINESTRING(-58.51994 -34.59223, -58.51788 -34.58785, -58.51582 -34.58346, -58.51376 -34.57908, -58.51273 -34.57688, -58.5117 -34.57469)'),
  (4,'Constituyentes – Villa Pueyrredón','Villa Pueyrredón','[[-0.043,0,-0.2787],[-0.0283,0,-0.3167],[-0.0015,0,-0.3927],[0.0301,0,-0.4587],[0.0526,0,-0.5273],[0.1188,0,-0.6979]]','LINESTRING(-58.5117 -34.57469, -58.51095 -34.5731, -58.50959 -34.56992, -58.50798 -34.56717, -58.50684 -34.5643, -58.50348 -34.55716)'),
  (5,'Saavedra – Av. Cabildo','Tramo final hacia Cabildo y Panamericana','[[0.1188,0,-0.6979],[0.1714,0,-0.8335],[0.1885,0,-0.8633],[0.2005,0,-0.8764],[0.2144,0,-0.8878],[0.4199,0,-1.0]]','LINESTRING(-58.50348 -34.55716, -58.5008 -34.5515, -58.49994 -34.55025, -58.49933 -34.5497, -58.49862 -34.54922, -58.48818 -34.54453)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='Bogotá' and country='Colombia' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('Bogotá','Colombia','America/Bogota') returning id into rid;
  else update public.regions set timezone='America/Bogota' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'autopista-norte-bogota','Autopista Norte','Autopista Norte (Av. Carrera 45) de Bogotá, de la Calle 100 a la Calle 183, la salida norte más transitada.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Calle 100 – Calle 116','Inicio en la Calle 100, sentido norte','[[-0.1675,0,1.0],[-0.1643,0,0.9603],[-0.1532,0,0.895],[-0.142,0,0.8298],[-0.1197,0,0.6992],[-0.1037,0,0.5993]]','LINESTRING(-74.05689 4.68741, -74.05678 4.68877, -74.0564 4.69101, -74.05601 4.69326, -74.05524 4.69775, -74.05469 4.70118)'),
  (2,'Calle 116 – Calle 127','Paso por la Calle 116 y el Centro Andino zona norte','[[-0.1037,0,0.5993],[-0.0912,0,0.5207],[-0.0786,0,0.442],[-0.0617,0,0.3451],[-0.0449,0,0.2482],[-0.0371,0,0.199]]','LINESTRING(-74.05469 4.70118, -74.05426 4.70388, -74.05383 4.70659, -74.05324 4.70992, -74.05266 4.71325, -74.05239 4.71494)'),
  (3,'Calle 127 – Calle 147','Entre la Calle 127 y la Calle 147','[[-0.0371,0,0.199],[-0.0196,0,0.0889],[-0.0071,0,0.0255],[0.0055,0,-0.038],[0.0101,0,-0.0863],[0.0296,0,-0.2012]]','LINESTRING(-74.05239 4.71494, -74.05179 4.71873, -74.05136 4.72091, -74.05093 4.72309, -74.05076 4.72475, -74.05009 4.7287)'),
  (4,'Calle 147 – Calle 161','Hacia Cedritos y la Calle 161','[[0.0296,0,-0.2012],[0.0381,0,-0.2512],[0.0466,0,-0.3013],[0.0635,0,-0.4013],[0.0804,0,-0.5013],[0.0974,0,-0.6014]]','LINESTRING(-74.05009 4.7287, -74.0498 4.73042, -74.04951 4.73214, -74.04892 4.73558, -74.04834 4.73901, -74.04776 4.74245)'),
  (5,'Calle 161 – Calle 183','Zona de Toberín hasta la Calle 183','[[0.0974,0,-0.6014],[0.1135,0,-0.6968],[0.1251,0,-0.7793],[0.1298,0,-0.8506],[0.137,0,-0.8833],[0.1527,0,-0.9287],[0.1675,0,-1.0]]','LINESTRING(-74.04776 4.74245, -74.0472 4.74573, -74.0468 4.74857, -74.04664 4.75102, -74.04639 4.75214, -74.04585 4.75371, -74.04534 4.75615)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='Medellín' and country='Colombia' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('Medellín','Colombia','America/Bogota') returning id into rid;
  else update public.regions set timezone='America/Bogota' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'avenida-regional-medellin','Avenida Regional','Autopista Sur / Avenida Regional de Medellín, eje del río de El Poblado a Aranjuez; corazón del tráfico del Valle de Aburrá.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'El Poblado Sur – Avenida Calle 10','Inicio al sur de la Calle 10','[[-0.1238,0,1.0],[-0.1165,0,0.9482],[-0.1093,0,0.8964],[-0.0947,0,0.7929],[-0.0801,0,0.6893],[-0.0655,0,0.5858]]','LINESTRING(-75.57967 6.20005, -75.57944 6.20174, -75.5792 6.20343, -75.57872 6.2068, -75.57824 6.21018, -75.57776 6.21355)'),
  (2,'Calle 10 – Industriales','Zona de El Poblado','[[-0.0655,0,0.5858],[-0.0582,0,0.534],[-0.051,0,0.4822],[-0.0364,0,0.3787],[-0.0218,0,0.2751],[-0.0072,0,0.1716]]','LINESTRING(-75.57776 6.21355, -75.57752 6.21524, -75.57729 6.21692, -75.57681 6.2203, -75.57633 6.22367, -75.57585 6.22705)'),
  (3,'Industriales – La Candelaria','Paso por Industriales hacia el centro','[[-0.0072,0,0.1716],[0.0146,0,0.0165],[0.0179,0,-0.0218],[0.0125,0,-0.0443],[-0.0185,0,-0.1394],[-0.0495,0,-0.2345]]','LINESTRING(-75.57585 6.22705, -75.57514 6.2321, -75.57503 6.23335, -75.5752 6.23409, -75.57622 6.23718, -75.57724 6.24028)'),
  (4,'La Candelaria – San Juan','Centro, zona Alpujarra','[[-0.0495,0,-0.2345],[-0.0655,0,-0.2836],[-0.1074,0,-0.4038],[-0.1237,0,-0.4594],[-0.125,0,-0.478],[-0.117,0,-0.5014],[-0.0516,0,-0.623]]','LINESTRING(-75.57724 6.24028, -75.57776 6.24188, -75.57913 6.2458, -75.57967 6.24761, -75.57971 6.24822, -75.57945 6.24898, -75.57731 6.25294)'),
  (5,'San Juan – Aranjuez','Tramo final hacia Aranjuez y Parque Norte','[[-0.0516,0,-0.623],[-0.0252,0,-0.6722],[0.0208,0,-0.7517],[0.0668,0,-0.8311],[0.1053,0,-0.9292],[0.125,0,-1.0]]','LINESTRING(-75.57731 6.25294, -75.57644 6.25455, -75.57493 6.25714, -75.57343 6.25973, -75.57216 6.26292, -75.57152 6.26523)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='Lima' and country='Perú' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('Lima','Perú','America/Lima') returning id into rid;
  else update public.regions set timezone='America/Lima' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'via-expresa-lima','Vía Expresa Paseo de la República','Vía Expresa (Paseo de la República) de Lima, del centro a Surquillo, atravesando Lince, San Isidro y Miraflores.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Av. Grau – Lince','Inicio cerca de la Av. Grau, sentido sur','[[-0.1567,0,-1.0],[-0.131,0,-0.9257],[-0.1032,0,-0.8525],[-0.0754,0,-0.7792],[-0.0189,0,-0.645],[-0.004,0,-0.6068]]','LINESTRING(-77.03248 -12.0679, -77.03165 -12.07026, -77.03074 -12.07259, -77.02984 -12.07492, -77.02801 -12.07918, -77.02752 -12.08039)'),
  (2,'Lince – Javier Prado','Paso por Lince hasta San Isidro','[[-0.004,0,-0.6068],[0.0871,0,-0.3746],[0.1038,0,-0.341],[0.1293,0,-0.3037],[0.1372,0,-0.2753],[0.1371,0,-0.2528],[0.1327,0,-0.2363],[0.1242,0,-0.2174]]','LINESTRING(-77.02752 -12.08039, -77.02456 -12.08777, -77.02402 -12.08884, -77.02319 -12.09002, -77.02294 -12.09093, -77.02294 -12.09164, -77.02308 -12.09216, -77.02336 -12.09276)'),
  (3,'Javier Prado – San Isidro Sur','Cruce con la Av. Javier Prado','[[0.1242,0,-0.2174],[0.0239,0,0.006],[0.0081,0,0.0488],[-0.0031,0,0.1016],[-0.0039,0,0.1715],[-0.0026,0,0.1789]]','LINESTRING(-77.02336 -12.09276, -77.02662 -12.09986, -77.02713 -12.10122, -77.02749 -12.1029, -77.02752 -12.10512, -77.02748 -12.10535)'),
  (4,'Miraflores – Angamos','Entrada a Miraflores hasta Angamos','[[-0.0026,0,0.1789],[0.0024,0,0.2092],[0.0247,0,0.271],[0.0385,0,0.3901],[0.0398,0,0.4345],[0.0331,0,0.5505],[0.0396,0,0.595]]','LINESTRING(-77.02748 -12.10535, -77.02732 -12.10632, -77.02659 -12.10828, -77.02614 -12.11206, -77.0261 -12.11347, -77.02632 -12.11716, -77.02611 -12.11857)'),
  (5,'Angamos – Surquillo','Tramo final hacia Surquillo','[[0.0396,0,0.595],[0.0462,0,0.6282],[0.065,0,0.682],[0.0981,0,0.8149],[0.1274,0,0.9074],[0.1567,0,1.0]]','LINESTRING(-77.02611 -12.11857, -77.02589 -12.11962, -77.02528 -12.12133, -77.02421 -12.12556, -77.02325 -12.1285, -77.0223 -12.13144)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='Quito' and country='Ecuador' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('Quito','Ecuador','America/Guayaquil') returning id into rid;
  else update public.regions set timezone='America/Guayaquil' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'av-simon-bolivar-quito','Avenida Simón Bolívar','Avenida Simón Bolívar de Quito, vía de circunvalación oriental de Iñaquito a Guápulo.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Iñaquito Norte','Inicio de la avenida al norte','[[0.2566,0,-1.0],[0.2624,0,-0.958],[0.2597,0,-0.7946],[0.2533,0,-0.7723],[0.1728,0,-0.6336],[0.1675,0,-0.6002],[0.1691,0,-0.4888],[0.1266,0,-0.3821]]','LINESTRING(-78.4529 -0.16581, -78.45276 -0.1668, -78.45282 -0.17063, -78.45297 -0.17116, -78.45486 -0.17441, -78.45499 -0.1752, -78.45495 -0.17781, -78.45595 -0.18032)'),
  (2,'Iñaquito','Paso por Iñaquito','[[0.1266,0,-0.3821],[0.1447,0,-0.3386],[0.1796,0,-0.3264],[0.2553,0,-0.3756],[0.2971,0,-0.3726],[0.3394,0,-0.2626],[0.3218,0,-0.216],[0.2212,0,-0.1558],[0.1927,0,-0.0195]]','LINESTRING(-78.45595 -0.18032, -78.45552 -0.18134, -78.4547 -0.18163, -78.45293 -0.18047, -78.45194 -0.18054, -78.45095 -0.18312, -78.45136 -0.18422, -78.45373 -0.18563, -78.4544 -0.18883)'),
  (3,'Iñaquito – Guápulo','Hacia el sector de Guápulo','[[0.1927,0,-0.0195],[0.1995,0,0.1035],[0.1843,0,0.1277],[0.0106,0,0.1071],[-0.0293,0,0.1902],[-0.0612,0,0.1973],[-0.1128,0,0.1862],[-0.1657,0,0.2366],[-0.2247,0,0.2564]]','LINESTRING(-78.4544 -0.18883, -78.45424 -0.19172, -78.45459 -0.19229, -78.45867 -0.19181, -78.45961 -0.19375, -78.46036 -0.19392, -78.46157 -0.19366, -78.46281 -0.19484, -78.46419 -0.19531)'),
  (4,'Guápulo Alto','Sector Guápulo','[[-0.2247,0,0.2564],[-0.3162,0,0.2655],[-0.3394,0,0.2866],[-0.3231,0,0.3804],[-0.3019,0,0.4014],[-0.0826,0,0.3891],[-0.0375,0,0.4296],[0.0248,0,0.4333],[0.0734,0,0.4561]]','LINESTRING(-78.46419 -0.19531, -78.46634 -0.19552, -78.46689 -0.19602, -78.4665 -0.19822, -78.46601 -0.19871, -78.46086 -0.19842, -78.4598 -0.19937, -78.45834 -0.19946, -78.4572 -0.2)'),
  (5,'Guápulo – Guayasamín','Tramo final hacia el Intercambiador Guayasamín','[[0.0734,0,0.4561],[0.0886,0,0.468],[0.0971,0,0.4881],[0.0968,0,0.5011],[0.0879,0,0.5171],[-0.014,0,0.6129],[-0.037,0,0.6412],[-0.104,0,0.7753],[-0.1535,0,0.9327],[-0.2078,0,1.0]]','LINESTRING(-78.4572 -0.2, -78.45684 -0.20028, -78.45664 -0.20075, -78.45665 -0.20105, -78.45686 -0.20143, -78.45925 -0.20368, -78.45979 -0.20434, -78.46136 -0.20749, -78.46252 -0.21119, -78.4638 -0.21277)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;

do $$
declare rid uuid; cid uuid;
begin
  select id into rid from public.regions where name='Montevideo' and country='Uruguay' limit 1;
  if rid is null then insert into public.regions (name,country,timezone) values ('Montevideo','Uruguay','America/Montevideo') returning id into rid;
  else update public.regions set timezone='America/Montevideo' where id=rid; end if;
  insert into public.corridors (region_id,slug,name,description,is_active,is_sample)
    values (rid,'avenida-italia-montevideo','Avenida Italia','Avenida Italia de Montevideo, eje este-oeste de Tres Cruces a Malvín; principal acceso a la costa este.',true,false)
    on conflict (slug) do update set region_id=excluded.region_id,name=excluded.name,description=excluded.description,is_active=true,is_sample=false
    returning id into cid;
  insert into public.segments (corridor_id,position,name,landmark,path,geom)
  select cid,v.position,v.name,v.landmark,v.path::jsonb,extensions.st_geogfromtext(v.wkt) from (values
  (1,'Tres Cruces – Hospital de Clínicas','Inicio en Tres Cruces, sentido este','[[-1.0,0,0.1378],[-0.8409,0,0.0912],[-0.7613,0,0.0679],[-0.6818,0,0.0447],[-0.6291,0,0.0199],[-0.6104,0,0.0096]]','LINESTRING(-56.15897 -34.89222, -56.1548 -34.89121, -56.15271 -34.89071, -56.15062 -34.89021, -56.14924 -34.88968, -56.14875 -34.88946)'),
  (2,'Hospital de Clínicas – Unión','Paso por Parque Batlle','[[-0.6104,0,0.0096],[-0.544,0,-0.0271],[-0.4653,0,-0.0634],[-0.4015,0,-0.0875],[-0.3377,0,-0.1117],[-0.2257,0,-0.1162]]','LINESTRING(-56.14875 -34.88946, -56.147 -34.88867, -56.14494 -34.88789, -56.14326 -34.88737, -56.14159 -34.88685, -56.13865 -34.88675)'),
  (3,'Unión Centro','Zona de La Unión','[[-0.2257,0,-0.1162],[-0.1736,0,-0.1183],[-0.0839,0,-0.1155],[0.0058,0,-0.1126],[0.0955,0,-0.1097],[0.1851,0,-0.1068]]','LINESTRING(-56.13865 -34.88675, -56.13728 -34.8867, -56.13493 -34.88677, -56.13258 -34.88683, -56.13022 -34.88689, -56.12787 -34.88695)'),
  (4,'Unión – Malvín Nuevo','Hacia Malvín Nuevo','[[0.1851,0,-0.1068],[0.2487,0,-0.1048],[0.3355,0,-0.1004],[0.4222,0,-0.096],[0.509,0,-0.0917],[0.5957,0,-0.0873]]','LINESTRING(-56.12787 -34.88695, -56.1262 -34.88699, -56.12392 -34.88709, -56.12165 -34.88718, -56.11937 -34.88728, -56.11709 -34.88737)'),
  (5,'Malvín Nuevo – Malvín','Tramo final hacia Malvín','[[0.5957,0,-0.0873],[0.6804,0,-0.0849],[0.765,0,-0.0826],[0.8345,0,-0.093],[0.9173,0,-0.1154],[1.0,0,-0.1378]]','LINESTRING(-56.11709 -34.88737, -56.11487 -34.88742, -56.11265 -34.88747, -56.11083 -34.88725, -56.10866 -34.88677, -56.10648 -34.88629)')
  ) as v(position,name,landmark,path,wkt)
  on conflict (corridor_id,position) do update set name=excluded.name,landmark=excluded.landmark,path=excluded.path,geom=excluded.geom;
end $$;
