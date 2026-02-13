import { useState } from "react";
import { fetchCarById } from "./services/api";
import "./App.css";
import type { Car } from "./types";

function App() {
  const [carId, setCarId] = useState("");
  const [car, setCar] = useState<Car | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Tired to use .then  .catch but was more effective with try catch with await async

  // console.log(
  //   fetchCarById("abc-def-001")
  //     .then((res) => console.log(res))
  //     .catch((error) => console.error(error)),
  // );
  const handleSearch = async () => {
    // Clears the previous error
    setError(null);
    try {
      const carDetails = await fetchCarById(carId);
      setCar(carDetails);
    } catch (error) {
      console.error(error);
      // Sets the error message
      setError(error as string);
      // Sets the car to null
      setCar(null);
    }
  };

  return (
    <div className="app">
      <h1>Car Finder</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter a car ID (e.g. abc-def-001)"
          value={carId}
          onChange={(e) => setCarId(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      {/* TODO: Handle the different states below — loading, error, and displaying the car */}
      {car && !error && (
        <div>
          <h2>
            {car.make} {car.model}
          </h2>

          <div>
            <div>
              <strong>ID:</strong> {car.id}
            </div>
            <div>
              <strong>Year:</strong> {car.age}
            </div>
            <div>
              <strong>Mileage:</strong> {car.mileage.toLocaleString()} miles
            </div>
            <div>
              <strong>Colour:</strong> {car.colour}
            </div>
            <div>
              <strong>Fuel Type:</strong> {car.fuelType}
            </div>
            <div>
              <strong>Cost:</strong> £{car.cost.toLocaleString()}
            </div>
            <div>
              <strong>Description:</strong> {car.description}
            </div>
          </div>
          {car.damage && (
            <>
              <strong>Damage: </strong>
              {car.damage}
            </>
          )}
        </div>
      )}
      {/* Only shows if error is not null */}
      {error && <h1 className="error">Car not found, Please try again</h1>}
    </div>
  );
}

export default App;
