// ใน app.js ประกาศ Function ด้วยคำสั่ง function ชื่อ calculateTotal
// ให้ Function รับ parameter 1 ตัว ชื่อ price
// ภายใน Function ให้ใช้ console.log() แสดงข้อความ Total price: <price> THB
// ใช้ Template Literal (เครื่องหมาย backtick `) และแทรกค่า price ด้วย ${ }
// เรียกใช้ calculateTotal โดยส่ง argument เป็น 500
function calculateTotal(price) {
    console.log(`Total price: ${price} THB`);
}
calculateTotal(500);

