"use strict";
(()=>{
  const {R,G}=window.Century;
  const militia=["Compagnia Uniformata delle Milizie · official history","https://miliziauniformata.com/"];
  const council=["Guardia del Consiglio Grande e Generale · register of commanders","https://guardiadelconsiglio.sm/index.php/i-nostri-comandanti/"];
  const fortress=["Government of San Marino · Guardia di Rocca chronology","https://www.gov.sm/pub1/GovSM/guardiadirocca/"];
  const regulations=["Nucleo Uniformato · legislation of 1972, 1987, 1992 and 1997","https://it.wikipedia.org/wiki/Guardia_di_Rocca_Nucleo_Uniformato"];
  const police=["Corpo della Gendarmeria · service history","https://www.gendarmeria.sm/on-line/home/presentazione/cenni-storici.html"];
  const bigi=["Identità Sammarinese 2018 · Federico Bigi, pp. 44–46","https://www.dantealighierirsm.org/wp-content/uploads/2023/07/Identita_Sammarinese_2018.pdf#page=46"];
  const roles=["San Marino · military corps report to the OSCE, section 2.3","https://www.osce.org/sites/default/files/f/documents/1/f/289801.pdf#page=12"];
  const volunteers=note=>"guards|co|UM|Compagnia Uniformata delle Milizie|"+note;
  const escort=name=>"guards|list|GC|Guardia del Consiglio Grande e Generale|"+name;
  const rocca=note=>"guards|list|GR|Guardia di Rocca · Nucleo Uniformato|"+note;
  const gendarmes=note=>"command|list|G|Corpo della Gendarmeria|"+note;

  R("early",1900,"SM","Militia and civic guards","guards","list","San Marino · Palazzo Pubblico and Guaita",
    "The volunteer militia and Council Guard served the republic’s civil institutions. The fortress guard still had its uniformed detail, whose duties included watching the prison and supplying sentries.",[militia,council,fortress,police],[
    G("Civic service",[volunteers("Volunteer militia company"),escort("General Domenico Fattori · 1882–1902")],"guards"),
    G("Security",["guards|list|GR|Guardia di Rocca · Squadra Uniformata|Fortress and prisoner guard",gendarmes("Public security")],"command")
  ],"1900");

  R("early",1917,"SM","Wartime medical service and home guards","guards","list","San Marino and the Italian front",
    "The neutral republic established a field hospital for the wounded on the Italian front. In San Marino the uniformed fortress detail disbanded, leaving a small party in civilian clothes to fire ceremonial salutes.",[
    council,fortress,militia,["San Marino education portal · Amedeo Kraus and the 1917 field hospital","https://www.educazione.sm/on-line/home/docenti/risorse-per-la-didattica/documento41055616.html#page=19"],
    ["Italian Ministry of Defence · foreign volunteers and San Marino’s hospital","https://www.difesa.it/assets/allegati/37734/64_atti_2018_.pdf#page=231"]
  ],[
    G("Home service",[volunteers("Uniformed volunteer militia"),escort("General Pasquale Busignani"),"art|list|GR|Guardia di Rocca · saluting detail|Civilian dress"],"guards"),
    G("Medical mission in Italy",["medical|list|OS|Ospedale da Guerra della Repubblica di San Marino|Director Amedeo Kraus · capacity grew from 50 to 125 beds"],"medical")
  ],"1917");

  R("early",1921,"SM","Gendarmerie agreement with Italy","command","list","San Marino",
    "From 1921 through 1936 Italy seconded rotating personnel from the Royal Carabinieri legion at Ancona to staff San Marino’s Gendarmerie. The Council Guard and volunteer militia remained separate local bodies.",[police,council,militia],[
    G("Local corps",[volunteers("Uniformed volunteer company"),escort("General Gaetano Belloni")],"guards"),
    G("Police service",[gendarmes("Personnel seconded from Ancona")],"command")
  ],"1921");

  R("early",1940,"SM","Militia and Council Guard","guards","list","San Marino",
    "Federico Bigi joined the Uniformed Militia Company as a lieutenant in 1940. He subsequently became liaison officer to the belligerent commands and then commanded the border militia.",[bigi,council],[
    G("Volunteer corps",[volunteers("Lieutenant Federico Bigi joined in 1940"),escort("Colonel Sebastiano Braschi")],"guards")
  ],"1940");

  R("early",1944,"SM","Border militia and government liaison","guards","list","San Marino · frontier and government palace",
    "In June Federico Bigi took command of the border militia while retaining his government liaison duties. San Marino’s own security units are shown separately from the foreign armies that crossed its territory.",[bigi,council,militia],[
    G("Frontier service",["guards|list|MC|Milizia Confinaria|Commanded by Federico Bigi","command|list|L|Government liaison officer|Bigi · concurrent appointment, 1943–1945"],"guards"),
    G("Civic corps",[volunteers("Volunteer company"),escort("General Onofrio Fattori")],"guards")
  ],"June 1944");

  R("republic",1959,"SM","Restoration of the uniformed Fortress Guard","guards","list","San Marino",
    "The uniformed Fortress Guard returned after a lapse of more than forty years. Its professional personnel took up frontier and sentry duties. A separate volunteer company continued to serve the republic.",[fortress,regulations,council,militia],[
    G("Volunteer corps",[volunteers("Civic and ceremonial service"),escort("Captain Giovanni Lonfernini")],"guards"),
    G("Reconstituted professional detail",[rocca("Frontier watch and sentries")],"guards")
  ],"1959");

  R("republic",1972,"SM","Frontier watch and palace sentries","command","list","San Marino · Palazzo Pubblico and borders",
    "The first specific regulations for the uniformed Fortress Guard covered sentries at the palace and borders and assistance to the Gendarmerie. The latter drew personnel from the Bologna Carabinieri legion under the 1962–1984 arrangement.",[fortress,police,council,militia],[
    G("Professional services",[rocca("Law 11 of 17 March 1972"),gendarmes("Personnel seconded from Bologna")],"command"),
    G("Volunteer corps",[volunteers("Uniformed volunteer company"),escort("Captain Pilade Casali")],"guards")
  ],"17 March 1972");

  R("republic",1989,"GR","Guardia di Rocca · saluting guns","art","list","San Marino",
    "Switzerland supplied two Krupp 75 mm Model 1903 field guns for ceremonial salutes. The artillery company used them until 2014. The uniformed guard had a separate police and frontier role.",[
    ["GiornaleSM · the two Swiss guns and their replacement","https://giornalesm.com/san-marino-la-guardia-di-rocca-prende-in-consegna-due-cannoni/"],
    ["Compagnia di Artiglieria · equipment history","https://it.wikipedia.org/wiki/Guardia_di_Rocca_Compagnia_di_Artiglieria"],regulations
  ],[
    G("Ceremonial artillery",["art|co|AR|Compagnia di Artiglieria|Two Krupp 75 mm Model 1903 field guns"],"art"),
    G("Uniformed service",[rocca("Border, palace and police duties under the 1987 regulations")],"guards")
  ],"1989");

  R("republic",1997,"SM","Military corps and public security","command","list","Republic of San Marino",
    "Law 99 expanded the uniformed Fortress Guard’s responsibilities to include customs and financial enforcement, crime prevention and disaster assistance. Volunteer units continued to provide honours and support the republic’s civil authorities.",[
    regulations,police,roles,council,["Foreign Affairs · military commands","https://www.gov.sm/pub1/EsteriSM/en/Corpi-Militari/Corpi-militari.html"]
  ],[
    G("Volunteer corps and military music",[volunteers("Ceremonial service and assistance to civil authorities"),escort("Captain Francesco Giovagnoli"),"guards|list|BM|Banda Militare|Military band","art|list|AR|Guardia di Rocca · Compagnia di Artiglieria|Ceremonial salutes"],"guards"),
    G("Professional services",[rocca("Frontier, judicial police and customs duties"),gendarmes("Public order and criminal investigation")],"command")
  ],"5 September 1997");
})();
