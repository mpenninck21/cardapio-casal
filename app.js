
const meals = [
    {
        id: 0,
        cat: "Café",
        name: "Iogurte, banana e aveia",
        matheus: {
            portion: "250 ml iogurte zero + banana 100 g + aveia 40 g + chia 10 g",
            kcal: 365,
            protein: 13
        },
        larissa: {
            name: "Iogurte, banana e pão",
            portion: "150 ml de iogurte zero + banana 80 g + 1 fatia de pão de forma + requeijão 15 g",
            kcal: 240,
            protein: 9
        }
    },
    {
        id: 1,
        cat: "Café",
        name: "Pão com ovos",
        matheus: {
            portion: "1 pão francês + 2 ovos + margarina 5 g + iogurte 200 ml",
            kcal: 380,
            protein: 23
        },
        larissa: {
            portion: "1 pão francês + 1 ovo + margarina 5 g + leite 200 ml + Nescau 15 g",
            kcal: 390,
            protein: 17,
            nescau: true
        }
    },
    {
        id: 2,
        cat: "Café",
        name: "Pão com frango",
        matheus: {
            portion: "1 pão francês + frango 80 g + requeijão 20 g + laranja-lima 150 g",
            kcal: 370,
            protein: 31
        },
        larissa: null
    },
    {
        id: 3,
        cat: "Café",
        name: "Vitamina e pão",
        matheus: {
            portion: "Leite 200 ml + banana 100 g + aveia 30 g + chia 10 g + 1 fatia de pão",
            kcal: 410,
            protein: 15
        },
        larissa: {
            name: "Pão na chapa, banana e Nescau",
            portion: "1 pão francês na chapa + margarina 5 g + leite 200 ml + Nescau 15 g + banana 80 g",
            kcal: 390,
            protein: 12,
            nescau: true
        }
    },
    {
        id: 4,
        cat: "Almoço",
        name: "Arroz, feijão e frango grelhado",
        matheus: {
            portion: "Arroz 150 g + feijão 100 g + peito de frango grelhado 150 g + salada 100 g + óleo 5 g",
            kcal: 590,
            protein: 56
        },
        larissa: {
            portion: "Arroz 150 g + feijão 100 g + peito de frango grelhado 100 g + salada 100 g + óleo 5 g",
            kcal: 510,
            protein: 40
        },
        note: "Filé temperado com alho, limão e páprica, dourado na frigideira com pouco óleo."
    },
    {
        id: 5,
        cat: "Almoço",
        name: "Bife acebolado",
        matheus: {
            portion: "Arroz 150 g + feijão 100 g + bife magro 130 g + salada 100 g + óleo 5 g",
            kcal: 610,
            protein: 47
        },
        larissa: {
            portion: "Arroz 140 g + feijão 100 g + bife 100 g + salada 100 g + óleo 5 g",
            kcal: 540,
            protein: 38
        }
    },
    {
        id: 6,
        cat: "Almoço",
        name: "Estrogonofe de frango",
        matheus: {
            portion: "Estrogonofe 230 g + arroz 150 g + batata palha 10 g + salada 100 g",
            kcal: 590,
            protein: 40
        },
        larissa: {
            portion: "Estrogonofe 180 g + arroz 140 g + batata palha 10 g + salada 100 g",
            kcal: 500,
            protein: 32
        }
    },
    {
        id: 7,
        cat: "Almoço",
        name: "Sobrecoxa assada",
        matheus: {
            portion: "Sobrecoxa sem pele e ossos 150 g + arroz 140 g + feijão 100 g + salada 100 g + óleo 5 g",
            kcal: 630,
            protein: 49
        },
        larissa: {
            portion: "Sobrecoxa sem pele e ossos 100 g + arroz 140 g + feijão 100 g + salada 100 g + óleo 5 g",
            kcal: 520,
            protein: 35
        }
    },
    {
        id: 8,
        cat: "Lanche",
        name: "Sanduíche natural",
        matheus: {
            portion: "2 fatias de pão + frango 100 g + requeijão 25 g + cenoura 20 g + goiaba 100 g",
            kcal: 410,
            protein: 38
        },
        larissa: {
            portion: "2 fatias de pão + frango desfiado 60 g + requeijão 20 g + cenoura 20 g",
            kcal: 260,
            protein: 24,
            note: "Experimental: só mantenha se gostar."
        }
    },
    {
        id: 9,
        cat: "Lanche",
        name: "Iogurte, fruta e ovos",
        matheus: {
            portion: "Iogurte zero 250 ml + banana 100 g + chia 10 g + 2 ovos cozidos",
            kcal: 390,
            protein: 23
        },
        larissa: {
            portion: "Iogurte zero 150 ml + banana 80 g + 1 ovo cozido",
            kcal: 210,
            protein: 12
        }
    },
    {
        id: 10,
        cat: "Lanche",
        name: "Pão com carne",
        matheus: {
            portion: "1 pão francês + carne desfiada magra 100 g + tomate + laranja-lima 150 g",
            kcal: 420,
            protein: 32
        },
        larissa: null
    },
    {
        id: 11,
        cat: "Lanche",
        name: "Pão com ovo e fruta",
        matheus: {
            portion: "1 pão francês + 2 ovos + margarina 5 g + goiaba 100 g",
            kcal: 370,
            protein: 19
        },
        larissa: {
            portion: "1 pão francês + 1 ovo + margarina 5 g + banana 80 g",
            kcal: 300,
            protein: 12
        }
    },
    {
        id: 12,
        cat: "Jantar",
        name: "Carne moída e purê",
        matheus: {
            portion: "Carne moída magra 150 g + purê 220 g + legumes 100 g",
            kcal: 580,
            protein: 44
        },
        larissa: {
            portion: "Carne moída 100 g + purê 220 g + legumes 100 g",
            kcal: 460,
            protein: 31
        }
    },
    {
        id: 13,
        cat: "Jantar",
        name: "Carne de panela",
        matheus: {
            portion: "Carne magra 140 g + batata 150 g + arroz 120 g + legumes 100 g",
            kcal: 600,
            protein: 44
        },
        larissa: {
            portion: "Carne 100 g + batata 150 g + arroz 100 g + legumes 100 g",
            kcal: 480,
            protein: 32
        }
    },
    {
        id: 14,
        cat: "Jantar",
        name: "Macarrão à bolonhesa",
        matheus: {
            portion: "Macarrão 160 g + carne moída magra 130 g + molho 100 g + salada",
            kcal: 590,
            protein: 43
        },
        larissa: {
            portion: "Macarrão 150 g + carne moída 100 g + molho 100 g + salada",
            kcal: 510,
            protein: 34
        }
    },
    {
        id: 15,
        cat: "Jantar",
        name: "Frango com batata na air fryer",
        matheus: {
            portion: "Frango 150 g + batata 250 g + óleo 5 g + feijão 80 g + salada",
            kcal: 590,
            protein: 54
        },
        larissa: {
            portion: "Frango 100 g + batata 230 g + óleo 5 g + feijão 80 g + salada",
            kcal: 490,
            protein: 37
        },
        note: "Peito de frango em cubos ou filé dourado. A batata substitui o arroz."
    },
    {
        id: 16,
        cat: "Extra",
        name: "Brownie",
        matheus: {
            portion: "40 g de brownie",
            kcal: 180,
            protein: 2
        },
        larissa: {
            portion: "40 g de brownie",
            kcal: 180,
            protein: 2
        }
    },
    {
        id: 17,
        cat: "Extra",
        name: "Fruta e iogurte",
        matheus: {
            portion: "Goiaba 100 g + iogurte zero 250 ml",
            kcal: 165,
            protein: 9
        },
        larissa: {
            portion: "Banana 100 g + iogurte zero 200 ml",
            kcal: 180,
            protein: 7
        }
    },
    {
        id: 18,
        cat: "Extra",
        name: "Chocolate e fruta",
        matheus: {
            portion: "Chocolate 20 g + banana 100 g",
            kcal: 200,
            protein: 2
        },
        larissa: {
            portion: "Chocolate 20 g + banana 100 g",
            kcal: 200,
            protein: 2
        }
    },
    {
        id: 19,
        cat: "Extra",
        name: "Sem extra",
        matheus: {
            portion: "—",
            kcal: 0,
            protein: 0
        },
        larissa: {
            portion: "—",
            kcal: 0,
            protein: 0
        }
    },
    {
        id: 20,
        cat: "Café",
        name: "Pão de forma na chapa",
        matheus: null,
        larissa: {
            portion: "2 fatias de pão de forma + margarina 5 g + requeijão 15 g + leite 200 ml + Nescau 15 g",
            kcal: 350,
            protein: 13,
            nescau: true
        }
    },
    {
        id: 21,
        cat: "Café",
        name: "Pão na chapa, ovo e iogurte",
        matheus: null,
        larissa: {
            portion: "1 pão francês + margarina 5 g + 1 ovo + iogurte zero 150 ml",
            kcal: 320,
            protein: 15
        }
    },
    {
        id: 22,
        cat: "Lanche",
        name: "Iogurte e banana",
        matheus: null,
        larissa: {
            portion: "Iogurte zero 200 ml + banana 100 g",
            kcal: 180,
            protein: 7
        }
    },
    {
        id: 23,
        cat: "Lanche",
        name: "Pão na chapa e Nescau",
        matheus: null,
        larissa: {
            portion: "1 pão francês + margarina 5 g + requeijão 15 g + leite 200 ml + Nescau 15 g",
            kcal: 355,
            protein: 12,
            nescau: true
        }
    },
    {
        id: 24,
        cat: "Lanche",
        name: "Vitamina de banana",
        matheus: null,
        larissa: {
            portion: "Leite 200 ml + banana 100 g",
            kcal: 180,
            protein: 8
        }
    },
    {
        id: 25,
        cat: "Almoço",
        name: "Arroz, feijão e frango à milanesa",
        matheus: {
            portion: "Arroz 150 g + feijão 100 g + frango empanado 170 g + salada 100 g",
            kcal: 640,
            protein: 49
        },
        larissa: {
            portion: "Arroz 130 g + feijão 100 g + frango empanado 120 g + salada 100 g",
            kcal: 510,
            protein: 37
        },
        note: "Peito de frango empanado com ovo e farinha de rosca, preparado na air fryer com pouco óleo."
    },
    {
        id: 26,
        cat: "Extra",
        name: "Sorvete",
        matheus: {
            portion: "Sorvete 100 g",
            kcal: 200,
            protein: 3
        },
        larissa: {
            portion: "Sorvete 100 g",
            kcal: 200,
            protein: 3
        }
    }
];

