// adicionarItem
// deletarItem
// removerItem
// calcularTotal

async function addItem(userCart, item) {
    userCart.push(item);
}

async function calculateTotal(userCart) {
    console.log("\nCart TOTAL IS:")

   const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
   console.log(`Total: ${result}`);
}

async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index != -1) {
        userCart.splice(index, 1);
    }
}

// async function removeItem (userCart, index) {
//     const deleteIndex = index - 1;

//     if (index >= 0 && index < userCart.length) {
//         userCart.splice(deleteIndex, 1);
//     }

// }


async function removeItem (userCart, item) {

    //encontrar o indice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    
    //caso não encontre o item
    if (indexFound === -1){
        console.log("Item não encontrado");
        return;
    }

    //item > 1 subtrair um item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }

    // caso item = 1 deletar o item
    if (userCart[indexFound].quantity === 1) {
        userCart.splice(indexFound, 1);
        return;
    }

}



async function displayCart(userCart) {
    console.log("Cart list:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal ${item.subtotal()}`);
    });
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}
