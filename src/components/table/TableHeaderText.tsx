import React from "react";

interface TableHeaderTextProps {
  text: string;
}

const TableHeaderText: React.FC<TableHeaderTextProps> = ({ text }) => {
  return <span className="text-primary-blue text-base font-normal">{text}</span>;
};

export default TableHeaderText;
