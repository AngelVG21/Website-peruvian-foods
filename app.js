/* ══════════════════════════════════════
    MENÚ SEMANAL PERUANO — app.js
   ══════════════════════════════════════ */
'use strict';
/* ── DATOS: 30 PLATOS PERUANOS ── */
const PLATOS = [
    {
        id: 1,
        tipo: 'Plato Principal',
        nombre: 'Lomo Saltado',
        desc: 'Salteado criollo de lomo fino con cebolla, tomate, soya y papas fritas. Un clásico de la cocina chifa-peruana.',
        ingredientes: ['Lomo fino 400g','Cebolla roja 2 und','Tomate 2 und','Ají amarillo 2 und','Soya 3 cdas','Vinagre tinto 2 cdas','Papas fritas 2 tazas','Arroz blanco','Cilantro fresco','Ajo 3 dientes','Sal y pimienta','Aceite vegetal']
    },
    {
        id: 2,
        tipo: 'Plato Principal',
        nombre: 'Arroz con Pollo',
        desc: 'Clásico peruano de pollo cocinado con arroz verde de cilantro y chicha, acompañado de salsa criolla.',
        ingredientes: ['Pollo trozado 1 kg','Arroz 2 tazas','Cilantro 1 atado','Chicha de jora ½ taza','Arvejitas 1 taza','Zanahoria 1 und','Ají amarillo 2 und','Cebolla 1 und','Ajo 4 dientes','Comino 1 cdta','Caldo de pollo 3 tazas','Sal y pimienta']
    },
    {
        id: 3,
        tipo: 'Plato Principal',
        nombre: 'Ají de Pollo',
        desc: 'Pechuga de pollo deshilachada en cremosa salsa de ají amarillo con pan remojado y nueces. Versión del clásico ají de gallina.',
        ingredientes: ['Pechuga de pollo 500g','Ají amarillo 4 und','Pan de molde 3 rebanadas','Leche evaporada 1 lata','Nueces peladas ½ taza','Cebolla blanca 1 und','Ajo 3 dientes','Cúrcuma 1 cdta','Arroz blanco','Papas sancochadas','Aceitunas negras','Huevo duro 2 und']
    },
    {
        id: 4,
        tipo: 'Plato Principal',
        nombre: 'Tallarines Rojos de Carne',
        desc: 'Fideos largos en salsa roja de tomate con trozos de carne de res. Un plato contundente y reconfortante.',
        ingredientes: ['Tallarines 400g','Carne de res 300g','Tomate 4 und','Cebolla 1 und','Ajo 4 dientes','Ají panca 2 cdas','Laurel 2 hojas','Orégano seco 1 cdta','Aceite vegetal','Caldo de res 2 tazas','Sal y pimienta','Queso rallado opcional']
    },
    {
        id: 5,
        tipo: 'Plato Principal',
        nombre: 'Pollo al Horno',
        desc: 'Pollo entero sazonado con ajo, comino y hierbas, horneado hasta quedar dorado y jugoso con papas.',
        ingredientes: ['Pollo entero 1.5 kg','Ajo molido 3 cdas','Comino 1 cdta','Orégano seco 1 cdta','Paprika 1 cdta','Limón 2 und','Aceite de oliva 3 cdas','Papas medianas 4 und','Zanahoria 2 und','Sal y pimienta','Tomillo fresco','Mantequilla 1 cda']
    },
    {
        id: 6,
        tipo: 'Plato Principal',
        nombre: 'Arroz Chaufa',
        desc: 'Arroz frito al wok con huevo, cebolla china, soya y pollo o cerdo. El chifa peruano en su máxima expresión.',
        ingredientes: ['Arroz cocido 3 tazas','Pollo o cerdo 200g','Huevo 3 und','Cebolla china 1 atado','Soya 4 cdas','Kion rallado 1 cdta','Ajo 2 dientes','Aceite vegetal','Pimiento rojo ½ und','Sal al gusto','Pimienta blanca','Aceite de ajonjolí opcional']
    },
    {
        id: 7,
        tipo: 'Plato Principal',
        nombre: 'Papa Rellena',
        desc: 'Croqueta de papa amarilla rellena de carne molida sofrita con cebolla, pasas y aceitunas, frita hasta dorar.',
        ingredientes: ['Papa amarilla 1 kg','Carne molida 300g','Cebolla 1 und','Ajo 3 dientes','Tomate 1 und','Pasas 3 cdas','Aceitunas negras','Huevo duro 2 und','Ají amarillo 1 und','Harina de trigo','Huevo para apañar','Aceite para freír']
    },
    {
        id: 8,
        tipo: 'Plato de Mar',
        nombre: 'Escabeche de Pescado',
        desc: 'Filetes de pescado fritos marinados en cebolla morada, ají amarillo y vinagre. Frío y lleno de sabor.',
        ingredientes: ['Filete de pescado 600g','Cebolla morada 3 und','Ají amarillo 3 und','Vinagre blanco 1 taza','Aceite de oliva 3 cdas','Ajo 3 dientes','Comino ½ cdta','Orégano seco','Limón 1 und','Harina para apañar','Aceite para freír','Choclo sancochado']
    },
    {
        id: 9,
        tipo: 'Plato Vegetariano',
        nombre: 'Tortilla de Coliflor',
        desc: 'Tortilla esponjosa de coliflor rallada con huevo, cebolla y hierbas. Nutritiva y fácil de preparar.',
        ingredientes: ['Coliflor 1 und mediana','Huevo 4 und','Cebolla ½ und','Ajo 2 dientes','Perejil fresco','Queso rallado 3 cdas','Harina de trigo 2 cdas','Sal y pimienta','Aceite vegetal','Páprika ½ cdta','Leche 2 cdas','Cebolla china']
    },
    {
        id: 10,
        tipo: 'Plato de Mar',
        nombre: 'Lentejas con Pescado Frito',
        desc: 'Guiso de lentejas con sofrito de tomate y cebolla, acompañado de filete de pescado frito crocante.',
        ingredientes: ['Lentejas 2 tazas','Filete de pescado 400g','Tomate 2 und','Cebolla 1 und','Ajo 3 dientes','Ají amarillo 1 und','Comino ½ cdta','Orégano seco','Harina para apañar','Limón 2 und','Aceite para freír','Arroz blanco']
    },
    {
        id: 11,
        tipo: 'Plato Principal',
        nombre: 'Pollo al Sillao',
        desc: 'Presas de pollo glaseadas en sillao (soya oscura) con ajo y kion. Sabor profundo de influencia chifa.',
        ingredientes: ['Pollo trozado 1 kg','Sillao oscuro 4 cdas','Soya clara 2 cdas','Ajo molido 3 cdas','Kion rallado 1 cdta','Azúcar 1 cdta','Aceite vegetal','Cebolla china 1 atado','Arroz blanco','Sal y pimienta','Agua ½ taza','Maicena 1 cdta']
    },
    {
        id: 12,
        tipo: 'Plato Principal',
        nombre: 'Salchipapa',
        desc: 'Papas fritas crocantes mezcladas con rodajas de salchicha, kétchup, mostaza y mayonesa. La favorita del antojo.',
        ingredientes: ['Papa blanca 500g','Salchicha tipo hot dog 4 und','Aceite para freír','Kétchup al gusto','Mostaza al gusto','Mayonesa al gusto','Salsa huancaína opcional','Ají amarillo crema','Sal al gusto','Orégano seco','Crema de ajo','Mostaza americana']
    },
    {
        id: 13,
        tipo: 'Plato Principal',
        nombre: 'Tallarines Verdes con Milanesa',
        desc: 'Fideos bañados en salsa de albahaca, espinaca y queso, acompañados de milanesa de res crocante.',
        ingredientes: ['Tallarines 400g','Albahaca fresca 1 atado','Espinaca 1 taza','Queso fresco 100g','Leche evaporada ½ taza','Nueces 3 cdas','Ajo 2 dientes','Bistec de res 4 und','Huevo para apañar','Pan rallado','Aceite para freír','Sal y pimienta']
    },
    {
        id: 14,
        tipo: 'Plato Vegetariano',
        nombre: 'Caigua Rellena',
        desc: 'Caiguas rellenas de carne molida con verduras, horneadas o fritas. Plato casero nutritivo y colorido.',
        ingredientes: ['Caigua 6 und','Carne molida 300g','Cebolla 1 und','Tomate 1 und','Ajo 3 dientes','Ají amarillo 1 und','Zanahoria ½ und','Arroz cocido ½ taza','Huevo duro 1 und','Aceite vegetal','Sal y pimienta','Perejil fresco']
    },
    {
        id: 15,
        tipo: 'Plato Vegetariano',
        nombre: 'Guiso de Quinua',
        desc: 'Quinua cocida en sofrito de verduras con ají amarillo. Plato andino nutritivo con proteína vegetal completa.',
        ingredientes: ['Quinua 2 tazas','Zanahoria 1 und','Arvejitas 1 taza','Cebolla 1 und','Tomate 2 und','Ajo 3 dientes','Ají amarillo 2 und','Caldo de verduras 4 tazas','Aceite vegetal','Comino ½ cdta','Sal y pimienta','Perejil fresco']
    },
    {
        id: 16,
        tipo: 'Plato Vegetariano',
        nombre: 'Guiso de Trigo',
        desc: 'Trigo pelado guisado con verduras de temporada y sofrito criollo. Plato andino reconfortante y económico.',
        ingredientes: ['Trigo pelado 2 tazas','Cebolla 1 und','Tomate 2 und','Ajo 3 dientes','Ají amarillo 1 und','Zanahoria 1 und','Arvejitas 1 taza','Caldo de verduras 4 tazas','Aceite vegetal','Comino ½ cdta','Sal y pimienta','Cilantro fresco']
    },
    {
        id: 17,
        tipo: 'Plato Principal',
        nombre: 'Puré con Asado de Res',
        desc: 'Cremoso puré de papa amarilla mantequillado servido con asado de res jugoso en su salsa.',
        ingredientes: ['Papa amarilla 1 kg','Asado de res 600g','Mantequilla 3 cdas','Leche 1 taza','Cebolla 1 und','Ajo 4 dientes','Tomate 2 und','Zanahoria 1 und','Caldo de res 2 tazas','Laurel 2 hojas','Sal y pimienta','Perejil fresco']
    },
    {
        id: 18,
        tipo: 'Plato Principal',
        nombre: 'Olluco con Carne',
        desc: 'Olluco en tiras saltado con carne de res y ají panca. Guiso andino de sabor único y color vibrante.',
        ingredientes: ['Olluco 500g','Carne de res 300g','Ají panca 2 cdas','Ají amarillo 1 und','Cebolla 1 und','Ajo 3 dientes','Tomate 1 und','Comino ½ cdta','Orégano seco','Aceite vegetal','Arroz blanco','Sal y pimienta']
    },
    {
        id: 19,
        tipo: 'Plato Principal',
        nombre: 'Cau Cau',
        desc: 'Guiso cremoso de mondongo y papa amarilla con cúrcuma y hierba buena. Sabor profundo y reconfortante.',
        ingredientes: ['Mondongo 500g','Papa amarilla 3 und','Ají amarillo 3 und','Cebolla 1 und','Ajo 4 dientes','Cúrcuma 2 cdtas','Hierba buena fresca','Vinagre blanco 1 cda','Caldo de res 2 tazas','Aceite vegetal','Arroz blanco','Sal y pimienta']
    },
    {
        id: 20,
        tipo: 'Plato Principal',
        nombre: 'Arroz Tapado',
        desc: 'Molde de arroz relleno de carne molida guisada con pasas y aceitunas. Simple, rico y muy casero.',
        ingredientes: ['Arroz 2 tazas','Carne molida 400g','Cebolla 1 und','Tomate 2 und','Ajo 3 dientes','Ají amarillo 1 und','Pasas 3 cdas','Aceitunas negras','Huevo duro 2 und','Aceite vegetal','Sal y pimienta','Cilantro fresco']
    },
    {
        id: 21,
        tipo: 'Plato Principal',
        nombre: 'Chicharrón con Camote Frito',
        desc: 'Trozos de cerdo crocantes fritos en su grasa, servidos con camote frito y salsa criolla de cebolla.',
        ingredientes: ['Costilla de cerdo 800g','Camote amarillo 2 und','Cebolla morada 1 und','Tomate 1 und','Ají amarillo 1 und','Limón 2 und','Cilantro fresco','Ajo molido 2 cdas','Comino 1 cdta','Sal gruesa','Aceite para freír','Chicha morada']
    },
    {
        id: 22,
        tipo: 'Plato Principal',
        nombre: 'Adobo de Chancho',
        desc: 'Cerdo marinado en chicha de jora, ají panca y especias, guisado lentamente hasta tierno. Plato de domingo.',
        ingredientes: ['Costilla de chancho 800g','Chicha de jora 2 tazas','Ají panca 4 cdas','Ají mirasol 2 cdas','Ajo 5 dientes','Cebolla 1 und','Vinagre 3 cdas','Comino 1 cdta','Orégano seco','Pimienta entera','Pan de campo','Arroz blanco']
    },
    {
        id: 23,
        tipo: 'Plato Principal',
        nombre: 'Pollo a la Olla',
        desc: 'Pollo cocinado en su propio jugo con verduras y especias. Sencillo, nutritivo y muy familiar.',
        ingredientes: ['Pollo trozado 1 kg','Zanahoria 2 und','Papa blanca 3 und','Cebolla 1 und','Ajo 4 dientes','Apio 2 tallos','Ají amarillo 1 und','Comino ½ cdta','Orégano seco','Laurel 2 hojas','Sal y pimienta','Perejil fresco']
    },
    {
        id: 24,
        tipo: 'Plato Principal',
        nombre: 'Alverjas con Hamburguesa',
        desc: 'Guiso de alverjas en sofrito criollo acompañado de hamburguesas de res a la plancha. Plato casero completo.',
        ingredientes: ['Alverjas 2 tazas','Hamburguesa de res 4 und','Cebolla 1 und','Tomate 2 und','Ajo 3 dientes','Ají amarillo 1 und','Zanahoria 1 und','Comino ½ cdta','Aceite vegetal','Arroz blanco','Sal y pimienta','Perejil fresco']
    },
    {
        id: 25,
        tipo: 'Plato Principal',
        nombre: 'Pallares con Lomo Saltado de Pollo',
        desc: 'Guiso de pallares tiernos servido junto a lomo saltado de pollo con soya y papas fritas.',
        ingredientes: ['Pallares cocidos 2 tazas','Pechuga de pollo 400g','Cebolla roja 2 und','Tomate 2 und','Ají amarillo 2 und','Soya 3 cdas','Vinagre tinto 2 cdas','Papas fritas 2 tazas','Ajo 3 dientes','Cilantro fresco','Aceite vegetal','Sal y pimienta']
    },
    {
        id: 26,
        tipo: 'Plato Principal',
        nombre: 'Tallarín Saltado',
        desc: 'Fideos salteados al wok con pollo o res, cebolla, tomate y soya al estilo chifa peruano.',
        ingredientes: ['Tallarines 400g','Pollo o res 300g','Cebolla roja 1 und','Tomate 2 und','Ají amarillo 1 und','Soya 3 cdas','Ajo 3 dientes','Kion rallado ½ cdta','Cebolla china 1 atado','Aceite vegetal','Sal y pimienta','Cilantro fresco']
    },
    {
        id: 27,
        tipo: 'Plato Vegetariano',
        nombre: 'Locro de Zapallo',
        desc: 'Guiso andino de zapallo macre con choclo, papas y queso fresco. Plato vegetariano de la sierra peruana.',
        ingredientes: ['Zapallo macre 600g','Choclo desgranado 1 taza','Papa blanca 3 und','Queso fresco 150g','Cebolla 1 und','Ajo 3 dientes','Ají amarillo 2 und','Leche evaporada ½ taza','Aceite vegetal','Hierba buena fresca','Arroz blanco','Sal y pimienta']
    },
    {
        id: 28,
        tipo: 'Plato Principal',
        nombre: 'Salpicón de Pollo',
        desc: 'Ensalada fría de pollo deshilachado con verduras frescas, limón y un toque de mostaza. Ligero y refrescante.',
        ingredientes: ['Pechuga de pollo 500g','Cebolla morada 1 und','Tomate 2 und','Pimiento rojo ½ und','Lechuga 1 und','Limón 3 und','Mayonesa 3 cdas','Mostaza 1 cda','Perejil fresco','Zanahoria rallada','Sal y pimienta','Aceite de oliva']
    },
    {
        id: 29,
        tipo: 'Plato de Mar',
        nombre: 'Chicharrón de Pota',
        desc: 'Anillos de pota apanados y fritos crocantes, servidos con crema de ají y limón. Snack marino irresistible.',
        ingredientes: ['Pota limpia 600g','Harina de trigo 1 taza','Ajo molido 1 cda','Comino ½ cdta','Paprika 1 cdta','Huevo 2 und','Pan rallado 1 taza','Limón 3 und','Ají amarillo crema','Aceite para freír','Sal y pimienta','Yuca frita opcional']
    },
    {
        id: 30,
        tipo: 'Plato de Mar',
        nombre: 'Garbanzo con Pescado Frito',
        desc: 'Guiso de garbanzos en sofrito de tomate y ají, acompañado de filete de pescado frito al limón.',
        ingredientes: ['Garbanzos cocidos 2 tazas','Filete de pescado 400g','Tomate 2 und','Cebolla 1 und','Ajo 3 dientes','Ají amarillo 1 und','Comino ½ cdta','Orégano seco','Harina para apañar','Limón 2 und','Aceite para freír','Arroz blanco']
    },
    {
        id: 31,
        tipo: 'Plato Principal',
        nombre: 'Vainita Saltada de Pollo',
        desc: 'Vainitas verdes salteadas al wok con pollo, cebolla, soya y un toque de kion. Rápido y nutritivo.',
        ingredientes: ['Vainitas 400g','Pechuga de pollo 300g','Cebolla roja 1 und','Ajo 3 dientes','Soya 3 cdas','Kion rallado ½ cdta','Ají amarillo 1 und','Cebolla china 1 atado','Aceite vegetal','Sal y pimienta','Arroz blanco','Cilantro fresco']
    },
    {
        id: 32,
        tipo: 'Plato de Mar',
        nombre: 'Tallarín de Atún',
        desc: 'Fideos en salsa de tomate con atún en conserva, aceitunas y orégano. Rápido, económico y muy sabroso.',
        ingredientes: ['Tallarines 400g','Atún en conserva 2 latas','Tomate 3 und','Cebolla 1 und','Ajo 3 dientes','Aceitunas negras','Orégano seco 1 cdta','Ají amarillo 1 und','Aceite de oliva 2 cdas','Laurel 1 hoja','Sal y pimienta','Perejil fresco']
    },
    {
        id: 33,
        tipo: 'Plato Principal',
        nombre: 'Hígado Encebollado',
        desc: 'Hígado de res en tiras salteado con abundante cebolla caramelizada, tomate y soya. Clásico de la cocina criolla.',
        ingredientes: ['Hígado de res 500g','Cebolla roja 3 und','Tomate 2 und','Ají amarillo 1 und','Soya 2 cdas','Vinagre tinto 1 cda','Ajo 3 dientes','Comino ½ cdta','Orégano seco','Aceite vegetal','Arroz blanco','Sal y pimienta']
    }
];
const DIAS = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const CATEGORIAS = [...new Set(PLATOS.map(p => p.tipo))];
/* ── ESTADO ── */
let menuActual = []; // índices de platos para cada día [0..6]
let activeDay  = 0;
let activeView = 'weekly';
let activeFilter = 'Todos';
let searchQuery  = '';
/* ── GENERADOR ALEATORIO ── */
function generarMenuAleatorio() {
  // Regla: 7 días, 4 platos distintos, cada uno ocupa 2 días consecutivos
  // Distribución: A A B B C C D (día 7 único)
    const shuffled = [...PLATOS].sort(() => Math.random() - .5);
    const seleccionados = shuffled.slice(0, 4);
  // [0]=plato0, [1]=plato0, [2]=plato1, [3]=plato1, [4]=plato2, [5]=plato2, [6]=plato3
    menuActual = [
        seleccionados[0],
        seleccionados[0],
        seleccionados[1],
        seleccionados[1],
        seleccionados[2],
        seleccionados[2],
        seleccionados[3],
    ];
    renderWeekly();
}
/* ── RENDER SEMANAL ── */
function renderWeekly() {
    const tabsEl   = document.getElementById('tabs');
    const panelsEl = document.getElementById('panels');
    tabsEl.innerHTML   = '';
    panelsEl.innerHTML = '';
    DIAS.forEach((dia, i) => {
    // Tab
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (i === activeDay ? ' active' : '');
    btn.textContent = dia;
    btn.addEventListener('click', () => switchDay(i));
    tabsEl.appendChild(btn);
    // Panel
    const plato = menuActual[i];
    if (!plato) return;
    const isRepeat = i > 0 && menuActual[i].id === menuActual[i - 1].id;
    const panel = document.createElement('div');
    panel.className = 'day-panel' + (i === activeDay ? ' visible' : '');
    panel.dataset.index = i;
    const badge = isRepeat
        ? `<span class="repeat-badge">↻ Repite plato del ${DIAS[i - 1]}</span>`
        : '';
        panel.innerHTML = `
        <div class="day-heading">
            <div class="day-label">${dia}<span> — ${plato.nombre}</span></div>
            ${badge}
        </div>
        <div style="margin-top:.9rem">
            ${dishCardHTML(plato, 'weekly-' + i)}
        </div>
    `;
    panelsEl.appendChild(panel);
    });
}
function dishCardHTML(plato, uid) {
    return `
    <div class="dish-card" id="card-${uid}">
        <div class="dish-header" onclick="toggleCard('card-${uid}')">
            <div class="dish-info">
            <div class="dish-type">${plato.tipo}</div>
            <div class="dish-name">${plato.nombre}</div>
            <div class="dish-desc">${plato.desc}</div>
        </div>
        <div class="toggle-icon">✕</div>
        </div>
        <div class="ingredients-panel">
        <div class="ingredients-inner">
            <div class="ing-title">Ingredientes</div>
            <div class="ing-grid">
            ${plato.ingredientes.map(ing => `<div class="ing-item">${ing}</div>`).join('')}
            </div>
        </div>
        </div>
    </div>
    `;
}
function switchDay(index) {
    activeDay = index;
    document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', i === index));
    document.querySelectorAll('.day-panel').forEach((p, i) => p.classList.toggle('visible', i === index));
    const activeTab = document.querySelector('.tabs').children[index];
    activeTab?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}
