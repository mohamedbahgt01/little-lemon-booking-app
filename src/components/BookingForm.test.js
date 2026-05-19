import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("renders booking form", () => {
  render(<BookingForm />);

  const text = screen.getByText(/Reserve Table/i);

  expect(text).toBeInTheDocument();
});