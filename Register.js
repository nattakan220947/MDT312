window.onload = pageLoad;

function pageLoad() {
    const form = document.getElementById("myRegister");
    form.onsubmit = validateForm;
}

function validateForm() {
    const form = document.forms["myRegister"];

    // อ่านค่าจากฟอร์ม
    const firstname = form["firstname"].value.trim();
    const lastname = form["lastname"].value.trim();
    const gender = form["gender"].value;   
    const bday = form["bday"].value;
    const email = form["email"].value.trim();
    const username = form["username"].value.trim();
    const password = form["password"].value;
    const retype = form["retype"].value;

    // ตรวจสอบว่ากรอกครบทุกช่องหรือยัง
    if (!firstname || !lastname || !gender || !bday || !email || !username || !password || !retype) {
        alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
        return false;
    }

    // ตรวจสอบว่า password กับ retype ตรงกันหรือไม่
    if (password !== retype) {
        alert("Password และ Retype Password ไม่ตรงกัน");
        form["retype"].value = "";
        return false;
    }

    // ถ้าถูกเก็บข้อมูลลง localStorage
    localStorage.setItem("firstname", firstname);
    localStorage.setItem("lastname", lastname);
    localStorage.setItem("gender", gender);   
    localStorage.setItem("bday", bday);
    localStorage.setItem("email", email);
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    return true;   // ไป login.html
}
