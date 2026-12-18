"use strict";
const IPU={2025:"https://data.ipu.org/women-ranking/?date_month=1&date_year=2025",2026:"https://data.ipu.org/women-ranking/?date_month=1&date_year=2026"};
const places=[
 ["RWA","Rwanda","Rwanda","east","Chamber of Deputies","Chambre des députés",[51,80,63.8],[51,80,63.8]],
 ["ZAF","South Africa","Afrique du Sud","south","National Assembly","Assemblée nationale",[174,390,44.6],[179,400,44.8]],
 ["NAM","Namibia","Namibie","south","National Assembly","Assemblée nationale",[39,96,40.6],[44,104,42.3]],
 ["SEN","Senegal","Sénégal","west","National Assembly","Assemblée nationale",[68,165,41.2],[68,165,41.2]],
 ["GHA","Ghana","Ghana","west","Parliament","Parlement",[40,275,14.6],[40,276,14.5]],
 ["DZA","Algeria","Algérie","north","National People’s Assembly","Assemblée populaire nationale",[32,407,7.9],[32,407,7.9]],
 ["NGA","Nigeria","Nigéria","west","House of Representatives","Chambre des représentants",[14,360,3.9],[15,356,4.2]]
];
const samples=[
 ["fiction-a","Demo jurisdiction A","Territoire fictif A","demo","Fictional candidate list","Liste fictive de candidatures",[31,100,31]],
 ["fiction-b","Demo jurisdiction B","Territoire fictif B","demo","Fictional candidate list","Liste fictive de candidatures",[19,50,38]],
 ["fiction-c","Demo jurisdiction C","Territoire fictif C","demo","Fictional candidate list","Liste fictive de candidatures",[6,50,12]]
];
const reports=[
 ["Algeria","Algérie",2026,"north","parliament","A legislative election and a new milestone for the Assembly’s leadership.","Une élection législative et une nouvelle étape pour la direction de l’Assemblée.","2026-elections-monitoring/12427-algeria-parliamentary-elections-2026"],
 ["Senegal","Sénégal",2024,"west","parliament","Representation after the November parliamentary election, in the context of the parity law.","La représentation après les législatives de novembre, dans le contexte de la loi sur la parité.","2024-elections-monitoring/12398-senegal-parliamentary-election-2024"],
 ["Rwanda","Rwanda",2024,"east","both","Presidential and parliamentary elections, with separate results for the two chambers.","Élections présidentielle et législatives, avec des résultats distincts pour les deux chambres.","2024-elections-monitoring/12393-rwanda-presidential-and-parliamentary-elections-2024"],
 ["South Africa","Afrique du Sud",2024,"south","parliament","The 2024 election and representation in the National Assembly and the upper house.","Les élections de 2024 et la représentation à l’Assemblée nationale et à la chambre haute.","2024-elections-monitoring/12387-the-republic-of-south-africa-parliamentary-elections-2024"],
 ["Senegal","Sénégal",2024,"west","president","The presidential election and the history of women running for the presidency.","L’élection présidentielle et l’histoire des candidatures féminines à la présidence.","2024-elections-monitoring/12335-senegal-presidential-election-2023"],
 ["Senegal","Sénégal",2022,"west","parliament","A historical briefing on the July 2022 legislative election and representation.","Une analyse des législatives de juillet 2022 et de la représentation.","2022-elections-monitoring/12043-senegal-parliamentary-elections-2022"]
];
const reportBase="https://www.mewc.org/index.php/tools/political-participation-a-election-monitroing/";
