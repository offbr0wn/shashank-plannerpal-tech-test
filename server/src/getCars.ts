import { Car } from "./types";
export const getAllCars = async (dbCars: Car[], search: string) => {
  // Object.values(dbCars) returns an array of all the values in the dbCars object
  // If no search query is provided, return all cars
  // If search query is provided, return filtered cars by make or model

  // console.log(search);
  
  if (!search || search === "") {
    return Object.values(dbCars);
  }
  const filteredCars = Object.values(dbCars).filter((car: Car) => {
    return (
      // Makes sure to convert the search query and car make/model to lowercase to make the search case-insensitive
      car.make.toLowerCase().includes(search.toLowerCase()) ||
      car.model.toLowerCase().includes(search.toLowerCase())
    );
  });
  // console.log(filteredCars)
  return filteredCars;
};
