import { useState } from "react";
import { type propsTypesData } from "../types/types"

function ProductRow({ product }: { product: propsTypesData }) { // e que che avviene il componente ProductRow, gli passo un oggetto product come prop.
    // voglio visualizzare tutti i prodotti 



    return (
        <tr className="border border-[3px] border-red-300">
            <td>{product.id}</td>
            <td>{product.title}</td>
            <td>{product.projectName}</td>
            <td>{product.level}</td>
            <td>{product.author}</td>
        </tr>
    );
}

function ProductTable({ products, filterText }: { products: propsTypesData[], filterText: string }) {

    const filteredProducts = products.filter((product) => {
        // se il titolo non contiene il testo cercato lo scartiamo 
        // usiamo toLowerCase() cosi la ricerca non e case sensitive 
        return product.title.toLowerCase().includes(filterText.toLowerCase());
    });

    return (
        <div className="border-[5px] border-pink-400">
            <div>contenitore dei dati</div>

            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Project Name</th>
                        <th>Level</th>
                        <th>Author</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredProducts.map((product) => (
                        <ProductRow
                            key={product.id}
                            product={product}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}


function SearchBar({ filterText, onFilterTextChange }: { filterText: string, onFilterTextChange: (text: string) => void }) {
    return (
        <form className="border-[10px] border-blue-400 flex flex-col">
            <input type="text" placeholder="Search..." className="border-[2px] border-black-400" value={filterText} onChange={(e) => onFilterTextChange(e.target.value)}/>
            <label>
                <input type="checkbox" />
                {' '}
                Only show products in stock
            </label>
        </form>
    );
}

function FilterableProductTable({ products }: { products: propsTypesData[] }) {

    // the state is always better to put in the father 
    const [filterText, setFilterText] = useState<string>("");

    return (
        <div>
            <SearchBar filterText={filterText} onFilterTextChange={setFilterText} />
            <ProductTable filterText={filterText} products={products} />
        </div>
    );
}

const PRODUCTS = [
    {
        id: "1",
        title: "React lesson 1",
        projectName: "React starting CosmoDB",
        level: 1,
        author: "Davide Schirru"
    },
    {
        id: "2",
        title: "React basic ts cosmoD",
        projectName: "TS react cosmoDB",
        level: 1,
        author: "Davide Schirru"
    },
    {
        id: "3",
        title: "Still need to work on it",
        projectName: "Cloud Integration",
        level: 2,
        author: "Davide Schirru"
    }
]


export default function DataVisualisationIncomponent() {
    return <FilterableProductTable products={PRODUCTS} />;
}