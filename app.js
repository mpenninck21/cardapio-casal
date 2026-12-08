const meals = [
  {
    "id": 0,
    "cat": "Café",
    "name": "Iogurte, banana e aveia",
    "matheus": {
      "portion": "250 ml iogurte zero + banana 100 g + aveia 40 g + chia 10 g",
      "kcal": 365,
      "protein": 13
    },
    "larissa": {
      "portion": "200 ml iogurte zero + banana 100 g + 2 fatias pão + requeijão 15 g",
      "kcal": 350,
      "protein": 12
    }
  },
  {
    "id": 1,
    "cat": "Café",
    "name": "Pão com ovos",
    "matheus": {
      "portion": "1 pão francês + 2 ovos + margarina 5 g + iogurte 200 ml",
      "kcal": 380,
      "protein": 23
    },
    "larissa": {
      "portion": "1 pão francês + 1 ovo + margarina 5 g + leite 200 ml + Nescau 15 g",
      "kcal": 400,
      "protein": 17
    }
  },
  {
    "id": 2,
    "cat": "Café",
    "name": "Pão com frango",
    "matheus": {
      "portion": "1 pão francês + frango 80 g + requeijão 20 g + laranja-lima 150 g",
      "kcal": 370,
      "protein": 31
    },
    "larissa": {
      "portion": "1 pão francês + frango 50 g + requeijão 15 g + leite 200 ml + Nescau 15 g",
      "kcal": 400,
      "protein": 26
    }
  },
  {
    "id": 3,
    "cat": "Café",
    "name": "Vitamina e pão",
    "matheus": {
      "portion": "leite 200 ml + banana 100 g + aveia 30 g + chia 10 g + 1 fatia pão",
      "kcal": 410,
      "protein": 15
    },
    "larissa": {
      "portion": "pão na chapa (1 pão + margarina 5 g) + leite 200 ml + Nescau 15 g + banana 100 g",
      "kcal": 410,
      "protein": 12
    }
  },
  {
    "id": 4,
    "cat": "Almoço",
    "name": "Arroz, feijão e frango",
    "matheus": {
      "portion": "arroz 150 g + feijão 100 g + frango 150 g + salada 100 g + óleo 5 g",
      "kcal": 590,
      "protein": 56
    },
    "larissa": {
      "portion": "arroz 150 g + feijão 100 g + frango 100 g + salada 100 g + óleo 5 g",
      "kcal": 510,
      "protein": 40
    }
  },
  {
    "id": 5,
    "cat": "Almoço",
    "name": "Bife acebolado",
    "matheus": {
      "portion": "arroz 150 g + feijão 100 g + bife magro 130 g + salada 100 g + óleo 5 g",
      "kcal": 610,
      "protein": 47
    },
    "larissa": {
      "portion": "arroz 140 g + feijão 100 g + bife 100 g + salada 100 g + óleo 5 g",
      "kcal": 540,
      "protein": 38
    }
  },
  {
    "id": 6,
    "cat": "Almoço",
    "name": "Estrogonofe de frango",
    "matheus": {
      "portion": "estrogonofe 230 g + arroz 150 g + batata palha 10 g + salada 100 g",
      "kcal": 590,
      "protein": 40
    },
    "larissa": {
      "portion": "estrogonofe 180 g + arroz 140 g + batata palha 10 g + salada 100 g",
      "kcal": 500,
      "protein": 32
    }
  },
  {
    "id": 7,
    "cat": "Almoço",
    "name": "Sobrecoxa assada",
    "matheus": {
      "portion": "sobrecoxa sem pele/ossos 150 g + arroz 140 g + feijão 100 g + salada 100 g + óleo 5 g",
      "kcal": 630,
      "protein": 49
    },
    "larissa": {
      "portion": "sobrecoxa sem pele/ossos 100 g + arroz 140 g + feijão 100 g + salada 100 g + óleo 5 g",
      "kcal": 520,
      "protein": 35
    }
  },
  {
    "id": 8,
    "cat": "Lanche",
    "name": "Sanduíche natural",
    "matheus": {
      "portion": "2 fatias pão + frango 100 g + requeijão 25 g + cenoura 20 g + goiaba 100 g",
      "kcal": 410,
      "protein": 38
    },
    "larissa": {
      "portion": "2 fatias pão + frango 60 g + requeijão 20 g + cenoura 20 g + goiaba 100 g",
      "kcal": 330,
      "protein": 25
    }
  },
  {
    "id": 9,
    "cat": "Lanche",
    "name": "Iogurte, fruta e ovos",
    "matheus": {
      "portion": "iogurte zero 250 ml + banana 100 g + chia 10 g + 2 ovos cozidos",
      "kcal": 390,
      "protein": 23
    },
    "larissa": {
      "portion": "iogurte 200 ml + banana 100 g + 1 ovo + 1 fatia pão",
      "kcal": 320,
      "protein": 15
    }
  },
  {
    "id": 10,
    "cat": "Lanche",
    "name": "Pão com carne",
    "matheus": {
      "portion": "1 pão francês + carne desfiada magra 100 g + tomate + laranja-lima 150 g",
      "kcal": 420,
      "protein": 32
    },
    "larissa": {
      "portion": "1 pão francês + carne desfiada 70 g + tomate + laranja-lima 150 g",
      "kcal": 350,
      "protein": 24
    }
  },
  {
    "id": 11,
    "cat": "Lanche",
    "name": "Pão com ovo e fruta",
    "matheus": {
      "portion": "1 pão francês + 2 ovos + margarina 5 g + goiaba 100 g",
      "kcal": 370,
      "protein": 19
    },
    "larissa": {
      "portion": "1 pão francês + 1 ovo + margarina 5 g + goiaba 100 g",
      "kcal": 300,
      "protein": 13
    }
  },
  {
    "id": 12,
    "cat": "Jantar",
    "name": "Carne moída e purê",
    "matheus": {
      "portion": "carne moída magra 150 g + purê 220 g + legumes 100 g",
      "kcal": 580,
      "protein": 44
    },
    "larissa": {
      "portion": "carne moída 100 g + purê 220 g + legumes 100 g",
      "kcal": 460,
      "protein": 31
    }
  },
  {
    "id": 13,
    "cat": "Jantar",
    "name": "Carne de panela",
    "matheus": {
      "portion": "carne magra 140 g + batata 150 g + arroz 120 g + legumes 100 g",
      "kcal": 600,
      "protein": 44
    },
    "larissa": {
      "portion": "carne 100 g + batata 150 g + arroz 100 g + legumes 100 g",
      "kcal": 480,
      "protein": 32
    }
  },
  {
    "id": 14,
    "cat": "Jantar",
    "name": "Macarrão à bolonhesa",
    "matheus": {
      "portion": "macarrão 160 g + carne moída magra 130 g + molho 100 g + salada",
      "kcal": 590,
      "protein": 43
    },
    "larissa": {
      "portion": "macarrão 150 g + carne moída 100 g + molho 100 g + salada",
      "kcal": 510,
      "protein": 34
    }
  },
  {
    "id": 15,
    "cat": "Jantar",
    "name": "Frango com batata",
    "matheus": {
      "portion": "frango 150 g + batata air fryer 250 g + óleo 5 g + feijão 80 g + salada",
      "kcal": 590,
      "protein": 54
    },
    "larissa": {
      "portion": "frango 100 g + batata 230 g + óleo 5 g + feijão 80 g + salada",
      "kcal": 490,
      "protein": 37
    }
  },
  {
    "id": 16,
    "cat": "Extra",
    "name": "Brownie",
    "matheus": {
      "portion": "40 g brownie",
      "kcal": 180,
      "protein": 2
    },
    "larissa": {
      "portion": "40 g brownie",
      "kcal": 180,
      "protein": 2
    }
  },
  {
    "id": 17,
    "cat": "Extra",
    "name": "Fruta e iogurte",
    "matheus": {
      "portion": "goiaba 100 g + iogurte zero 250 ml",
      "kcal": 165,
      "protein": 9
    },
    "larissa": {
      "portion": "banana 100 g + iogurte 200 ml",
      "kcal": 180,
      "protein": 7
    }
  },
  {
    "id": 18,
    "cat": "Extra",
    "name": "Chocolate e fruta",
    "matheus": {
      "portion": "chocolate 20 g + banana 100 g",
      "kcal": 200,
      "protein": 2
    },
    "larissa": {
      "portion": "chocolate 20 g + banana 100 g",
      "kcal": 200,
      "protein": 2
    }
  },
  {
    "id": 19,
    "cat": "Extra",
    "name": "Sem extra",
    "matheus": {
      "portion": "—",
      "kcal": 0,
      "protein": 0
    },
    "larissa": {
      "portion": "—",
      "kcal": 0,
      "protein": 0
    }
  }
];
const profiles={matheus:{cal:2000,pro:150,goal:'Perda de gordura',tip:'Matheus: priorize aveia, chia hidratada, feijão, frutas inteiras e carnes magras. Prefira margarina cremosa com pouca gordura saturada.'},larissa:{cal:1800,pro:90,goal:'Recomposição corporal',tip:'Larissa: foco em ganhar força e musculatura, não em perder peso. O Nescau diário está incluído em três cafés da manhã; na opção de iogurte, marque o adicional abaixo se tomar.'}};
const sections=[['Café','Café da manhã'],['Almoço','Almoço'],['Lanche','Lanche'],['Jantar','Jantar'],['Extra','Extras e sobremesas']];
let person='matheus',state={matheus:{},larissa:{}};try{const saved=JSON.parse(localStorage.getItem('amesa-v1'));if(saved&&saved.matheus&&saved.larissa)state=saved;}catch(e){}
const $=id=>document.getElementById(id);const fmt=n=>n.toLocaleString('pt-BR');
function save(){try{localStorage.setItem('amesa-v1',JSON.stringify(state));}catch(e){}}
function choices(cat){return meals.filter(m=>m.cat===cat||((cat==='Almoço'||cat==='Jantar')&&(m.cat==='Almoço'||m.cat==='Jantar'))).sort((a,b)=>(a.cat===cat?0:1)-(b.cat===cat?0:1));}
function render(){const p=profiles[person],selected=state[person];document.querySelectorAll('[data-person]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.person===person)));$('goal').textContent=p.goal;$('personalTip').textContent=p.tip;const menu=$('menu');menu.replaceChildren();for(const [cat,label] of sections){const section=document.createElement('section');section.className='meal-section';const head=document.createElement('div');head.className='section-head';const h=document.createElement('h3');h.textContent=label;const hint=document.createElement('span');hint.textContent=selected[cat]!==undefined?'1 selecionada':'Escolha uma opção';head.append(h,hint);const cards=document.createElement('div');cards.className='cards';for(const m of choices(cat)){const d=m[person],btn=document.createElement('button');btn.type='button';btn.className='meal';btn.setAttribute('aria-pressed',String(selected[cat]===m.id));btn.innerHTML='<span class="meal-top"><span>OPÇÃO '+String(choices(cat).indexOf(m)+1).padStart(2,'0')+'</span><span class="circle" aria-hidden="true">'+(selected[cat]===m.id?'✓':'')+'</span></span><b></b><span class="portion"></span><span class="nutrition"></span>';btn.querySelector('b').textContent=m.name;btn.querySelector('.portion').textContent=d.portion;btn.querySelector('.nutrition').textContent=`${d.kcal} kcal · ${d.protein} g proteína`;btn.addEventListener('click',()=>{if(selected[cat]===m.id)delete selected[cat];else selected[cat]=m.id;save();render();const updated=cards;const next=[...menu.querySelectorAll('.meal-section')][sections.findIndex(s=>s[0]===cat)].querySelectorAll('.meal')[choices(cat).indexOf(m)];next?.focus({preventScroll:true});});cards.append(btn);}section.append(head,cards);menu.append(section);if(cat==='Café'&&person==='larissa'&&selected.Café===0){const extra=document.createElement('label');extra.style.display='block';extra.style.marginTop='12px';const check=document.createElement('input');check.type='checkbox';check.checked=!!selected.nescau;check.onchange=()=>{selected.nescau=check.checked;save();totals();};extra.append(check,document.createTextNode(' Acrescentar Nescau com leite (145 kcal, cerca de 7 g de proteína)'));section.append(extra);}}totals();}
function totals(){const p=profiles[person],s=state[person];let cal=0,pro=0,count=0;for(const [cat] of sections){const m=meals.find(m=>m.id===s[cat]);if(m){cal+=m[person].kcal;pro+=m[person].protein;count++;}}if(person==='larissa'&&s.Café===0&&s.nescau){cal+=145;pro+=7;}$('calories').textContent=fmt(cal)+' kcal';$('protein').textContent=fmt(pro)+' g';$('calGoal').textContent='Referência: '+fmt(p.cal)+' kcal';$('proGoal').textContent='Referência: '+p.pro+' g';$('calBar').style.width=Math.min(100,cal/p.cal*100)+'%';$('proBar').style.width=Math.min(100,pro/p.pro*100)+'%';$('count').textContent=count+' / 5';$('difference').textContent=count===0?'Escolha suas refeições':cal===p.cal?'Na referência calórica':`${fmt(Math.abs(p.cal-cal))} kcal ${cal<p.cal?'abaixo':'acima'} da referência`;$('live').textContent=`${cal} calorias, ${pro} gramas de proteína, ${count} refeições escolhidas.`;}
document.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>{person=b.dataset.person;render();});$('reset').onclick=()=>{state[person]={};save();render();};render();
