//alert("Hello from js file");

var users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image" : "john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image" : "jane.png"
    }
]

var curId = 0;
function toggleUser() {
    curId = 1 - curId;
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");
    var userImage = document.getElementById("user-image");
    userImage.src = users[curId].image;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;   
}