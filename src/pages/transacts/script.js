import { Transactions } from "../../component/Transactions";
import { auth, logOut } from "../../libs/logOut";
import { render } from "../../libs/render";

let emails = document.querySelectorAll(".emaili")
let exit = document.querySelector(".header_img")
let email = JSON.parse(localStorage.getItem("email"))
let tbody = document.querySelector("tbody")
let btn = document.querySelector(".add")

btn.onclick = () => {
    window.location.href = "/src/pages/add-transaction/"
}
exit.onclick = () => {
    logOut()
}
if (email) {
    emails.forEach(item => item.textContent = email.email)
} else {
    auth()
}
let transacts = JSON.parse(localStorage.getItem("transactions")) || []
transacts.forEach(item => {
    if (item.userId == email.id) {
        render(transacts, tbody, Transactions)
    }
})
