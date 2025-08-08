function validateName(){
     const regex=/^[A-Za-z\s]+$/;
     if (!regex.test(name)){
     return "name must cointains alphabets and spaces"}
}
return "valid"
function validateMail(){
    const regex=/^[a-zA-Z0-9.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!regex.test(mailid)){
    return "mail is not valid"}
}
return "valid"
function validatePassword(){
    const regex=/^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!regex.test(password))
}
return "valid"
function validatePhonenumber(){
    const regex=/^[9876]+[0-9]{10}$/;{
    if (!regex.test(phonenumber))}
}
return "valid"
function handleForm(){
   let name = document.getElementById("name").value
   let mailid = document.getElementById("mail id").value
   let password = document.getElementById("password").value
   let phonenumber = document.getElementById("phone number").value

   let validateName=validateName(name)
   let validateMail=validateMail(mailid)
   let validatePassword=validatePassword(password)
   let validatePhonenumber=validatePhonenumber(phonenumber)

}
