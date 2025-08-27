import React from "react";

const ItemListContainer = ({greeting}) => {
    return (
        <div className="text-center">
            <h3>{greeting}</h3>
        </div>
    );
};

export default ItemListContainer;