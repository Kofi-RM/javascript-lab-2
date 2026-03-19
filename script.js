let shoppinglist = [];
let addButton = document.getElementById("addItemButton");
let removeButton = document.getElementById("removeItemButton")
let cart = document.getElementById("cart");
let item = document.getElementById("itemInput");

let showItems = () => {
    for (items of shoppinglist) {
    let listItem = document.createElement("li");
    listItem.innerHTML = items;
  
    cart.appendChild(listItem);
} 

}
let addItem = (item) => {
    if (shoppinglist.includes(item) == false)
    shoppinglist.push(item);
}

addButton.addEventListener("click", () => {
addItem(item.value);

cart.innerHTML = "";

showItems();
item.value ="";

})

let removeLastItem = () => {
    shoppinglist.pop();
}

removeButton.addEventListener("click", () => {
    removeLastItem();
})
let displayList = () => {
    for (const item of shoppinglist) {
        console.log(item);
    }
}

let filterItems = (search) => {
    let filter = shoppinglist.filter((word) => word.includes(search))
    console.log(filter);
}


addItem("cream");
addItem("corm");
addItem("corm")
addItem("schwamra")
removeLastItem()
addItem("core")
displayList();
filterItems("cor")
showItems();