import type { ProductType } from "../types";

const Totalprice = (products: ProductType[], setTotalPrice: React.Dispatch<React.SetStateAction<number>>) => {


  console.log("ee", products)
  let total = 0;

  products.forEach(item => {

    total = item.price + total;
  });

  console.log(total)
}

export default Totalprice