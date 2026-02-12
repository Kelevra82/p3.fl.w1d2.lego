import "./App.css";
import { ProductCard } from "./components/ProductCard";

function App() {
  return (
    <>
      <div className="container mt-5">
        <h1>The "LEGO" Method</h1>
        <div className="row">
          <div className="col">
            <ProductCard
              title={"Lightsaber"}
              price={499}
              imageURL={
                "https://neosabers.com/cdn/shop/files/original_owk_2.png?v=1769759635&width=1024"
              }
            />
          </div>

          <div className="col">
            <ProductCard
              title={"Tie Fighter"}
              price={789}
              imageURL={
                "https://lumiere-a.akamaihd.net/v1/images/tie-silencer-main-a_9d127916.jpeg?region=0%2C24%2C768%2C384"
              }
            />
          </div>

          <div className="col">
            <ProductCard
              title={"AA batteries"}
              price={15}
              imageURL={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBk2oHH7pjkNo9p6gqleZOUfTmh4dkwnULkw&s"
              }
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
