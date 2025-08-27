import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Canvas from "./Canvas";

function clickAtCanvas(x, y) {
  const canvas = screen.getByTestId("canvas");
  canvas.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    right: 300,
    bottom: 200,
    width: 300,
    height: 200,
  });
  fireEvent.click(canvas, { clientX: x, clientY: y });
}

describe("Canvas (integration)", () => {
  test("initial render shows title, zero counts, and disabled undo/redo", () => {
    render(<Canvas />);

    expect(
      screen.getByText(/Drawing App with Undo\/Redo/i)
    ).toBeInTheDocument();

    expect(screen.getByTestId("points-count")).toHaveTextContent("0");
    expect(screen.getByTestId("history-count")).toHaveTextContent("1");
    expect(screen.getByTestId("future-count")).toHaveTextContent("0");

    const undoBtn = screen.getByRole("button", { name: /undo/i });
    const redoBtn = screen.getByRole("button", { name: /redo/i });
    expect(undoBtn).toBeDisabled();
    expect(redoBtn).toBeDisabled();
  });

  test("adding points updates counts and renders dots with expected colors", () => {
    render(<Canvas />);

    clickAtCanvas(10, 10);
    clickAtCanvas(50, 60);

    const dots = screen.getAllByLabelText("point");
    expect(dots).toHaveLength(2);

    expect(screen.getByTestId("points-count")).toHaveTextContent("2");
    expect(screen.getByTestId("history-count")).toHaveTextContent("3");
    expect(screen.getByTestId("future-count")).toHaveTextContent("0");

    expect(dots[0].style.backgroundColor).toBe("rgb(34, 197, 94)");
    expect(dots[1].style.backgroundColor).toBe("rgb(245, 158, 11)");
  });

  test("undo then redo affects counts and dot rendering", () => {
    render(<Canvas />);

    clickAtCanvas(10, 10);
    clickAtCanvas(50, 60);

    const undoBtn = screen.getByRole("button", { name: /undo/i });
    const redoBtn = screen.getByRole("button", { name: /redo/i });

    fireEvent.click(undoBtn);
    fireEvent.click(undoBtn);

    expect(screen.queryAllByLabelText("point")).toHaveLength(0);
    expect(undoBtn).toBeDisabled();
    expect(redoBtn).not.toBeDisabled();
    expect(screen.getByTestId("history-count")).toHaveTextContent("1");
    expect(screen.getByTestId("future-count")).toHaveTextContent("2");

    fireEvent.click(redoBtn);
    expect(screen.getAllByLabelText("point")).toHaveLength(1);
    expect(screen.getByTestId("history-count")).toHaveTextContent("2");
    expect(screen.getByTestId("future-count")).toHaveTextContent("1");
  });

  test("adding after undo clears future (redo disabled)", () => {
    render(<Canvas />);

    clickAtCanvas(10, 10);
    clickAtCanvas(50, 60);

    const undoBtn = screen.getByRole("button", { name: /undo/i });
    const redoBtn = screen.getByRole("button", { name: /redo/i });

    fireEvent.click(undoBtn);
    expect(screen.getByTestId("future-count")).toHaveTextContent("1");
    expect(redoBtn).not.toBeDisabled();

    clickAtCanvas(80, 90);
    expect(screen.getByTestId("future-count")).toHaveTextContent("0");
    expect(redoBtn).toBeDisabled();
  });
});
