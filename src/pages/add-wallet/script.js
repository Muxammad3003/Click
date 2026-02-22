import axios from "axios";

let form = document.querySelector(".form")
let select = document.querySelector(".type")
let API_user = import.meta.env.VITE_API_URL + "users"
let id = JSON.parse(localStorage.getItem("email"))
let API_wallets = import.meta.env.VITE_API_URL + "wallets"
let inps = document.querySelectorAll(".inp")

let regex = {
    name: /^(VISA|MasterCard|Humo|AgroBank)$/,
    amount: /^\d+$/
}
form.onsubmit = (e) => {
    e.preventDefault()

    let fn = new FormData(form)
    let check = true

    inps.forEach(item => {
        if (!regex[item.name].test(fn.get(item.name))) {
            check = false
            item.style.border = "2px solid red"
        } else {
            item.style.border = "1px solid #aaa"
        }
    })

    if (!check) return

    axios.post(`${API_wallets}?userId=${id.id}`, {
        name: fn.get("name"),
        balance: fn.get("amount"),
        currency: select.value,
        userId: id.id
    })
        .then(() => window.location.href = "/src/pages/all-wallets/")

}