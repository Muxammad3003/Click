export function Card(item){
const cardItem = document.createElement('div');
const type = document.createElement('h3');
const value = document.createElement('p');
const balance = document.createElement('p')

balance.className = 'balace'
cardItem.className = 'card-item';
type.className = 'type';
value.className = 'value';

type.textContent = item.name;
value.textContent = `${item.balance} ${item.currency}`;

cardItem.append(type, value);
return cardItem
}