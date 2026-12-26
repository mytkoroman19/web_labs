import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders home page", () => {
  render(<App />);
  expect(screen.getByText(/music clips for every mood/i)).toBeInTheDocument();
  expect(screen.getByText(/view more/i)).toBeInTheDocument();
  expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument();
});
