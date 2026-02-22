import axios from "axios";
import { header } from "../../libs/header";
import { auth, logOut } from "../../libs/logOut";
import { render } from "../../libs/render";
import { Card } from "../../component/Card";
header()

let API_URL = import.meta.env.VITE_API_URL + "wallets"
const cardBox = document.querySelector('.card-box');
let emails = document.querySelectorAll(".emaili")
let exit = document.querySelector(".header_img")
let email = JSON.parse(localStorage.getItem("email"))
let form_btn = document.querySelector(".add")

exit.onclick = () => {
    logOut()
}
if (email) {
    emails.forEach(item => item.textContent = email.email)
} else {
    auth()
}
axios.get(`${API_URL}?userId=${email.id}`)
    .then(res => {
        render(res.data, cardBox, Card)
    }
    )
form_btn.onclick = (e) => {
    window.location.href = "/src/pages/add-wallet/"
}