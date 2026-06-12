

const FilterBar = ( {categories ,cat , setCategory} ) => {
  return (
    <div>
        <div className="filters flex flex-wrap flex-row items-center gap-6 mt-6 mb-6 p-4 border-b-[0.5px] border-t-[0.5px] border-gray-300">
            {categories.map(c => (
              <button 
              key={c}
                className={`filter cursor-pointer ${cat === c ? "font-bold" : ""}`} 
                onClick={() => setCategory(c)}>{c}</button>
            ))}
        </div>
    </div>
  )
}

export default FilterBar