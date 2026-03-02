import { menuArray } from './data.js'


let orderItems = []

document.getElementById('items-list').innerHTML = renderMenu(menuArray)
document.addEventListener('click', handleClick)

//--------------------
// Event Hask-proj-_cJe8yMFTMlOmnQIjCL2GAr7up6p4RR8A25snrliU65_ymLZQzqSPSH8pTeZQV7gSrJi0yXjzmT3BlbkFJNgTTs9Npt6o2_2b6tm2jz7ok78rKZbFj4nkelEhwtaJNnEvQSmyxnNntPYwCif0i6uJDlSMZIAndler
//--------------------
function handleClick(event) {
  const target = event.target.closest('[data-action]')
  if (!target) return
  
  const { id, action} = target.dataset
  const itemId = parseInt(id);
  if (action === "add") addItem(itemId)
  if (action === "remove") removeItem(itemId)
  if (action === "complete-order") completeOrder()
  if (action === "confirm-order") confirmOrder()
  if (action === "modal-close") closeModal()
  renderOrder()
}
// ---------------
// add item
// ---------------

function addItem(id){
  const existing = orderItems.find(item => item.id === id)
  if (existing) existing.quantity++
  else{
      const item = menuArray.find(item => item.id === id)
      orderItems.push({ ...item, quantity: 1 })
      document.getElementById('your-order').style.display = "flex"
    } 
}
// ---------------
// Remove item
// ---------------
function removeItem(id){
  const existing = orderItems.find(item => item.id === id)
  if (!existing) return
  existing.quantity--
  if (existing.quantity === 0) orderItems = orderItems.filter(item => item.id !== id)
}
// ---------------
// Complete order
// ---------------
function completeOrder() {
  document.getElementById('modal').style.display = "flex"
}
//---------------
// Close modal
//---------------
function closeModal() {
  document.getElementById('modal').style.display = "none"
}
// Render Order
// ---------------
function renderOrder(){
  const container = document.getElementById('items-ordered')

  if (orderItems.length === 0) {
    container.innerHTML = ''
    updateTotal()
    document.getElementById('your-order').style.display = "none"
    return
  }
  container.innerHTML = orderItems.map(item => `
    <div id= "ordered-item-${item.id}" class="ordered-item">
      <h2 class="ordered-item-name">${item.name}</h2>
      <p class="remove" data-id="${item.id}" data-action="remove">remove</p>
      <p class="price">${item.price * item.quantity}</p>
    </div>
  `).join('')

  updateTotal()
}
// ---------------
// Total price
// ---------------
function updateTotal(){
  const total = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  document.getElementById('total-price-display').innerText = `$${total}`
}

// -------------------- // Render Menu // -------------------- 
function renderMenu(array) { 
  return array.map(item => { 
    return ` <div class="menu-items"> 
              <div class="emoji">${item.emoji}</div> 
              <div class="item"> 
                <div class="name">${item.name}</div> 
                <div class="ingredients">${item.ingredients}</div> 
                <div class="price">${item.price}</div> 
              </div> 
              <div class="add" data-id="${item.id}" data-action="add"> 
                <i class="fa-solid fa-plus"></i> 
              </div> 
            </div> ` }).join('')
}

















