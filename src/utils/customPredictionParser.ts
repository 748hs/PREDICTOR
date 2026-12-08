import { UserMatchPrediction } from '../types';

export const DEFAULT_RAW_PREDICTIONS_TEXT = `Sparta Prague – Slavia Prague — 🔴 BTTS No | Sparta Win | Over 2.5 | Sparta/Draw (Completed / Invalid) 🔴 My Pick: VOID
🟡 My Prediction: BTTS Yes | Slavia Prague | Over 2.5 | Slavia/Draw
Galatasaray – Goztepe — 🟢 BTTS Yes | Galatasaray | Over 2.5 | Gala/Draw (Scheduled Aug 29) 🔴 My Pick: BTTS Yes | Galatasaray | Over 2.5 | Gala/Draw
🟡 My Prediction: BTTS Yes | Galatasaray | Over 2.5 | Galatasaray/Draw
Samsunspor – Fenerbahce — 🟢 BTTS Yes | Fenerbahce | Over 2.5 | Fener/Draw 🔴 My Pick: BTTS Yes | Fenerbahce | Over 2.5 | Fener/Draw
🟡 My Prediction: BTTS Yes | Fenerbahce | Over 2.5 | Fenerbahce/Draw
Asteras – Olympiacos — 🟢 BTTS No | Olympiacos | Under 2.5 | Olympiacos/Draw 🔴 My Pick: BTTS No | Olympiacos | Under 2.5 | Olympiacos/Draw
🟡 My Prediction: BTTS No | Olympiacos | Under 2.5 | Olympiacos/Draw
Kifisia – AEK Athens — 🔴 BTTS No | AEK | Over 2.5 | AEK/Draw 🔴 My Pick: BTTS No | AEK | Under 2.5 | AEK/Draw
🟡 My Prediction: BTTS No | AEK Athens | Under 2.5 | AEK/Draw
Al Ain – Al-Nasr — 🟢 BTTS Yes | Al Ain | Over 2.5 | Al Ain/Draw 🔴 My Pick: BTTS Yes | Al Ain | Over 2.5 | Al Ain/Draw
🟡 My Prediction: BTTS Yes | Al Ain | Over 2.5 | Al Ain/Draw
Karmiotissa – Pafos — 🔴 BTTS No | Pafos | Over 2.5 | Pafos/Draw 🔴 My Pick: BTTS No | Pafos | Over 2.5 | Pafos/Draw
🟡 My Prediction: BTTS No | Pafos | Under 3.5 | Pafos/Draw
Cologne – Hoffenheim — 🟢 BTTS Yes | Hoffenheim | Over 2.5 | Hoffenheim/Draw 🔴 My Pick: BTTS Yes | Hoffenheim | Over 2.5 | Hoffenheim/Draw
🟡 My Prediction: BTTS Yes | Hoffenheim | Over 2.5 | Hoffenheim/Draw
Elversberg – Leverkusen — 🟢 BTTS Yes | Leverkusen | Over 2.5 | Leverkusen/Draw 🔴 My Pick: BTTS Yes | Leverkusen | Over 2.5 | Leverkusen/Draw
🟡 My Prediction: BTTS No | Bayer Leverkusen | Over 2.5 | Leverkusen/Draw
Derby – Swansea — 🔴 BTTS Yes | Draw | Under 2.5 | Derby/Draw 🔴 My Pick: BTTS Yes | Draw | Under 2.5 | Swansea/Draw
🟡 My Prediction: BTTS No | Draw | Under 2.5 | Derby/Draw
Salzburg – Austria Wien — 🟢 BTTS No | Salzburg | Over 2.5 | Salzburg/Draw 🔴 My Pick: BTTS No | Salzburg | Over 2.5 | Salzburg/Draw
🟡 My Prediction: BTTS Yes | Salzburg | Over 2.5 | Salzburg/Draw
Limavady – Linfield — 🟢 BTTS No | Linfield | Over 2.5 | Linfield/Draw 🔴 My Pick: BTTS No | Linfield | Over 2.5 | Linfield/Draw
🟡 My Prediction: BTTS No | Linfield | Over 2.5 | Linfield/Draw
Shakhtar – Polissya — 🟢 BTTS Yes | Shakhtar | Over 2.5 | Shakhtar/Draw 🔴 My Pick: BTTS Yes | Shakhtar | Over 2.5 | Shakhtar/Draw
🟡 My Prediction: BTTS No | Shakhtar | Over 2.5 | Shakhtar/Draw
Real Madrid – Málaga — 🟢 BTTS No | Real Madrid | Over 2.5 | Real Madrid/Draw 🔴 My Pick: BTTS No | Real Madrid | Over 2.5 | Real Madrid/Draw
🟡 My Prediction: BTTS No | Real Madrid | Over 2.5 | Real Madrid/Draw
Real Sociedad – Espanyol — 🔴 BTTS No | Sociedad | Under 2.5 | Sociedad/Draw 🔴 My Pick: BTTS No | Real Sociedad | Under 2.5 | Real Sociedad/Draw
🟡 My Prediction: BTTS Yes | Real Sociedad | Over 2.5 | Real Sociedad/Draw
Sevilla – Atlético Madrid — 🔴 BTTS No | Atlético | Under 2.5 | Atlético/Draw 🔴 My Pick: BTTS No | Atlético Madrid | Under 2.5 | Atlético/Draw
🟡 My Prediction: BTTS No | Atlético Madrid | Under 2.5 | Atlético/Draw
Bournemouth – Everton — 🟢 BTTS Yes | Bournemouth | Over 2.5 | Bournemouth/Draw 🔴 My Pick: BTTS Yes | Bournemouth | Over 2.5 | Bournemouth/Draw
🟡 My Prediction: BTTS Yes | Bournemouth | Over 2.5 | Bournemouth/Draw
Coventry – Hull — 🔴 BTTS Yes | Draw | Under 2.5 | Coventry/Draw 🔴 My Pick: BTTS Yes | Draw | Under 2.5 | Coventry/Draw
🟡 My Prediction: BTTS Yes | Coventry | Over 2.5 | Coventry/Draw
Leeds – Brentford — 🟢 BTTS Yes | Leeds | Over 2.5 | Leeds/Draw 🔴 My Pick: BTTS Yes | Leeds | Over 2.5 | Leeds/Draw
🟡 My Prediction: BTTS Yes | Leeds | Over 2.5 | Leeds/Draw
Man United – Ipswich — 🟢 BTTS Yes | Man United | Over 2.5 | United/Draw 🔴 My Pick: BTTS Yes | Man United | Over 2.5 | United/Draw
🟡 My Prediction: BTTS No | Manchester United | Over 2.5 | Manchester United/Draw
Brinje – Celje — 🟢 BTTS Yes | Celje | Over 2.5 | Celje/Draw 🔴 My Pick: BTTS Yes | Celje | Over 2.5 | Celje/Draw
🟡 My Prediction: BTTS No | Celje | Over 2.5 | Celje/Draw
Puskas – Ferencvaros — 🟢 BTTS Yes | Ferencvaros | Over 2.5 | Ferencvaros/Draw 🔴 My Pick: BTTS Yes | Ferencvaros | Over 2.5 | Ferencvaros/Draw
🟡 My Prediction: BTTS Yes | Ferencvaros | Over 2.5 | Ferencvaros/Draw
Cardiff – Sheffield United — 🔴 BTTS No | Sheffield United | Under 2.5 | Sheffield/Draw 🔴 My Pick: BTTS No | Sheffield United | Under 2.5 | Sheffield/Draw
🟡 My Prediction: BTTS No | Sheffield United | Under 2.5 | Sheffield United/Draw
AIK – Hammarby — 🟢 BTTS Yes | Hammarby | Over 2.5 | Hammarby/Draw 🔴 My Pick: BTTS Yes | Hammarby | Over 2.5 | Hammarby/Draw
🟡 My Prediction: BTTS Yes | Hammarby | Over 2.5 | Hammarby/Draw
Hacken – Vasteraas — 🟢 BTTS Yes | Hacken | Over 2.5 | Hacken/Draw 🔴 My Pick: BTTS Yes | Hacken | Over 2.5 | Hacken/Draw
🟡 My Prediction: BTTS Yes | Hacken | Over 2.5 | Hacken/Draw
Chengdu – Liaoning — 🔴 BTTS No | Chengdu | Over 2.5 | Chengdu/Draw 🔴 My Pick: BTTS No | Chengdu | Over 2.5 | Chengdu/Draw
🟡 My Prediction: BTTS No | Chengdu Rongcheng | Over 2.5 | Chengdu/Draw
Ordabasy – Kyzylzhar — 🟢 BTTS No | Ordabasy | Under 2.5 | Ordabasy/Draw 🔴 My Pick: BTTS No | Ordabasy | Under 2.5 | Ordabasy/Draw
🟡 My Prediction: BTTS No | Ordabasy | Under 2.5 | Ordabasy/Draw
Cagliari – Inter — 🟢 BTTS Yes | Inter | Over 2.5 | Inter/Draw 🔴 My Pick: BTTS Yes | Inter | Over 2.5 | Inter/Draw
🟡 My Prediction: BTTS No | Inter | Over 2.5 | Inter/Draw
Napoli – Como — 🟢 BTTS No | Napoli | Over 2.5 | Napoli/Draw 🔴 My Pick: BTTS No | Napoli | Over 2.5 | Napoli/Draw
🟡 My Prediction: BTTS Yes | Napoli | Over 2.5 | Napoli/Draw
Monaco – Marseille — 🟢 BTTS Yes | Draw | Over 2.5 | Monaco/Draw 🔴 My Pick: BTTS Yes | Draw | Over 2.5 | Monaco/Draw
🟡 My Prediction: BTTS Yes | Monaco | Over 2.5 | Monaco/Draw
Aberdeen – Rangers — 🔴 BTTS No | Rangers | Over 2.5 | Rangers/Draw 🔴 My Pick: BTTS Yes | Rangers | Over 2.5 | Rangers/Draw
🟡 My Prediction: BTTS No | Rangers | Over 2.5 | Rangers/Draw
Celtic – Falkirk — 🟢 BTTS No | Celtic | Over 2.5 | Celtic/Draw 🔴 My Pick: BTTS No | Celtic | Over 2.5 | Celtic/Draw
🟡 My Prediction: BTTS No | Celtic | Over 2.5 | Celtic/Draw
Hearts – St Johnstone — 🔴 BTTS No | Hearts | Over 2.5 | Hearts/Draw 🔴 My Pick: BTTS No | Hearts | Under 2.5 | Hearts/Draw
🟡 My Prediction: BTTS No | Hearts | Under 2.5 | Hearts/Draw
Stenhousemuir – Inverness — 🟢 BTTS Yes | Inverness | Over 2.5 | Inverness/Draw 🔴 My Pick: BTTS Yes | Inverness | Over 2.5 | Inverness/Draw
🟡 My Prediction: BTTS No | Inverness | Under 2.5 | Inverness/Draw
Cercle Brugge – Lommel — 🟢 BTTS Yes | Cercle | Over 2.5 | Cercle/Draw 🔴 My Pick: BTTS Yes | Cercle | Over 2.5 | Cercle/Draw
🟡 My Prediction: BTTS Yes | Cercle Brugge | Over 2.5 | Cercle/Draw
Gent – Club Brugge — 🔴 BTTS Yes | Club Brugge | Over 2.5 | Club/Draw 🔴 My Pick: BTTS Yes | Club Brugge | Over 2.5 | Club/Draw
🟡 My Prediction: BTTS Yes | Club Brugge | Over 2.5 | Club Brugge/Draw
Union SG – Anderlecht — 🟢 BTTS Yes | Union SG | Over 2.5 | Union/Draw 🔴 My Pick: BTTS Yes | Union SG | Over 2.5 | Union/Draw
🟡 My Prediction: BTTS Yes | Union SG | Over 2.5 | Union SG/Draw
Inter Miami – Montreal — 🟢 BTTS Yes | Inter Miami | Over 2.5 | Miami/Draw 🔴 My Pick: BTTS Yes | Inter Miami | Over 2.5 | Miami/Draw
🟡 My Prediction: BTTS Yes | Inter Miami | Over 2.5 | Inter Miami/Draw
NY Red Bulls – Philadelphia — 🟢 BTTS Yes | Philadelphia | Over 2.5 | Philadelphia/Draw 🔴 My Pick: BTTS Yes | Philadelphia | Over 2.5 | Philadelphia/Draw
🟡 My Prediction: BTTS Yes | Philadelphia | Over 2.5 | Philadelphia/Draw
Sporting KC – Vancouver — 🟢 BTTS Yes | Vancouver | Over 2.5 | Vancouver/Draw 🔴 My Pick: BTTS Yes | Vancouver | Over 2.5 | Vancouver/Draw
🟡 My Prediction: BTTS Yes | Vancouver | Over 2.5 | Vancouver/Draw
Mirassol – Palmeiras — 🔴 BTTS No | Palmeiras | Under 2.5 | Palmeiras/Draw 🔴 My Pick: BTTS No | Palmeiras | Under 2.5 | Palmeiras/Draw
🟡 My Prediction: BTTS No | Palmeiras | Under 2.5 | Palmeiras/Draw
Bodø/Glimt – Rosenborg — 🟢 BTTS Yes | Bodø/Glimt | Over 2.5 | Bodø/Draw 🔴 My Pick: BTTS Yes | Bodø/Glimt | Over 2.5 | Bodø/Draw
🟡 My Prediction: BTTS Yes | Bodø/Glimt | Over 2.5 | Bodø/Glimt/Draw
Sandefjord – Brann — 🟢 BTTS Yes | Brann | Over 2.5 | Brann/Draw 🔴 My Pick: BTTS Yes | Brann | Over 2.5 | Brann/Draw
🟡 My Prediction: BTTS Yes | Brann | Over 2.5 | Brann/Draw
Start – KFUM Oslo — 🟢 BTTS Yes | Start | Over 2.5 | Start/Draw 🔴 My Pick: BTTS Yes | Start | Over 2.5 | Start/Draw
🟡 My Prediction: BTTS Yes | Start | Over 2.5 | Start/Draw
Strasbourg – Lens — 🔴 BTTS Yes | Draw | Under 2.5 | Strasbourg/Draw 🔴 My Pick: BTTS Yes | Draw | Under 2.5 | Strasbourg/Draw
🟡 My Prediction: BTTS No | Lens | Under 2.5 | Lens/Draw
Utrecht – PSV — 🟢 BTTS Yes | PSV | Over 2.5 | PSV/Draw 🔴 My Pick: BTTS Yes | PSV | Over 2.5 | PSV/Draw
🟡 My Prediction: BTTS Yes | PSV | Over 2.5 | PSV/Draw
Telstar – Ajax — 🔴 BTTS No | Ajax | Over 2.5 | Ajax/Draw 🔴 My Pick: BTTS No | Ajax | Over 2.5 | Ajax/Draw
🟡 My Prediction: BTTS No | Ajax | Over 2.5 | Ajax/Draw
Cambuur – Twente — 🔴 BTTS No | Twente | Over 2.5 | Twente/Draw 🔴 My Pick: BTTS No | Twente | Over 2.5 | Twente/Draw
🟡 My Prediction: BTTS No | Twente | Over 2.5 | Twente/Draw
Young Boys – Basel — 🟢 BTTS Yes | Draw | Over 2.5 | Young Boys/Draw 🔴 My Pick: BTTS Yes | Draw | Over 2.5 | Young Boys/Draw
🟡 My Prediction: BTTS Yes | Young Boys | Over 2.5 | Young Boys/Draw
St Gallen – Thun — 🟢 BTTS Yes | St Gallen | Over 2.5 | St Gallen/Draw 🔴 My Pick: BTTS Yes | St Gallen | Over 2.5 | St Gallen/Draw
🟡 My Prediction: BTTS Yes | St Gallen | Over 2.5 | St Gallen/Draw
SE Palmeiras SP – Red Bull Bragantino SP — 🟢 BTTS No | Palmeiras | Over 1.5 | Palmeiras/Draw (Scheduled Aug 29 23:30) 🔴 My Pick: BTTS No | Palmeiras | Over 1.5 | Palmeiras/Draw
🟡 My Prediction: BTTS No | Palmeiras | Over 1.5 | Palmeiras/Draw
Atletico Ottawa – Inter Toronto FC — 🟢 BTTS Yes | Ottawa | Over 1.5 | Ottawa/Draw (Scheduled Aug 29 01:00) 🔴 My Pick: BTTS Yes | Ottawa | Over 1.5 | Ottawa/Draw
🟡 My Prediction: BTTS Yes | Atletico Ottawa | Over 1.5 | Ottawa/Draw
FC Supra Du Quebec – Forge FC Hamilton — 🟢 BTTS No | Forge FC | Over 1.5 | Forge/Draw (Scheduled Aug 29 01:00) 🔴 My Pick: BTTS No | Forge FC | Over 1.5 | Forge/Draw
🟡 My Prediction: BTTS No | Forge FC | Over 1.5 | Forge/Draw
FK Grobina – BFC Daugavpils — 🟢 BTTS Yes | Daugavpils | Over 1.5 | Daugavpils/Draw (Scheduled Aug 29 14:00) 🔴 My Pick: BTTS Yes | Daugavpils | Over 1.5 | Daugavpils/Draw
🟡 My Prediction: BTTS Yes | BFC Daugavpils | Over 1.5 | Daugavpils/Draw
Vaxjo DFF – Malmo FF — 🟢 BTTS Yes | Malmo | Over 2.5 | Malmo/Draw (Scheduled Aug 29 15:00) 🔴 My Pick: BTTS Yes | Malmo | Over 2.5 | Malmo/Draw
🟡 My Prediction: BTTS Yes | Malmo FF | Over 2.5 | Malmo/Draw
Bangor FC – Carrick Rangers — 🟢 BTTS Yes | Carrick Rangers | Over 1.5 | Carrick/Draw (Scheduled Aug 29 16:00) 🔴 My Pick: BTTS Yes | Carrick Rangers | Over 1.5 | Carrick/Draw
🟡 My Prediction: BTTS Yes | Carrick Rangers | Over 1.5 | Carrick/Draw
Glentoran FC – Crusaders FC — 🟢 BTTS Yes | Draw | Over 1.5 | Glentoran/Draw (Scheduled Aug 29 16:00) 🔴 My Pick: BTTS Yes | Draw | Over 1.5 | Glentoran/Draw
🟡 My Prediction: BTTS Yes | Glentoran | Over 1.5 | Glentoran/Draw
Hamilton Academical FC – Cove Rangers FC — 🟢 BTTS Yes | Hamilton | Over 1.5 | Hamilton/Draw (Scheduled Aug 29 16:00) 🔴 My Pick: BTTS Yes | Hamilton | Over 1.5 | Hamilton/Draw
🟡 My Prediction: BTTS Yes | Hamilton Academical | Over 1.5 | Hamilton/Draw
NK Radomlje – Olimpija Ljubljana — 🟢 BTTS Yes | Olimpija | Over 1.5 | Olimpija/Draw (Scheduled Aug 29 17:30) 🔴 My Pick: BTTS Yes | Olimpija | Over 1.5 | Olimpija/Draw
🟡 My Prediction: BTTS Yes | Olimpija Ljubljana | Over 1.5 | Olimpija/Draw
NK Istra 1961 – GNK Dinamo Zagreb — 🟢 BTTS No | Dinamo Zagreb | Over 1.5 | Dinamo/Draw (Scheduled Aug 29 18:30) 🔴 My Pick: BTTS No | Dinamo Zagreb | Over 1.5 | Dinamo/Draw
🟡 My Prediction: BTTS No | Dinamo Zagreb | Over 1.5 | Dinamo/Draw
CSD Independiente del Valle – CD Universidad — 🟢 BTTS No | Independiente | Over 1.5 | Independiente/Draw (Scheduled Aug 29 20:00) 🔴 My Pick: BTTS No | Independiente | Over 1.5 | Independiente/Draw
🟡 My Prediction: BTTS No | Independiente del Valle | Over 1.5 | Independiente/Draw
Botev Plovdiv – PFC Levski Sofia — 🟢 BTTS No | Levski Sofia | Under 2.5 | Levski/Draw (Scheduled Aug 29 20:15) 🔴 My Pick: BTTS No | Levski Sofia | Under 2.5 | Levski/Draw
🟡 My Prediction: BTTS No | Levski Sofia | Under 2.5 | Levski/Draw
UTC de Cajamarca – Universitario De Deportes — 🟢 BTTS No | Universitario | Over 1.5 | Universitario/Draw (Scheduled Aug 29 22:30) 🔴 My Pick: BTTS No | Universitario | Over 1.5 | Universitario/Draw
🟡 My Prediction: BTTS No | Universitario | Over 1.5 | Universitario/Draw
Cavalry FC – Vancouver FC — 🟢 BTTS Yes | Cavalry | Over 1.5 | Cavalry/Draw (Scheduled Aug 29 23:00) 🔴 My Pick: BTTS Yes | Cavalry | Over 1.5 | Cavalry/Draw
🟡 My Prediction: BTTS Yes | Cavalry FC | Over 1.5 | Cavalry/Draw
Guayaquil City FC – LDU Quito — 🟢 BTTS No | LDU Quito | Over 1.5 | LDU/Draw (Scheduled Aug 29 23:00) 🔴 My Pick: BTTS No | LDU Quito | Over 1.5 | LDU/Draw
🟡 My Prediction: BTTS No | LDU Quito | Over 1.5 | LDU/Draw
Recoleta FC – Club Olimpia — 🟢 BTTS No | Olimpia | Over 1.5 | Olimpia/Draw (Scheduled Aug 29 23:30) 🔴 My Pick: BTTS No | Olimpia | Over 1.5 | Olimpia/Draw
🟡 My Prediction: BTTS No | Club Olimpia | Over 1.5 | Olimpia/Draw
Alianza Lima – Deportivo Garcilaso — 🟢 BTTS No | Alianza Lima | Over 1.5 | Alianza/Draw (Scheduled Aug 30 02:30) 🔴 My Pick: BTTS No | Alianza Lima | Over 1.5 | Alianza/Draw
🟡 My Prediction: BTTS No | Alianza Lima | Over 1.5 | Alianza/Draw
Club Santos Laguna – Tigres UANL — 🟢 BTTS Yes | Tigres | Over 1.5 | Tigres/Draw (Scheduled Aug 30 05:10) 🔴 My Pick: BTTS Yes | Tigres | Over 1.5 | Tigres/Draw
🟡 My Prediction: BTTS Yes | Tigres UANL | Over 1.5 | Tigres/Draw
Nomme Kalju FC – FCI Levadia Tallinn — 🟢 BTTS Yes | Levadia Tallinn | Over 1.5 | Levadia/Draw (Scheduled Aug 30 13:30) 🔴 My Pick: BTTS Yes | Levadia Tallinn | Over 1.5 | Levadia/Draw
🟡 My Prediction: BTTS Yes | Levadia Tallinn | Over 1.5 | Levadia/Draw
FC Kaspiy Aktau – Tobol Kostanay — 🟢 BTTS No | Tobol | Over 1.5 | Tobol/Draw (Scheduled Aug 30 14:00) 🔴 My Pick: BTTS No | Tobol | Over 1.5 | Tobol/Draw
🟡 My Prediction: BTTS No | Tobol Kostanay | Over 1.5 | Tobol/Draw
FC Irtysh Pavlodar – FC Aktobe — 🟢 BTTS No | Aktobe | Over 1.5 | Aktobe/Draw (Scheduled Aug 30 14:00) 🔴 My Pick: BTTS No | Aktobe | Over 1.5 | Aktobe/Draw
🟡 My Prediction: BTTS No | FC Aktobe | Over 1.5 | Aktobe/Draw
FC Farul Constanta – FC Botosani — 🟢 BTTS Yes | Farul | Over 1.5 | Farul/Draw (Scheduled Aug 30 16:00) 🔴 My Pick: BTTS Yes | Farul | Over 1.5 | Farul/Draw
🟡 My Prediction: BTTS Yes | Farul Constanta | Over 1.5 | Farul/Draw
Ogre United – FC RFS — 🟢 BTTS No | RFS | Over 2.5 | RFS/Draw (Scheduled Aug 30 16:00) 🔴 My Pick: BTTS No | RFS | Over 2.5 | RFS/Draw
🟡 My Prediction: BTTS No | FC RFS | Over 2.5 | RFS/Draw
NSI Runavik – AB Argir — 🟢 BTTS Yes | NSI Runavik | Over 2.5 | Runavik/Draw (Scheduled Aug 30 16:00) 🔴 My Pick: BTTS Yes | NSI Runavik | Over 2.5 | Runavik/Draw
🟡 My Prediction: BTTS Yes | NSI Runavik | Over 2.5 | Runavik/Draw
B36 Torshavn – Tofta Itrottarfelag B68 — 🟢 BTTS No | B36 Torshavn | Over 1.5 | B36/Draw (Scheduled Aug 30 16:00) 🔴 My Pick: BTTS No | B36 Torshavn | Over 1.5 | B36/Draw
🟡 My Prediction: BTTS No | B36 Torshavn | Over 1.5 | B36/Draw
Tallinna FC Flora – Paide Linnameeskond — 🟢 BTTS Yes | Flora | Over 1.5 | Flora/Draw (Scheduled Aug 30 16:00) 🔴 My Pick: BTTS Yes | Flora | Over 1.5 | Flora/Draw
🟡 My Prediction: BTTS Yes | Tallinna FC Flora | Over 1.5 | Flora/Draw
FA Siauliai – FK Suduva Marijampole — 🟢 BTTS Yes | Draw | Under 2.5 | Siauliai/Draw (Scheduled Aug 30 16:00) 🔴 My Pick: BTTS Yes | Draw | Under 2.5 | Siauliai/Draw
🟡 My Prediction: BTTS Yes | Siauliai | Under 2.5 | Siauliai/Draw
Kisvarda FC – WKW ETO FC Gyor — 🟢 BTTS Yes | Gyor | Over 1.5 | Gyor/Draw (Scheduled Aug 30 16:30) 🔴 My Pick: BTTS Yes | Gyor | Over 1.5 | Gyor/Draw
🟡 My Prediction: BTTS Yes | ETO FC Gyor | Over 1.5 | Gyor/Draw
FK Banga Gargzdai – FK Kauno Zalgiris — 🟢 BTTS No | Kauno Zalgiris | Over 1.5 | Zalgiris/Draw (Scheduled Aug 30 17:45) 🔴 My Pick: BTTS No | Kauno Zalgiris | Over 1.5 | Zalgiris/Draw
🟡 My Prediction: BTTS No | Kauno Zalgiris | Over 1.5 | Zalgiris/Draw
FC Viktoria Plzen – 1. FC Slovacko — 🟢 BTTS No | Viktoria Plzen | Over 1.5 | Plzen/Draw (Scheduled Aug 30 17:00) 🔴 My Pick: BTTS No | Viktoria Plzen | Over 1.5 | Plzen/Draw
🟡 My Prediction: BTTS No | Viktoria Plzen | Over 1.5 | Plzen/Draw
FK Atyrau – FC Astana — 🟢 BTTS No | Astana | Over 1.5 | Astana/Draw (Scheduled Aug 30 17:00) 🔴 My Pick: BTTS No | Astana | Over 1.5 | Astana/Draw
🟡 My Prediction: BTTS No | FC Astana | Over 1.5 | Astana/Draw
Fram Reykjavik – KA Akureyri — 🟢 BTTS Yes | Fram | Over 2.5 | Fram/Draw (Scheduled Aug 30 19:00) 🔴 My Pick: BTTS Yes | Fram | Over 2.5 | Fram/Draw
🟡 My Prediction: BTTS Yes | Fram Reykjavik | Over 2.5 | Fram/Draw
Fotbal Club FCSB – FC Uta Arad — 🟢 BTTS No | FCSB | Over 1.5 | FCSB/Draw (Scheduled Aug 30 20:00) 🔴 My Pick: BTTS No | FCSB | Over 1.5 | FCSB/Draw
🟡 My Prediction: BTTS No | FCSB | Over 1.5 | FCSB/Draw
Valur Reykjavik – IA Akranes — 🟢 BTTS Yes | Valur | Over 2.5 | Valur/Draw (Scheduled Aug 30 21:15) 🔴 My Pick: BTTS Yes | Valur | Over 2.5 | Valur/Draw
🟡 My Prediction: BTTS Yes | Valur Reykjavik | Over 2.5 | Valur/Draw
America FC MG – AA Ponte Preta SP — 🟢 BTTS No | America MG | Over 1.5 | America/Draw (Scheduled Aug 30 21:00) 🔴 My Pick: BTTS No | America MG | Over 1.5 | America/Draw
🟡 My Prediction: BTTS No | America MG | Over 1.5 | America/Draw
Universidad de Concepcion – Universidad De Chile — 🟢 BTTS No | U de Chile | Over 1.5 | U de Chile/Draw (Scheduled Aug 30 21:00) 🔴 My Pick: BTTS No | U de Chile | Over 1.5 | U de Chile/Draw
🟡 My Prediction: BTTS No | Universidad de Chile | Over 1.5 | U de Chile/Draw
Colo-Colo – Audax Italiano — 🟢 BTTS No | Colo-Colo | Over 1.5 | Colo-Colo/Draw (Scheduled Aug 30 23:30) 🔴 My Pick: BTTS No | Colo-Colo | Over 1.5 | Colo-Colo/Draw
🟡 My Prediction: BTTS No | Colo-Colo | Over 1.5 | Colo-Colo/Draw`;

