"use strict";
// October 26 reorganization in Tessin, vol. 4, PDF p. 108.
(() => {
  const {models}=DE41Models;
  const carriage='<path d="M1 104H23L116 70 135 58 182 67 191 84H133L42 109 30 117H8ZM59 106H223V114H59ZM123 53L156 45 181 57V78H115Z"/><circle cx="159" cy="91" r="27"/><circle cx="124" cy="92" r="24"/>';
  DE41Kit.kanone17=[374,120,carriage+'<path d="M91 52L119 41 132 43 218 26 220 42 125 64 102 71ZM131 50L369 0 373 12 143 65Z"/>'];
  DE41Kit.moerser21=[271,120,carriage+'<path d="M93 56L116 40 139 43 209 16 214 34 126 74H106ZM124 43L259 0 269 19 138 65Z"/>'];
  for(const [key,weapon] of [["kanone17","17 cm guns"],["moerser21","21 cm heavy howitzers"]]){
    models[key]={note:"Three "+weapon+" per battery. Draft vehicles and crews illustrate the firing sections.",
      groups:[{name:"Battery headquarters",kit:{radio:1,car:1},men:5},
        ...[1,2,3].map(i=>({name:"Gun section "+i,kit:{[key]:1,tractor:1},men:10}))]};
  }
  models.assault741={note:"Battery 741 had ten assault guns. The platoon distribution illustrates that allowance.",
    groups:[{name:"Battery headquarters",kit:{stug:1},men:4},...[1,2,3].map(i=>({name:"Assault gun platoon "+i,kit:{stug:3},men:12}))]};
  const sp=["wespe43","wespe43","hummel43"];
  const light=Array(3).fill("motorLight"),mixed=["motorHeavy","motorHeavy","motorLong"];
  const guns={wespe43:"105 mm SP",hummel43:"150 mm SP",motorLight:"105 mm",motorHeavy:"150 mm",motorLong:"100 mm",kanone17:"170 mm",moerser21:"210 mm"};
  window.DEArtillery43=({d,add,ord,many,row,cols,column,icon,diagramFor,headquarters,main})=>{
    function regiment(n,bns){
      const label="Artillery Regiment "+n;
      const body=many(3,(i,r)=>{
        const code=r+"/"+n,title="Artillery Battalion "+code,co=diagramFor(title,code);
        const batteries=bns[i-1].map((model,j)=>{
          const id=(i-1)*3+j+1;
          return co(model,ord(id)+" Battery · "+guns[model],id,"arty");
        }).join("");
        return column(title,label,"arty",r,n,headquarters(co,"staffBattery")+batteries);
      });
      add("reg-"+n,"Regt "+n,label,"Artillerie-Regiment "+n,cols(body)+
        row("Regimental troops",diagramFor(label,n)("artyHQ","Regimental HQ","HQ","hq","")),icon(label,"arty",n,18,3));
    }
    regiment(88,[sp,light,mixed]);
    regiment(288,[light,mixed,Array(3).fill("kanone17")]);
    regiment(388,[light,mixed,Array(3).fill("moerser21")]);
    const battalion=(role,n,kind,entries)=>{
      const name=role+" Battalion "+n,co=diagramFor(name,n);
      return column(name,d.german,kind,n,18,headquarters(co,"staffGroup")+
        entries.map(([key,label],j)=>co(key,label,j+1,kind)).join(""));
    };
    add("support","Support","Divisional troops","Artillery support and communications",cols(
      battalion("Army Flak",280,"flak",[["flakHeavy","1st Heavy Battery"],["flakHeavy","2nd Heavy Battery"],["flakLight","3rd Light Battery"],["flakLight","4th Light Battery"]])+
      battalion("Observation",4,"arty",[["observer","Sound Ranging Battery"],["observer","Flash Spotting Battery"]])+
      battalion("Signals",88,"signals",[["wire","Telephone Company"],["radio","Radio Company"]])+
      battalion("Artillery Replacement",88,"arty",[["motorLight","Light Battery"],["motorHeavy","Heavy Battery"]]))+
      row("Independent batteries",main("assault741","Assault Gun Battery 741",741,"arty")+main("observer","Fire Direction Battery 18",18,"arty")));
    add("command","Division HQ","Division headquarters and services",d.german,
      row("Command and supply",main("hq","Division HQ","HQ","hq","")+main("unitHQ","Supply Troops 88",88,"supply","")));
  };
})();
