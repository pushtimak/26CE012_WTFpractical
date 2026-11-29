// Practical 4 - DOM Manipulation and Event Handling
// Beginner Level

// 1. Selecting HTML Elements
document.getElementById("selectBtn").addEventListener("click", function(){
    let byId = document.getElementById("selectMessage");
    let byClass = document.getElementsByClassName("demoClass");
    let byTag = document.getElementsByTagName("p");
    let firstBox = document.querySelector(".box");
    let allBoxes = document.querySelectorAll(".box");

    document.getElementById("selectOutput").innerHTML = "getElementById(): " + byId.innerHTML + "<br>getElementsByClassName(): " + byClass.length + " elements<br>getElementsByTagName(): " + byTag.length + " paragraphs<br>querySelector(): " + firstBox.tagName + "<br>querySelectorAll(): " + allBoxes.length + " boxes";
});

// 2. Change content
document.getElementById("contentBtn").addEventListener("click", function(){
    document.getElementById("changeText").innerHTML = "New message: Big sale going on today!";
});

// Change attribute
document.getElementById("attributeBtn").addEventListener("click", function(){
    let link = document.getElementById("shopLink");
    link.setAttribute("href", "https://www.wikipedia.org");
    link.innerHTML = "Open Wikipedia";
});

// Change style
document.getElementById("styleBtn").addEventListener("click", function(){
    let text = document.getElementById("changeText");
    text.style.color = "gray";
    text.style.fontWeight = "bold";
    text.style.fontSize = "22px";
});

// 3. Create and append
document.getElementById("addBtn").addEventListener("click", function(){
    let newItem = document.createElement("li");
    newItem.innerHTML = "Speaker";
    document.getElementById("productList").appendChild(newItem);
});

// Replace
document.getElementById("replaceBtn").addEventListener("click", function(){
    let list = document.getElementById("productList");
    if(list.children.length === 0){ return; }

    let newItem = document.createElement("li");
    newItem.innerHTML = "Smart Band";
    list.replaceChild(newItem, list.children[0]);
});

// Remove
document.getElementById("removeBtn").addEventListener("click", function(){
    let list = document.getElementById("productList");
    if(list.children.length === 0){ return; }
    list.removeChild(list.lastElementChild);
});

// 4. Click event
document.getElementById("clickBtn").addEventListener("click", function(){
    document.getElementById("clickOutput").innerHTML = "You clicked the button once.";
});

// Double-click event
document.getElementById("doubleBtn").addEventListener("dblclick", function(){
    document.getElementById("clickOutput").innerHTML = "You double-clicked the button.";
});

// 5. Mouse events
document.getElementById("mouseBox").addEventListener("mouseover", function(){
    document.getElementById("mouseOutput").innerHTML = "Mouse is over the box.";
    this.classList.add("highlight");
});

document.getElementById("mouseBox").addEventListener("mouseout", function(){
    document.getElementById("mouseOutput").innerHTML = "Mouse moved out of the box.";
    this.classList.remove("highlight");
});

// 6. Keyboard events
document.getElementById("nameInput").addEventListener("keydown", function(event){
    document.getElementById("keyOutput").innerHTML = "Key pressed: " + event.key;
});

document.getElementById("nameInput").addEventListener("keyup", function(){
    document.getElementById("keyOutput").innerHTML = "Hello " + this.value + " (" + this.value.length + " characters)";
});

// 7. Change event
document.getElementById("categorySelect").addEventListener("change", function(){
    document.getElementById("changeOutput").innerHTML = "You selected: " + this.value;
});

// 8. Theme switching
document.getElementById("themeBtn").addEventListener("click", function(){
    document.body.classList.toggle("dark");
});

// 9. Image preview
document.getElementById("imageSelect").addEventListener("change", function(){
    document.getElementById("previewImage").src = this.value;
});

// 10. Dynamic menu
document.getElementById("menuBtn").addEventListener("click", function(){
    let menu = document.getElementById("menu");

    if(menu.style.display === "block"){
        menu.style.display = "none";
    }else{
        menu.style.display = "block";
    }
});