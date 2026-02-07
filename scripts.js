const input = document.getElementById('new-item-input');
const addButton = document.getElementById('add-item-btn');
const list = document.getElementById('items-list');
const clearAllButton = document.getElementById('clear-all-btn');

    // Função que remove todos os itens da lista ( botão voltar )

function clearAllItems() {
  list.innerHTML = ''; // remove todos os <li> de dentro da <ul>
}

clearAllButton.addEventListener('click', clearAllItems);

    // Função que adiciona os itens na lista

function addItem() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');

  // Cria o checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('items-checkbox'); 

  // Cria o span com o texto da tarefa
  const span = document.createElement('span');
  span.textContent = text;

  // Cria o botão de remover
  const removeBtn = document.createElement('button');
  removeBtn.classList.add('btn-remover'); 

  const icon = document.createElement('img');
  icon.src = './src/img/delete.png';
  icon.alt = 'Remover item'; 
  icon.classList.add('icon-remover'); 

  removeBtn.appendChild(icon);

  // Risca o texto ao clicar no checkbox
  
  checkbox.addEventListener('change', () => {
    span.classList.toggle('item-completo', checkbox.checked);
  });

  // Remove o item ao clicar no botão

  removeBtn.addEventListener('click', () => {
    list.removeChild(li);
  });

  // Monta a estrutura dentro do li
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(removeBtn);

  // Adiciona o li na lista(ul)
  list.appendChild(li);

  // Limpa e focaliza o input
  input.value = '';
  input.focus();
}

addButton.addEventListener('click', addItem);

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addItem();
  }
});