/**
 * Normalizes a team name for comparison (strips common suffixes, diacritics, lowercase)
 */
export function normalizeTeamName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove accents (e.g., Bodø -> Bodo)
    .replace(/ø/g, 'o')
    .replace(/æ/g, 'ae')
    .replace(/å/g, 'a')
    .replace(/\bfc\b|\bcf\b|\brcd\b|\bafc\b|\bsc\b|\bfk\b|\bsv\b|\brb\b|\bvfb\b/gi, '')
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

/**
 * Parses individual market components from a pipe-separated prediction string
 * e.g., "BTTS Yes | Slavia Prague | Over 2.5 | Slavia/Draw"
 */
export function parsePredictionPillComponents(text: string): {
  btts?: 'BTTS Yes' | 'BTTS No';
  winner?: string;
  goals?: string;
  doubleChance?: string;
} {
  const parts = text.split('|').map(p => p.trim()).filter(Boolean);
  let btts: 'BTTS Yes' | 'BTTS No' | undefined;
  let winner: string | undefined;
  let goals: string | undefined;
  let doubleChance: string | undefined;

  parts.forEach(part => {
    const clean = part.trim();
    if (/^btts\s*yes$/i.test(clean)) {
      btts = 'BTTS Yes';
    } else if (/^btts\s*no$/i.test(clean)) {
      btts = 'BTTS No';
    } else if (/^(over|under)\s*\d+(\.\d+)?$/i.test(clean)) {
      goals = clean;
    } else if (clean.includes('/')) {
      doubleChance = clean;
    } else {
      winner = clean;
    }
  });

  return { btts, winner, goals, doubleChance };
}

