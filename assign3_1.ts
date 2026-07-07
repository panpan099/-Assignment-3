
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}


let myInventory: Product[] = [
  { id: 101, name: "Keyboard Wireless", price: 1200, quantity: 15 },
  { id: 102, name: "Gaming Mouse", price: 850, quantity: 5 },
  { id: 103, name: "Monitor 24 inch", price: 4500, quantity: 8 }
];


const updateStock = (productId: number, amountSold: number): void => {

  let foundProduct: Product | undefined = undefined;

  for (let product of myInventory) {
    if (product.id === productId) {
      foundProduct = product;
      break; 
    }
  }


  if (foundProduct === undefined) {
    console.log("❌ ไม่พบสินค้าไอดี: %d ในระบบ", productId);
    return;
  }


  if (amountSold > foundProduct.quantity) {
    console.log("❌ ไม่สามารถขาย %s ได้: Not enough stock", foundProduct.name);
  } else {
    // หักลบสต็อกตามปกติ
    foundProduct.quantity = foundProduct.quantity - amountSold;
    console.log("✅ ขาย %s สำเร็จ (จำนวน %d ชิ้น) | คงเหลือในคลัง: %d ชิ้น", foundProduct.name, amountSold, foundProduct.quantity);
  }
};


console.log("========== เริ่มต้นทดสอบระบบคลังสินค้า ==========");


updateStock(102, 3);


updateStock(103, 10);


updateStock(999, 1);

console.log("=============================================");