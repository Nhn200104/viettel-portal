// Lấy các phần tử HTML cần thiết
var modal = document.getElementById("registerModal");
var packageNameElem = document.getElementById("modal-package-name");
var syntaxElem = document.getElementById("modal-syntax");

// Hàm mở Popup khi bấm "Đăng ký ngay"
function openModal(packageName, syntax) {
    packageNameElem.innerText = "Gói cước: " + packageName;
    syntaxElem.innerText = syntax;
    modal.style.display = "block";
}

// Hàm đóng Popup khi bấm dấu X
function closeModal() {
    modal.style.display = "none";
}

// Hàm tự động đóng Popup khi người dùng click ra vùng màu đen bên ngoài
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}