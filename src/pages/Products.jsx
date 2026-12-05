import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import BaseInput from "../components/sahred/BaseInput";
import ProductCard from "../components/sahred/ProductCard";
import { SORT_OPTIONS } from "../services/MockData.service";
import { Search } from "lucide-react";
import BaseSelect from "../components/sahred/BaseSelect";
import { categoriesData } from "../services/MockData.service";
import { useProductStore } from "../store/productStore";
import ProductSkeleton from "../components/Ui/ProductSkeleton";
import Paginaction from "../components/Ui/Paginaction";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "";
  const search = searchParams.get("q") || "";

  const [searchVal, setSearchVal] = useState(search);
  const [categoryVal, setCategoryVal] = useState(category);
  const [sortValue, setSortValue] = useState(sort);

  const { getAllProducts, products, isLoading } = useProductStore();
  const [activePage, setActivePage] = useState(0);

  // paginaction Logic
  const ITEM_PER_PAGE = 12;
  const totalPage = Math.ceil(products.length / ITEM_PER_PAGE);
  // const limit = ITEM_PER_PAGE || 0

  let start = activePage * ITEM_PER_PAGE;
  let end = start + ITEM_PER_PAGE;

  useEffect(() => {
    getAllProducts({ category, sort, search });
    setActivePage(0)
  }, [category, sort, search]);

  useEffect(() => {
    setSearchVal(search);
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchParams((prev) => {
        const updateParams = new URLSearchParams(prev);
        if (searchVal.trim()) {
          updateParams.set("q", searchVal.trim());
        } else {
          updateParams.delete("q");
        }
        return updateParams;
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchVal, setSearchParams]);

  function handelCategoryChange(e) {
    setCategoryVal(e.target.value);
    const selectCategory = e.target.value;

    setSearchParams((prev) => {
      const updateParams = new URLSearchParams(prev);
      if (selectCategory) {
        updateParams.set("category", selectCategory);
      } else {
        updateParams.delete("category");
      }
      return updateParams;
    });
  }

  function handelSortChange(e) {
    setSortValue(e.target.value);
    const selectSort = e.target.value;
    setSearchParams((prev) => {
      const updateParams = new URLSearchParams(prev);
      if (selectSort) {
        console.log("yes");
        updateParams.set("sort", selectSort);
      } else {
        console.log("no");
        updateParams.delete("sort");
      }
      return updateParams;
    });
  }

  function handelSubmit(e) {
    e.preventDefault();
  }

  const categoryList = [
    { value: "", name: "All Categories", slug: "" },
    ...categoriesData,
  ];
  return (
    <section className="container-page py-8">
      <h1 className="text-3xl font-bold">All products</h1>
      <p className="mt-1 text-sm text-muted">{products.length} products</p>
      <div className="mb-8 mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_220px_200px]">
        <form
          onSubmit={handelSubmit}
          className="relative sm:col-span-2 lg:col-span-1"
        >
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <BaseInput
            className="input pl-10"
            placeholder="Search and press Enter"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
          />
        </form>
        <BaseSelect
          value={categoryVal}
          name="categoryFilter"
          onChange={(e) => handelCategoryChange(e)}
          options={categoryList}
          placeholder="All Categories"
        />
        <BaseSelect
          value={sortValue}
          name="sortOPtion"
          onChange={(e) => handelSortChange(e)}
          options={SORT_OPTIONS}
        />
      </div>
      {isLoading ? (
        <ProductSkeleton count="12" />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {products.slice(start, end).map((product) => (
              <ProductCard key={product?.id} product={product} />
            ))}
          </div>
          {products.length > ITEM_PER_PAGE && (
            <Paginaction
              totalPage={totalPage}
              currentPage={activePage}
              handelPageChange={setActivePage}
            />
          )}
        </>
      )}
    </section>
  );
}

export default Products;