/**
 * Parses user raw text containing lines of 🟢/🔴 match evaluations and 🟡 user predictions
 */
export function parseUserPredictionsText(rawText: string): UserMatchPrediction[] {
  const lines = rawText
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 0);

  const results: UserMatchPrediction[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check if line is a Match/System Header Line (contains "–" or " - " and 🟢/🔴)
    if ((line.includes('–') || line.includes(' - ') || line.includes('—')) && (line.includes('🟢') || line.includes('🔴') || line.includes('🟡'))) {
      const isSystemLine = line.includes('🟢') || line.includes('🔴');
      
      let matchPart = '';
      let systemPart = '';
      let systemMark: '🟢' | '🔴' = line.includes('🟢') ? '🟢' : '🔴';

      // Split into Team Matchup and Details
      // Pattern: "Team A – Team B — 🔴 Details... 🔴 My Pick: ..."
      const dashSplit = line.split(/[—–-]\s*[🟢🔴]/);
      if (dashSplit.length >= 2) {
        matchPart = dashSplit[0].trim();
        systemPart = (line.includes('🟢') ? '🟢 ' : '🔴 ') + dashSplit.slice(1).join(' ').trim();
      } else {
        // Fallback split
        const matchSplit = line.split(/—|--/);
        matchPart = matchSplit[0].trim();
        systemPart = matchSplit.slice(1).join('—').trim();
      }

      // Extract Home and Away Teams
      let homeTeam = 'Home Team';
      let awayTeam = 'Away Team';

      const teamDelim = matchPart.includes('–') ? '–' : (matchPart.includes('-') ? '-' : 'vs');
      const teamParts = matchPart.split(teamDelim).map(t => t.replace(/^[🟢🔴🟡\s]+/, '').trim());
      if (teamParts.length >= 2) {
        homeTeam = teamParts[0];
        awayTeam = teamParts[1];
      }

      // Extract System Pick & Status Note
      let systemPickText = '';
      let statusNote = '';

      if (systemPart.includes('My Pick:')) {
        const pickSplit = systemPart.split(/🔴\s*My Pick:|My Pick:/i);
        systemPickText = pickSplit[1]?.trim() || '';
        systemPart = pickSplit[0]?.trim() || '';
      }

      // Look for parenthesized status notes e.g. "(Completed / Invalid)", "(Scheduled Aug 29)"
      const statusMatch = line.match(/\(([^)]+)\)/);
      if (statusMatch) {
        statusNote = statusMatch[1].trim();
      }

      // Look ahead for 🟡 My Prediction line
      let userPredictionText = '';
      if (i + 1 < lines.length && lines[i + 1].includes('🟡')) {
        const userLine = lines[i + 1];
        userPredictionText = userLine.replace(/^[🟡\s]*(My Prediction:)?/i, '').trim();
        i++; // advance past user prediction line
      }

      // Parse parsed sub-legs
      const userLegs = parsePredictionPillComponents(userPredictionText);
      const aiLegs = parsePredictionPillComponents(systemPart.replace(/^[🟢🔴\s]+/, ''));

      // Check divergence
      const divergentMarkets: string[] = [];
      if (userLegs.btts && aiLegs.btts && userLegs.btts !== aiLegs.btts) {
        divergentMarkets.push('BTTS');
      }
      if (userLegs.goals && aiLegs.goals && userLegs.goals !== aiLegs.goals) {
        divergentMarkets.push('Goals');
      }
      if (userLegs.winner && aiLegs.winner) {
        const normUserW = normalizeTeamName(userLegs.winner);
        const normAiW = normalizeTeamName(aiLegs.winner);
        if (normUserW !== normAiW && !normAiW.includes(normUserW) && !normUserW.includes(normAiW)) {
          divergentMarkets.push('Winner');
        }
      }

      const agreementStatus: 'full_agreement' | 'divergent' | 'partial' = 
        divergentMarkets.length === 0 ? 'full_agreement' : (divergentMarkets.length >= 2 ? 'divergent' : 'partial');

      // Estimate combined odds
      let estimatedOdds = 1.45;
      if (userLegs.btts === 'BTTS Yes') estimatedOdds *= 1.68;
      if (userLegs.btts === 'BTTS No') estimatedOdds *= 1.95;
      if (userLegs.goals === 'Over 2.5') estimatedOdds *= 1.62;
      if (userLegs.goals === 'Under 2.5') estimatedOdds *= 1.85;
      if (userLegs.goals === 'Under 3.5') estimatedOdds *= 1.35;
      if (userLegs.doubleChance) estimatedOdds *= 1.28;
      if (userLegs.winner && !userLegs.winner.toLowerCase().includes('draw')) estimatedOdds *= 1.45;

      const normHome = normalizeTeamName(homeTeam);
      const normAway = normalizeTeamName(awayTeam);
      const matchKey = `${normHome}_vs_${normAway}`;
      const id = `user-pred-${matchKey}-${results.length + 1}`;

      results.push({
        id,
        homeTeam,
        awayTeam,
        matchKey,
        systemMark,
        systemAnalysisText: systemPart,
        systemPickText,
        statusNote,
        userPredictionText,
        userBtts: userLegs.btts,
        userWinner: userLegs.winner,
        userGoals: userLegs.goals,
        userDoubleChance: userLegs.doubleChance,
        aiBtts: aiLegs.btts,
        aiWinner: aiLegs.winner,
        aiGoals: aiLegs.goals,
        aiDoubleChance: aiLegs.doubleChance,
        agreementStatus,
        divergentMarkets,
        estimatedOdds: parseFloat(estimatedOdds.toFixed(2))
      });
    }
  }

  return results;
}

/**
 * Formats a list of user predictions back into the user's canonical 🟢/🔴/🟡 format
 */
export function formatPredictionsToCanonicalText(predictions: UserMatchPrediction[]): string {
  return predictions.map(p => {
    const statusStr = p.statusNote ? ` (${p.statusNote})` : '';
    const pickStr = p.systemPickText ? ` 🔴 My Pick: ${p.systemPickText}` : '';
    const systemLine = `${p.homeTeam} – ${p.awayTeam} — ${p.systemMark} ${p.systemAnalysisText.replace(/^[🟢🔴\s]+/, '')}${statusStr}${pickStr}`;
    const userLine = `🟡 My Prediction: ${p.userPredictionText}`;
    return `${systemLine}\n${userLine}`;
  }).join('\n');
}
