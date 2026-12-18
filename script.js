const $=q=>document.querySelector(q)
const menu=[
 ['Капучино','Эспрессо и плотная молочная пена',230],
 ['Латте','Много молока и мягкий вкус кофе',250],
 ['Мокко','Эспрессо, молоко и тёмный шоколад',290],
 ['Круассан','Слоёный, на сливочном масле',180],
 ['Булка с корицей','С кардамоном и сливочной глазурью',210]
]
let cart=[],current
const options=[...document.querySelectorAll('select')]
const price=()=>options.reduce((cost,opt)=>cost+Number(opt.value),current[2])
function refresh(){ $('#add').textContent='В корзину · '+price()+' ₽' }
$('form').onchange=refresh
$('form').onsubmit=e=>{
 e.preventDefault()
 $('#builder').close()
 add(current[0],price(),options.map(o=>o.selectedOptions[0].text.split(' (')[0]).join(' · '))
}
menu.forEach((item,i)=>{
 const row=document.createElement('div')
 row.className='row'
 row.innerHTML='<div><strong>'+item[0]+'</strong><span>'+item[1]+'</span></div><b>'+item[2]+' ₽</b><button aria-label="Добавить '+item[0]+'">+</button>'
 row.lastChild.onclick=()=>{
  if(i>=3)return add(item[0],item[2],'')
  current=item;$('form').reset();$('h3').textContent=item[0];refresh();$('#builder').showModal()
 }
 $('#list').append(row)
})
function add(name,cost,desc){
 const existing=cart.find(x=>x.name===name&&x.desc===desc)
 if(existing)existing.qty++
 else cart.push({name,cost,desc,qty:1})
 showCart()
}
function showCart(){
 $('#items').replaceChildren()
 cart.forEach(item=>{
  const row=document.createElement('div')
  row.className='row'
  row.innerHTML='<div><strong>'+item.name+'</strong><span>'+item.desc+'</span><span>'+item.qty*item.cost+' ₽</span></div><button aria-label="Убрать одну порцию">−</button>'+item.qty+'<button aria-label="Ещё порция">+</button>'
  row.querySelector('button').onclick=()=>{item.qty--;cart=cart.filter(x=>x.qty);showCart()}
  row.lastChild.onclick=()=>{item.qty++;showCart()}
  $('#items').append(row)
 })
 $('#bag').textContent='Корзина · '+cart.reduce((s,x)=>s+x.qty,0)
 $('#sum').textContent=cart.length?'Итого '+cart.reduce((s,x)=>s+x.cost*x.qty,0)+' ₽':'Корзина пока пустая'
 if(!$('#cart').open)$('#cart').showModal()
}
$('#bag').onclick=showCart
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('.closeCart').onclick=()=>{$('#cart').close();location.hash='menu'}
