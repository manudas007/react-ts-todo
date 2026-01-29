import React from "react";
import Button from "./Button";
import deleteIcon from '../assets/deleteIcon.svg'
type Items = {
  id:string,
  item: string
}
type ListItemProps = {
    items:Items[]
    handleDelete:(id: string) => void
}
function ListItems({items,handleDelete}: ListItemProps) {
  return (
    <div className="list h-[250px] w-[250px] mt-8">
      {items.map((item) => (
        <div
          key={item.id}
          className="mb-2 flex justify-between border border-white-50 rounded p-[4px]"
        >
          <p className="text-white text-sm ">{item.item}</p>
          <Button
            onClick={() => handleDelete(item.id)}
            className="w-[20px] h-[20px]"
          >
            <img src={deleteIcon} alt="delete" />
          </Button>
        </div>
      ))}
    </div>
  );
}

export default ListItems;
