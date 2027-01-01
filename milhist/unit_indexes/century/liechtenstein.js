"use strict";
(()=>{
  const {R,G}=window.Century;
  const history=[["Liechtenstein National Police · History of the Security Corps","https://www.landespolizei.li/en/about-us/history"],["National Police · Historical overview","https://www.landespolizei.li/application/files/7717/4885/7974/Imagebroschure_Englisch_Mai_2025.pdf#page=11"]];
  const roll=(title,note,rows)=>({kind:"police",level:"co",short:"FL",title,note,roll:rows});
  R("security",1933,"SK","Princely Liechtenstein Security Corps","police","list","Government building · Vaduz",
    "The principality established a civilian Security Corps in 1932. The first seven officers took up their posts in Vaduz the following year.",history,[
      G("Original complement",[roll("Sicherheitskorps","Seven officers began service in 1933.",[["Police officers",7]])])
    ]);
  R("security",1937,"SK","Security Corps · auxiliary service","police","list","Vaduz",
    "Nineteen auxiliary officers joined the small professional corps four years after it began work.",history,[
      G("Police personnel",[roll("Regular and auxiliary officers","The two rows distinguish the original complement and the auxiliary intake.",[["Original complement",7],["Auxiliary intake",19]])])
    ]);
  const departments=["police|list|A|Administration","police|list|I|Investigations","police|list|T|Traffic"];
  R("police",1964,"SK","Security Corps · departmental structure","police","list","Vaduz",
    "The reorganisation divided policing between three departments. Each symbol represents a department.",history,[
      G("Functional organisation",[roll("Three departments","The markers show functions without estimating the number of personnel.",[["Administration",1,"marker"],["Investigations",1,"marker"],["Traffic",1,"marker"]])]),
      G("Departments",departments)
    ],"1964 reorganisation");
  R("police",1989,"SK","Security Corps · rapid response","police","list","Vaduz",
    "Police grenadiers formed a new rapid-response unit in 1989. The three departments continued to provide routine policing.",history,[
      G("Departments",departments),G("Specialist service",["police|list|G|Police grenadiers|Rapid-response unit"])
    ]);
  R("police",2000,"LP","National Police · criminal investigations","police","list","Vaduz",
    "The National Police completed its internal reorganisation in 1998. In 2000 it created a unit within Criminal Investigation to handle economic and organised crime.",history,[
      G("Criminal Investigation Division",["police|list|W|Economic and organised crime unit"])
    ]);
})();
