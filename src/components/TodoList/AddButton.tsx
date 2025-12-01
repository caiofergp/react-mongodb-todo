"use client";

import { useFormStatus } from "react-dom";

const AddButton = () => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="bg-blue-500 text-white rounded-lg p-2 ml-2 cursor-pointer"
      disabled={pending}
    >
      {pending ? "Adding..." : "Add Todo"}
    </button>
  );
};

export default AddButton;
