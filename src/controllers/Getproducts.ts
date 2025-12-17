import axios from "axios"
import type { Dispatch, SetStateAction } from "react"
import type { ProductType } from "../types"

const Getproducts = async (setProducts: Dispatch<SetStateAction<ProductType[]>>) => {
  try {

    const req = await axios.get<ProductType[]>(`https://api.escuelajs.co/api/v1/products`)

    if (!req?.data) return ("un probleme est subvenue ")


    alert("produit bien recuperer")

    console.log(req.data)
    return setProducts(req?.data)

  } catch (error) {

    console.log((error))
    alert("une erreur c'est produite")
  }
}

export default Getproducts




{
  // "id": 1,
  // "title": "Majestic Mountain Graphic T-Shirt",

  // "price": 44,
  // "category": {
  //     "id": 1,
  //     "name": "Clothes",
  //     "slug": "clothes",
  //     "image": "https://i.imgur.com/QkIa5tT.jpeg",
  //     "creationAt": "2025-12-17T08:32:58.000Z",
  //     "updatedAt": "2025-12-17T08:32:58.000Z"
  // },
  // "images": [
  //     "https://i.imgur.com/QkIa5tT.jpeg",
  //     "https://i.imgur.com/jb5Yu0h.jpeg",
  //     "https://i.imgur.com/UlxxXyG.jpeg"
  // ]
}
