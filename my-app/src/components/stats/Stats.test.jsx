import { render, screen } from "@testing-library/react";
import Stats from "./Stats";

describe("Stats", () => {
  test("renders labels and counts", () => {
    render(<Stats pointsCount={3} historyCount={4} futureCount={1} />);

    expect(screen.getByText(/Points on canvas:/i)).toBeInTheDocument();
    expect(screen.getByText(/History states:/i)).toBeInTheDocument();
    expect(screen.getByText(/Future states:/i)).toBeInTheDocument();

    expect(screen.getByTestId("points-count")).toHaveTextContent("3");
    expect(screen.getByTestId("history-count")).toHaveTextContent("4");
    expect(screen.getByTestId("future-count")).toHaveTextContent("1");
  });

  test("updates counts when props change", () => {
    const { rerender } = render(
      <Stats pointsCount={0} historyCount={1} futureCount={0} />
    );

    expect(screen.getByTestId("points-count")).toHaveTextContent("0");
    expect(screen.getByTestId("history-count")).toHaveTextContent("1");
    expect(screen.getByTestId("future-count")).toHaveTextContent("0");

    rerender(<Stats pointsCount={7} historyCount={9} futureCount={2} />);

    expect(screen.getByTestId("points-count")).toHaveTextContent("7");
    expect(screen.getByTestId("history-count")).toHaveTextContent("9");
    expect(screen.getByTestId("future-count")).toHaveTextContent("2");
  });
});
