import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders booking section", () => {
  render(<App />);

  const bookingText = screen.getByText(/Book a Table/i);

  expect(bookingText).toBeInTheDocument();
});