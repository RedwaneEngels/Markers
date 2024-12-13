import ViewCube from "../view3D/viewCube.js";
import G from "../global.js"

export default class Menu {
    
    constructor(listItem, name) {
        this.items = listItem;
        this.elementMenu = document.getElementById(name);
    }

    initMenuItem() {
        for (let item of this.items) {
            let li = document.createElement("li");
            let button = document.createElement("button");
            button.id = item.name;
            button.textContent = item.name;
            button.addEventListener("click", this.getItem, false)
            button.myParam = item;
            li.appendChild(button);
            this.elementMenu.appendChild(li);        
        }
    }

    addDeleteItem() {
        let li = document.createElement("li");
        let button = document.createElement("button");
        button.id = "Delete";
        button.textContent = "Delete";
        button.addEventListener("click", this.getItem, false)
        li.appendChild(button);
        this.elementMenu.appendChild(li);
    }

    getItem(item) {
        if (G.currentButton != null ) {
            G.currentButton.style.backgroundColor = "";
        }
        G.currentButton = item.currentTarget;
        G.currentButton.style.backgroundColor = "Green"
        G.currentTool =  item.currentTarget.myParam;
    }


}