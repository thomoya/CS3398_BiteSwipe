import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Pantry from "../pages/features/Pantry/pantry";
import * as firestore from "firebase/firestore";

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
    updateDoc: jest.fn(),
    doc: jest.fn(),
    collection: jest.fn(),
  };
});

describe("Pantry Component", () => {
  it("edits an ingredient when Save is clicked", async () => {
    firestore.getDocs
      .mockImplementationOnce(() =>
        Promise.resolve({
          docs: [
            { id: "1", data: () => ({ name: "Apple" }) },
            { id: "2", data: () => ({ name: "Banana" }) },
          ],
        })
      )
      .mockImplementation(() => Promise.resolve({ docs: [] }));

    firestore.collection.mockReturnValue("fake-collection-ref");
    firestore.doc.mockReturnValue("fake-doc-ref");
    firestore.updateDoc.mockResolvedValueOnce();

    render(<Pantry />);

    await waitFor(() => {
      expect(screen.getByText("Banana")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText("Banana"));
    fireEvent.click(screen.getAllByText("Edit")[1]);

    const input = screen.getByDisplayValue("Banana");
    fireEvent.change(input, { target: { value: "Mango" } });

    fireEvent.click(screen.getByText("Save"));

    await waitFor(() => {
      expect(screen.getByText("Mango")).toBeInTheDocument();
    });

    expect(screen.queryByText("Banana")).not.toBeInTheDocument();

    expect(firestore.updateDoc).toHaveBeenCalledWith(
      "fake-doc-ref",
      expect.objectContaining({ name: "Mango" })
    );
  });
});
