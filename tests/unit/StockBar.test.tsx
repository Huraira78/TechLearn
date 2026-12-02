import { render, screen } from "@testing-library/react";
import { StockBar } from "@/components/ui/StockBar/StockBar";

describe("<StockBar />", () => {
  it("shows remaining stock", () => {
    render(<StockBar stock={12} total={80} />);
    expect(screen.getByText("12 left")).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "12");
  });
  it("shows sold out", () => {
    render(<StockBar stock={0} total={80} />);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});
