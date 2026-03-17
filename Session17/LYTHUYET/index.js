/*

    BROWSER STORAGE:
    - Dịch vụ cho phép lưu trữ dữ liệu phía trình duyệt web!
        Cung cấp 3 kiểu dữ liệu 
        1. Local Storage
            + Dung lượng lưu: 5_10 MB. (1MB = 1024 KB)
            1 ảnh trong máy tính: khoảng 100KB
        2. Session Storage
        3. Cookies

    - CÁCH LƯU TRỮ DỮ LIỆU
    1- LƯU: localStorage.setItem(TÊN_KEY, VALUE);
*/

let fullName = "Nguyen Viet Hung";
localStorage.setItem("fullName", fullName);
let age = 18;
localStorage.setItem("age", age);

let students = ["Thu", "Hồng", "Huyền"];
localStorage.setItem("students", JSON.stringify(students));

let products = [
    {
        id: 1,
        name: "sản phẩm 1",
    },

    {
        id: 2,
        name: "sản phẩm 2",
    },
]
localStorage.setItem("products", JSON.stringify(students));