// Perfis e metas nutricionais

const profiles = {
    matheus: {
        cal: 2000,
        pro: 150,
        goal: "Perda de gordura",
        tip: "Matheus: priorize aveia, chia hidratada, feijão, frutas inteiras e carnes magras. Prefira margarina cremosa com pouca gordura saturada."
    },
    larissa: {
        cal: 1800,
        pro: 90,
        goal: "Recomposição corporal",
        tip: "Larissa: foco em ganhar força e musculatura, não em perder peso. Escolha porções confortáveis e distribua a alimentação ao longo do dia. O Nescau pode ser acrescentado quando não estiver incluído nas escolhas."
    }
};

const sections = [
    ["Café", "Café da manhã"],
    ["Almoço", "Almoço"],
    ["Lanche", "Lanche"],
    ["Jantar", "Jantar"],
    ["Extra", "Extras e sobremesas"]
];

// Estado da aplicação

let person = "matheus";

let state = {
    matheus: {},
    larissa: {}
};

try {
    const saved = JSON.parse(
        localStorage.getItem("amesa-v1")
    );

    if (saved && saved.matheus && saved.larissa) {
        state = saved;
    }
} catch (error) {
    console.warn("Não foi possível recuperar as escolhas.");
}

const $ = id => document.getElementById(id);

