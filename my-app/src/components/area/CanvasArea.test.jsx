import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

jest.mock("../dot/Dot", () => ({
  __esModule: true,
  default: (props) => (
    <div
      data-testid="dot"
      data-id={props.id}
      style={{ left: props.x, top: props.y, backgroundColor: props.color }}
    />
  ),
}));

import CanvasArea from "./CanvasArea";

function mockRect(el, rect) {
  el.getBoundingClientRect = () => rect;
}

describe("CanvasArea", () => {
  test("renders empty canvas with correct role, aria-label, and class", () => {
    render(<CanvasArea points={[]} onAddPoint={() => {}} />);

    const canvas = screen.getByTestId("canvas");
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute("role", "button");
    expect(canvas).toHaveAttribute("aria-label", "canvas");
    expect(canvas).toHaveClass("canvas");
    expect(screen.queryAllByTestId("dot")).toHaveLength(0);
  });

  test("renders all provided points (delegates props to Dot)", () => {
    const points = [
      { id: "a", x: 10, y: 20, color: "red" },
      { id: "b", x: 30, y: 40, color: "blue" },
    ];
    render(<CanvasArea points={points} onAddPoint={() => {}} />);

    const dots = screen.getAllByTestId("dot");
    expect(dots).toHaveLength(2);

    expect(dots[0]).toHaveAttribute("data-id", "a");
    expect(dots[1]).toHaveAttribute("data-id", "b");

    expect(dots[0].style.left).toBe("10px");
    expect(dots[0].style.top).toBe("20px");
    expect(dots[0].style.backgroundColor).toBe("red");

    expect(dots[1].style.left).toBe("30px");
    expect(dots[1].style.top).toBe("40px");
    expect(dots[1].style.backgroundColor).toBe("blue");
  });

  test("click converts client coords → relative coords, rounds them, and calls onAddPoint", () => {
    const onAddPoint = jest.fn();
    render(<CanvasArea points={[]} onAddPoint={onAddPoint} />);

    const canvas = screen.getByTestId("canvas");

    mockRect(canvas, {
      left: 5,
      top: 10,
      right: 205,
      bottom: 210,
      width: 200,
      height: 200,
    });

    fireEvent.click(canvas, { clientX: 24.7, clientY: 34.2 });

    expect(onAddPoint).toHaveBeenCalledTimes(1);
    expect(onAddPoint).toHaveBeenCalledWith({ x: 20, y: 24 });
  });

  test("multiple clicks keep producing correct rounded relative coords", () => {
    const onAddPoint = jest.fn();
    render(<CanvasArea points={[]} onAddPoint={onAddPoint} />);

    const canvas = screen.getByTestId("canvas");
    mockRect(canvas, {
      left: 10,
      top: 10,
      right: 310,
      bottom: 210,
      width: 300,
      height: 200,
    });

    fireEvent.click(canvas, { clientX: 111.9, clientY: 55.3 });
    fireEvent.click(canvas, { clientX: 10.1, clientY: 10.1 });

    expect(onAddPoint).toHaveBeenCalledTimes(2);
    expect(onAddPoint).toHaveBeenNthCalledWith(1, { x: 102, y: 45 });
    expect(onAddPoint).toHaveBeenNthCalledWith(2, { x: 0, y: 0 });
  });
});
