import axios from "axios";
import { header } from "./libs/header";
import { auth, logOut } from "./libs/logOut";
import { render } from "./libs/render";
import { Card} from "./component/Card";
import { Transactions } from "./component/Transactions";
header()

let tbody = document.querySelector("tbody")
let cardBox = document.querySelector(".card-box")
let API_URL = import.meta.env.VITE_API_URL + "wallets"
let emails = document.querySelectorAll(".emaili")
let exit = document.querySelector(".header_img")
let email = JSON.parse(localStorage.getItem("email"))
let fullname = document.querySelector(".fullname")
fullname.textContent = email.fullname

exit.onclick = () => {
    logOut()
}
if (email) {
    emails.forEach(item => item.textContent = email.email)
} else {
    auth()
}

axios.get(`${API_URL}?userId=${email.id}`)
.then(res=>{
    render(res.data.slice(0,4), cardBox, Card)
}
)
let transacts = JSON.parse(localStorage.getItem("transactions")) || []
transacts.forEach(item => {
    if (item.userId == email.id) {
        render(transacts, tbody, Transactions)
    }
})