const fmt = number => number.toLocaleString("pt-BR");

// Salvar escolhas no navegador

function save() {
    try {
        localStorage.setItem(
            "amesa-v1",
            JSON.stringify(state)
        );
    } catch (error) {
        console.warn("Não foi possível salvar as escolhas.");
    }
}

// Filtrar refeições conforme o perfil

function choices(cat) {
    return meals
        .filter(meal => {
            if (!meal[person]) return false;

            const mainMeal =
                cat === "Almoço" || cat === "Jantar";

            const compatibleMeal =
                meal.cat === "Almoço" ||
                meal.cat === "Jantar";

            return (
                meal.cat === cat ||
                (mainMeal && compatibleMeal)
            );
        })
        .sort((a, b) =>
            (a.cat === cat ? 0 : 1) -
            (b.cat === cat ? 0 : 1)
        );
}

// Verificar se o Nescau já está incluído

function includesNescau() {
    return sections.some(([cat]) => {
        const meal = meals.find(
            m => m.id === state[person][cat]
        );

        return meal?.[person]?.nescau;
    });
}

// Renderizar interface

function render() {
    const profile = profiles[person];
    const selected = state[person];

    // Remover escolhas incompatíveis com o perfil

    for (const [cat] of sections) {
        const valid = choices(cat).some(
            meal => meal.id === selected[cat]
        );

        if (!valid) {
            delete selected[cat];
        }
    }

    save();

    // Atualizar seletor de perfil

    document.querySelectorAll("[data-person]").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            String(button.dataset.person === person)
        );
    });

    $("goal").textContent = profile.goal;
    $("personalTip").textContent = profile.tip;

    const menu = $("menu");

    menu.replaceChildren();

    // Criar categorias

    for (const [cat, label] of sections) {
        const section = document.createElement("section");
        section.className = "meal-section";

        const head = document.createElement("div");
        head.className = "section-head";

        const heading = document.createElement("h3");
        heading.textContent = label;

        const hint = document.createElement("span");

        hint.textContent =
            selected[cat] !== undefined
                ? "1 selecionada"
                : "Escolha uma opção";

        head.append(heading, hint);

        const cards = document.createElement("div");
        cards.className = "cards";

        const available = choices(cat);

        // Criar cartões das refeições

        available.forEach((meal, index) => {
            const data = meal[person];

            const button = document.createElement("button");

            button.type = "button";
            button.className = "meal";

            const active = selected[cat] === meal.id;

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            button.innerHTML = `
                <span class="meal-top">
                    <span>
                        OPÇÃO ${String(index + 1).padStart(2, "0")}
                    </span>
                    <span class="circle" aria-hidden="true">
                        ${active ? "✓" : ""}
                    </span>
                </span>

                <b></b>

                <span class="portion"></span>

                <span class="nutrition"></span>
            `;

            button.querySelector("b").textContent =
                data.name || meal.name;

            button.querySelector(".portion").textContent =
                data.portion;

            // Instruções de preparo

            if (data.note || meal.note) {
                const note = document.createElement("span");

                note.className = "prep-note";

                note.textContent =
                    data.note || meal.note;

                button
                    .querySelector(".portion")
                    .after(note);
            }

            button.querySelector(".nutrition").textContent =
                `${data.kcal} kcal · ${data.protein} g proteína`;

            // Selecionar ou desmarcar refeição

            button.addEventListener("click", () => {
                if (selected[cat] === meal.id) {
                    delete selected[cat];
                } else {
                    selected[cat] = meal.id;
                }

                save();
                render();

                const categoryIndex = sections.findIndex(
                    section => section[0] === cat
                );

                const updatedSection =
                    menu.querySelectorAll(".meal-section")[categoryIndex];

                const nextButton =
                    updatedSection.querySelectorAll(".meal")[index];

                nextButton?.focus({
                    preventScroll: true
                });
            });

            cards.append(button);
        });

        section.append(head, cards);

        menu.append(section);

        // Nescau opcional da Larissa

        if (
            cat === "Café" &&
            person === "larissa" &&
            !includesNescau()
        ) {
            const extra = document.createElement("label");

            extra.style.display = "block";
            extra.style.marginTop = "12px";

            const check = document.createElement("input");

            check.type = "checkbox";
            check.checked = !!selected.nescau;

            check.onchange = () => {
                selected.nescau = check.checked;

                save();
                totals();
            };

            extra.append(
                check,
                document.createTextNode(
                    " Acrescentar Nescau com leite (145 kcal, cerca de 7 g de proteína)"
                )
            );

            section.append(extra);
        }
    }

    totals();
}

