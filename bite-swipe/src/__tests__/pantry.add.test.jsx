import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Pantry from "../pages/features/Pantry/pantry";
import * as firestore from "firebase/firestore";

// ─── Stable User for useEffect ─────────────────────────────
const staticUser = { uid: "test-user" };

jest.mock("../context/AuthContext", () => ({
  useAuth: () => ({ currentUser: staticUser }),
}));

jest.mock("../utils/firebase", () => ({
  db: {},
}));

jest.mock("firebase/firestore", () => {
  const original = jest.requireActual("firebase/firestore");
  return {
    ...original,
    getDocs: jest.fn(),
    addDoc: jest.fn(),
    deleteDoc: jest.fn(),
    doc: jest.fn(),
    collection: jest.fn(),
  };
});

describe("Pantry Component", () => {
  it("adds an ingredient to the list when submitted", async () => {
    firestore.getDocs
      .mockImplementationOnce(() => Promise.resolve({ docs: [] }))
      .mockImplementation(() => Promise.resolve({ docs: [] }));

    const fakeCollectionRef = "fake-collection-ref";
    firestore.collection.mockReturnValue(fakeCollectionRef);

    firestore.addDoc.mockResolvedValueOnce({ id: "3" });

    render(<Pantry />);

    const input = screen.getByPlaceholderText("Enter ingredient name");
    fireEvent.change(input, { target: { value: "Carrot" } });
    fireEvent.click(screen.getByText("Add Item"));

    await waitFor(() => {
      expect(screen.getByText("Carrot")).toBeInTheDocument();
    });

    expect(firestore.addDoc).toHaveBeenCalledWith(
      fakeCollectionRef,
      expect.objectContaining({ name: "Carrot" })
    );
  });
});
