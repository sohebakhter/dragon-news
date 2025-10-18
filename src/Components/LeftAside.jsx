import React, { use } from "react";
import { NavLink } from "react-router";
const promise = fetch("/categories.json").then((res) => res.json());
const LeftAside = () => {
  const categories = use(promise);

  return (
    <div>
      <h1 className="text-xl font-bold">All Category({categories.length})</h1>
      <div className="grid grid-cols-1">
        {categories.map((category) => (
          <NavLink
            className="btn text-lg text-gray-400 border-0 bg-white hover:bg-gray-100"
            key={category.id}
            to={`/category/${category.id}`}
          >
            {category.name}{" "}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default LeftAside;
