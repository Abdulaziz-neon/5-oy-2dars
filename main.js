    const numbersContainer = document.getElementById('numbers-box');
    const numbersUl = document.createElement('ul');

    for (let num = 1; num <= 10; num++) {
      const li = document.createElement('li');
      li.textContent = num;

      if (num % 2 === 0) {
        li.classList.add('even'); 
      } else {
        li.classList.add('odd');  
      }

      numbersUl.append(li);
    }

    numbersContainer.append(numbersUl);

    const names = ["Ali", "Vali", "Hasan", "Husan", "Jasur"];
    const namesBox = document.getElementById('names-container');

    for (let i = 0; i < names.length; i++) {
      const p = document.createElement('p');
      p.textContent = names[i];
      namesBox.prepend(p);
    }
