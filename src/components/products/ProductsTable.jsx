import React from "react";
import { useState } from "react";

import { Search, X } from "lucide-react";

const PRODUCT_DATA = [
  { id: 0, productName: "Power Bank",   category: "Electronics",     price: 39.99,  sales: 2300, stock: 800  },
  { id: 1, productName: "Table Lamp",   category: "Home & Living",   price: 129.99, sales: 1150, stock: 350  },
  { id: 2, productName: "Water Filter", category: "Home Appliances", price: 59.99,  sales: 1800, stock: 450  },
  { id: 3, productName: "Earbuds",      category: "Electronics",     price: 69.99,  sales: 2500, stock: 1200 },
  { id: 4, productName: "Tea Maker",    category: "Kitchenware",     price: 89.99,  sales: 1100, stock: 250  },
  { id: 5, productName: "Desk Fan",     category: "Home Appliances", price: 49.99,  sales: 1600, stock: 550  },
];

function ProductsTable() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(PRODUCT_DATA);

  const handleSearch = (e) => {
    const searchInput = e.target.value.toLowerCase();
    setSearch(searchInput);
    const filteredData = products.filter(
      (product) =>
        product.productName.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
    );
    setProducts(filteredData);
  };

  const deleteProduct = (id) => {
    setProducts((prev)=> prev.filter((product) => product.id !== id));
  };

  return (
    <>
      <div className="bg-white/5 shadow-xl backdrop-blur-xl rounded-xl p-6 border-2 border-white/10 mb-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 overflow-x-auto">
          <h2 className="text-sm sm:text-lg font-medium text-gray-200">
            Products
          </h2>

          <div className="relative p-2">
            <input
              type="text"
              value={search}
              placeholder="Search Products here..."
              onChange={handleSearch}
              className="w-full sm:w-64 bg-white/5 placeholder:text-gray-400 border-2 border-white/5
     focus:outline-none focus:border-orange-600 rounded-full pl-4 py-2 pr-10 transition text-xs text-gray-200"
            />
            <Search size={18} className="absolute top-1/2 right-3 -translate-y-1/2 text-orange-400" />
          </div>
        </div>

        <div className="overflow-auto">
          <table className="min-w-full divide-y-2 divide-white/5">
            <thead>
              <tr className="text-gray-400 text-xs tracking-wider">
                <th className="px-3 sm:px-6 py-4 text-left">
                  Product Name
                </th>
                <th className="px-3 sm:px-6 py-4 text-left">
                  Category
                </th>
                <th className="px-3 sm:px-6 py-4 text-right">
                  Price
                </th>
                <th className="px-3 sm:px-6 py-4 text-right">
                  Sales
                </th>
                <th className="px-3 sm:px-6 py-4 text-right">
                  Stock
                </th>
                <th className="px-3 sm:px-6 py-4 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-white/5">
              {products.map((product) => {
                return (
                    <tr key={product.id} className="hover:bg-orange-500/5 transition">
                      <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 text-left">
                        {product.productName}
                      </td>
                      <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 text-left">
                        {product.category}
                      </td>
                      <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 font-medium text-right">
                        {product.price}
                      </td>
                      <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 font-medium text-right">
                        {product.sales}
                      </td>
                      <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 font-medium text-right">
                        {product.stock}
                      </td>
                      <td className="px-3 sm:px-6 py-3 text-sm font-medium text-center">
                        <button
                          onClick={() => deleteProduct(product.id)}
                        >
                          <X size={16} color="#EF4444" />
                        </button>
                      </td>
                    </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ProductsTable;