function toggleCard(id) {
    document.getElementById(id)?.classList.toggle('open');
}
/* ── RENDER CATÁLOGO ── */
function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    const query = searchQuery.toLowerCase();
    const filtered = PLATOS.filter(p => {
    const matchFilter = activeFilter === 'Todos' || p.tipo === activeFilter;
    const matchSearch = !query
        || p.nombre.toLowerCase().includes(query)
        || p.desc.toLowerCase().includes(query)
        || p.ingredientes.some(ing => ing.toLowerCase().includes(query));
    return matchFilter && matchSearch;
    });
    grid.innerHTML = '';
    if (filtered.length === 0) {
        grid.innerHTML = '<p class="no-results">No se encontraron platos con ese criterio.</p>';
        return;
    }
    filtered.forEach((p, idx) => {
        const card = document.createElement('div');
        card.className = 'catalog-card';
        card.style.animationDelay = `${idx * 0.04}s`;
        card.innerHTML = `
        <div class="catalog-card-type">${p.tipo}</div>
        <div class="catalog-card-name">${p.nombre}</div>
        <div class="catalog-card-desc">${p.desc}</div>
        <div class="catalog-card-footer">
        <span class="catalog-ing-count">${p.ingredientes.length} ingredientes</span>
        <span class="catalog-arrow">→</span>
        </div>
    `;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
    });
}
/* ── FILTER TAGS ── */
function renderFilterTags() {
    const container = document.getElementById('filter-tags');
    const tags = ['Todos', ...CATEGORIAS];
    container.innerHTML = '';
    tags.forEach(tag => {
        const el = document.createElement('button');
        el.className = 'filter-tag' + (tag === activeFilter ? ' active' : '');
        el.textContent = tag;
        el.addEventListener('click', () => {
        activeFilter = tag;
        renderFilterTags();
        renderCatalog();
    });
    container.appendChild(el);
    });
}
/* ── MODAL ── */
function openModal(plato) {
    const overlay = document.getElementById('modal-overlay');
    document.getElementById('modal-content').innerHTML = `
    <div class="modal-type">${plato.tipo}</div>
    <div class="modal-name">${plato.nombre}</div>
    <div class="modal-desc">${plato.desc}</div>
    <div class="modal-ing-title">Ingredientes (${plato.ingredientes.length})</div>
    <div class="modal-ing-grid">
        ${plato.ingredientes.map(ing => `<div class="modal-ing-item">${ing}</div>`).join('')}
    </div>
    `;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
}
/* ── NAV ── */
function switchView(view) {
    activeView = view;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
}
/* ── INIT ── */
function init() {
    // Botón aleatorio
    document.getElementById('btn-random').addEventListener('click', () => {
    generarMenuAleatorio();
    activeDay = 0;
    });
    // Nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    // Search
    document.getElementById('search-input').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderCatalog();
    });
    // Close modal with Escape
    document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    });
     // Initial render
    generarMenuAleatorio();
    renderFilterTags();
    renderCatalog();
}
document.addEventListener('DOMContentLoaded', init);