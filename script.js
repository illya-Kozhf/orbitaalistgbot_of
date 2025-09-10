const caseOpenPage = document.getElementById('caseOpenPage');
const caseTitle = document.getElementById('caseTitle');
const rouletteStrip = document.getElementById('rouletteStrip');
const rollCaseBtn = document.getElementById('rollCaseBtn');
const backToCases = document.getElementById('backToCases');

// Промокод только "ОРБИТА"
promoBtn.addEventListener('click', ()=>{
  if(promoInput.value.trim().toUpperCase() === 'ОРБИТА'){
    alert('Промокод принят! Вы получили бесплатный кейс.');
    openCasePage(cases[0]); // открываем первый кейс как приз
  } else {
    alert('Неверный промокод');
  }
});

// Переход на страницу открытия кейса
function openCasePage(caseObj){
  showPageCustom('caseOpen');
  caseTitle.innerText = caseObj.name;
  rouletteStrip.innerHTML = '';

  // Генерируем 30 предметов для анимации
  let items = [];
  for(let i=0;i<30;i++){
    const it = pickItemFromCase(caseObj);
    items.push(it);
    const div = document.createElement('div');
    div.className = 'roulette-item';
    div.innerText = it.name;
    rouletteStrip.appendChild(div);
  }

  // Когда нажимают "Открыть"
  rollCaseBtn.onclick = ()=>{
    if(state.balance < caseObj.price){
      alert('Недостаточно TON');
      return;
    }
    state.balance -= caseObj.price;
    refreshBalanceUI();

    // Выбираем итоговый предмет (из центра)
    const finalItem = pickItemFromCase(caseObj);

    // Добавим его ближе к концу списка
    const div = document.createElement('div');
    div.className = 'roulette-item';
    div.innerText = finalItem.name;
    rouletteStrip.appendChild(div);
    items.push(finalItem);

    // Анимация движения
    const stopIndex = items.length - 1 - 3; // остановим примерно на финальном
    const offset = -(stopIndex * 120 - 200); // подгоняем так, чтобы остановилось по центру
    rouletteStrip.style.transition = 'transform 5s cubic-bezier(.17,.67,.83,.67)';
    rouletteStrip.style.transform = translateX(${offset}px);

    // После анимации — приз
    setTimeout(()=>{
      state.inventory.push({
        id: finalItem.id,
        name: finalItem.name,
        rarity: finalItem.rarity,
        ts: Date.now()
      });
      renderInventory();
      alert(`Вы получили: ${finalItem.name}`);
    },5000);
  };
}

backToCases.addEventListener('click', ()=>showPage('cases'));

// Переключение страниц (добавили caseOpen)
function showPageCustom(name){
  for(const k in pages) pages[k].classList.add('hidden');
  caseOpenPage.classList.add('hidden');

  if(name === 'caseOpen') caseOpenPage.classList.remove('hidden');
  else pages[name].classList.remove('hidden');
}