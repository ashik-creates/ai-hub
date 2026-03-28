

const Tabs = ({tabActive, setTabActive}) => {
  return (
    <div className="flex justify-center">
      <div className="tabs tabs-box">
        <input onClick={()=> setTabActive("model")}
          type="radio"
          name="my_tabs_1"
          className={`tab w-40 rounded-full ${tabActive === "model" && "bg-pink-500 text-white"}`}
          aria-label="Models"
          defaultChecked
        />
        <input onClick={()=> setTabActive("cart")}
          type="radio"
          name="my_tabs_1"
          className={`tab w-40 rounded-full ${tabActive === "cart" && "bg-pink-500 text-white"}`}
          aria-label="Cart"
          
        />
      </div>
    </div>
  );
};

export default Tabs;
