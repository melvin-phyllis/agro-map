import { useEffect, useState } from "react"
import Getproducts from "./controllers/Getproducts"
import Totalprice from "./controllers/Totalprice"
import type { ProductType } from "./types"


function App() {

  const [products, setProducts] = useState<ProductType[]>([])
  const [totalprice, setTotalPrice] = useState(0)


  useEffect(() => {
    Getproducts(setProducts)
  }, [])


  Totalprice(products, setTotalPrice)

  return (
    <>
      <div>
        <h1 className="text-center font-bold text-4xl">Test Technique</h1>
        <div className='flex  w-full '>

          <div className="card text-center w-96 bg-base-100 shadow-sm">
            <div className="card-body">

              <span className="text-3xl font-bold text-center">10</span>
              <div className="mt-6">
                <span className="rounded bg-amber-300 font-bold p-4 text-center btn-block">Nombres total de produits</span>
              </div>
            </div>
          </div>
          <div className="card text-center w-96 bg-base-100 shadow-sm">
            <div className="card-body">

              <span className="text-3xl font-bold text-center">10</span>
              <div className="mt-6">
                <span className="rounded bg-amber-300 font-bold p-4 text-center btn-block">Nmbres total de produits</span>
              </div>
            </div>
          </div>
          <div className="card text-center w-96 bg-base-100 shadow-sm">
            <div className="card-body">

              <span className="text-3xl font-bold text-center">10</span>
              <div className="mt-6">
                <span className="rounded bg-amber-300 font-bold p-4 text-center btn-block">Nmbres total de produits</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-4">
            {products.map((item, index) => (

              <div key={index} className="border flex flex-col">
                <img src="/istockphoto-2094337676-1024x1024.jpg" alt="w-full h-full object-cover" />
                <div className="flex flex-col  space-y-5">
                  <span>Nom du produit :{item.title} </span>

                  <span>Prix :{item.price} </span>

                  <div>
                    <span>Categorie :{item.category.id} </span>
                    <details className="collapse bg-base-100 border border-base-300" name="my-accordion-det-1" open>
                      <summary className="collapse-title font-semibold">How do I create an account?</summary>
                      <div className="collapse-content text-sm">Click the "Sign Up" button in the top right corner and follow the registration process.</div>
                    </details>
                  </div>

                </div>
              </div>


            ))}
          </div>

        </div>
      </div>
    </>
  )
}

export default App
