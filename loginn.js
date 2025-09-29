window.onload = loginLoad;

function loginLoad() {
    const form = document.getElementById("myLogin");
    form.onsubmit = checkLogin;
}

function checkLogin() {
    const form = document.forms["myLogin"];
    const username = form["username"].value.trim();
    const password = form["password"].value;


    if (!username || !password) {
        alert("กรุณากรอก Username และ Password");
        return false;
    }

    const regUser = localStorage.getItem("username");
    const regPass = localStorage.getItem("password");


    if (username !== regUser || password !== regPass) {
        alert("Username หรือ Password ไม่ถูกต้อง");
        form["password"].value = "";
        return false;
    }

    alert("เข้าสู่ระบบสำเร็จ!");
    return true;
}