// Calcular calorias e proteínas

function totals() {
    const profile = profiles[person];
    const selected = state[person];

    let calories = 0;
    let protein = 0;
    let count = 0;

    for (const [cat] of sections) {
        const meal = meals.find(
            m => m.id === selected[cat]
        );

        if (meal && meal[person]) {
            calories += meal[person].kcal;
            protein += meal[person].protein;
            count++;
        }
    }

    // Evitar contabilizar o Nescau adicional duas vezes

    if (
        person === "larissa" &&
        !includesNescau() &&
        selected.nescau
    ) {
        calories += 145;
        protein += 7;
    }

    $("calories").textContent =
        fmt(calories) + " kcal";

    $("protein").textContent =
        fmt(protein) + " g";

    $("calGoal").textContent =
        "Referência: " + fmt(profile.cal) + " kcal";

    $("proGoal").textContent =
        "Referência: " + profile.pro + " g";

    // Atualizar barras de progresso

    $("calBar").style.width =
        Math.min(100, calories / profile.cal * 100) + "%";

    $("proBar").style.width =
        Math.min(100, protein / profile.pro * 100) + "%";

    $("count").textContent =
        count + " / 5";

    // Mostrar diferença em relação à referência

    if (count === 0 && calories === 0) {
        $("difference").textContent =
            "Escolha suas refeições";
    } else if (calories === profile.cal) {
        $("difference").textContent =
            "Na referência calórica";
    } else {
        const difference = Math.abs(
            profile.cal - calories
        );

        const direction =
            calories < profile.cal ? "abaixo" : "acima";

        $("difference").textContent =
            `${fmt(difference)} kcal ${direction} da referência`;
    }

    $("live").textContent =
        `${calories} calorias, ${protein} gramas de proteína, ${count} refeições escolhidas.`;
}

// Alternar entre Matheus e Larissa

document.querySelectorAll("[data-person]").forEach(button => {
    button.onclick = () => {
        person = button.dataset.person;
        render();
    };
});

// Limpar escolhas do perfil atual

$("reset").onclick = () => {
    state[person] = {};

    save();
    render();
};

// Iniciar aplicação

render();
