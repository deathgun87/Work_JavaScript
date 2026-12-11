// ใน app.js ประกาศ Function ด้วยคำสั่ง function ชื่อ processOrder
// ให้ Function รับ parameter 1 ตัว ชื่อ callback
// ภายใน Function ให้ทำดังนี้:
// ประกาศตัวแปร orderStatus ด้วย const และกำหนดค่าเป็น "จัดส่งสำเร็จแล้ว"
// เรียกใช้ callback โดยส่ง orderStatus เข้าไปเป็น argument
function processOrder(callback) {
    const orderStatus = "จัดส่งสำเร็จแล้ว";
    callback(orderStatus);
}

// เรียกใช้ processOrder โดยส่ง argument เป็น Function ที่ไม่มีชื่อ (anonymous function)
// Function ที่ส่งเข้าไปให้รับ parameter 1 ตัว ชื่อ status
// ภายใน Function นั้นให้ใช้ console.log() แสดงข้อความ สถานะสินค้าของคุณ: <status>
// ใช้ Template Literal (เครื่องหมาย backtick `) และแทรกค่า status ด้วย ${ }
processOrder(function(status) {
    console.log(`สถานะสินค้าของคุณ: ${status}`);
});

