
let total = ``
function addToCart(event){
    let buttonPressed = event.target;
    let parent = buttonPressed.closest(`.shop-item`)
    let cart = document.getElementsByClassName(`cart-items`)[0]
    let name = parent.querySelector(`.shop-item-title`).textContent

    let checkName = cart.getElementsByClassName(`cart-item-title`)
    for(let i = 0; i < checkName.length; i++){
        if(checkName[i].textContent == name){
            alert(`Item already added`)
            return
        }
    }

    let cartRow = document.createElement(`div`)
    cartRow.className = `cart-row`
    cart.appendChild(cartRow)
    let cartItemCartColumn = document.createElement(`div`)
    cartItemCartColumn.className = `cart-item cart-column`
    cartRow.appendChild(cartItemCartColumn)

    let image = parent.querySelector(`.shop-item-image`)
    let url = image.src
    let cartImg = document.createElement(`img`)
    cartImg.src = url
    cartImg.className = `cart-item-image`
    cartImg.height = 100
    cartImg.width = 100
    cartItemCartColumn.appendChild(cartImg)

    let spanName = document.createElement(`span`)
    spanName.className = `cart-item-title`
    spanName.textContent = name 
    cartItemCartColumn.appendChild(spanName)

    let spanPrice = document.createElement(`span`)
    spanPrice.className = `cart-price cart-column`
    let price = parent.querySelector(`.shop-item-price`).textContent
    spanPrice.textContent = price
    cartRow.appendChild(spanPrice)

    let cartQuantityCartColumn = document.createElement(`div`)
    cartQuantityCartColumn.className = `cart-quantity cart-column`
    cartRow.appendChild(cartQuantityCartColumn)

    let input = document.createElement(`input`)
    input.className = `cart-quantity-input`
    input.type = `number`
    input.value = `1`
    input.min = `1`
    input.addEventListener(`input`, totalCost)
    cartQuantityCartColumn.appendChild(input)
    alert(`Item added`)

    totalCost()
    let buttonRemove = document.createElement(`button`)
    buttonRemove.className = `btn btn-danger`
    buttonRemove.type = `button`
    buttonRemove.textContent = `REMOVE`
    cartQuantityCartColumn.appendChild(buttonRemove)
    buttonRemove.addEventListener(`click`, remove)
}

function remove(event){
    let buttonPressed = event.target;
    let parent = buttonPressed.closest(`.cart-row`)
    if(parent){
        parent.remove()
        alert(`Item removed`)
    }
    totalCost()
}

function totalCost(){
    let cartItems = document.querySelectorAll(`.cart-row`)
    total = 0
    for(let x = 0;x < cartItems.length; x++){
        let row = cartItems[x]
        let itemPrice = row.querySelector(`.cart-price`)
        let itemInput = row.querySelector(`.cart-quantity-input`)
        if(!itemPrice || !itemInput){
            continue
        }
        let convertedPrice = parseFloat(itemPrice.textContent.replace(`$`, ``))
        let amount = parseInt(itemInput.value)
        if(isNaN(amount)){
            amount = 0
        }

        total = total + (convertedPrice * amount)
    }
    let totalDisplay = document.querySelector(`.cart-total-price`)
    if(totalDisplay){
        totalDisplay.textContent = `Total: $` + total.toFixed(2)
    }
}

function purchase(){
    alert(`Items purchased`)
    let cart = document.querySelector(`.cart-items`)
    cart.innerHTML = ``
    total = 0
    totalCost()
}


