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
    deleteDoc: jest.fn(),
    doc: jest.fn(),
    collection: jest.fn(),
  };
});

describe("Pantry Component", () => {
  it("removes an ingredient from the list when Delete is clicked", async () => {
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

    render(<Pantry />);

    await waitFor(() => {
      expect(screen.getByText("Apple")).toBeInTheDocument();
      expect(screen.getByText("Banana")).toBeInTheDocument();
    });

    firestore.deleteDoc.mockResolvedValueOnce();

    fireEvent.click(screen.getByText("Banana"));
    fireEvent.click(screen.getAllByText("Delete")[1]);

    await waitFor(() => {
      expect(screen.queryByText("Banana")).not.toBeInTheDocument();
    });

    expect(firestore.deleteDoc).toHaveBeenCalledTimes(1);
    expect(firestore.getDocs).toHaveBeenCalledTimes(1);
  });
});
